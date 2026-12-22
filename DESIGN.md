# DESIGN.md — Chuẩn giao diện chung 365 Group (`@365/ui`)

Nguồn chuẩn DUY NHẤT cho phần dùng chung của mọi hệ thống nội bộ 365 (Kho/Cổng, Nhân sự, CRM, Quản Lý Toàn Diện, Cửa hàng 365, Đặt hàng).
Mỗi app có `DESIGN.md` riêng ở gốc repo = link về file này + màu/khác biệt riêng. Lệch nhau thì: **token màu theo DESIGN.md của app, mọi thứ khác theo file này.**
Nội dung khớp code gói tới `v0.23.1` (11/12/2026); lịch sử đổi ở CHANGELOG.md. Phiên bản mỗi app đang ghim: chưa xác minh (xem package.json từng app). Đổi gói → tăng version + tag → PR nâng từng app → sửa file này cùng PR.

## 1. Phong cách chung
- Phần mềm nghiệp vụ nội bộ: **gọn, rõ, đọc nhanh, nhiều dữ liệu**. Không trang trí, không gradient, không emoji, không chữ quảng cáo.
- Một nền tảng: chung khung (sidebar trái + thanh trên + nội dung), chung font Inter, chung cỡ chữ, chung component; mỗi hệ thống chỉ khác **bộ màu** để người dùng biết mình đang ở đâu.
- Màu đặt tên theo VAI TRÒ (`primary`, `nav`, `danger`…), không theo sắc. Component chỉ dùng class ngữ nghĩa (`bg-primary`, `text-fg-muted`, `border-border`).
- Bàn phím + chạm đều dùng được: vùng chạm ≥ 44px, focus thấy rõ, điện thoại có tab dưới và tấm trượt.

## 2. Token (file `tokens.css`, `theme.css`)
### 2.1 Màu — tên biến, giá trị mặc định (= Kho, teal), khi nào dùng
| Biến (`--color-*`) | Mặc định | Dùng cho |
|---|---|---|
| `primary` / `-hover` / `-soft` / `-fg` | `#0d9488` / `#0f766e` / `#f0fdfa` / `#fff` | Nút chính, link, mục menu đang chọn, focus ring / hover / nền dòng chọn, nút mềm, dòng tổng / chữ trên nền primary |
| `canvas` | `#f3f8f8` | Nền app |
| `surface` / `-subtle` / `-muted` | `#fff` / `#f6fafa` / `#eaf2f2` | Thẻ, bảng, hộp thoại / đầu bảng, thanh công cụ / ô khoá, chip trung tính |
| `fg` / `fg-muted` / `fg-subtle` | `#14282b` / `#5b6f72` / `#8fa2a4` | Chữ chính / nhãn, chữ phụ (đạt AA) / CHỈ placeholder, icon mờ — **không dùng cho chữ đọc** |
| `border` / `border-strong` | `#dfe9ea` / `#c5d6d8` | Viền mặc định / viền ô nhập |
| `nav`, `nav-fg`, `nav-muted`, `nav-hover`, `nav-border`, `nav-active` | `#0c2b2f`… | Sidebar (app ghi đè; xem DESIGN.md app) |
| `success` (+`-soft`, `-border`) | `#16a34a` | Đã duyệt, hoàn thành, còn hàng |
| `warning` (+…) | `#d97706` | Chờ, đang xử lý |
| `danger` (+`-hover`, …) | `#dc2626` | Từ chối, xoá, lỗi |
| `info` (+…) | `#0284c7` | Thông tin, đã bán/xuất |
| `accent` (+…) | `#7c3aed` | Nhấn phụ (app thường ghi đè) |
| `export` / `-hover` / `-fg` | `#047857` | Riêng nút "Xuất Excel" |
| `overlay` | `rgb(12 43 47 / 52%)` | Nền mờ sau hộp thoại/ngăn kéo |

Biến cũ (`--primary`, `--bg-surface`, `--sidebar`…) chỉ là bí danh cho CSS cũ — **không thêm chỗ dùng mới**.

### 2.2 Chữ
- Font: **Inter** (`next/font/google`, subsets `latin` + `vietnamese`, biến `--font-inter`). Số trong bảng: `tabular-nums`.
- Cỡ (đã nâng 10/2026): `text-xs` 13px/18.4px · `text-sm` 14.5px/21.6px · thân 15px (`body` app) · ô nhập điện thoại 16px (chống iPhone tự phóng to).
- Tiêu đề trang (`.ui-page-title h1`, `.ui-page-head__title`): chữ thường kiểu câu, **KHÔNG Title Case**. Dòng phụ trong ô bảng: `.cell-sub` (60% cỡ chính, sàn 10px, màu `fg-muted`).
- Độ đậm: 400 thân · 500/600 nhãn, nút, tiêu đề · 700 số liệu lớn. Không 800/900.

### 2.3 Khoảng cách, bo góc, bóng
- Thang 4px (Tailwind `1`=4px): 4 · 8 · 12 · 16 · 24 · 32. Không số lẻ (6, 10, 14…) khi viết mới.
- Bo: `rounded-control` 8px (nút, ô nhập) · `rounded-card` 12px · `rounded-dialog` 16px · `rounded-pill` 999px (chip, badge). Điện thoại `buttons.css` bo nút 12px.
- Bóng: `shadow-card` (rất nhẹ) cho thẻ; `shadow-dialog` chỉ cho lớp nổi. Không bóng đậm.
- Ô form: `--workflow-control-height` 42px (máy tính), 44px (cảm ứng/điện thoại). Form phiếu rộng `--workflow-form-width` 64rem.

### 2.4 Breakpoint & khung
- Tailwind mặc định: `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280.
- < 640: bảng → thẻ, hộp thoại → tấm trượt từ dưới, KPI 1 cột. < 768: thanh tab dưới (`tabbar.css`), nút kiểu iPhone (`buttons.css`). < 1024: sidebar thành ngăn kéo.
- Khung: `.app-shell` = `.app-sidebar` (trái) + `.ui-topbar` + `.app-content`. Lề nội dung 24px (máy tính); app thường giảm 12px ở điện thoại.
- Kiểm ở 1920 / 1440 / 1366, 1024 / 768, 390.

## 3. Component chuẩn (class CSS dùng được ở mọi app, kể cả Blade)
Import theo thứ tự: `tailwindcss` → `theme.css` (hoặc `tokens.css` + token app) → `tabbar.css` → `mobile.css` → `components.css` → `buttons.css` → `patterns.css` → `touch.css`. Mẫu HTML ở đầu mỗi khối trong file CSS; xem `components-demo.html`, `patterns-demo.html`, `demo.html`.

| Loại | Class | React (`import … from "@365/ui"`) | File |
|---|---|---|---|
| Thanh trên | `.ui-topbar`, `__brand __search __actions __btn __badge __menu-only` | `SystemSwitcher` (nút Đổi hệ thống) | components.css, src/system-switcher.tsx |
| Đầu trang | `.ui-page-head` + `__crumbs __main __title __sub __actions` (breadcrumb → tiêu đề → nút; nút chính cuối; mobile ≤ 2 nút, chính trước); bản cũ `.ui-page-title*` | — | patterns.css, components.css |
| Nút | `.ui-btn`, `--primary`, `--danger` | — | patterns.css, buttons.css |
| Thẻ số liệu | `.ui-kpi-grid` (5/3/1 cột) + `.ui-stat` (`--ok --warn --danger --info --accent --secondary`), `__label __value __note __icon __spark` | — | components.css, patterns.css |
| Tab / chip lọc | `.ui-filter-tabs` (+`__count`, `.is-active`/`aria-current`), `.ui-chips` + `.ui-chip` (`aria-pressed`) | `Tabs`, `ToggleGroup` | components.css, patterns.css |
| Form | `.form-field` + `__label __required __control __hint __error` (`aria-invalid`), `.workflow-form*`, `.form-grid-2`, `.ui-field*` | — | theme.css, patterns.css |
| Bảng | `.ui-table-wrap .ui-table .ui-table__sort`; bảng → thẻ: `table[data-cards]` / `table.ui-table-cards` + `td[data-label]`, `data-m="title|status|hide|actions"` | — | mobile.css, patterns.css |
| Hộp thoại | `.app-dialog` (`data-size sm|md|lg|xl`, `__header __title __body __footer __close`), `.ui-dialog`, `.ui-dialog--confirm` | `Dialog`, `ConfirmDialog`, `useConfirm` (`<ConfirmProvider>`) | theme.css, patterns.css |
| Ngăn kéo / tấm trượt | `.ui-drawer` (`--left`, `--bottom`), `.ui-scrim`, `.ui-scroll-lock` | `Drawer` | patterns.css |
| Menu thả / popover | `.ui-menu`, `.ui-popover`, `.ui-tooltip`, `.ui-combobox` | `Tooltip` | patterns.css |
| Breadcrumb / phân trang | `.ui-breadcrumbs`, `.ui-pagination` | `Breadcrumbs`, `Pagination`, `pageList` | patterns.css |
| Trạng thái | `.ui-badge` (`--ok/warn/danger/info/accent/primary/count`), `.ui-dot` (`--pulse`) | `Badge`, `StatusDot` | patterns.css |
| Trống / tải / lỗi | `.ui-state` (`--compact`, `--error`), `.ui-skeleton*`, `.ui-spinner`, `.ui-progress` | `EmptyState`, `Skeleton`, `Spinner` | patterns.css |
| Thông báo | `.ui-toaster .ui-toast`, `.ui-alert` (`--ok/warn/danger/info`), `.ui-callout`, `.ui-banner` | `Toaster`+`toast`, `Alert`, `Callout` | patterns.css |
| Khác | `.ui-switch .ui-check`, `.ui-accordion`, `.ui-steps`, `.ui-timeline`, `.ui-avatar(-group)`, `.ui-lightbox`, `.ui-divider` | `Switch`, `Accordion`, `Steps`, `Timeline`, `Lightbox` | patterns.css |
| Điện thoại | `.app-tabbar` + `__item` `__fab` (tab dưới, < 768), `.ui-bottomnav`, `.m-chip .m-card .m-stats .m-rows .m-largetitle` | — | tabbar.css, mobile.css |
| Web bán hàng | `.shop-btn .shop-card .shop-grid .shop-contact .shop-quote .shop-promises .shop-bottombar` | `ShopProductCard`, `ShopContact`, `ShopQuoteForm`, `ShopPostCard`, `ShopPromises`, `ShopBottomBar` | shop.css, src/shop.tsx |
| Vùng chạm | `.ui-touch-scope`, `.ui-touch`, `.ui-touch-link`; `touch.css` cho `pointer: coarse`; bỏ qua: `data-ui-plain` | — | patterns.css, touch.css |

Tên component tra theo namethatui (bảng trong README). Không tự đặt tên mới cho thứ đã có tên chuẩn.

## 4. Bố cục trang mẫu
- **Danh sách**: `.ui-page-head` (tiêu đề + nút Thêm/Xuất Excel) → chip/tab lọc + ô tìm → bảng (đầu cột dính, cuộn ngang trong khung) → phân trang. < 640 bảng thành thẻ.
- **Tổng quan/Dashboard**: đầu trang → `.ui-kpi-grid` (≤ 5 thẻ, thẻ phụ `--secondary` ẩn ở điện thoại) → các khối bảng/biểu đồ trong thẻ trắng.
- **Chi tiết**: breadcrumb → tiêu đề + trạng thái (badge) + nút hành động → các khối thẻ (thông tin, dòng hàng, lịch sử/timeline). Bản ghi liên kết hiện tên + mã + trạng thái, bấm mở bản ghi nguồn.
- **Form/Phiếu**: `.workflow-form` rộng 64rem, nhóm trường trong thẻ, nút Huỷ/Lưu cuối form; điện thoại thanh nút dính đáy (trên tab dưới).
- **Xem nhanh**: ngăn kéo phải (máy tính) / tấm trượt dưới (điện thoại) thay vì rời trang.

## 4a. Thang chữ (0.20.0, bắt buộc, ui-lint chặn)
Thân/bảng/nút 14 · phụ 13 · nhãn tối thiểu 12 · mục 16/600 · tiêu đề trang 20/600 · số KPI 24/600. Đậm tối đa 600 (kể cả b/strong). Bo 12. Hàng bảng 44.

## 4b. Mẫu trang chuẩn (0.19.0) — mọi trang danh sách cùng MỘT bộ
Thứ tự: `StickyPageHeader` (`.kit-page-header[data-sticky]`: Quay về trên tiêu đề, h1, mô tả 1 câu, chú thích `.kit-note` dòng riêng, nút phải; dính dưới thanh trên) → `FilterBar` (`.kit-filterbar`) → `KitTabs` (`.kit-tabs/.kit-tab`, chọn = gạch 2px + nền nhạt + chữ 600) → `TableToolbar` (`.kit-table-toolbar`, HÀNG RIÊNG trên bảng, căn phải; cấm đặt nút đè lên viền/đầu bảng) → bảng `.kit-table-wrap` (cột thao tác `.kit-actions-cell`, nút `data-size="sm"` trong `.kit-row-actions`, link phụ `.kit-link[data-tone=muted]`) → `KitEmpty`.
Nút: `.kit-btn` / `<Button variant size icon>`, 4 biến thể primary/secondary/ghost/danger, cỡ sm 32 · md 40 (44 khi chạm), KHÔNG xuống dòng; chữ nút ngắn (≤ 3 từ, không ngoặc). Link chữ: `.kit-link` / `<TextLink>`.
z-index chỉ qua biến: `--z-table-head 20 · --z-page-head 25 · --z-appbar 35 · --z-dropdown 50 · --z-modal 60 · --z-toast 70`.
Cổng: thẻ hệ thống `.kit-system-card` trong `.kit-system-grid` (màu riêng qua `--sys-c`).
Cổng CI: `node node_modules/@365/ui/bin/ui-lint.mjs` (cấm `text-[Npx]`, màu hex/rgb cứng, `font-bold` ngoài `allowBold`, `<button>/<a>` tự tô `bg-*`); lỗi cũ vào `.ui-lint-baseline.json` bằng `--update`, chỉ chặn lỗi mới. Tham khảo mẫu: README mục "Bản tham khảo thiết kế".

## 4c. Điều khiển dữ liệu (0.22.0) — thay `<select>`/`<input type=date>`/bảng tự chế
- Chọn trong danh sách > 7 mục (hàng, khách, NCC, nhân viên, kho): `SearchSelect` (`.kit-combobox`). Ít mục: `<select class="kit-input">`.
- Ngày: `DateInput` (`.kit-date`), luôn dd/mm/yyyy, giá trị ISO; ngày "hôm nay" dùng `todayVN()`, hiển thị `formatDateVN()`.
- Bộ lọc nhiều trường: `FilterBar` 2 tầng — tầng 1 tìm + ≤ 3 lọc hay dùng, còn lại vào `advanced` ("Lọc thêm" + số lọc đang bật).
- Bảng danh sách: `DataTable` (hàng 44, chữ 14, số căn phải tabular-nums, sắp xếp bằng nút đầu cột, < 640 thành thẻ). Tab: `KitTabs` gạch chân, không chip.
- CSS ô nhập/ô chọn/ô ngày tách riêng `form-controls.css` (0.23.0): app không nạp kit.css vẫn `@import "@365/ui/form-controls.css"`. Không giữ bản SearchSelect/ô ngày riêng trong app.
- Mẫu: `docs/data-controls.html`.

## 5. Quy tắc UX
### 5.1 Định dạng dữ liệu — 12 quy tắc + chuẩn định dạng của Sếp (bắt buộc mọi hệ thống)
Nguồn: "Bộ quy tắc liên kết và vận hành toàn hệ thống" (Sếp, 28/11/2026).
**12 quy tắc liên kết & vận hành** (ảnh hưởng trực tiếp tới giao diện):
1. **Một nguồn dữ liệu chuẩn** — mỗi loại dữ liệu chỉ tạo/sửa ở 1 nơi (CRM: khách hàng/NPP/đại lý; HRM: nhân viên; Quản lý công việc: công việc).
2. **Liên kết xuyên phân hệ** — liên kết bằng ID/mã ổn định, không bằng tên; bấm liên kết mở đúng bản ghi nguồn nếu có quyền.
3. **Kế thừa có kiểm soát** — dữ liệu đã có thì tự hiện, không bắt nhập lại; ghi rõ nguồn/thời điểm; muốn sửa thì dẫn về nơi có thẩm quyền.
4. **Đồng bộ có quy tắc** — rõ một/hai chiều; hiện trạng thái Chờ đồng bộ / Thành công / Thất bại, có thử lại + nhật ký.
5. **Liên kết không phụ thuộc cứng** — bản ghi liên kết bị huỷ/mất quyền vẫn giữ lịch sử; không xoá dây chuyền; cảnh báo khi thao tác ảnh hưởng liên kết.
6. **Vòng đời rõ** — mỗi nghiệp vụ có trạng thái, người chịu trách nhiệm, bước tiếp, điều kiện chuyển bước; chỉ người có quyền mới duyệt/nghiệm thu/đóng.
7. **Tách loại trạng thái** — trạng thái hồ sơ / duyệt / thực hiện / đồng bộ / nghiệm thu là các cột/badge riêng, tên thống nhất toàn hệ thống.
8. **Chống trùng & ghi đè** — cảnh báo nghi trùng, hiện bản ghi để đối chiếu; không tự gộp/xoá/ghi đè khi chưa xác nhận.
9. **Lưu vết** — người, thời điểm, giá trị trước/sau, lý do cho thao tác quan trọng; người dùng thường không xoá được dấu vết.
10. **Phân quyền xuyên phân hệ** — chỉ hiện thao tác người dùng có quyền; có liên kết không có nghĩa là được xem cả phân hệ kia.
11. **Báo cáo tập trung** — mỗi chỉ tiêu 1 định nghĩa, không cộng trùng; số tổng bấm truy ngược được bản ghi nguồn.
12. **Bảo toàn khi thay đổi** — đổi người phụ trách/cơ cấu giữ lịch sử; danh mục đã dùng thì **Ngưng hoạt động**, không xoá.

**Chuẩn định dạng** (dùng hàm chung trong `src/lib/format*.ts` của app, KHÔNG viết hàm riêng từng màn hình; áp dụng cả bảng, form, bộ lọc, biểu đồ, thông báo, Excel/PDF xuất ra):
| Loại | Chuẩn | Ví dụ |
|---|---|---|
| Số | `#.##0`, chấm ngăn nghìn, phẩy thập phân, tối đa 2 số lẻ; lưu số thô, không lưu chuỗi K/M/B | 15.500 · 1.250.000,5 |
| Rút gọn | K=1.000, M=1.000.000, B=1.000.000.000; tối đa 2 số lẻ, bỏ 0 thừa; có nút đổi Rút gọn ↔ Chi tiết (không đổi dữ liệu) | 15,5K · 1,25M · 1B |
| Ngày | `dd/mm/yyyy` | 28/11/2026 |
| Giờ | `hh:mm` 24 giờ, múi **Asia/Ho_Chi_Minh (UTC+07:00)**, không lấy múi giờ máy người dùng | 09:05 · 23:10 |
| Khoảng thời gian | hiện đủ ngày bắt đầu và kết thúc nếu qua ngày | 28/11/2026 22:00 – 29/11/2026 02:00 |
| SĐT | lưu chuỗi (giữ số 0, mã quốc gia); hiện `XXXX XXX XXX`; số không đủ 10 chữ số giữ nguyên | 0901 234 567 |
| Tên KH, địa chỉ, tỉnh/thành | Title Case từng từ; giữ thương hiệu/viết tắt đã khai báo | Nguyễn Văn An · Hà Nội |
| Văn bản nhiều dòng | viết hoa đầu câu và sau `. ! ?`, giữ xuống dòng; không viết hoa toàn bộ, không đổi mã/email/tên đăng nhập; chỉ cắt khoảng trắng đầu/cuối | |

Hiển thị liên kết: tên + mã + trạng thái; có nút mở hồ sơ nguồn (chỉ khi có quyền); ghi rõ đâu là nguồn, đâu là dữ liệu tham chiếu; liên kết hết hiệu lực thì hiện trạng thái + hướng xử lý. **Không có nút chỉ để trang trí.**

### 5.2 Trạng thái màn hình
- Rỗng: `.ui-state` / `EmptyState` (icon + 1 câu + nút hành động nếu có). Không để khung trắng trống.
- Đang tải: `.ui-skeleton` cho danh sách/bảng, `.ui-spinner` cho nút/khối nhỏ.
- Lỗi: `.ui-state--error` hoặc `.ui-alert--danger`, nói rõ làm gì tiếp; lỗi ô nhập dùng `.form-field__error` + `aria-invalid`.
- Đã lưu/thất bại sau thao tác: `toast`. Thao tác không hoàn tác (xoá, huỷ): `useConfirm` / `.ui-dialog--confirm`, có ô lý do khi nghiệp vụ cần.

### 5.3 A11y & mobile
- Tương phản chữ ≥ 4.5:1 (`fg-subtle` không dùng cho chữ). `:focus-visible` thấy rõ (base.css). Tôn trọng reduced-motion.
- Bấm được → `<button>`/`<a>`; ô nhập có `<label>`; ảnh có `alt`; 1 `h1`/trang. Ô bắt buộc có `*` đỏ (`.form-field__required`).
- Vùng chạm ≥ 44×44 (touch.css, buttons.css). Lớp nổi ≥ `z-50`, lớp phủ menu điện thoại che cả thanh tab. Nút nổi đặt `bottom: calc(var(--tabbar-h) + 1rem)`.
- Không cuộn ngang trang ở 390; bảng rộng cuộn trong khung của nó, đầu cột dính.

## 6. Cấm / không nên
- Không dùng màu Tailwind thô (`bg-blue-600`, `text-slate-500`) hay mã hex tuỳ ý (`text-[#2563EB]`) trong component — chỉ token ngữ nghĩa (Kho có `pnpm check:colors` chặn).
- Không tự chế mã màu ngoài bảng token của app; đổi màu = đổi token (migration nếu là `systems.accent_color`).
- Không Title Case cho tiêu đề trang/nút; không viết hoa toàn bộ.
- Không dùng `fg-subtle` cho chữ đọc; không placeholder thay nhãn.
- Không thêm biến CSS cũ (`--primary`, `--sidebar`…) ở chỗ mới.
- Không tự viết hàm định dạng số/ngày/SĐT trong component.
- Không sửa gói rồi để app ghim commit cũ mà không ghi lại; ghi tag đã ghim trong PR nâng của app.
- Không xoá danh mục đã phát sinh dữ liệu — chuyển Ngưng hoạt động.

## 7. Quy trình kiểm (mọi PR UI)
1. Trước khi viết: đọc DESIGN.md của app + file này; gọi skill `ui-ux-pro-max` và `frontend-design`; Next.js thêm `vercel-react-best-practices`.
2. Viết bằng token + class/component có sẵn ở trên; thiếu thì thêm vào gói (tăng version) thay vì chế riêng một app.
3. Kiểm: chụp ảnh TOÀN TRANG live/local ở **1920, 1440, 390** (thêm 768/1024 khi có bảng/form), bấm thử nút/hộp thoại/tấm trượt; chạy `design-review`; tham khảo `~/.claude/hooks/ui-cong-kiem.mjs` và sổ lỗi `~/.claude/ui-loi-lap.md`.
4. PR ghi `Skill thiết kế: …` + ảnh 1920 và 390.
