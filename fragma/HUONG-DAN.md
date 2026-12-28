# Thư viện giao diện 365: chạy và thêm mẫu

Trang này là [Fragma UI](https://github.com/minh-kendo25/Fragma-UI) (commit `07b1b1a`, giấy phép MIT) giữ nguyên giao diện, cộng thêm mẫu của 365. Không nằm trong gói cài `@365/ui` về các app.

```sh
cd fragma
npm ci --ignore-scripts
npm run build
npm run preview    # mở http://127.0.0.1:3651
```

Đang sửa mẫu thì dùng `npm run dev` (cùng cổng, tự nạp lại). Vite chỉ cho mở một bản `dev` và một bản `preview` cùng lúc. Cần thêm một bản riêng để thử: đặt biến `CONG` (cổng) và `RA` (thư mục dựng) rồi chạy `npm run build`, `npx vite preview --bypass-lock`, `npx playwright test`.

## Thêm mẫu

| Muốn thêm | Sửa file nào |
| --- | --- |
| Mẫu dùng component `@365/ui` | Một mục trong `MAU` của `library/catalog.mjs`. Nhóm lọc lấy theo `loai`, muốn khác thì ghi ở bảng `CHO` trong `src/365/mau.ts` |
| Mẫu tự viết hoặc dựng từ một mẫu Fragma | File `src/365/pieces/Ten.tsx` và một mục trong `src/365/moi.json` (xem bảng trường bên dưới) |
| Đánh dấu "Nên dùng" cho mẫu Fragma | `src/365/de-xuat.json` |
| Màu hệ thống, màu thương hiệu, hotline | `MAU_SAC` trong `library/catalog.mjs` |

Quy ước cho file trong `src/365/pieces`:

- Một file chạy độc lập, chỉ cần `react` và `lucide-react`. CSS nằm trong file, mọi class nằm dưới một lớp gốc `t365-...`.
- Dữ liệu và hành động đi qua props, có dữ liệu ví dụ ghi rõ là ví dụ.
- Màu viết `var(--color-primary,#d0161d)` liền nhau, không có dấu cách. Mã chép ra tự thay màu dự phòng theo màu đang chọn.
- Dùng được bằng bàn phím, nút trên điện thoại cao ít nhất 44px.

Các trường không bắt buộc trong `moi.json`:

| Trường | Ý nghĩa |
| --- | --- |
| `tu` | Tên mẫu Fragma gốc |
| `nguonMau` | Mẫu gốc ở thư viện khác, ví dụ `shadcn-ui: button`. Dòng bản quyền tự ghi vào đầu mã chép ra; thư viện mới thì khai thêm trong `src/365/mau.ts` và `THIRD_PARTY.md` |
| `thay` | Các mã trong `library/catalog.mjs` mà mẫu này thay. Mẫu cũ ẩn khỏi trang, đường dẫn cũ vẫn mở được |
| `trangThai` | Danh sách `{ ten, props }` cho ô chọn trạng thái: đang tải, trống, lỗi, chữ dài |
| `the` | Props chỉ dùng trong ô nhỏ ở lưới. CSS thu gọn của ô nhỏ nằm ở cuối `src/365/365.css` |
| `rong` | Như `the` nhưng cho bản mở to |
| `trang` | `true` nếu là cả trang hoặc cụm lớn. Ô ở lưới hiện phần đại diện ở khổ điện thoại, chữ đọc được, và mẫu đứng trên các mẫu nhỏ |
| `themes`, `palette` | Chủ đề và màu để lọc, bỏ trống thì là Tối giản và màu mặc định. Chủ đề riêng của 365 khai ở `themes365` trong `src/365/mau.ts` |
| `lo` | Số lô làm lại, lô 4 đứng ngay sau bộ Tết. Mẫu có `lo` hiện khi lọc "365 bản mới" (`?nguon=365-moi`) |

Ảnh thật của công ty nằm trong `public/anh365`, lấy từ auto365.vn. Không dùng ảnh có mặt khách hoặc đọc được biển số.

## Bộ Tết

- 24 mẫu `Tet...` trong `src/365/pieces`. Hình ở `public/tet`, vẽ bằng `node scripts/tet-ve.mjs`: sửa hình thì sửa file đó rồi chạy lại, đừng sửa tay SVG.
- Đưa vào web thì chép thêm `public/tet` vào `public/tet` của web. Phông Phudu theo giấy phép SIL OFL 1.1, giữ `PHUDU-OFL.txt` đi kèm.
- Menu đáy và nút gọi: thêm `dinh` để ghim vào màn hình, khi đó phần cảnh xem thử tự ẩn.
- Hiệu ứng `TetHoaRoi`, `TetPhaoHoa`, `TetDenLong`: thêm `dinh` để đặt lên trang thật, khi đó chỉ còn lớp hiệu ứng và nút tắt. `TetXuRoi` thêm `dinh` thì chỉ còn nút. `TetDe` thêm `gon` để lấy riêng con dê. Mỗi trang dùng một hiệu ứng chạy liên tục.
- Lớp ghim xếp theo thứ tự: hoa, pháo, đèn 30; hộp chào 38; nút gọi 40; thanh ưu đãi 45; menu đáy 50. Hiệu ứng luôn nằm dưới nút gọi.
- Phần chạy, dừng, tắt của hiệu ứng nằm ở `src/365/hieu-ung.ts`, trang kho tự ghép vào mã React lúc chép. Bản Blade và HTML dùng `365-web.js`.
- Giá, quà, lịch nghỉ trong mẫu là dữ liệu mẫu. Tết Đinh Mùi: mùng 1 là 06/02/2027, tháng Chạp chỉ có 29 ngày. Năm sau đổi `den`, `lich`, `lichTet`, `ngay`, `moc` và chữ "Đinh Mùi 2027" trên thiệp.

Không sửa file trong `src/pieces`: đó là mẫu gốc của Fragma.

## Mẫu tham chiếu của các bộ mở

Bộ lọc Nguồn có thêm Flowbite, HyperUI, daisyUI, shadcn/ui, Tabler, Bootstrap, Radix, Headless UI, React Spectrum, Tailwind CSS. Tên mẫu và số mẫu lấy từ `nguon-ui/muc-luc.json`, cùng mục lục với lệnh `tim-mau`.

- Mã nguồn các bộ nằm ở `~/nguon-ui`, không commit. Tải: `node nguon-ui/tai.mjs`. Lệnh `npm run build` đóng gói vào `public/nguon` (`scripts/nguon.mjs`). Chưa tải thì trang vẫn mở, chỉ có tên và link gốc.
- Thư viện để xem thử (React Aria, Radix, Headless UI, Tabler, Astro, Tailwind…) nằm trong `devDependencies`, ghim đúng phiên bản. Cài: `npm ci --ignore-scripts`, không gói nào cần script cài đặt. Trang chính không tải các thư viện này, chỉ khung xem thử tải khi mở.
- Xem thử chạy trong iframe sandbox, không gọi mạng. Ảnh của mẫu gốc thay bằng ảnh có sẵn; mã chép giữ đường dẫn gốc và có dòng ghi công.
- `scripts/nguon-react.mjs` dựng mẫu React, `scripts/nguon-tabler.mjs` dựng Tabler. Xem thử được 2.361/2.401 mẫu; mẫu còn lại trang ghi lý do, có mã nguồn và link gốc.
- ApexCharts giữ ở 4.7.0: từ 5.3.5 không còn giấy phép MIT. Trình soạn thảo của Tabler hiện ô nhập thường, bản đồ và danh sách lấy từ mạng để trống.

## Mục Ý tưởng

Trang mẫu bên ngoài để xem cách sắp xếp khối: đủ mẫu công khai của themes.sapo.vn và themes.haravan.com, cùng nhóm mã mở (MIT) theo 16 chủ đề. Mở bằng nút "Ý tưởng" hoặc `?muc=y-tuong`.

- Danh sách ở `src/365/y-tuong.json`: tên, ngành, giá niêm yết, link demo, link giới thiệu, câu "học được gì". `kho: "mo"` là "Lấy code được", kèm giấy phép, bản quyền, commit đã đọc. Còn lại là "Chỉ xem ý tưởng": không chép mã, chữ, ảnh hay biểu tượng. Lệnh `tim-mau` in danh sách này ở phần cuối "Ý TƯỞNG", có nhãn và đường dẫn ảnh chụp.
- Với mẫu mã mở, giấy phép tính cho mã. Ảnh, logo và font trong demo xem file ghi công của từng kho trước khi dùng.
- Ảnh chụp không nằm trong git và không vào bản dựng. Trang đọc ảnh ở `D:/09_Scratch/kho-y-tuong/anh`, đổi chỗ bằng biến `ANH_Y_TUONG`. Máy không có ảnh thì ô mẫu hiện link demo.
- Công cụ lấy dữ liệu ở `D:/09_Scratch/kho-y-tuong`: `chup.mjs` chụp (chạy lại chỉ làm phần thiếu), `xuat.py` ghi ra `y-tuong.json`.

## Từ điển tên gọi

`nguon-ui/ten-goi.mjs`: 125 tên, mỗi dòng gồm tên tiếng Anh, tên Việt, tên hay gọi, loại, dùng khi nào, mẫu 365. Trang và lệnh `tim-mau` đọc cùng file. Thêm tên thì thêm một dòng rồi chạy `node --test nguon-ui/tim-mau.test.mjs`: test báo khi một tên trỏ hai nơi hoặc mẫu không có thật.

## Bản Laravel Blade và HTML của mẫu web

36 mẫu web có ba bản: React, Laravel Blade, HTML thuần (dùng cho PHP, Twig). Bản Blade và HTML dùng chung một file CSS và một file JS, không cần Tailwind, Livewire hay Alpine. Mẫu khác ghi "Chỉ React".

Đưa vào web Laravel:
1. Chép `public/web/365-web.css` và `365-web.js` vào `public/` của web, nạp một lần trong layout.
2. Chép `web/blade/x365/` vào `resources/views/components/x365/`.
3. Gọi trong trang, ví dụ `<x-x365.goi-zalo dien-thoai="0365365911" zalo="https://zalo.me/0365365911" />`. Ví dụ từng mẫu ở `web/blade/vi-du/`.

Web PHP hoặc Twig: làm bước 1 rồi chép đoạn HTML trong `public/web/<mẫu>.html`.

- Màu theo web: đặt `--color-primary`, `--color-primary-hover`, `--color-primary-soft` trên `:root`. Font: web tự nạp Inter, chưa có thì dùng font máy.
- Trình duyệt từ Safari 16.2, Chrome 111, Firefox 113.
- JS báo sự kiện cho web nghe: `x365:them-gio`, `x365:doi-gio`, `x365:chon-goi`, `x365:da-gui`. Chèn mẫu vào trang sau khi tải thì gọi `x365.chay()`.
- Trang danh mục, trang tìm kiếm, ô chọn dòng xe: có `action` thì gửi GET về máy chủ để lọc thật, bỏ trống thì lọc ngay trên các món đang có trong trang.
- Các file `chung-*.blade.php` (nút gọi, thẻ sản phẩm, đường dẫn, hỏi đáp) dùng chung cho nhiều trang. Mã chép ra tự kèm file cần dùng.
- Form báo giá: `action` nhận POST, trả mã 2xx là đã nhận. Máy chủ phải tự kiểm dữ liệu và chặn gửi rác.

Sửa mẫu web thì sửa cả bản React và bản Blade, rồi chạy `node scripts/web.mjs --laravel <thư mục Laravel đã cài>`. Lệnh lấy CSS từ mẫu React và dựng HTML từ chính bản Blade. `tests/web.spec.ts` báo khi hai bản khác cấu trúc hoặc chữ.

## Kiểm

```sh
npm run build                         # danh mục, kiểu, dựng trang
npx playwright install chromium       # lần đầu, hoặc đặt CHROME_PATH tới Chromium có sẵn
npx playwright test --project=365     # trang và mẫu 365, chạy trên bản đã build
npx playwright test --project=fragma  # bộ test gốc của Fragma, lâu, chỉ cần khi sửa phần chung
```

## Đã bỏ so với bản gốc

- `api/`, `rust/`, `.github/`, lệnh CLI, bản offline một file, trang tĩnh và sitemap.
- `@vercel/analytics`, nút GitHub đếm sao, ảnh đại diện GitHub: trang không gửi gì ra ngoài.
- Logo và tên Fragma ở đầu trang. Trang Giới thiệu vẫn ghi nguồn và giấy phép; `LICENSE`, `THIRD_PARTY.md` và `NOTICE.txt` giữ nguyên.
