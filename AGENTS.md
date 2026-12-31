# 365-ui
1. Think before coding: nói rõ giả định, chưa rõ thì hỏi, có cách đơn giản hơn thì nói.
2. Simplicity first: code tối thiểu đúng yêu cầu, không thêm tính năng/trừu tượng thừa.
3. Surgical changes: chỉ sửa đúng chỗ cần, giữ style cũ, không refactor ngoài phạm vi.
4. Goal-driven: đặt tiêu chí xong kiểm được (test/ảnh live), lặp tới khi đạt.
Trả lời tiếng Việt; không in secret, không push --force, không xoá/ghi DB production khi chưa hỏi Owner.

- Làm UI: chạy `node bin/tim-mau.mjs "<việc người dùng làm>"` trước khi viết, ví dụ "tiếp nhận xe". Thứ tự: mẫu đã duyệt → 365 có sẵn → sửa mẫu 365 → tham chiếu nguồn ngoài → xem mục Ý tưởng (mẫu ghi "Chỉ xem ý tưởng" thì không chép). Luật chuyển đổi, ghi công: `nguon-ui/README.md`.
- Kiểm (= CI): `npx tsc -p tsconfig.json && node bin/ui-lint.mjs && npm test && node --test nguon-ui/tim-mau.test.mjs nguon-ui/nghiep-vu.test.mjs`. Thêm component thì thêm mẫu vào `library/catalog.mjs`. Mỗi thay đổi: tăng `version` + `CHANGELOG.md`, tag `vX.Y.Z` sau khi gộp.
