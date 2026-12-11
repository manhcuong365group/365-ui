# AGENTS.md — @365/ui

- **Làm UI đọc `DESIGN.md` trước** — chuẩn giao diện chung mọi hệ thống 365. Đổi gói: sửa DESIGN.md cùng PR, tăng version + tag, rồi PR nâng từng app.
- Gói chỉ có CSS + component React (`src/`, export ở `src/index.ts`); không có build. Mỗi thay đổi: tăng `version` trong package.json + mục mới đầu `CHANGELOG.md` + tag `vX.Y.Z` sau khi gộp. Cách dùng từng file CSS/component: `README.md`; demo: `*-demo.html`, `docs/*.html`.
- Kiểm cục bộ = CI (`.github/workflows/ci.yml`): `npx tsc -p tsconfig.json` và `node bin/ui-lint.mjs` (cấu hình `ui-lint.config.json`; thang chữ, màu thô bị chặn). Không `npm install` trong repo (CI cài công cụ với `--no-save`).
- `docs/superpowers/` là spec/plan cũ 27/10/2026 (lịch sử, không phải chuẩn hiện hành).
