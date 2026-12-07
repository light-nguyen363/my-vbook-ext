function execute() {
    return Response.success([
        { title: "Tất cả truyện", input: "/", script: "search.js" },
        { title: "Truyện gợi ý", input: "/featured", script: "search.js" },
        { title: "Hoàn thành", input: "/?q=Ho%C3%A0n%20th%C3%A0nh", script: "search.js" },
        { title: "Đang ra", input: "/?q=%C4%90ang%20ra", script: "search.js" },
        { title: "Truyện Dịch", input: "/?q=D%E1%BB%8Bch", script: "search.js" }
    ]);
}
