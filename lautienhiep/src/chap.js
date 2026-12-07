load('config.js');

function execute(url) {
    url = normalizeUrl(url);
    let response = fetch(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    let doc = response.html();

    let title = doc.select("h1.font-serif-reading").first().text().trim();
    let contentEl = doc.select("div.reading-prose").first();
    if (!contentEl || !contentEl.html().trim()) {
        return Response.error("Không tìm thấy nội dung chương");
    }

    contentEl.select("script, style, iframe, .ads").forEach(function (el) {
        el.remove();
    });

    // Remove duplicated chapter title heading inside reading-prose if present
    let firstH1 = contentEl.select("h1").first();
    if (firstH1 && title) {
        let h1Text = firstH1.text().trim();
        if (h1Text === title || h1Text.toLowerCase() === title.toLowerCase()) {
            firstH1.remove();
        }
    }

    let content = contentEl.html();
    return Response.success(content, title);
}
