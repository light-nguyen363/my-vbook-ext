let BASE_URL = "https://lautienhiepvn.vercel.app";
try {
    if (DOMAIN) {
        let d = String(DOMAIN).trim().replace(/\/+$/, "");
        if (d && !/^https?:\/\/(?:www\.)?(?:lautienhiep|tienhieplauvn|tienhieplau)\.vercel\.app$/i.test(d)) {
            BASE_URL = d;
        }
    }
} catch (error) {
}

function normalizeUrl(url) {
    if (!url) return BASE_URL;
    url = String(url).trim();
    if (url.indexOf("//") === 0) url = "https:" + url;
    if (url.charAt(0) === "/") return BASE_URL + url;
    return url.replace(/^https?:\/\/(?:www\.)?[^\/?#]+/i, BASE_URL);
}

function normalizeCover(url) {
    if (!url) return "";
    url = String(url).trim();
    if (url.indexOf("b2://") === 0) return "";
    if (url.indexOf("//") === 0) return "https:" + url;
    if (url.charAt(0) === "/") return BASE_URL + url;
    return url;
}

function extractBookSlug(url) {
    let m = String(url).match(/\/books\/([^/?#]+)/);
    return m ? m[1] : "";
}

function extractBookIdFromSlug(slug) {
    let m = String(slug).match(/^(new-\d+|\d+)(?:-|$)/);
    return m ? m[1] : slug;
}

function getQueryParam(url, name) {
    let escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    let re = new RegExp("[?&]" + escaped + "=([^&#]*)");
    let m = String(url).match(re);
    return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : "";
}
