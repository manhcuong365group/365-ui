# Kế hoạch: trang thư viện mẫu 365 (22/12/2026)

Mục tiêu: một trang chạy trên máy để Owner và nhân viên tìm mẫu, xem component thật, chép mã. Phạm vi Owner đã chốt: Nội bộ + Web bán hàng.

## Quyết định
- Nguồn dữ liệu DUY NHẤT: `library/catalog.mjs`. Mỗi mẫu có đoạn mã React; trang biên dịch đúng đoạn đó để xem thử, nên bản xem và bản chép không lệch nhau.
- HTML/Blade: tự sinh từ component thật (`renderToStaticMarkup`). Lớp nổi (hộp thoại, menu mở…) không sinh được thì viết tay, test chặn class không có trong CSS.
- Không thêm thư viện: dựng bằng TypeScript + React + lucide mà CI đã cài (`library/build.mjs`). Repo không có lockfile nên không dùng `npm ci`.
- Xem thử trong iframe để điểm gãy 1366/390 đúng thật; chỉ nạp CSS mà mẫu đó khai báo.
- Web bán hàng: `src/shop.tsx` + `shop.css` (file mới, app không import thì không ảnh hưởng). Hỏi đáp và breadcrumb dùng lại `Accordion`, `Breadcrumbs`.
- `SystemSwitcher` dùng lớp Tailwind; trang này không có Tailwind nên có `library/tailwind-mini.css`, test bắt khi thiếu lớp.

## Các bước và cách kiểm
1. `shop.tsx`, `shop.css` → tsc, ui-lint.
2. `catalog.mjs`, `build.mjs` → `npm test`: đủ component export, mã nào cũng qua kiểm kiểu và vẽ được, class có thật.
3. Trang (`library/app.tsx`) → trình duyệt thật 1366 và 390: tìm, lọc, đổi cỡ, đổi màu, 3 nút chép, không tràn, không lỗi console.
4. Dán mã React của ít nhất 3 mẫu vào trang trống, dựng được.
5. PR, CI xanh. Không merge, không tag, không deploy.
