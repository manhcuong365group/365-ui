# Nguồn UI tham chiếu cho agent

`@365/ui` là chuẩn. 11 kho giấy phép mở ở `~/nguon-ui` chỉ để xem cấu trúc, trạng thái và cách dùng bàn phím.

```sh
node nguon-ui/tai.mjs                      # một lần mỗi máy: tải về ~/nguon-ui (khoảng 55 MB, không cài, không chạy mã của họ)
node bin/tim-mau.mjs "hộp thoại"           # có dấu, không dấu hoặc tiếng Anh
node bin/tim-mau.mjs "bảng" --loai bo-loc --cong-nghe html    # công nghệ: react | html | blade | tailwind | bootstrap
```
Ở repo app đã cài gói từ 0.28.0: `node node_modules/@365/ui/bin/tim-mau.mjs "…"`. Phần Ý tưởng không nằm trong gói, muốn có thì chạy lệnh ở thư mục 365-ui.

Nói việc người dùng làm, không nói hình thức: `node bin/tim-mau.mjs "tra số seri" --du-an "Kho"`. Kết quả xếp theo thứ tự: đã duyệt, bị từ chối (đừng lặp lại), mẫu 365, mẫu app và dashboard, màn thật cùng nghiệp vụ, nguồn ngoài, ý tưởng.

- `nghiep-vu.mjs`: từ điển việc, cách người dùng nói, mẫu 365 dựng được việc đó. Tìm không ra thì thêm cách nói ở đây, kèm một câu trong `nghiep-vu.test.mjs`.
- `mau-that.json`: màn thật của phần mềm khác. Mẫu mới phải đủ trường, nhất là `lyDoHop` và `canTranh`; đọc robots.txt và điều khoản trước khi chụp; nguồn chặn máy, cần đăng nhập hoặc trả phí thì ghi vào `link`.
- Danh sách `app` trong `mau-that.json`: mẫu app và dashboard, chỉ link và ghi chú nên `anh` để rỗng. Mẫu của gsheets.vn là hàng bán có bản quyền: không chép mã, ảnh, logo. Cần nghề khác thì xem https://gsheets.vn/template/.
- Ảnh và sổ duyệt (`so-duyet.json`) nằm ở `KHO_MAU_UI`, không đưa vào repo này vì repo công khai. Chỉ ghi đã duyệt khi có lời người duyệt, ngày, và ảnh hoặc link.

Phần cuối "Ý TƯỞNG" là trang mẫu bên ngoài, tìm bằng `y-tuong.mjs`: "Lấy code được" thì chép được kèm dòng ghi công, "Chỉ xem ý tưởng, không chép" thì chỉ mở ảnh hoặc demo để học cách sắp xếp khối. Dòng `!` ở đầu nghĩa là thư mục 365-ui đang cũ, chạy lệnh `git pull` trong dòng đó.

## Thứ tự chọn
1. **365 có sẵn**: dùng nguyên component hoặc class trong mục "MẪU 365".
2. **Gần đúng**: sửa mẫu 365 trong gói này (tăng version), không chế riêng trong một app.
3. **365 chưa có**: mở file nguồn ngoài, học cấu trúc rồi viết lại bằng token 365. Chọn một nguồn cho mỗi mẫu; không cài thư viện của họ, không trộn nhiều thư viện vào một app.

## Nguồn nào cho việc gì
| Việc | Xem trước | Ghi chú |
|---|---|---|
| Component React nội bộ: form, bảng, menu, ô chọn | shadcn-ui | Cấu trúc gần `@365/ui` nhất |
| HTML/Blade: form, bảng có lọc, menu, tải tệp | flowbite, hyperui | Thẻ `<flowbite-*>` là của họ, bỏ khi viết lại |
| Web bán hàng: thẻ sản phẩm, giỏ hàng, bộ lọc | hyperui | |
| Web đang chạy Bootstrap 5 | bootstrap (v5.3.9), tabler | Nhánh `main` của Bootstrap là bản 6 alpha nên không ghim |
| Trang quản trị nguyên trang, thẻ số liệu | tabler, shadcn-ui (block, chart) | Tabler viết bằng Astro: chỉ đọc cấu trúc HTML |
| Tab dưới điện thoại, danh sách trạng thái của một component | daisyui, flowbite | |
| Ý tưởng chuyển động nhỏ | fragma-ui | Thiên về trang trí; DESIGN.md cấm trang trí ở app nội bộ |
| Bàn phím, focus, trình đọc màn hình | radix, headlessui, react-spectrum | Chỉ học hành vi, không lấy giao diện |
| Tra class, biến theme Tailwind | tailwindcss | Là bộ class, không phải bộ mẫu |

Không lấy: Flowbite Pro, Tailwind Plus, block shadcn trả phí của bên thứ ba, bộ Figma, Preline.

## Luật chuyển đổi (DESIGN.md thắng mọi nguồn)
- Màu: `bg-white` → `bg-surface`, `text-gray-900` → `text-fg`, `text-gray-500` → `text-fg-muted`, `border-gray-200` → `border-border`, màu nhấn → `primary`, đỏ/xanh lá/vàng → `danger`/`success`/`warning`. Không mã hex, không màu Tailwind thô.
- Chữ 14, phụ 13, nhãn tối thiểu 12, đậm tối đa 600; không gradient, không bóng đậm. Bo: `rounded-control`, `rounded-card`, `rounded-dialog`.
- Vùng chạm từ 44px, ô nhập điện thoại chữ 16px, hàng bảng 44, dưới 640px bảng thành thẻ.
- Giữ `role`, `aria-*`, focus, Esc, phím mũi tên của mẫu gốc. Làm đủ trạng thái: trống, đang tải, lỗi, khoá, chữ dài.
- Chữ tiếng Việt; số, ngày, điện thoại theo DESIGN.md mục 5.1. Bỏ `dark:` và biến thể phải-sang-trái.
- Không chép ảnh, logo, biểu tượng thương hiệu, font trong mẫu: giấy phép mã không bao gồm chúng.
- Xong thì chạy `ui-lint`, xem ở 1920/1440/390.

## Ghi công
- Chỉ học ý tưởng rồi tự viết: không bắt buộc ghi.
- Chép một phần mã đáng kể: chép dòng `Ghi công:` mà lệnh tìm in ra vào chú thích đầu file, và thêm nguyên văn LICENSE của nguồn vào `THIRD_PARTY.md` của repo nhận.
- react-spectrum (Apache-2.0): giữ thêm phần đầu file của Adobe, ghi rõ đã sửa gì, và xem `NOTICE.txt` trong thư mục nguồn.

## Bảo trì
`nguon.json` ghim commit, giấy phép và thư mục lấy. Đổi commit: sửa file này → `node nguon-ui/tai.mjs` → `node nguon-ui/muc-luc.mjs` → `node --test nguon-ui/tim-mau.test.mjs`. Từ khoá tìm nằm ở `loai.mjs`; class và trang mẫu 365 ở `mau-365.mjs` (component React tự đọc từ `src/`). File ngoài không nhận ra loại thì không vào mục lục nhưng vẫn có trên máy.
