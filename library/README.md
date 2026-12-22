# Thư viện giao diện 365

Trang xem và chép mẫu của bộ `@365/ui`, chạy trên máy.

```bash
npm install --no-save --no-package-lock typescript@5 @types/react@19 @types/react-dom@19 react@19 react-dom@19 lucide-react@latest
npm run thu-vien      # dựng rồi mở http://localhost:3650 (đổi cổng: PORT=4000)
npm test              # kiểm danh mục, kiểu, class, hotline
```

## Thêm mẫu
Thêm một mục vào `MAU` trong `catalog.mjs`, không sửa file nào khác. Đầu file ghi rõ từng trường. Chạy lại `npm run thu-vien` để thấy.
Thêm component mới vào `src/index.ts` mà chưa có mẫu thì `npm test` báo tên component còn thiếu.

## Cách hoạt động
- Xem thử biên dịch đúng đoạn `code` sẽ được chép, vẽ bằng component thật trong `src/`, chỉ nạp CSS mà mẫu khai báo.
- HTML/Blade tự sinh từ component. Mẫu có lớp nổi (hộp thoại, menu mở) dùng `html` viết tay. Chưa có component `x-ui.*` cho Blade.
- Màu và hotline nằm trong `MAU_SAC`, kèm nguồn. Chỗ ghi "chưa xác nhận" cần Owner chốt.
- Thư mục này không nằm trong gói cài về các app (`files` trong package.json).
