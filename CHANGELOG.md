# Changelog

## 0.40.0 — nhóm "Mẫu app và dashboard", tìm màn tổng quan ngay trong kho
- Không đổi component. Thêm nhóm "App và dashboard" (lệnh `tim-mau` và mục Mẫu thật của trang kho): 8 mẫu từ gsheets.vn, Tabler, Tremor, Shadcn Admin, TailAdmin. Chỉ link và ghi chú: ngày kiểm, giấy phép đọc tại nguồn, hợp dự án nào, học gì, tránh gì. Không lưu ảnh, không chép mã.
- `tim-mau` nhận thêm hai việc: "Xem tổng quan" (tổng quan, dashboard, màn quản trị, màn hình chính…) và "Đánh giá, KPI nhân viên". "tổng quan cửa hàng sửa xe" trước đây ra phiếu tiếp nhận xe, nay ra Trang tổng quan của 365 và mẫu tiệm sửa xe. Bài kiểm có 23 câu theo nghiệp vụ.
- Màn thật mới 02/01/2027: bảng điểm KPI từng nhân viên của Frappe HR.

## 0.39.1 — menu ba chấm không bị khuất trên điện thoại thấp
- `RowActionsMenu`: khi cả trên và dưới nút đều không đủ chỗ, menu dời vào trong màn thay vì tràn ra ngoài (trước đây mục cuối bị khuất). Chiều cao tối đa tính theo phần màn nhìn thấy thật (`dvh`). Phím mũi tên cuộn tới mục đang chọn.

## 0.39.0 — tìm mẫu theo việc người dùng làm
- Không đổi component. `tim-mau "tiếp nhận xe"` trước đây ra "Banner xe đón Tết", nay ra form phiếu, màn thật của phần mềm gara và mẫu đã duyệt đứng đầu. 20 câu tìm theo nghiệp vụ chạy trong test.
- Câu không có mẫu hợp thì trả lời "không có", không vớt theo một chữ trùng nhau. Thêm `--du-an`.
- `nguon-ui/mau-that.json`: 72 màn thật của phần mềm và web khác, mỗi mẫu có dự án, loại trang, nghiệp vụ, lý do hợp, điểm cần tránh, link, ngày kiểm, giấy phép, dùng lại mã được không; 6 luồng; 16 nguồn chỉ lưu link.
- Trang kho có mục "Mẫu thật": lọc theo các trường trên, hồ sơ từng dự án, luồng, Đã duyệt, Bị từ chối.
- Ảnh và sổ duyệt là dữ liệu nội bộ, nằm ở thư mục `KHO_MAU_UI` trên máy, không vào repo và gói cài. Không có thư mục đó thì lệnh và trang vẫn chạy.

## 0.38.0 — ô số điện thoại báo lỗi ngay tại ô
- `ShopQuoteForm`, mẫu 365 "Form nhận báo giá" (React) và bản Blade/HTML (`365-web.js`): báo lỗi khi rời ô, không báo lúc đang gõ dở; sửa đúng là hết lỗi ngay; chữ đã gõ giữ nguyên.
- Câu lỗi mới nói cách sửa: "Nhập 10 số bắt đầu bằng 0, hoặc +84 và 9 số.". Luật số hợp lệ không đổi.
- Bấm thẳng nút gửi hoặc ô chọn "Bạn cần làm gì?" khi đang ở ô số không mất cú bấm vì câu lỗi đẩy bố cục.
- Web dùng bản Blade/HTML: chép lại `365-web.js`.

## 0.37.0 — bộ Tết đợt hai: 6 hiệu ứng, 6 mẫu khối
- Không đổi component và gói cài. Chủ đề Tết trong trang kho có 24 mẫu, 12 mẫu mới đứng trước. Mỗi mẫu có React, Laravel Blade và HTML.
- 6 hiệu ứng SVG và CSS, không dùng GIF, không thêm thư viện: hoa rơi theo gió, pháo hoa giao thừa, đèn lồng hai góc trang, dê Đinh Mùi cử động, xu vàng và lì xì rơi khi bấm nút, ánh vàng chạy viền nút và thẻ.
- Mỗi hiệu ứng dưới 30 KB (mã, CSS, SVG, chưa nén), chỉ chuyển động bằng transform và opacity, có nút tắt và nhớ lựa chọn, dừng khi ẩn tab hoặc cuộn khỏi màn hình, theo cài đặt giảm chuyển động của máy, không chặn bấm. Test kiểm các điều này.
- 6 mẫu khối: trang ưu đãi phụ kiện xe, thanh ưu đãi có đếm ngược, combo chăm xe về quê, lịch làm việc theo chi nhánh, hộp chào góc trang (khách bấm mới mở), khung ảnh. Giá, ưu đãi, giờ làm ghi rõ là mẫu.
- 14 hình mới vẽ bằng `fragma/scripts/tet-ve.mjs`. `tim-mau` tìm được "pháo hoa", "đèn lồng", "lịch làm việc tết", "khung ảnh tết".

## 0.36.0 — bộ Tết Đinh Mùi 2027, 6 mẫu web đậm nét hơn
- Không đổi component và gói cài. Trang kho có chủ đề "Tết" đứng trước "Giáng sinh" và nút "Tết Đinh Mùi" ở đầu trang; 12 mẫu Tết đứng đầu lưới.
- 12 mẫu, mỗi mẫu có React, Laravel Blade và HTML: đầu trang, banner xe, dải lịch nghỉ, đếm ngược, thẻ sản phẩm, bảng gói, lì xì bấm mở, menu đáy, nút gọi và Zalo, hình nền mai/đào, thiệp chúc, chân trang. Giá, quà, lịch nghỉ ghi rõ là mẫu.
- Hình vẽ bằng mã (`fragma/scripts/tet-ve.mjs` ra `fragma/public/tet`): hoa mai, hoa đào, đèn lồng, bánh chưng, bao lì xì, dây pháo giấy, dê kiểu tranh Đông Hồ, làng quê. Phông tiêu đề Phudu (SIL OFL 1.1), kèm giấy phép. Dùng mẫu Tết thì chép kèm `public/tet`.
- Làm lại Trang chủ, Thẻ sản phẩm, Khối nút gọi và Zalo, Bảng giá theo gói, Quy trình bốn bước, Dải cam kết: nền tối, vệt chéo màu thương hiệu, chữ và giá lớn hơn. Chỉ đổi CSS nên bản Blade và HTML đổi theo, dữ liệu gọi vào giữ nguyên.
- `365-web.js` thêm phần chạy cho đếm ngược, lì xì, hình nền, thiệp. `tim-mau` tìm được "tết", "hoa mai", "lì xì".

## 0.35.0 — làm đẹp lại 73 mẫu 365 trong trang kho
- Không đổi component và gói cài. Ô xem trước của 20 mẫu cả trang vẽ ở khổ 480px thay cho 1200px và chỉ giữ phần đại diện, chữ đọc được; bản đầy đủ xem khi mở to.
- "Quy trình bốn bước" nền sáng, bốn thẻ lớn. "Chọn theo dòng xe", "Danh sách chi nhánh" có ảnh; "Giỏ hàng" có hàng "Hay lắp cùng"; "Bảng giá theo gói" mở sẵn bảng so; "Video", "Form nhiều bước", "Cài đặt", "Trống và lỗi" lấp đầy khung hơn.
- Bỏ xe vẽ: "Trước và sau", "So sánh dán phim", "Bộ ảnh xe", "Trang dịch vụ" dùng ảnh thật tại xưởng lấy từ auto365.vn.
- "Tìm lệnh nhanh" hiện sẵn hộp lệnh (thêm prop `moSan`). "Bảng thẻ CRM" không cắt cột, mũi tên giữ một chỗ. Ảnh thẻ bài viết hiện đủ khổ 16:9. Bảng giá trong "Trang dịch vụ" và "Bảng giá theo gói" vừa màn hình điện thoại.
- Trang kho: tên mẫu dài không đẩy lệch ba nút; chân trang bỏ chữ và link của trang gốc. Ghi công Fragma UI (MIT) giữ ở LICENSE, THIRD_PARTY và trang "Giấy phép".
- Bản Blade và HTML đổi theo. Prop mới: `anh` (chọn dòng xe), `goiY` (giỏ hàng), `ghiChu` và `noi[].anh` (chi nhánh), đều không bắt buộc.

## 0.34.0 — `tim-mau` tìm cả mục Ý tưởng, nhắc khi kho cũ
- Không đổi component. `node bin/tim-mau.mjs "gara ô tô"` có thêm phần "Ý TƯỞNG" sau mẫu 365 và nguồn mã mở: tìm theo tên, chủ đề, câu "học được gì", đề xuất dựng. Mỗi mẫu ghi "Lấy code được, MIT" (kèm mã nguồn, ghi công) hoặc "Chỉ xem ý tưởng, không chép", link demo và đường dẫn ảnh chụp trên máy.
- Đọc thẳng `fragma/src/365/y-tuong.json`. Gói cài trong app không mang file này, phần Ý tưởng chỉ có khi chạy trong repo 365-ui.
- In một dòng nhắc khi bản đang chạy thấp hơn `origin/main` đã tải về. Không gọi mạng.

## 0.33.0 — mục "Ý tưởng" trong trang kho
- Không đổi component và gói cài. Trang kho có nút lớn thứ ba "Ý tưởng": mẫu công khai của themes.sapo.vn và themes.haravan.com cùng nhóm mã mở (MIT) theo 16 chủ đề, lọc theo chủ đề, nguồn, nhãn, tìm bằng tiếng Việt có dấu hoặc không dấu.
- Nhãn "Lấy code được" kèm giấy phép, bản quyền và commit đã đọc. Mẫu Sapo và Haravan luôn là "Chỉ xem ý tưởng", `tim-mau` không trả về.
- Chủ đề "Trang quản trị" có thêm CoreUI, Filament, React Admin, Refine, câu nhận xét viết theo việc phiếu, kho, lead, bảo hành.
- Ảnh chụp để ngoài git và ngoài bản dựng. Máy không có ảnh thì ô mẫu hiện link demo. Mục này chỉ tải khi mở.

## 0.32.0 — 20 mẫu cả trang, trang kho dễ tìm hơn
- Không đổi component và gói cài. Thêm 13 mẫu web bán hàng (trang chủ, danh mục có lọc, chi tiết sản phẩm, giỏ hàng, tìm kiếm, bài viết, dịch vụ, bảng giá gói, bốn bước, trước và sau, video, chọn dòng xe, chi nhánh), mỗi mẫu có bản React, Laravel Blade, HTML. Thêm 7 mẫu nội bộ (danh sách có lọc, chi tiết phiếu, tổng quan, form nhiều bước, cài đặt, trống và lỗi, đăng nhập).
- Dựng theo Bagisto, Meraki UI, Shadcn Admin, đều MIT, ghi commit và bản quyền ở `fragma/THIRD_PARTY.md`. Trang bán hàng chỉ gọi hotline và nhắn Zalo.
- Trang kho: hai nút lớn "Web bán hàng", "Hệ thống nội bộ"; mẫu 365 đứng trước, thứ tự giữ nguyên khi tải lại; ở điện thoại bộ lọc gom vào một nút; tab mã gập dòng giấy phép nhưng chép và tải về vẫn đủ; ô xem trước ghi "Đang tải"; mẫu tham chiếu có tên tiếng Việt đứng trước.
- `tim-mau` tìm ra 20 mẫu mới bằng tiếng Việt: "giỏ hàng", "chọn theo dòng xe", "form nhiều bước".

## 0.31.0 — bản Laravel Blade và HTML cho mẫu web
- Không đổi component và gói cài. 11 mẫu web trong `fragma/` có thêm bản Laravel Blade (đã chạy thử trên Laravel 8.83 và 13.48) và HTML kèm JavaScript thuần cho PHP, Twig. Một file CSS, một file JS, không cần Tailwind.
- Trang thư viện: lọc Công nghệ theo React, Laravel Blade, HTML; mẫu chưa có bản khác ghi "Chỉ React".
- `tim-mau --cong-nghe blade` ra mẫu 365 có bản Blade.

## 0.30.0 — thư viện giao diện 365 trên nền Fragma UI (`fragma/`)
- Không đổi component và gói cài. Thư mục mới `fragma/`: trang Fragma UI giữ nguyên giao diện (195 mẫu, MIT), thêm 50 mẫu trong `library/catalog.mjs` và 6 mẫu mới dựng từ Fragma: so sánh dán phim, bộ ảnh xe, so sánh gói phim, bảng thẻ CRM, các bước giao hàng, tìm lệnh nhanh.
- Làm lại 48 mẫu theo bố cục shadcn/ui (nội bộ) và HyperUI (web), đều MIT, thay hết 50 mẫu cũ trên trang. Mở riêng bằng `?nguon=365-moi`. Mẫu cũ tương ứng ẩn khỏi trang, component `@365/ui` không đổi.
- Lọc theo nguồn và nơi dùng, đổi màu theo hệ thống hoặc thương hiệu, chép mã React, lệnh cho AI, HTML/Blade (HTML/Blade chỉ có ở 50 mẫu `@365/ui`).
- Bộ lọc Nguồn có thêm 10 bộ mở (2.401 mẫu tham chiếu, cùng mục lục với `tim-mau`), 2.361 mẫu xem thử được ngay (kể cả React và Tabler), thư viện cần cho xem thử chỉ nằm trong `fragma/`. Mã nguồn các bộ không commit. `nguon-ui/tai.mjs` tải thêm CSS/JS có sẵn trong repo của Flowbite, HyperUI, daisyUI, Bootstrap.
- Từ điển 125 tên giao diện tiếng Việt (`nguon-ui/ten-goi.mjs`): tìm "nút gọi", "bảng trượt từ dưới lên", "nút ba chấm" ra tên chuẩn và mẫu 365, cả trên trang (nút Tên gọi) lẫn lệnh `tim-mau`.
- Đã bỏ phần gửi dữ liệu ra ngoài. Cách chạy và thêm mẫu: `fragma/HUONG-DAN.md`.
- `tim-mau` tìm thêm mẫu trong `fragma/src/365/moi.json`: "nút gọi" ra Khối nút gọi và Zalo, "so sánh trước sau" ra So sánh dán phim.

## 0.29.0 — trang thư viện mẫu + mẫu cho web bán hàng (`shop.css`)
- Không breaking, chỉ thêm. Trang thư viện chạy trên máy: `npm run thu-vien`, 50 mẫu (42 nội bộ, 8 web bán hàng), xem component thật, đổi cỡ 1366/390, đổi màu, chép mã React, HTML/Blade và lệnh cho AI. Xem `library/README.md`. Không nằm trong gói cài.
- File mới `shop.css` (export `@365/ui/shop.css`) + `src/shop.tsx`: `ShopProductCard`, `ShopContact`, `ShopQuoteForm`, `ShopPostCard`, `ShopPromises`, `ShopBottomBar`. Không đặt trong `@layer` để dùng được trên web có Bootstrap.
- `npm test` (CI chạy): component export nào chưa có trong `library/catalog.mjs` thì báo lỗi.
- `tim-mau` tìm thêm trong danh mục thư viện (`library/catalog.mjs`): tìm "nút gọi" ra Khối nút gọi và Zalo. Danh mục không nằm trong gói cài nên phần này chỉ có khi chạy trong repo 365-ui.

## 0.28.0 — nguồn UI tham chiếu cho agent: lệnh `tim-mau`
- Không breaking, không đổi CSS hay component. `node bin/tim-mau.mjs "hộp thoại" [--loai form] [--cong-nghe html]`: mẫu 365 trước, rồi 2.547 mẫu của 11 kho mở (MIT, riêng react-spectrum Apache-2.0), kèm đường dẫn file và dòng ghi công.
- `nguon-ui/tai.mjs` tải các kho về `~/nguon-ui` (khoảng 55 MB, ghim commit trong `nguon.json`). Mục lục `nguon-ui/muc-luc.json`. Cách dùng và luật chuyển đổi: `nguon-ui/README.md`.

## 0.26.0 — kiểu mobile "thẻ trắng bo tròn trên nền xám nhạt" (`soft.css`)
- Không breaking, file mới `soft.css` (export `@365/ui/soft.css`) + `src/soft.tsx`: `SoftPage/SoftSection/SoftList/SoftGrid/SoftChips/SoftStats/SoftTitle/SoftTabBar`. Mẫu: `soft-demo.html`.
- Token mới (tokens.css): `--color-canvas-soft`, `--radius-soft`, `--shadow-soft`, `--shadow-float`. Màu nhấn = `--color-primary` của từng hệ thống.
- Tab dưới viên thuốc kính mờ tối đa 5 mục, tự thêm `padding-bottom` qua `--soft-tabbar-h`.

## 0.25.1 — `KitTabs` cuộn tab chọn đúng vị trí (11/12)
- Đo live Điều hành /calendar 768px: thanh tab cuộn lệch 91px khi tab đầu đang chọn (`offsetLeft` tính theo khung định vị ngoài, không theo thanh tab). Sửa: tính bằng `getBoundingClientRect` so với thanh tab.
- Lưu ý dùng: `linkAs={Link}` là hàm → chỉ truyền được từ client component. Trang server component: bọc `KitTabs` trong một file `"use client"` nhỏ, chỉ truyền `items`.

## 0.25.0 — chốt `KitTabs` là Tabs duy nhất (Owner 11/12)
- Không breaking. `KitTabs` có `href` → `<nav>` + `aria-current="page"` (như cũ); không `href` → `role="tablist"`/`role="tab"` + `aria-selected`, roving tabindex (trước là `aria-pressed`). Thêm item `disabled`, `panelId` (→ `aria-controls`), export `type KitTabItem`.
- Bàn phím cả hai kiểu: ←/→/Home/End (kiểu nút: chọn luôn). Tràn ngang: tab đang chọn tự cuộn vào giữa khung. Viền focus vào trong (không bị khung cuộn cắt). `.kit-tab:disabled` mờ.
- **Nâng cấp app:** bỏ tab tự viết (`.ui-tabs`/`.ui-filter-tabs`/thanh nút tự làm) → `<KitTabs items label linkAs={Link}/>`. `Tabs` (nav.tsx, có panel) và `.ui-tabs`/`.ui-filter-tabs` giữ để không vỡ app cũ; sẽ bỏ khi các app đã chuyển.

## 0.24.0 — đồng bộ UI lô 1: ô tìm mobile 16px · tab icon + nền chọn · bảng cuộn ngang có bóng (Owner 11/12)
- Không breaking. Sidebar/token nav giữ nguyên (mỗi app giữ màu riêng).
- Ô tìm topbar (`.ui-search input`, `.ui-topbar__search > input`) cỡ 16px ở ≤ 767px → iOS không tự zoom khi focus.
- `.kit-tab`: icon `svg` 18px; tab chọn có nền `--color-primary-soft` (ngoài gạch chân + chữ đậm + số đếm). `KitTabs` item thêm `icon?: ReactNode` (tuỳ chọn).
- `.kit-table-wrap`: bóng mờ hai mép khi cuộn ngang được (CSS thuần); ≤ 640px ô không xuống dòng (bảng cuộn ngang, trừ `data-cards`). `.kit-table[data-zebra]` bật dòng chẵn lẻ (tuỳ chọn).
- **Nâng cấp app:** đổi phiên bản gói lên 0.24.0 (tag `v0.24.0`), chụp lại trang có tab + bảng ở 390/768/1920. Muốn icon tab: truyền `icon` cho `KitTabs` hoặc đặt `<svg>` trước nhãn `.kit-tab`. Bảng nhiều cột trên mobile không cần sửa gì; bảng dùng `data-cards`/DataTable không đổi.

## 0.23.1 — SearchSelect không kéo cả trang khi mở (08/12)
- Mở danh sách trên trang dài (đo live Kho /bao-hanh/tao-phieu-tiep-nhan, 390px): trang nhảy xuống 928px, ô và bảng chọn ra ngoài màn hình. Nguyên nhân: bảng nổi lần vẽ đầu chưa `position: fixed` (nằm cuối body) + `scrollIntoView` của dòng đang chọn cuộn cả cửa sổ. Sửa: bảng nổi fixed ngay từ đầu; dòng đang chọn chỉ cuộn trong danh sách.

## 0.23.0 — tách CSS ô nhập/ô chọn/ô ngày, SearchSelect `searchPlaceholder` (đợt 3, 08/12)
- File mới `form-controls.css` (export `@365/ui/form-controls.css`): `.kit-field/.kit-input/.kit-hint/.kit-error/.kit-sr-only/.kit-popover/.kit-combobox*/.kit-date*` + token `--ui-h/--ui-r`. App không nạp kit.css vẫn dùng được SearchSelect + DateInput. kit.css `@import` file này → app đang nạp kit.css không phải đổi gì; không đổi giá trị CSS nào.
- `SearchSelect`: prop `searchPlaceholder` (chữ mờ khi mở danh sách chưa chọn) — để Kho bỏ bản SearchSelect riêng.

## 0.22.2 — sửa `.kit-tab` 44px mobile (04/12)
- Dòng `@media` 0.22.1 bị chèn giữa khối `.kit-tab` nên không có tác dụng; chuyển ra sau khối.

## 0.22.1 — DateInput chặn gửi ngày sai (04/12)
- `DateInput`: chữ dở/sai/ngoài min–max → `setCustomValidity`, form không gửi được (trước: ô ẩn gửi rỗng, server có thể xoá ngày cũ hoặc nhận rỗng ở ô bắt buộc). Ô date gốc ẩn tách khỏi form (`form` riêng) để `min/max` của nó không chặn submit với lỗi "invalid form control is not focusable".
- `.kit-tab` cao 44px ở màn ≤ 640px (vùng chạm).

## 0.22.0 — SearchSelect, DateInput, FilterBar 2 tầng, DataTable (đợt 2 rà soát UI nội bộ, 04/12)
- `src/data-controls.tsx` (+ mục 0.22.0 trong kit.css): `SearchSelect` combobox gộp bản Kho + Cửa hàng PR #184 (gõ không dấu nhiều từ, ↑↓ Home End Enter Esc Tab, aria-activedescendant, ô ẩn `name`, `hint`, `limit`, `emptyLabel`, "Thêm mới", bảng nổi fixed tự lật). `DateInput` luôn dd/mm/yyyy, tự chèn "/", nút lịch, lưu ISO, báo ngày sai; tiện ích `todayVN/formatDateVN/parseDateVN` theo Asia/Ho_Chi_Minh. `DataTable` hàng 44, chữ 14, tabular-nums, đầu cột dính, sắp xếp `aria-sort`, hàng bấm được nhận Tab/Enter, < 640 thành thẻ. Bảng nổi SearchSelect portal ra body (hoặc dialog chứa nó).
- `FilterBar` thêm `advanced` + `advancedCount`: tầng 2 ẩn sau nút "Lọc thêm" (aria-expanded). Không truyền → như cũ.
- **Đổi toàn hệ thống:** mọi `.kit-table`/`.ui-table` hàng 1 dòng từ ~60–68px về đúng 44px (`height: 44px` nay là border-box; trước đây cộng thêm padding). App nâng gói cần chụp lại bảng.
- Demo: `docs/data-controls.html`. Tab gạch chân giữ `KitTabs`/`Tabs` (đã 1 kiểu từ 0.20.0).

## 0.21.1 — RowActionsMenu: panel menu ra document.body (createPortal)
- Panel `position:fixed` dựng ngoài cây DOM của bảng: không lệch trong khung `@container`/transform, không bị cắt bởi dialog `overflow` (trên lớp phủ `.ui-scrim` z 60; nằm trong `<dialog>` thì portal vào chính dialog đó); Tab trả focus về nút rồi đi tiếp. Giữ nguyên đặt theo getBoundingClientRect, lật lên, đóng Esc/cuộn/resize/bấm ngoài, trả focus nút, aria, nút 44px ở điện thoại.

## 0.21.0 — RowActionsMenu: menu ⋮ thao tác hàng bảng dùng chung (Owner 03/12)
- `src/row-actions-menu.tsx` + `row-menu.css` (lớp `.kit-row-menu*`, kit.css import sẵn): lấy từ menu ⋮ của Kho. items [{label, icon, onSelect|href, danger, hidden, disabled}], mục đỏ cuối có vạch ngăn, bàn phím, tự lật, 44px trên điện thoại.

## 0.20.1 — menu "…" và ui-lint
- PageHeader: menu "…" tự đóng khi bấm ra ngoài và Esc (focus trả về nút "…").
- ui-lint: bỏ qua chú thích CSS nhiều dòng; kiểm cả viết gộp `font:` (cỡ chữ ngoài thang, đậm > 600).

## 0.20.0 — kit theo đúng thang chữ đã chốt (rà soát 03/12)
- Mọi CSS của gói: cỡ chữ chỉ còn 12/13/14/16/20/24 (10–11→12, 13.5/15→14, 17/18→16, 22→20, 28→24; rem đổi ra px); đậm tối đa 600 (h1–h4, b/strong, số KPI, brand, tiêu đề trang); bo khung 16/20 → 12 (giữ 16 ở ô tick touch.css vì là viền trong suốt).
- Tiêu đề trang 20/600 mọi khổ (bỏ 24 từ 1024px); số KPI 24/600; nút điện thoại 14.
- PageHeader dính trên điện thoại: hành động phụ (`moreActions`) gom vào nút "…", chỉ giữ nút chính; tiêu đề 16 một dòng; ẩn tiêu đề trùng ở thanh trên (`.ui-appbar-title`) khi trang có header dính.
- Tabs kit 1 kiểu gạch chân (bỏ nền tab chọn), không xuống 2 hàng, cuộn ngang.
- ui-lint: luật `css-size` (font-size ngoài thang) và `css-weight` (> 600) cho file .css; gói tự chạy `npm run lint:ui`.
- App nâng theo: trang nào cần chữ to hơn phải tự xin ngoại lệ (ui-lint-ignore + lý do).

## 0.19.0 — mẫu trang chuẩn + cổng lint CI (Owner 03/12)
- `kit.css`: PageHeader dính `[data-sticky]` (Quay về luôn thấy, 390 ẩn mô tả), `.kit-note`, nút không xuống dòng + `data-size="sm"` + `data-icon-only`, `.kit-link`, `.kit-row-actions`, `.kit-filterbar`, `.kit-tabs/.kit-tab` (chọn rõ), `.kit-table-toolbar` (hàng riêng căn phải), `.kit-actions-cell`, `.kit-system-card/grid`, biến z-index `--z-*`.
- `src/page.tsx` (export từ gói): `Button`, `ButtonLink`, `TextLink`, `StickyPageHeader`, `FilterBar`, `KitTabs`, `TableToolbar`, `RowActions`.
- `bin/ui-lint.mjs`: cổng CI cấm text-[Npx], màu cứng, font-bold ngoài danh sách, button/a tự tô bg-*; baseline lỗi cũ.
- `docs/ui-kit.html`: khối mẫu trang chuẩn, nút đủ trạng thái, SystemCard. Đổi có chủ ý ở lớp cũ: `.kit-btn` thêm `white-space: nowrap` (Owner: nút không xuống dòng); còn lại chỉ áp khi có `[data-sticky]`/lớp mới.

## 0.17.2 — panel chuông không bị đè (Owner 03/12)
- .ui-appbar z-index 20 → 35: panel chuông/menu nổi trong header không bị nội dung trang (z-30) đè.
- .ui-nav-tile bo theo --radius-control (12px).

## 0.17.1 — sửa menu: rê chuột mất chữ, ô icon trắng (Owner 03/12)
- shell.css: chữ mục menu luôn --shell-fg ở hover/focus/chọn (theme.css cũ đặt chữ gần trắng khi hover → chìm trên nền sáng).
- Ô icon mặc định nền nhạt 9% màu hệ thống (--shell-tile mặc định), hover 16%, chọn 18%; icon --shell-fg.

## 0.17.0 — bo góc 12px (Owner 02/12: đồng bộ web auto365)
- `tokens.css`: `--radius-control` 8px → 12px (nút, ô nhập, chip, dropdown, tab, mục menu); `--radius-dialog` 16px → 12px (modal, ngăn kéo). `--radius-card` giữ 12px.
- `kit.css`: `--ui-r` 8px → 12px. `shell.css`/`theme.css`/`components.css`: các chỗ ghi cứng 8px/0.5rem/0.625rem chuyển sang `var(--radius-control)`.
- GIỮ 8px (ô nhỏ bên trong, 12px làm tròn gần thành hình tròn): ô icon 32px của logo/mục menu (`shell.css` .ui-brand-mark, .ui-nav-icon), ô 32px `theme.css` ~dòng 680; 6px/4px của kbd, checkbox giữ nguyên.
- App nâng theo: nếu app ghi đè `--radius-control: 8px` / `--radius-dialog: 16px` trong `@theme` thì đổi theo hoặc xoá dòng ghi đè.

## 0.16.1 — sàn chữ phụ 13px
- `tokens.css`: `.cell-sub` và dòng phụ text-xs/10–11px trong ô bảng `.app-content td` từ 10px → 13px (Nhân sự: mã NV, ngày hết hạn trong bảng chỉ còn 10px).
- `kit.css`: luật nâng `.text-[10px|11px|12px]` lên 13px trong `.ui-shell-content` chuyển ra NGOÀI `@layer components` để thắng lớp tiện ích Tailwind (trước không có tác dụng).

## 0.16.0 — đầu trang gọn theo seo.365 (chỉ thêm lớp, không đổi lớp cũ)
- `shell.css`: `.ui-appbar-btn` (nút phụ trung tính icon + chữ trong thanh trên, thay nút Góp ý nền màu); `.ui-appbar-tools` (nhóm phạm vi/chế độ xem trong thanh trên từ 1280px); `.ui-pagebar[data-narrow]` (thanh công cụ chỉ hiện dưới 1280px).
- `kit.css`: `.kit-page-title` 24px từ 1024px (trước 20px); `.kit-page-back` — link quay lại nhỏ, trung tính, đặt trên tiêu đề bên trái.
- App nâng theo: Góp ý dùng `.ui-appbar-btn`; bỏ vạch màu đầu thanh trên; nền trang trung tính (zinc 50), màu nhận diện chỉ ở nút chính/mục chọn; link "Về danh sách" chuyển thành `.kit-page-back` trên tiêu đề.

## 0.15.3 — kit-badge thêm tông primary, violet
- `.kit-badge[data-tone="primary"|"violet"]` (cùng bộ tông với `.kit-stat-icon`; StatusBadge của kit đã nhận tone này). Không đổi lớp cũ.

## 0.12.0 — touch.css: vùng chạm >= 44px dùng chung
- `touch.css` mới (+ export `@365/ui/touch.css`): trong `@media (pointer: coarse)` nút, tab, select, input, nút icon, summary, menuitem, mục sidebar, link dạng nút, nhãn checkbox/radio cao/rộng >= 44px; ô tick vẽ lại hộp 44px (ô thấy được 20px); lối thoát `data-ui-plain`. Gộp từ Kho + Nhân sự + CRM. Chuột không đổi.
- `patterns.css`: ô tick của `.ui-touch-scope` (24px + lề 10px) chỉ còn áp khi `pointer: fine` để không đụng touch.css. Không đổi/đổi tên class.
- Không phá vỡ: app phải thêm `@import "@365/ui/touch.css";` rồi xoá khối pointer:coarse riêng.

## 0.11.0 — base.css + bộ component theo namethatui
- `base.css` mới (@layer base) + export. `components.css` thêm: tabs, dialog/drawer/sheet/scrim/confirm, badge, status-dot, empty-state (mở rộng `ui-state`), spinner/progress, toast, alert/callout/banner, breadcrumbs, pagination, switch/check, form-field, toggle-group, popover/menu/tooltip, accordion, avatar-group, steps, timeline, data-table, combobox, lightbox, divider.
- React: Tabs, Dialog, Drawer, ConfirmDialog/ConfirmProvider/useConfirm, Lightbox, Badge, StatusDot, EmptyState, Skeleton, Spinner, Alert, Callout, Toaster/toast, Breadcrumbs, Pagination, Steps, Timeline, Accordion, Switch, ToggleGroup, Tooltip. peerDependency thêm `react-dom`.
- Không đổi/đổi tên class cũ. Demo: `components-demo.html`.

## 0.10.0 — mẫu chung đợt A
Thêm `patterns.css` (+ `patterns-demo.html`): `ui-page-head`, `ui-kpi-grid`/`ui-stat--secondary`/`ui-stat__spark`, `ui-state`/`ui-skeleton`, `ui-chip`, `ui-list-card`/`ui-table-cards`, `ui-bottomnav`, `ui-touch*`, `ui-btn`. Không đổi class cũ.
