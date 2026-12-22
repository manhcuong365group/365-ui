# 365-ui
1. Think before coding: nói rõ giả định, chưa rõ thì hỏi, có cách đơn giản hơn thì nói.
2. Simplicity first: code tối thiểu đúng yêu cầu, không thêm tính năng/trừu tượng thừa.
3. Surgical changes: chỉ sửa đúng chỗ cần, giữ style cũ, không refactor ngoài phạm vi.
4. Goal-driven: đặt tiêu chí xong kiểm được (test/ảnh live), lặp tới khi đạt.
Trả lời tiếng Việt; không in secret, không push --force, không xoá/ghi DB production khi chưa hỏi Owner.

- Kiểm (= CI): `npx tsc -p tsconfig.json && node bin/ui-lint.mjs && npm test`. Thêm component thì thêm mẫu vào `library/catalog.mjs`. Mỗi thay đổi: tăng `version` + `CHANGELOG.md`, tag `vX.Y.Z` sau khi gộp.
