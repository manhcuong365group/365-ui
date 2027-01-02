# Nhóm "Mẫu app và dashboard" Implementation Plan

**Goal:** Tìm màn quản trị, dashboard ra đúng mẫu ngay trong kho, không phải lên mạng.
**Architecture:** Thêm danh sách `app` vào `nguon-ui/mau-that.json`, cùng trường với màn thật nhưng `anh` rỗng (chỉ link và ghi chú). Từ điển `nghiep-vu.mjs` thêm hai việc còn thiếu: xem tổng quan, đánh giá KPI nhân viên. Lệnh và trang kho dùng lại cách lọc, thẻ đang có.
**Tech Stack:** Node, React, `node --test`, Playwright có sẵn. Không thêm thư viện.
**Spec:** mục 1500, UX-02 trong bộ chuẩn 2027. Thực hiện ngay trong phiên (Native).

## Global Constraints
- Không chép mã, ảnh, logo của gsheets.vn. Không đụng PR 46. Không gắn cứng ba câu tìm.
- Mỗi mẫu đủ: URL, ngày kiểm, giấy phép đọc tại nguồn, dự án hợp, học gì, tránh gì.

## Review Focus
- Nói kiểu khác ("màn hình chính của gara", "chấm điểm thợ"): vẫn ra đúng việc.
- Câu cũ có chữ "nhân viên", "kho": việc đứng đầu không đổi.
- Câu không liên quan: nhóm mới cũng phải rỗng.
- `--du-an`: nhóm mới lọc theo dự án.
- Thẻ không có ảnh ở 390: không tràn ngang, nút cao từ 44.

### Task 1: Dữ liệu, tìm, lệnh in
Files: `nguon-ui/mau-that.json`, `nguon-ui/nghiep-vu.mjs`, `bin/tim-mau.mjs`, test `nguon-ui/nghiep-vu.test.mjs`.
Produces: `tim(cau).app` (mảng đã xếp hạng); khối in "MẪU APP VÀ DASHBOARD".
- [ ] Thêm ba câu vào `CAU`, test top 3 cho cả mẫu 365 và nhóm mới, test đủ trường và đủ 5 nguồn; chạy thấy FAIL
- [ ] Thêm dữ liệu, hai việc, khối in; chạy thấy PASS

### Task 2: Trang kho
Files: `fragma/src/365/MauThat.tsx`, test `fragma/tests/mau-that.spec.ts`.
- [ ] Thêm phần "App và dashboard" vào test hiện có, chạy thấy FAIL
- [ ] Thêm tab dùng lại `TheMau`, chạy thấy PASS

### Task 3: Bài mới 02/01/2027
Màn thật "KPI nhân viên" của Frappe HR, ảnh ở `KHO_MAU_UI`, không vào repo.

### Task 4: version 0.40.0, CHANGELOG, README; CI, /code-review, gộp, cập nhật 3650, xem ở 1920, 768, 390.
