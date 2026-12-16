# Thay tab tự viết bằng `KitTabs` (từ @365/ui 0.25.1)

Quét `origin/main` ngày 16/12/2026 (`git grep` role="tablist"/"tab", `ui-tabs`, `kit-tabs`, `ui-filter-tabs`). Mỗi hệ thống 1 PR, chỉ đổi phần Tabs.

## Đã xong
- nhan-su-365: toàn bộ đã `KitTabs` (company-frame-editor, headcount-tabs, improvement-board, org-views, profile-tabs, link-tabs, status-tabs).
- management-365: `calendar/cal-tabs`, `kpi/danh-gia-nvkd` (qua `components/ui/link-tabs.tsx`).

## Lô đầu (PR này): management-365 `features/reports/ui/reports-page.tsx` Tabs → `LinkTabs`

## Còn lại (theo thứ tự rủi ro tăng dần)
**management-365** (đã 0.25.1, có sẵn `LinkTabs`; thay `<nav class="ui-tabs">` → `LinkTabs`; `ui-filter-tabs` là bộ lọc, đổi kiểu → hỏi Owner)
- `ui-tabs`: features/projects/ui/project-board.tsx:31 · plans/ui/plan-board.tsx:84 · overview/ui/overview-page.tsx:72 · work/ui/work-board.tsx:65 · work/ui/dept-work.tsx:38 · conversations/ui/inbox.tsx:26 · settings/ui/settings-page.tsx:115 (có tab "sắp có" → `disabled`) · kpi/ui/kpi-page.tsx:31 (đụng chỉ tiêu tiền, đặt cuối)
- `ui-filter-tabs`: work-board.tsx:47 · settings-page.tsx:26 · app/(app)/crm/{bao-gia/page.tsx:36, bao-gia/[id]/page.tsx:100, hop-dong/page.tsx:60, page.tsx:136, san-pham/page.tsx:60} · leads/phat-trien-dai-ly/page.tsx:141 · workspace/page.tsx:201

**cua-hang-365** (đã dùng class `kit-tab` tự viết, thiếu bàn phím/roving; thay bằng KitTabs)
- tab-nav.tsx:24 (+ tab-scroll.tsx, KitTabs đã tự cuộn → xoá sau) · catalogs/ui/catalog-tabs.tsx:13 · settings/ui/settings-page.tsx:80 · inventory/ui/{issue-form.tsx:373, receipt-form.tsx:441 (2 tab `disabled`), settle-form.tsx:124 (chỉ mobile)} · app/(app)/business/orders/line-picker-modal.tsx:89 (đơn hàng, đặt cuối) · crm/sources/lead-form.tsx:216

**crm-365** (đang @365/ui **0.23.1** → nâng 0.25.1 trước; dùng `ui-tabs` + `scroll-tabs` riêng)
- app/(app)/khach-hang/page.tsx:25 (có `count`) · components/crm/he-thong-kh-page.tsx:36 (+ hàng pill :31 là chọn hệ, không phải tab) · components/shared/scroll-tabs.tsx (dùng ở khach-hang/[id]; thay bằng KitTabs rồi xoá file + `.scroll-tabs` globals.css:834) · components/crm/lead-detail.tsx:63 (nút tự làm → KitTabs không `href`)

**kho-bao-hanh-365** (có `components/shared/tabs.tsx` tự viết)
- app/(dashboard)/bao-cao/nhac-viec/page.tsx:169 (`ui-filter-tabs` + count) · `components/shared/tabs.tsx` (thay dần mọi nơi dùng) — cần soát thêm nơi gọi `Tabs`.

## Lưu ý
- `linkAs={Link}` là hàm: server component phải bọc client (xem `LinkTabs`).
- Chưa tìm thấy chỗ nào cần `panelId`; tab kiểu nút dùng `onSelect`.
- Khi mọi app chuyển xong mới bỏ `.ui-tabs`/`.ui-filter-tabs`/`Tabs` (nav.tsx) khỏi kit.
