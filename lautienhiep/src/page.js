load('config.js');

function execute(url) {
    url = normalizeUrl(url);
    let response = fetch(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    let rawHtml = response.text();
    let doc = Html.parse(rawHtml);

    let slug = extractBookSlug(url);
    let bookId = "";
    let mBid = rawHtml.match(/\\"bookId\\":\\"([^\\"]+)\\"/);
    if (mBid) {
        bookId = mBid[1];
    } else {
        bookId = extractBookIdFromSlug(slug);
    }

    let chapterCount = 0;
    let mCnt = rawHtml.match(/\\"chapterCount\\":(\d+)/);
    if (mCnt) {
        chapterCount = parseInt(mCnt[1], 10) || 0;
    } else {
        let h2Text = doc.select("main h2").text();
        let mH2 = h2Text.match(/\((\d+)\)/);
        if (mH2) chapterCount = parseInt(mH2[1], 10) || 0;
    }

    let totalPages = 0;
    if (chapterCount > 0) {
        totalPages = Math.ceil(chapterCount / 100);
    } else {
        let firstSelect = doc.select("main select").first();
        totalPages = firstSelect ? firstSelect.select("option").size() : 1;
    }
    if (totalPages < 1) totalPages = 1;

    let pages = [];
    for (let i = 0; i < totalPages; i++) {
        pages.push(
            BASE_URL +
            "/api/books/" + encodeURIComponent(bookId) +
            "/chapters?page=" + i +
            "&book=" + encodeURIComponent(slug || bookId)
        );
    }
    return Response.success(pages);
}
