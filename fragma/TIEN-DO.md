# Tiến độ thư viện giao diện 365

Mục tiêu: trang thư viện trên nền Fragma, đủ mẫu 365 theo kiểu đã duyệt, xem thử được 11 bộ mở, tìm được bằng tên tiếng Việt, có bản Blade và PHP/HTML cho mẫu web.

Đã xong
- A. 11 bộ nguồn trên bộ lọc, 2.361/2.401 mẫu tham chiếu xem thử được.
- B. 48 mẫu 365 làm lại, thay hết 50 mẫu cũ trên trang.
- C. Từ điển 125 tên giao diện tiếng Việt, tìm được trên trang và trong `tim-mau`.
- D. 11 mẫu web có bản Laravel Blade và HTML, nhánh `feat/blade-html-20261222`.
- E. Sửa trang kho theo góp ý và 20 mẫu cả trang, nhánh `feat/trang-mau-365-20261223` (0.32.0).

- F. Mục "Ý tưởng", nhánh `feat/y-tuong-20261223` (0.33.0): 1.019 mẫu, 1.008 có ảnh, 133 mẫu "Nên xem", 15 đề xuất dựng.
- G. Bộ Tết Đinh Mùi: 12 mẫu (0.36.0, PR 56) và đợt hai 6 hiệu ứng, 6 mẫu khối, nhánh `feat/tet-dot-2-20261228` (0.37.0).

Còn lại
- Owner xem đợt hai của bộ Tết rồi mới gộp.
- Owner xem PR của phần E rồi PR của phần F, sau đó mới gộp.
- Owner chọn trong 15 đề xuất dựng. Chưa dựng mẫu nào.

Số liệu mục Ý tưởng (23/12/2026)
- Sapo: 450 mẫu, 447 có ảnh. Haravan: 420 mẫu, bỏ Pixel Company vì trang giới thiệu trả 404, còn 419, 411 có ảnh. 11 mẫu không ảnh (demo không mở xong bằng trình duyệt, hoặc ảnh trắng hay dính hộp mời) vẫn có link.
- Mã mở: 150 mẫu MIT, có 18 mẫu quản trị thêm sau: CoreUI 5, Filament 6, React Admin 4, Refine 3.
- Không lấy được: Flowbite Admin (trang demo chặn truy cập tự động), demo Filament và demo cửa hàng React Admin (phải đăng nhập), demo CRM React Admin và demo chạy thật của Refine (robots.txt cấm). Thay bằng trang hướng dẫn công khai của cùng kho.
- Bỏ vì không phải MIT hoặc bản trả phí: thành phần PRO của CoreUI, mẫu Enterprise của Refine (CRM, HR, nhiều công ty), React Admin Helpdesk (không có giấy phép).

Test gốc của Fragma (66 bài chạy, 3 bỏ qua)
- Bỏ khỏi test vì trang 365 đã bỏ phần đó: nút GitHub trên thanh đầu trang, link góp ý, bộ lọc và tab mã Rust.
- Bài về thứ tự mẫu đổi theo yêu cầu 23/12: thứ tự giữ nguyên khi tải lại, trước đây xáo lại mỗi lần.
- 3 bài bỏ qua kiểm bản tĩnh và bản chạy không mạng của trang Fragma gốc, repo này không dựng hai bản đó.

Quyết định
- Owner duyệt cài thư viện chỉ để xem thử, chỉ trong `fragma/`, ghim phiên bản, tắt script cài đặt.
- Không merge, tag, deploy khi Owner chưa duyệt.
- Trang bán hàng chỉ gọi hotline và nhắn Zalo, không form đặt lịch (Owner 23/12/2026).
- Sapo, Haravan, Nasani chỉ xem để học cách sắp xếp khối, không chép HTML, CSS, ảnh, chữ hay biểu tượng.
