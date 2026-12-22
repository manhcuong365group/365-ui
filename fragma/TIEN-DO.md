# Tiến độ thư viện giao diện 365 (nhánh `feat/nen-fragma-20261222`)

Mục tiêu: trang thư viện trên nền Fragma, đủ mẫu 365 theo kiểu đã duyệt, xem thử được 11 bộ mở, tìm được bằng tên tiếng Việt, có bản Blade và PHP/HTML cho mẫu web.

Đã xong
- A. 11 bộ nguồn trên bộ lọc, 2.361/2.401 mẫu tham chiếu xem thử được.
- B. 48 mẫu 365 làm lại, thay hết 50 mẫu cũ trên trang.
- C. Từ điển 125 tên giao diện tiếng Việt, tìm được trên trang và trong `tim-mau`.

Còn lại
- D. Bản Laravel Blade và PHP/HTML cho mẫu web, bộ lọc Công nghệ (PR riêng).
- Test gốc của Fragma: 9 hỏng, 3 bỏ qua, cần xử lý từng cái kèm lý do.
- PR vào `feat/thu-vien-mau`.

Quyết định
- Owner duyệt cài thư viện chỉ để xem thử, chỉ trong `fragma/`, ghim phiên bản, tắt script cài đặt.
- Không merge, tag, deploy khi Owner chưa duyệt.
