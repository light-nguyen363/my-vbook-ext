load('config.js');

function parseCard(el) {
    let href = el.attr("href");
    if (!href || href.indexOf("/books/") === -1) return null;

    let name = el.select("h3").first().text().trim();
    if (!name) name = el.select("img").first().attr("alt").trim();
    let cover = normalizeCover(el.select("img").first().attr("src"));

    let metaSpans = el.select("div.flex.items-center span");
    let author = "";
    let chapText = "";
    if (metaSpans.size() >= 1) author = metaSpans.get(0).text().trim();
    if (metaSpans.size() >= 3) chapText = metaSpans.get(2).text().trim();

    let descParts = [];
    if (author) descParts.push(author);
    if (chapText) descParts.push(chapText);

    let tag = el.select("div.flex.flex-wrap span").first().text().trim();

    return {
        name: name,
        cover: cover,
        link: normalizeUrl(href),
        description: descParts.join(" • "),
        tag: tag
    };
}

function parseFeatured(doc) {
    let items = [];
    let seen = {};
    let sec = doc.select("section[aria-labelledby='daily-books-title']").first();
    if (!sec) return items;

    let heroLink = sec.select("div.border-b a[href^='/books/']").first();
    if (heroLink && heroLink.attr("href")) {
        let href = normalizeUrl(heroLink.attr("href"));
        let heroTitle = sec.select("div.border-b a.font-serif-reading").first().text().trim();
        let heroCover = normalizeCover(sec.select("div.border-b img").first().attr("src"));
        let heroDesc = sec.select("div.border-b p.text-xs").first().text().trim();
        seen[href] = true;
        items.push({
            name: heroTitle,
            cover: heroCover,
            link: href,
            description: heroDesc,
            tag: "Tiêu biểu"
        });
    }

    sec.select("div.grid a[href^='/books/']").forEach(function (el) {
        let href = normalizeUrl(el.attr("href"));
        if (!href || seen[href]) return;
        seen[href] = true;

        let img = el.select("img").first();
        let cover = normalizeCover(img.attr("src"));
        let name = el.select("span").first().text().trim();
        if (!name) name = el.text().trim();
        if (!name) name = img.attr("alt").replace(/^Bìa\s+/i, "").trim();

        items.push({
            name: name,
            cover: cover,
            link: href,
            description: "",
            tag: "Gợi ý"
        });
    });

    return items;
}

function execute(query, page) {
    query = String(query || "").trim();
    let pageNum = parseInt(page || "1", 10);
    if (isNaN(pageNum) || pageNum < 1) pageNum = 1;

    if (query === "/featured") {
        let response = fetch(BASE_URL + "/");
        if (!response.ok) return Response.error("HTTP " + response.status);
        let doc = response.html();
        return Response.success(parseFeatured(doc), "");
    }

    let isAllList = (query === "" || query === "/");
    let url = "";
    if (isAllList) {
        url = pageNum > 1 ? (BASE_URL + "/?page=" + pageNum) : (BASE_URL + "/");
    } else if (query.indexOf("/?q=") === 0) {
        url = BASE_URL + query;
    } else if (query.indexOf("http") === 0) {
        url = normalizeUrl(query);
    } else {
        url = BASE_URL + "/?q=" + encodeURIComponent(query);
    }

    let response = fetch(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    let doc = response.html();

    let allCards = [];
    doc.select("main div.grid.grid-cols-2 a[href^='/books/']").forEach(function (el) {
        let item = parseCard(el);
        if (item && item.name) allCards.push(item);
    });

    if (isAllList) {
        let hasNext = false;
        doc.select("nav[aria-label='Phân trang truyện'] a").forEach(function (a) {
            if (a.text().trim() === "Sau") hasNext = true;
        });
        return Response.success(allCards, hasNext ? String(pageNum + 1) : "");
    }

    // Query results on server return all matches in one page; paginate locally in slices of 60.
    let pageSize = 60;
    let start = (pageNum - 1) * pageSize;
    let end = start + pageSize;
    let slice = allCards.slice(start, end);
    let next = end < allCards.length ? String(pageNum + 1) : "";

    return Response.success(slice, next);
}
