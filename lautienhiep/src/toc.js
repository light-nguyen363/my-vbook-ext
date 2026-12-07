load('config.js');

function execute(url) {
    url = normalizeUrl(url);
    let bookSlug = getQueryParam(url, "book");
    if (!bookSlug) {
        let m = url.match(/\/api\/books\/([^/?#]+)\/chapters/);
        bookSlug = m ? decodeURIComponent(m[1]) : "";
    }

    let response = fetch(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    let data = response.json();
    let list = (data && data.chapters) ? data.chapters : [];

    let chapters = [];
    for (let i = 0; i < list.length; i++) {
        let ch = list[i];
        let num = ch.chapter_number;
        let title = ch.title ? String(ch.title).trim() : ("Chương " + num);
        chapters.push({
            name: title,
            url: BASE_URL + "/books/" + bookSlug + "/chapters/" + num,
            description: "",
            lock: false,
            pay: false
        });
    }

    return Response.success(chapters);
}
