load('config.js');

function execute(url) {
    url = normalizeUrl(url);
    let response = fetch(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    let doc = response.html();

    let title = doc.select("h1.font-serif-reading").first().text().trim();
    let blocks = doc.select("div.reading-prose");
    if (blocks.size() === 0) {
        return Response.error("Không tìm thấy nội dung chương");
    }

    let parts = [];
    for (let i = 0; i < blocks.size(); i++) {
        let block = blocks.get(i);
        block.select("script, style, iframe, .ads").forEach(function (el) {
            el.remove();
        });

        // Remove duplicated chapter title heading inside the first block if present
        if (i === 0 && title) {
            let firstH1 = block.select("h1").first();
            if (firstH1) {
                let h1Text = firstH1.text().trim();
                if (h1Text === title || h1Text.toLowerCase() === title.toLowerCase()) {
                    firstH1.remove();
                }
            }
        }

        let html = block.html().trim().replace(/^(?:\s*<p>\s*<\/p>\s*)+/gi, "");
        if (html) parts.push(html);
    }

    let content = parts.join("\n");
    if (!content) {
        return Response.error("Không tìm thấy nội dung chương");
    }

    return Response.success(content, title);
}
