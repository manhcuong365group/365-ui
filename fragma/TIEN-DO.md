# Tiến độ thư viện giao diện 365 (nhánh `feat/nen-fragma-20261222`)

Mục tiêu: trang thư viện trên nền Fragma, đủ mẫu 365 theo kiểu đã duyệt, xem thử được 11 bộ mở, tìm được bằng tên tiếng Việt, có bản Blade và PHP/HTML cho mẫu web.

Đã xong
- A. 11 bộ nguồn trên bộ lọc, 2.361/2.401 mẫu tham chiếu xem thử được.
- B. 48 mẫu 365 làm lại, thay hết 50 mẫu cũ trên trang.
- C. Từ điển 125 tên giao diện tiếng Việt, tìm được trên trang và trong `tim-mau`.
- D. 11 mẫu web có bản Laravel Blade và HTML, nhánh `feat/blade-html-20261222`.

Còn lại
- Owner duyệt PR 48 (thư viện mẫu), PR 50 (nền Fragma), rồi PR bản Blade.

Test gốc của Fragma (66 bài chạy, 3 bỏ qua)
- Bỏ khỏi test vì trang 365 đã bỏ phần đó: nút GitHub trên thanh đầu trang, link góp ý, bộ lọc và tab mã Rust.
- 3 bài bỏ qua kiểm bản tĩnh và bản chạy không mạng của trang Fragma gốc, repo này không dựng hai bản đó.

Quyết định
- Owner duyệt cài thư viện chỉ để xem thử, chỉ trong `fragma/`, ghim phiên bản, tắt script cài đặt.
- Không merge, tag, deploy khi Owner chưa duyệt.
