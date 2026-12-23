# Tiến độ thư viện giao diện 365

Mục tiêu: trang thư viện trên nền Fragma, đủ mẫu 365 theo kiểu đã duyệt, xem thử được 11 bộ mở, tìm được bằng tên tiếng Việt, có bản Blade và PHP/HTML cho mẫu web.

Đã xong
- A. 11 bộ nguồn trên bộ lọc, 2.361/2.401 mẫu tham chiếu xem thử được.
- B. 48 mẫu 365 làm lại, thay hết 50 mẫu cũ trên trang.
- C. Từ điển 125 tên giao diện tiếng Việt, tìm được trên trang và trong `tim-mau`.
- D. 11 mẫu web có bản Laravel Blade và HTML, nhánh `feat/blade-html-20261222`.
- E. Sửa trang kho theo góp ý và 20 mẫu cả trang, nhánh `feat/trang-mau-365-20261223` (0.32.0).

Còn lại
- Owner xem PR của phần E rồi mới gộp.
- F. Mục "Ý tưởng": đủ mẫu công khai của themes.sapo.vn và themes.haravan.com, cùng khoảng 100 mẫu theo chủ đề. Chỉ giữ tên, link và nhận xét trong repo, ảnh để ngoài git ở `D:/09_Scratch/kho-y-tuong`. Làm ở PR sau.

Test gốc của Fragma (66 bài chạy, 3 bỏ qua)
- Bỏ khỏi test vì trang 365 đã bỏ phần đó: nút GitHub trên thanh đầu trang, link góp ý, bộ lọc và tab mã Rust.
- Bài về thứ tự mẫu đổi theo yêu cầu 23/12: thứ tự giữ nguyên khi tải lại, trước đây xáo lại mỗi lần.
- 3 bài bỏ qua kiểm bản tĩnh và bản chạy không mạng của trang Fragma gốc, repo này không dựng hai bản đó.

Quyết định
- Owner duyệt cài thư viện chỉ để xem thử, chỉ trong `fragma/`, ghim phiên bản, tắt script cài đặt.
- Không merge, tag, deploy khi Owner chưa duyệt.
- Trang bán hàng chỉ gọi hotline và nhắn Zalo, không form đặt lịch (Owner 23/12/2026).
- Sapo, Haravan, Nasani chỉ xem để học cách sắp xếp khối, không chép HTML, CSS, ảnh, chữ hay biểu tượng.
