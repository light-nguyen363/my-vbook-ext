# vBook Extension — Tiên Hiệp Lâu (`tienhieplauvn.vercel.app`)

## Cách tạo JSON URL để cài vào vBook

1. Tạo một repository **Public** mới trên GitHub (ví dụ: `my-vbook-ext`, nhánh `main`).
2. Mở file `plugin.json` ở thư mục gốc này, thay `<GITHUB_USERNAME>` và `<REPO_NAME>` bằng tên tài khoản và tên repo GitHub của bạn (có 2 chỗ ở dòng `"path"` và `"icon"`).
3. Push toàn bộ thư mục này lên GitHub:

```bash
git init
git branch -M main
git add .
git commit -m "Add Tien Hiep Lau vBook extension"
git remote add origin https://github.com/<GITHUB_USERNAME>/<REPO_NAME>.git
git push -u origin main
```

4. Dán **JSON URL** sau vào app **vBook** (**Extension → Quản lý URL / Thêm URL**):

```text
https://raw.githubusercontent.com/<GITHUB_USERNAME>/<REPO_NAME>/main/plugin.json
```

5. Tải danh sách và bấm cài **Tiên Hiệp Lâu**.

## Cập nhật sau này

Khi sửa code trong `lautienhiep/src/`:
1. Tăng `"version"` (số nguyên) trong `lautienhiep/plugin.json`.
2. Đóng gói lại `lautienhiep/plugin.zip` (chứa trực tiếp `plugin.json`, `icon.png`, `src/` ở root của zip).
3. Tăng `"version"` tương ứng trong `plugin.json` ở thư mục gốc rồi push lên GitHub.
