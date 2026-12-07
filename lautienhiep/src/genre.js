function execute() {
    let genres = [
        "Tiên hiệp",
        "Huyền huyễn",
        "Tu Tiên",
        "Kiếm hiệp",
        "Truyện Dịch",
        "Tu Luyện",
        "Đô Thị",
        "Tình Cảm",
        "Giả tưởng",
        "Hành động",
        "Phiêu Lưu",
        "Thần Thoại",
        "Lịch sử",
        "Xuyên không",
        "Hài Hước",
        "Khoa học",
        "Viễn tưởng",
        "Truyện Full"
    ];

    let list = [];
    for (let i = 0; i < genres.length; i++) {
        list.push({
            title: genres[i],
            input: "/?q=" + encodeURIComponent(genres[i]),
            script: "search.js"
        });
    }
    return Response.success(list);
}
