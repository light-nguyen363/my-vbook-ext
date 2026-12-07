load('config.js');

function parseJsonLd(doc) {
    let scripts = doc.select("script[type='application/ld+json']");
    for (let i = 0; i < scripts.size(); i++) {
        try {
            let obj = JSON.parse(scripts.get(i).html());
            if (obj && obj["@type"] === "Book") return obj;
        } catch (e) {
        }
    }
    return null;
}

function execute(url) {
    url = normalizeUrl(url);
    let response = fetch(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    let doc = response.html();
    let ld = parseJsonLd(doc);

    let name = doc.select("main h1").first().text().trim();
    if (!name && ld && ld.name) name = String(ld.name);

    let author = doc.select("main p span.font-semibold").first().text().trim();
    if (!author && ld && ld.author && ld.author.name) author = String(ld.author.name);

    let cover = normalizeCover(doc.select("main img").first().attr("src"));

    let descEl = doc.select("main p.leading-7").first();
    let description = descEl ? descEl.html().trim() : "";
    if (!description && ld && ld.description) description = String(ld.description);

    let statusText = "";
    let infoParts = [];
    let genreList = [];
    let genreSeen = {};

    doc.select("main div.flex.flex-wrap span").forEach(function (el) {
        let text = el.text().trim();
        if (!text) return;
        let cls = el.attr("class") || "";
        if (cls.indexOf("text-white") !== -1) {
            if (!statusText && (text.indexOf("Hoàn") !== -1 || text.indexOf("Đang") !== -1)) {
                statusText = text;
            }
            infoParts.push(text);
        } else if (!genreSeen[text]) {
            genreSeen[text] = true;
            genreList.push({
                title: text,
                input: "/?q=" + encodeURIComponent(text),
                script: "search.js"
            });
        }
    });

    if (genreList.length === 0 && ld && ld.genre && ld.genre.length) {
        for (let i = 0; i < ld.genre.length; i++) {
            let g = String(ld.genre[i]).trim();
            if (g && !genreSeen[g]) {
                genreSeen[g] = true;
                genreList.push({
                    title: g,
                    input: "/?q=" + encodeURIComponent(g),
                    script: "search.js"
                });
            }
        }
    }

    let detailLines = [];
    if (author) detailLines.push("Tác giả: " + author);
    if (infoParts.length > 0) detailLines.push(infoParts.join(" · "));

    return Response.success({
        name: name,
        author: author,
        cover: cover,
        description: description,
        detail: detailLines.join("<br>"),
        url: url,
        type: "novel",
        format: "novel",
        ongoing: statusText.indexOf("Hoàn thành") === -1,
        genres: genreList
    });
}
