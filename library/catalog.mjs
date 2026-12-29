/**
 * Danh mục mẫu 365: NGUỒN DỮ LIỆU DUY NHẤT của trang thư viện. Thêm mẫu mới = thêm 1 mục vào MAU, không sửa file khác.
 *
 * Mỗi mục: id (không dấu, dùng làm địa chỉ) · ten · loai (khoá của LOAI) · phamVi ("noi-bo" | "web")
 *   exports  tên component React trong @365/ui mà mẫu này giới thiệu ([] nếu mẫu chỉ có CSS)
 *   css      file CSS cần nạp · moTa · khiNao · luat[] (kèm mục DESIGN.md) · tuKhoa (tuỳ chọn, giúp tìm)
 *   code     mã React đầy đủ. Trang biên dịch đúng đoạn này để xem thử. Không dùng dấu ` và ${ trong mã.
 *            Chữ __HOTLINE__ và __ZALO__ được thay theo thương hiệu đang chọn.
 *   html     (tuỳ chọn) HTML viết tay, chỉ khi component mở lớp nổi nên không tự sinh được
 *   js       (tuỳ chọn) phần nào của bản HTML cần JavaScript riêng
 *   khung    (tuỳ chọn) cách đặt mẫu khi xem thử: "trang" chiếm cả trang, "noi-dung" có lề như phần nội dung app, "giua" giữa khung, "phai" sát phải
 *   mobile   (tuỳ chọn) true = mẫu cho điện thoại · rongThe: bề rộng màn hình khi hiện trong thẻ (mặc định 520)
 *   moSan    (tuỳ chọn) true = trong thẻ, bấm sẵn nút đầu tiên để thấy lớp nổi
 */

export const LOAI = {
  "nut": "Nút",
  "form": "Form",
  "bang": "Bảng",
  "menu": "Menu và tab",
  "the": "Thẻ",
  "hop-thoai": "Hộp thoại",
  "thong-bao": "Thông báo",
  "trang-thai": "Trống và đang tải",
  "dau-trang": "Đầu trang và khung",
  "tien-trinh": "Tiến trình",
};

export const PHAM_VI = { "noi-bo": "Nội bộ", "web": "Web bán hàng" };

/* Màu theo hệ thống / thương hiệu. `nguon` = nơi lấy màu, ngày 22/12/2026. */
const ZALO_OA = "https://zalo.me/1637241084134305408";
export const MAU_SAC = [
  { id: "kho", ten: "Kho", phamVi: "noi-bo", vars: { "--color-primary": "#0d9488", "--color-primary-hover": "#0f766e", "--color-primary-soft": "#f0fdfa", "--color-primary-fg": "#ffffff" }, nguon: "tokens.css của 365-ui (mặc định = Kho)" },
  { id: "nhan-su", ten: "Nhân sự", phamVi: "noi-bo", vars: { "--color-primary": "#c2410c", "--color-primary-hover": "#9a3412", "--color-primary-soft": "#fff7ed", "--color-primary-fg": "#ffffff" }, nguon: "nhan-su-365, src/app/globals.css" },
  { id: "crm", ten: "CRM", phamVi: "noi-bo", vars: { "--color-primary": "#9f1239", "--color-primary-hover": "#881337", "--color-primary-soft": "#fff1f2", "--color-primary-fg": "#ffffff" }, nguon: "crm-365, src/app/globals.css" },
  { id: "dat-hang", ten: "Đặt hàng", phamVi: "noi-bo", vars: { "--color-primary": "#0066cc", "--color-primary-hover": "#00509f", "--color-primary-soft": "#e6f0fa", "--color-primary-fg": "#ffffff" }, nguon: "dathang.365group.com.vn, resources/css/app.css" },
  { id: "auto365", ten: "auto365 (đèn, camera, phụ kiện, xe điện)", phamVi: "web", hotline: "0365365911", zalo: "https://zalo.me/0365365911", vars: { "--color-primary": "#d0161d", "--color-primary-hover": "#c1141b", "--color-primary-soft": "#fdf0f0", "--color-primary-fg": "#ffffff" }, nguon: "auto365.vn, CSS nút .dm-buy và .dm-buy:hover (site-*.css). Màu nền nhạt: chưa xác nhận, tự pha." },
  { id: "auto365-phim", ten: "auto365 (phim, PPF, đổi màu)", phamVi: "web", hotline: "0365365365", zalo: "https://zalo.me/0365365365", vars: { "--color-primary": "#d0161d", "--color-primary-hover": "#c1141b", "--color-primary-soft": "#fdf0f0", "--color-primary-fg": "#ffffff" }, nguon: "auto365.vn, CSS nút .dm-buy và .dm-buy:hover (site-*.css). Màu nền nhạt: chưa xác nhận, tự pha." },
  { id: "x-light", ten: "x-light", phamVi: "web", hotline: "19009365", zalo: ZALO_OA, vars: { "--color-primary": "#008fd5", "--color-primary-hover": "#0072ab", "--color-primary-soft": "#eef8fd", "--color-primary-fg": "#ffffff", "--shop-price": "#222222" }, nguon: "x-light.vn, CSS nút .xl-news-search__btn và :hover (app-*.css), giá strong.price. Màu nền nhạt: chưa xác nhận, tự pha." },
  { id: "gtr", ten: "gtr", phamVi: "web", hotline: "19009365", zalo: ZALO_OA, vars: { "--color-primary": "#eaa12b", "--color-primary-hover": "#9a6408", "--color-primary-soft": "#fdf6ea", "--color-primary-fg": "#111111", "--shop-price": "#222222" }, nguon: "gtrvietnam.com, CSS .xl-chip.is-active và biến --tw-color-brand, --tw-color-brand-ink (app-*.css). Màu nền nhạt: chưa xác nhận, tự pha." },
  { id: "titan", ten: "titan (titanvietnam)", phamVi: "web", hotline: "19009365", zalo: ZALO_OA, vars: { "--color-primary": "#b9168d", "--color-primary-hover": "#8f1470", "--color-primary-soft": "#fcf0f8", "--color-primary-fg": "#ffffff" }, nguon: "titanvietnam.vn, biến --color-brand và --color-brand-dark (web.css). Màu nền nhạt: chưa xác nhận, tự pha." },
  { id: "titanmoto", ten: "titanmoto", phamVi: "web", hotline: "0586365365", zalo: "https://zalo.me/0586365365", vars: { "--color-primary": "#444095", "--color-primary-hover": "#35327a", "--color-primary-soft": "#f2f2f9", "--color-primary-fg": "#ffffff", "--shop-price": "#222222" }, nguon: "titanmoto.vn, CSS nút Tư vấn .cp-fab và :hover (trong trang). Web này còn dùng #b9168d ở chân trang. Màu nền nhạt: chưa xác nhận, tự pha." },
  { id: "3m", ten: "3m", phamVi: "web", hotline: "19009365", zalo: ZALO_OA, vars: { "--color-primary": "#c80000", "--color-primary-hover": "#991b1b", "--color-primary-soft": "#fdf0f0", "--color-primary-fg": "#ffffff" }, nguon: "3m.365group.com.vn, CSS .btn-primary và :hover (site.css). 3mproshop.vn đang báo lỗi 503 nên chưa xem được. Màu nền nhạt: chưa xác nhận, tự pha." },
  { id: "aescar", ten: "aescar", phamVi: "web", hotline: "0586365365", zalo: "https://zalo.me/0586365365", vars: { "--color-primary": "#e3262e", "--color-primary-hover": "#cf0008", "--color-primary-soft": "#fef0f0", "--color-primary-fg": "#ffffff" }, nguon: "aescar.vn, nút .nav-call và biến --clr-main. Dùng --clr-main làm màu đậm khi rê chuột: chưa xác nhận. Màu nền nhạt: tự pha." },
];

/* Luật chung, tự thêm vào mọi câu lệnh cho AI. */
export const LUAT_CHUNG = [
  "Dùng đúng component và class của @365/ui, không tự chế bản giống (DESIGN.md mục 3).",
  "Màu chỉ lấy từ biến --color-*, không ghi mã màu cứng (mục 6).",
  "Không emoji, không gradient. Tiêu đề và nút chỉ viết hoa chữ đầu câu (mục 1, 6).",
  "Dùng được bằng bàn phím, thấy rõ ô đang chọn, vùng chạm trên điện thoại từ 44px (mục 5.3).",
  "Trang không được cuộn ngang ở màn 390px (mục 5.3).",
];

const KIT = ["kit.css"];
const UI = ["components.css", "patterns.css"];
const SHOP = ["shop.css"];
const ANH = `// Ảnh ví dụ, thay bằng ảnh thật
const ANH = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 30'><rect width='40' height='30' fill='gainsboro'/><circle cx='20' cy='15' r='8' fill='slategray'/><circle cx='20' cy='15' r='5' fill='whitesmoke'/></svg>";`;

export const MAU = [
  /* ------------------------------ NỘI BỘ: nút ------------------------------ */
  {
    id: "nut", ten: "Nút bấm", loai: "nut", phamVi: "noi-bo", exports: ["Button"], css: KIT,
    moTa: "Bốn kiểu: chính, thường, chìm, xoá. Có cỡ nhỏ và nút chỉ có icon.",
    khiNao: "Khi người dùng bấm để làm một việc: lưu, thêm, xoá, xuất file. Muốn chuyển trang thì dùng Nút dẫn trang.",
    luat: ["Mỗi màn hình chỉ 1 nút chính (mục 4b).", "Chữ nút tối đa 3 từ, không xuống dòng (mục 4b).", "Nút trong bảng dùng size=\"sm\" (mục 4b).", "Nút chỉ có icon phải có aria-label (mục 5.3)."],
    code: `import { Button } from "@365/ui";
import { Download, Plus, Trash2 } from "lucide-react";

export default function NutBam() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <Button variant="primary" icon={Plus}>Thêm phiếu</Button>
      <Button icon={Download}>Xuất Excel</Button>
      <Button variant="ghost">Bỏ qua</Button>
      <Button variant="danger">Xoá phiếu</Button>
      <Button disabled>Đang khoá</Button>
      <Button variant="danger" iconOnly icon={Trash2} aria-label="Xoá phiếu PN-0001" />
    </div>
  );
}`,
  },
  {
    id: "nut-dan-trang", ten: "Nút dẫn trang và link chữ", loai: "nut", phamVi: "noi-bo", exports: ["ButtonLink", "TextLink"], css: KIT,
    moTa: "Nhìn như nút hoặc chữ, bấm vào thì mở trang khác.",
    khiNao: "Khi bấm để sang trang khác. Việc chính của trang dùng dáng nút, việc phụ như xem lịch sử dùng link chữ.",
    luat: ["Next.js: truyền as={Link} để chuyển trang không tải lại (README).", "Link phụ dùng tone=\"muted\" (mục 4b)."],
    tuKhoa: "liên kết đường dẫn",
    code: `import { ButtonLink, TextLink } from "@365/ui";
import { ExternalLink, History } from "lucide-react";

export default function NutDanTrang() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
      <ButtonLink href="#tao-phieu" variant="primary">Tạo phiếu nhập</ButtonLink>
      <ButtonLink href="#huong-dan" icon={ExternalLink}>Xem hướng dẫn</ButtonLink>
      <TextLink href="#ho-so">Mở hồ sơ</TextLink>
      <TextLink href="#lich-su" tone="muted" icon={History}>Lịch sử</TextLink>
    </div>
  );
}`,
  },
  {
    id: "nhom-nut-chon", khung: "giua", ten: "Nhóm nút chọn một", loai: "nut", phamVi: "noi-bo", exports: ["ToggleGroup"], css: UI,
    moTa: "Vài nút dính nhau, chọn một trong số đó.",
    khiNao: "Khi có 2 đến 4 cách xem cùng một nội dung: ngày, tuần, tháng. Nhiều hơn thì dùng ô chọn.",
    luat: ["Bắt buộc có label nói rõ đang chọn gì (mục 5.3)."], js: "đổi lựa chọn khi bấm (cập nhật aria-checked)",
    tuKhoa: "segmented toggle",
    code: `import { useState } from "react";
import { ToggleGroup } from "@365/ui";

export default function ChonKyXem() {
  const [ky, setKy] = useState("thang");
  return (
    <ToggleGroup label="Kỳ xem" value={ky} onChange={setKy}
      options={[{ value: "ngay", label: "Ngày" }, { value: "tuan", label: "Tuần" }, { value: "thang", label: "Tháng" }]} />
  );
}`,
  },
  /* ------------------------------ NỘI BỘ: form ------------------------------ */
  {
    id: "o-nhap", ten: "Ô nhập có nhãn", loai: "form", phamVi: "noi-bo", exports: ["Field"], css: KIT,
    moTa: "Nhãn, ô nhập, gợi ý và dòng báo lỗi đi cùng nhau.",
    khiNao: "Mọi ô nhập, ô chọn ngắn và ô ghi chú trong form.",
    luat: ["Luôn có nhãn, không dùng chữ mờ thay nhãn (mục 6).", "Ô sai: aria-invalid và câu lỗi nói cách sửa (mục 5.2).", "Danh sách từ 7 mục trở xuống dùng select thường (mục 4c)."],
    tuKhoa: "input select textarea",
    code: `import { Field } from "@365/ui";

export default function ONhap() {
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 420 }}>
      <Field label="Tên khách hàng" hint="Ghi đúng tên trên hoá đơn">
        <input className="kit-input" name="ten" defaultValue="Khách Ví Dụ" />
      </Field>
      <Field label="Số điện thoại" error="Số điện thoại phải đủ 10 số">
        <input className="kit-input" name="sdt" type="tel" defaultValue="0900 000" aria-invalid />
      </Field>
      <Field label="Kho nhận">
        <select className="kit-input" name="kho"><option>Kho Hà Nội</option><option>Kho Sài Gòn</option></select>
      </Field>
    </div>
  );
}`,
  },
  {
    id: "o-chon-tim", ten: "Ô chọn có tìm kiếm", loai: "form", phamVi: "noi-bo", exports: ["SearchSelect"], css: KIT,
    moTa: "Gõ vài chữ để tìm trong danh sách dài, không cần gõ dấu.",
    khiNao: "Chọn khách, hàng, nhân viên, kho khi danh sách dài hơn 7 mục.",
    luat: ["Trên 7 mục mới dùng, ít hơn dùng select thường (mục 4c).", "Nhãn viết dạng MÃ · Tên, mã tự in đậm (README)."],
    js: "mở danh sách và tìm. Không có JavaScript thì dùng <select class=\"kit-input\">",
    tuKhoa: "combobox dropdown",
    code: `import { useState } from "react";
import { SearchSelect } from "@365/ui";

const KHACH = ["An", "Bình", "Cường", "Dũng", "Giang", "Hà", "Khánh", "Lan", "Minh"].map((ten, i) => ({
  value: "kh" + i, label: "KH00" + (i + 1) + " · Khách Ví Dụ " + ten, hint: "0900 000 00" + (i + 1),
}));

export default function OChonKhach() {
  const [id, setId] = useState("kh1");
  return (
    <div style={{ display: "grid", gap: 4, maxWidth: 420 }}>
      <label htmlFor="khach">Khách hàng</label>
      <SearchSelect id="khach" value={id} onChange={setId} options={KHACH} placeholder="Chọn khách" searchPlaceholder="Tìm mã, tên khách" />
    </div>
  );
}`,
  },
  {
    id: "o-ngay", ten: "Ô chọn ngày", loai: "form", phamVi: "noi-bo", exports: ["DateInput"], css: KIT,
    moTa: "Luôn hiện ngày/tháng/năm, tự thêm dấu gạch, có nút mở lịch.",
    khiNao: "Mọi chỗ nhập ngày. Không dùng ô ngày có sẵn của trình duyệt.",
    luat: ["Hiện dd/mm/yyyy, lưu yyyy-mm-dd (mục 5.1).", "Ngày hôm nay lấy từ todayVN(), không lấy giờ máy (mục 4c)."],
    js: "tự thêm dấu gạch, kiểm ngày sai và mở lịch", tuKhoa: "date lịch",
    code: `import { useState } from "react";
import { DateInput } from "@365/ui";

export default function ONgay() {
  const [ngay, setNgay] = useState("2026-12-22");
  return (
    <div style={{ display: "grid", gap: 4, maxWidth: 240 }}>
      <label htmlFor="ngay">Ngày nhập kho</label>
      <DateInput id="ngay" value={ngay} onChange={setNgay} />
    </div>
  );
}`,
  },
  {
    id: "cong-tac", ten: "Công tắc bật tắt", loai: "form", phamVi: "noi-bo", exports: ["Switch"], css: UI,
    moTa: "Gạt một cái là có hiệu lực ngay.",
    khiNao: "Bật hoặc tắt một cài đặt, không cần bấm Lưu. Trong form có nút Lưu thì dùng ô tick.",
    luat: ["Luôn có nhãn đi kèm (mục 5.3)."], js: "đổi aria-checked khi bấm", tuKhoa: "switch toggle",
    code: `import { useState } from "react";
import { Switch } from "@365/ui";

export default function CongTac() {
  const [bat, setBat] = useState(true);
  return (
    <div style={{ maxWidth: 420 }}>
      <Switch checked={bat} onChange={setBat} label="Nhận thông báo khi có phiếu mới" />
      <Switch checked={false} onChange={() => {}} disabled label="Khoá sổ tháng (cần quyền kế toán)" />
    </div>
  );
}`,
  },
  {
    id: "o-tick", ten: "Ô tick và ô chọn tròn", loai: "form", phamVi: "noi-bo", exports: [], css: UI,
    moTa: "Tick nhiều mục, hoặc chọn đúng một mục trong vài mục.",
    khiNao: "Trong form có nút Lưu. Chọn nhiều dùng ô vuông, chọn một dùng ô tròn.",
    luat: ["Bọc cả ô và chữ trong label để bấm vào chữ cũng được (mục 5.3).", "Mẫu này chỉ có class CSS, chưa có component React riêng (README)."],
    tuKhoa: "checkbox radio",
    code: `export default function OTick() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <fieldset style={{ border: 0, margin: 0, padding: 0, display: "grid" }}>
        <legend>In kèm phiếu</legend>
        <label className="ui-check"><input type="checkbox" name="in" value="tem" defaultChecked /> Tem bảo hành</label>
        <label className="ui-check"><input type="checkbox" name="in" value="seri" /> Danh sách seri</label>
      </fieldset>
      <fieldset style={{ border: 0, margin: 0, padding: 0, display: "grid" }}>
        <legend>Khổ giấy</legend>
        <label className="ui-check"><input type="radio" name="kho-giay" value="a4" defaultChecked /> A4</label>
        <label className="ui-check"><input type="radio" name="kho-giay" value="a5" /> A5</label>
      </fieldset>
    </div>
  );
}`,
  },
  {
    id: "bo-loc", ten: "Hàng lọc danh sách", loai: "form", phamVi: "noi-bo", exports: ["FilterBar"], css: KIT,
    moTa: "Ô tìm và vài bộ lọc hay dùng, phần còn lại nằm sau nút Lọc thêm.",
    khiNao: "Trên đầu mọi trang danh sách.",
    luat: ["Hàng đầu chỉ 1 ô tìm và tối đa 3 lọc, còn lại để trong advanced (mục 4c).", "Đặt ngay dưới tiêu đề trang, trên hàng tab (mục 4b)."],
    js: "mở phần Lọc thêm", tuKhoa: "filter tìm kiếm",
    code: `import { Button, Field, FilterBar } from "@365/ui";

export default function HangLoc() {
  return (
    <FilterBar advancedCount={1} onSubmit={(e) => e.preventDefault()} actions={<Button type="submit" variant="primary">Lọc</Button>}
      advanced={<Field label="Người tạo"><input className="kit-input" name="nguoi-tao" defaultValue="Nhân viên ví dụ" /></Field>}>
      <Field label="Tìm phiếu"><input className="kit-input" type="search" name="q" placeholder="Mã phiếu, tên khách" /></Field>
      <Field label="Trạng thái"><select className="kit-input" name="tt"><option>Tất cả</option><option>Chờ duyệt</option><option>Đã duyệt</option></select></Field>
    </FilterBar>
  );
}`,
  },
  /* ------------------------------ NỘI BỘ: bảng ------------------------------ */
  {
    id: "bang-du-lieu", rongThe: 860, ten: "Bảng dữ liệu", loai: "bang", phamVi: "noi-bo", exports: ["DataTable", "TableToolbar", "RowActions"], css: KIT,
    moTa: "Bảng có sắp xếp cột, số căn phải. Trên điện thoại mỗi dòng thành một thẻ.",
    khiNao: "Mọi danh sách nhiều cột: phiếu, đơn hàng, nhân viên, khách, bảng giá.",
    luat: ["Hàng cao 44px, chữ 14px, số căn phải (mục 4c).", "Nút công cụ ở hàng riêng trên bảng, không đè lên bảng (mục 4b).", "Cột đầu của thẻ điện thoại đặt mobile: \"title\" (mục 4c)."],
    js: "sắp xếp cột", tuKhoa: "table danh sách sắp xếp",
    code: `import { useState } from "react";
import { Button, DataTable, RowActions, StatusBadge, TableToolbar, type SortDir } from "@365/ui";
import { Download } from "lucide-react";

type Phieu = { ma: string; khach: string; ngay: string; tien: number; xong: boolean };
// Dữ liệu ví dụ
const PHIEU: Phieu[] = [
  { ma: "PN-0001", khach: "Khách Ví Dụ An", ngay: "20/12/2026", tien: 1250000, xong: true },
  { ma: "PN-0002", khach: "Khách Ví Dụ Bình", ngay: "21/12/2026", tien: 15500000, xong: false },
  { ma: "PN-0003", khach: "Khách Ví Dụ Cường", ngay: "22/12/2026", tien: 820000, xong: false },
];

export default function BangPhieu() {
  const [sort, setSort] = useState<{ key: string; dir: SortDir }>({ key: "tien", dir: "desc" });
  const rows = [...PHIEU].sort((a, b) => (sort.key === "tien" ? a.tien - b.tien : a.ma.localeCompare(b.ma)) * (sort.dir === "asc" ? 1 : -1));
  return (
    <div>
      <TableToolbar start="3 phiếu"><Button size="sm" icon={Download}>Xuất Excel</Button></TableToolbar>
      <DataTable caption="Danh sách phiếu nhập" rows={rows} rowKey={(r) => r.ma} sort={sort} onSortChange={setSort}
        columns={[
          { key: "ma", header: "Mã phiếu", sortable: true, mobile: "title" },
          { key: "khach", header: "Khách hàng" },
          { key: "ngay", header: "Ngày" },
          { key: "tien", header: "Số tiền", num: true, sortable: true, cell: (r) => r.tien.toLocaleString("vi-VN") },
          { key: "xong", header: "Trạng thái", cell: (r) => <StatusBadge tone={r.xong ? "success" : "warning"}>{r.xong ? "Đã duyệt" : "Chờ duyệt"}</StatusBadge> },
          { key: "nut", header: "", mobile: "actions", cell: (r) => <RowActions><Button size="sm" aria-label={"Xem phiếu " + r.ma}>Xem</Button></RowActions> },
        ]} />
    </div>
  );
}`,
  },
  {
    id: "phan-trang", ten: "Phân trang", loai: "bang", phamVi: "noi-bo", exports: ["Pagination"], css: UI,
    moTa: "Chuyển trang của danh sách dài, có dấu ba chấm khi nhiều trang.",
    khiNao: "Dưới bảng khi danh sách dài hơn một trang.",
    luat: ["Đặt ngay dưới bảng (mục 4).", "Muốn giữ trang khi tải lại thì dùng hrefFor thay onChange (README)."],
    js: "chuyển trang (hoặc đổi nút thành link)", tuKhoa: "pagination trang sau",
    code: `import { useState } from "react";
import { Pagination } from "@365/ui";

export default function PhanTrang() {
  const [trang, setTrang] = useState(4);
  return <Pagination page={trang} pageCount={12} onChange={setTrang} />;
}`,
  },
  /* ------------------------------ NỘI BỘ: menu ------------------------------ */
  {
    id: "tab", ten: "Hàng tab", loai: "menu", phamVi: "noi-bo", exports: ["KitTabs"], css: KIT,
    moTa: "Chia một trang thành vài phần, có số đếm bên cạnh.",
    khiNao: "Lọc danh sách theo trạng thái, hoặc chuyển giữa các phần của cùng một trang.",
    luat: ["Đây là kiểu tab duy nhất dùng cho trang mới (CHANGELOG 0.25.0).", "Mỗi tab một địa chỉ thì truyền href (mục 4b)."],
    js: "đổi tab khi bấm. Nếu mỗi tab là một trang, đổi nút thành link <a class=\"kit-tab\">",
    code: `import { useState } from "react";
import { KitTabs } from "@365/ui";

const TAB = [
  { key: "tat-ca", label: "Tất cả", count: 48 },
  { key: "cho-duyet", label: "Chờ duyệt", count: 5 },
  { key: "da-duyet", label: "Đã duyệt", count: 43 },
];

export default function HangTab() {
  const [chon, setChon] = useState("tat-ca");
  return <KitTabs label="Lọc theo trạng thái" items={TAB.map((t) => ({ ...t, current: t.key === chon, onSelect: () => setChon(t.key) }))} />;
}`,
  },
  {
    id: "tab-kem-noi-dung", ten: "Tab kèm nội dung (bản cũ)", loai: "menu", phamVi: "noi-bo", exports: ["Tabs"], css: UI,
    moTa: "Tab tự ẩn hiện phần nội dung bên dưới. Giữ cho trang cũ.",
    khiNao: "Chỉ khi sửa trang đang dùng sẵn. Trang mới dùng Hàng tab.",
    luat: ["Sẽ bỏ khi các hệ thống chuyển xong sang KitTabs, không thêm chỗ dùng mới (CHANGELOG 0.25.0)."],
    js: "ẩn hiện nội dung khi đổi tab",
    code: `import { Tabs } from "@365/ui";

export default function TabKemNoiDung() {
  return (
    <Tabs label="Hồ sơ nhân viên" items={[
      { id: "chung", label: "Thông tin chung", content: <p>Nhân viên ví dụ, phòng Kho.</p> },
      { id: "hop-dong", label: "Hợp đồng", content: <p>Hợp đồng ví dụ, hết hạn 31/12/2027.</p> },
      { id: "luong", label: "Lương", content: null, disabled: true },
    ]} />
  );
}`,
  },
  {
    id: "duong-dan-trang", khung: "giua", ten: "Đường dẫn trang", loai: "menu", phamVi: "noi-bo", exports: ["Breadcrumbs"], css: UI,
    moTa: "Cho biết đang ở đâu và quay lại cấp trên.",
    khiNao: "Trang chi tiết nằm sâu từ 2 cấp trở lên.",
    luat: ["Thứ tự cố định: đường dẫn, tiêu đề, rồi nút (mục 3).", "Mục cuối là trang đang xem, không có link (mục 3)."],
    tuKhoa: "breadcrumb",
    code: `import { Breadcrumbs } from "@365/ui";

export default function DuongDan() {
  return <Breadcrumbs items={[{ label: "Kho", href: "#kho" }, { label: "Phiếu nhập", href: "#phieu-nhap" }, { label: "PN-0001" }]} />;
}`,
  },
  {
    id: "menu-thao-tac", khung: "giua", moSan: true, ten: "Menu thao tác của một dòng", loai: "menu", phamVi: "noi-bo", exports: ["RowActionsMenu"], css: KIT,
    moTa: "Nút ba chấm cuối dòng, bấm ra các việc làm được với dòng đó.",
    khiNao: "Dòng trong bảng có từ 2 thao tác trở lên.",
    luat: ["Không xếp nhiều nút chồng nhau trong ô, gom vào menu này (README).", "Việc xoá, huỷ đặt danger, tự xuống cuối và có màu đỏ (README)."],
    js: "mở và đóng menu", tuKhoa: "dropdown ba chấm hành động",
    code: `import { RowActionsMenu } from "@365/ui";
import { Eye, History, Printer, Trash2 } from "lucide-react";

export default function MenuThaoTac() {
  return (
    <RowActionsMenu recordLabel="PN-0001" items={[
      { label: "Xem chi tiết", icon: Eye, href: "#pn-0001" },
      { label: "In phiếu", icon: Printer, onSelect: () => {} },
      { label: "Lịch sử", icon: History, onSelect: () => {} },
      { label: "Xoá phiếu", icon: Trash2, danger: true, onSelect: () => {} },
    ]} />
  );
}`,
    html: `<div class="kit-row-menu">
  <button type="button" class="kit-row-menu__trigger" aria-haspopup="menu" aria-expanded="true" aria-label="Thao tác PN-0001">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>
  </button>
</div>
<!-- Danh sách: đặt position cố định cạnh nút, thêm thuộc tính hidden khi đóng -->
<div class="kit-row-menu__list" role="menu" aria-label="Thao tác PN-0001" style="width: 208px">
  <a class="kit-row-menu__item" role="menuitem" href="#pn-0001"><span class="kit-row-menu__label">Xem chi tiết</span></a>
  <button type="button" class="kit-row-menu__item" role="menuitem"><span class="kit-row-menu__label">In phiếu</span></button>
  <button type="button" class="kit-row-menu__item" role="menuitem"><span class="kit-row-menu__label">Lịch sử</span></button>
  <button type="button" class="kit-row-menu__item" role="menuitem" data-danger data-separator><span class="kit-row-menu__label">Xoá phiếu</span></button>
</div>`,
  },
  {
    id: "doi-he-thong", rongThe: 860, moSan: true, ten: "Nút đổi hệ thống", loai: "menu", phamVi: "noi-bo", exports: ["SystemSwitcher"], css: [],
    moTa: "Bấm ra danh sách hệ thống 365 để chuyển nhanh.",
    khiNao: "Trên thanh trên cùng của mọi hệ thống nội bộ.",
    luat: ["Mỗi hệ thống tự truyền danh sách và địa chỉ (README).", "Cần Tailwind v4 trong app, vì component này dùng lớp Tailwind (README)."],
    js: "mở danh sách hệ thống. App phải có Tailwind v4", tuKhoa: "switcher cổng", khung: "phai",
    code: `import { SystemSwitcher } from "@365/ui";

export default function DoiHeThong() {
  return (
    <SystemSwitcher portalHref="#cong" current="kho" systems={[
      { code: "kho", name: "Kho", href: "#kho", color: "teal" },
      { code: "nhan-su", name: "Nhân sự", href: "#nhan-su", color: "chocolate" },
      { code: "crm", name: "CRM", href: "#crm", color: "crimson" },
      { code: "dat-hang", name: "Đặt hàng", href: "#dat-hang", color: "royalblue" },
    ]} />
  );
}`,
  },
  {
    id: "menu-day-dien-thoai", ten: "Menu đáy điện thoại", loai: "menu", phamVi: "noi-bo", exports: ["SoftTabBar"], css: ["soft.css"], mobile: true, khung: "trang",
    moTa: "Thanh nổi dưới đáy với tối đa 5 mục chính.",
    khiNao: "Màn hình điện thoại của hệ thống nội bộ.",
    luat: ["Tối đa 5 mục, nhiều hơn gom vào mục Thêm (mục 3).", "Mục đang mở đặt current (mục 3)."],
    tuKhoa: "tab bar bottom mobile",
    code: `import { SoftPage, SoftSection, SoftTabBar } from "@365/ui";
import { Bell, House, Package, User } from "lucide-react";

export default function MenuDay() {
  return (
    <SoftPage>
      <SoftSection title="Hôm nay"><p style={{ padding: 16 }}>Nội dung trang ví dụ.</p></SoftSection>
      <SoftTabBar items={[
        { label: "Trang chủ", icon: House, href: "#trang-chu", current: true },
        { label: "Kho", icon: Package, href: "#kho" },
        { label: "Thông báo", icon: Bell, href: "#thong-bao", count: 3 },
        { label: "Tài khoản", icon: User, href: "#tai-khoan" },
      ]} />
    </SoftPage>
  );
}`,
  },
  {
    id: "luoi-menu", ten: "Lưới menu điện thoại", loai: "menu", phamVi: "noi-bo", exports: ["SoftGrid", "SoftPage", "SoftSection"], css: ["soft.css"], mobile: true, khung: "trang",
    moTa: "Các ô icon bốn cột để mở nhanh chức năng.",
    khiNao: "Trang chủ trên điện thoại, khi có từ 4 đến 12 chức năng.",
    luat: ["Tên ô ngắn, tối đa 2 dòng (CHANGELOG 0.26.0).", "Chỉ hiện chức năng người dùng có quyền (mục 5.1, luật 10)."],
    code: `import { SoftGrid, SoftPage, SoftSection } from "@365/ui";
import { ClipboardList, Package, PackageCheck, Truck, Users, Wrench } from "lucide-react";

export default function LuoiMenu() {
  return (
    <SoftPage>
      <SoftSection title="Kho">
        <SoftGrid items={[
          { label: "Nhập kho", icon: PackageCheck, href: "#nhap" },
          { label: "Xuất kho", icon: Truck, href: "#xuat" },
          { label: "Tồn kho", icon: Package, href: "#ton" },
          { label: "Bảo hành", icon: Wrench, href: "#bao-hanh" },
          { label: "Kiểm kê", icon: ClipboardList, href: "#kiem-ke" },
          { label: "Khách hàng", icon: Users, href: "#khach" },
        ]} />
      </SoftSection>
    </SoftPage>
  );
}`,
  },
  {
    id: "danh-sach-cai-dat", ten: "Danh sách mục bấm vào", loai: "menu", phamVi: "noi-bo", exports: ["SoftList"], css: ["soft.css"], mobile: true, khung: "trang",
    moTa: "Từng dòng có icon, chữ và mũi tên, giống phần Cài đặt điện thoại.",
    khiNao: "Trang tài khoản, cài đặt, hoặc menu phụ trên điện thoại.",
    luat: ["Việc nguy hiểm như đăng xuất, xoá đặt danger (CHANGELOG 0.26.0)."],
    code: `import { SoftList, SoftPage, SoftSection } from "@365/ui";
import { Bell, KeyRound, LogOut, UserRound } from "lucide-react";

export default function CaiDat() {
  return (
    <SoftPage>
      <SoftSection title="Tài khoản">
        <SoftList items={[
          { label: "Thông tin cá nhân", icon: UserRound, href: "#ca-nhan" },
          { label: "Đổi mật khẩu", icon: KeyRound, href: "#mat-khau" },
          { label: "Thông báo", icon: Bell, href: "#thong-bao", value: "Đang bật" },
          { label: "Đăng xuất", icon: LogOut, danger: true, onSelect: () => {} },
        ]} />
      </SoftSection>
    </SoftPage>
  );
}`,
  },
  {
    id: "muc-dong-mo", ten: "Mục đóng mở", loai: "menu", phamVi: "noi-bo", exports: ["Accordion"], css: UI,
    moTa: "Bấm tiêu đề để mở phần nội dung bên dưới.",
    khiNao: "Phần hướng dẫn hoặc thông tin phụ, không phải ai cũng cần đọc.",
    luat: ["Không giấu thông tin bắt buộc phải đọc trong mục đóng (mục 5.2)."],
    tuKhoa: "accordion gấp",
    code: `import { Accordion } from "@365/ui";

export default function MucDongMo() {
  return (
    <Accordion items={[
      { title: "Cách nhập kho", content: "Quét mã, kiểm số lượng rồi bấm Lưu.", open: true },
      { title: "Khi hàng thiếu", content: "Ghi số thực nhận và chọn lý do." },
      { title: "Ai được duyệt phiếu", content: "Trưởng kho và kế toán kho." },
    ]} />
  );
}`,
  },
  /* ------------------------------ NỘI BỘ: thẻ ------------------------------ */
  {
    id: "the-khung", ten: "Thẻ khung nội dung", loai: "the", phamVi: "noi-bo", exports: ["Card"], css: KIT,
    moTa: "Khung trắng bo góc, có tiêu đề, gom một nhóm thông tin.",
    khiNao: "Chia trang chi tiết hoặc trang tổng quan thành từng phần.",
    luat: ["Bo góc 12px, bóng rất nhẹ, không lồng thẻ trong thẻ (mục 2.3)."],
    code: `import { Card } from "@365/ui";

export default function TheKhung() {
  return (
    <Card title="Thông tin phiếu">
      <p>Phiếu PN-0001, tạo ngày 22/12/2026.</p>
      <p>Người tạo: Nhân viên ví dụ.</p>
    </Card>
  );
}`,
  },
  {
    id: "the-so-lieu", ten: "Thẻ số liệu", loai: "the", phamVi: "noi-bo", exports: ["StatCard", "StatGrid"], css: KIT,
    moTa: "Một con số lớn kèm tên và dòng giải thích.",
    khiNao: "Đầu trang tổng quan, tối đa 5 số quan trọng nhất.",
    luat: ["Tối đa 5 thẻ một hàng (mục 4).", "Bấm vào số phải mở được danh sách gốc (mục 5.1, luật 11).", "Số viết 1.250.000, rút gọn viết 1,25M (mục 5.1)."],
    tuKhoa: "kpi thống kê dashboard",
    code: `import { StatCard, StatGrid } from "@365/ui";
import { Clock, Package, TriangleAlert } from "lucide-react";

export default function TheSoLieu() {
  return (
    <StatGrid label="Số liệu kho, dữ liệu ví dụ">
      <StatCard label="Tồn kho" value="15.500" hint="Sản phẩm" icon={Package} tone="primary" href="#ton-kho" />
      <StatCard label="Chờ duyệt" value="12" hint="3 phiếu quá hạn" icon={Clock} tone="warning" href="#cho-duyet" />
      <StatCard label="Sắp hết hàng" value="7" hint="Dưới mức tối thiểu" icon={TriangleAlert} tone="danger" href="#sap-het" />
    </StatGrid>
  );
}`,
  },
  {
    id: "so-lieu-dien-thoai", ten: "Số liệu và chip lọc điện thoại", loai: "the", phamVi: "noi-bo", exports: ["SoftStats", "SoftChips", "SoftTitle"], css: ["soft.css"], mobile: true, khung: "trang",
    moTa: "Hai ô số cạnh nhau, tiêu đề có mũi tên và hàng chip lọc cuộn ngang.",
    khiNao: "Đầu màn hình điện thoại của trang tổng quan hoặc danh sách.",
    luat: ["SoftStats nhận đúng 2 mục (CHANGELOG 0.26.0)."], js: "đổi chip đang chọn",
    code: `import { useState } from "react";
import { SoftChips, SoftPage, SoftStats, SoftTitle } from "@365/ui";

export default function SoLieuDienThoai() {
  const [loc, setLoc] = useState("tat-ca");
  return (
    <SoftPage>
      <SoftTitle href="#phieu">Phiếu hôm nay</SoftTitle>
      <SoftStats items={[
        { label: "Đã nhập", value: "24", hint: "Dữ liệu ví dụ", href: "#nhap" },
        { label: "Đã xuất", value: "18", hint: "Dữ liệu ví dụ", href: "#xuat" },
      ]} />
      <SoftChips value={loc} onChange={setLoc} items={[
        { value: "tat-ca", label: "Tất cả" }, { value: "cho", label: "Chờ duyệt", count: 5 }, { value: "xong", label: "Đã duyệt" },
      ]} />
    </SoftPage>
  );
}`,
  },
  {
    id: "nhom-nguoi", khung: "giua", ten: "Nhóm người tham gia", loai: "the", phamVi: "noi-bo", exports: [], css: UI,
    moTa: "Vài hình tròn chữ cái đầu tên, xếp chồng nhau.",
    khiNao: "Cho biết ai đang tham gia một việc, khi chỗ hiển thị hẹp.",
    luat: ["Hiện tối đa 3 người, còn lại ghi +N (README).", "Mẫu này chỉ có class CSS, chưa có component React riêng (README)."],
    tuKhoa: "avatar ảnh đại diện",
    code: `export default function NhomNguoi() {
  return (
    <span className="ui-avatar-group" role="img" aria-label="An, Bình, Cường và 4 người khác">
      <span className="ui-avatar">AN</span>
      <span className="ui-avatar">BI</span>
      <span className="ui-avatar">CU</span>
      <span className="ui-avatar ui-avatar--more">+4</span>
    </span>
  );
}`,
  },
  /* ------------------------------ NỘI BỘ: hộp thoại ------------------------------ */
  {
    id: "hop-thoai", rongThe: 860, khung: "giua", moSan: true, ten: "Hộp thoại", loai: "hop-thoai", phamVi: "noi-bo", exports: ["Dialog"], css: UI,
    moTa: "Cửa sổ nhỏ hiện giữa màn hình. Trên điện thoại trượt lên từ đáy.",
    khiNao: "Nhập nhanh vài ô hoặc xem một thông tin ngắn mà không rời trang.",
    luat: ["Nút chính nằm cuối bên phải (mục 3).", "Phím Esc và nút X đều đóng được (mục 5.3).", "Form dài hơn 6 ô thì làm trang riêng (mục 4)."],
    js: "mở, đóng và giữ phím Tab trong hộp", tuKhoa: "modal popup dialog",
    code: `import { useState } from "react";
import { Dialog } from "@365/ui";

export default function HopThoai() {
  const [mo, setMo] = useState(false);
  return (
    <>
      <button type="button" className="ui-btn ui-btn--primary ui-touch" onClick={() => setMo(true)}>Đổi kho nhận</button>
      <Dialog open={mo} onClose={() => setMo(false)} title="Đổi kho nhận" footer={
        <>
          <button type="button" className="ui-btn" onClick={() => setMo(false)}>Huỷ</button>
          <button type="button" className="ui-btn ui-btn--primary" onClick={() => setMo(false)}>Lưu</button>
        </>
      }>
        <div className="ui-field">
          <label className="ui-field__label" htmlFor="kho-moi">Kho mới</label>
          <select id="kho-moi"><option>Kho Hà Nội</option><option>Kho Sài Gòn</option></select>
        </div>
      </Dialog>
    </>
  );
}`,
    html: `<div class="ui-scrim">
  <div class="ui-dialog" role="dialog" aria-modal="true" aria-labelledby="doi-kho" data-size="md">
    <header class="ui-dialog__header">
      <h2 id="doi-kho" class="ui-dialog__title">Đổi kho nhận</h2>
      <button type="button" class="ui-dialog__close" aria-label="Đóng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
    </header>
    <div class="ui-dialog__body">
      <div class="ui-field">
        <label class="ui-field__label" for="kho-moi">Kho mới</label>
        <select id="kho-moi" name="kho"><option>Kho Hà Nội</option><option>Kho Sài Gòn</option></select>
      </div>
    </div>
    <footer class="ui-dialog__footer">
      <button type="button" class="ui-btn">Huỷ</button>
      <button type="submit" class="ui-btn ui-btn--primary">Lưu</button>
    </footer>
  </div>
</div>`,
  },
  {
    id: "ngan-keo", rongThe: 860, khung: "giua", moSan: true, ten: "Ngăn kéo cạnh màn hình", loai: "hop-thoai", phamVi: "noi-bo", exports: ["Drawer"], css: UI,
    moTa: "Tấm trượt ra từ cạnh phải để xem nhanh chi tiết.",
    khiNao: "Xem nhanh một dòng trong bảng rồi quay lại danh sách.",
    luat: ["Máy tính trượt từ phải, điện thoại trượt từ dưới (mục 4)."], js: "mở, đóng và giữ phím Tab trong ngăn kéo", tuKhoa: "drawer sheet xem nhanh",
    code: `import { useState } from "react";
import { Drawer } from "@365/ui";

export default function NganKeo() {
  const [mo, setMo] = useState(false);
  return (
    <>
      <button type="button" className="ui-btn ui-touch" onClick={() => setMo(true)}>Xem nhanh PN-0001</button>
      <Drawer open={mo} onClose={() => setMo(false)} title="Phiếu PN-0001">
        <p>Khách Ví Dụ An, ngày 22/12/2026.</p>
        <p>Trạng thái: chờ duyệt.</p>
      </Drawer>
    </>
  );
}`,
    html: `<div class="ui-scrim">
  <div class="ui-dialog ui-drawer" role="dialog" aria-modal="true" aria-labelledby="phieu">
    <header class="ui-dialog__header">
      <h2 id="phieu" class="ui-dialog__title">Phiếu PN-0001</h2>
      <button type="button" class="ui-dialog__close" aria-label="Đóng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
    </header>
    <div class="ui-dialog__body">
      <p>Khách Ví Dụ An, ngày 22/12/2026.</p>
      <p>Trạng thái: chờ duyệt.</p>
    </div>
  </div>
</div>
<!-- Trượt từ trái: thêm ui-drawer--left. Trượt từ dưới: thêm ui-drawer--bottom -->`,
  },
  {
    id: "hoi-lai", khung: "giua", moSan: true, ten: "Hỏi lại trước khi xoá", loai: "hop-thoai", phamVi: "noi-bo", exports: ["ConfirmProvider", "ConfirmDialog"], css: UI,
    moTa: "Hộp hỏi lại để tránh bấm nhầm. Nút Huỷ được chọn sẵn.",
    khiNao: "Trước mọi việc không lấy lại được: xoá, huỷ phiếu, khoá sổ.",
    luat: ["Thay cho window.confirm (mục 5.2).", "Nói rõ sẽ mất gì, nút ghi đúng việc: Xoá phiếu, không ghi Đồng ý (mục 5.2).", "Danh mục đã dùng thì ngưng hoạt động, không xoá (mục 6)."],
    js: "mở hộp và chờ người dùng chọn", tuKhoa: "confirm xác nhận",
    code: `import { useState } from "react";
import { ConfirmProvider, useConfirm } from "@365/ui";

function NutXoa() {
  const hoi = useConfirm();
  const [daXoa, setDaXoa] = useState(false);
  const xoa = async () => {
    if (await hoi({ title: "Xoá phiếu PN-0001?", message: "Phiếu và 3 dòng hàng sẽ mất, không lấy lại được.", confirmText: "Xoá phiếu", cancelText: "Giữ lại", danger: true })) setDaXoa(true);
  };
  return daXoa ? <p role="status">Đã xoá phiếu ví dụ.</p> : <button type="button" className="ui-btn ui-btn--danger ui-touch" onClick={xoa}>Xoá phiếu</button>;
}

// ConfirmProvider chỉ bọc 1 lần ở layout của app
export default function HoiLai() {
  return <ConfirmProvider><NutXoa /></ConfirmProvider>;
}`,
    html: `<div class="ui-scrim">
  <div class="ui-dialog ui-dialog--confirm ui-dialog--danger" role="alertdialog" aria-modal="true" aria-labelledby="hoi-xoa" data-size="sm">
    <header class="ui-dialog__header"><h2 id="hoi-xoa" class="ui-dialog__title">Xoá phiếu PN-0001?</h2></header>
    <div class="ui-dialog__body">Phiếu và 3 dòng hàng sẽ mất, không lấy lại được.</div>
    <footer class="ui-dialog__footer">
      <button type="button" class="ui-btn" autofocus>Giữ lại</button>
      <button type="submit" class="ui-btn ui-btn--danger">Xoá phiếu</button>
    </footer>
  </div>
</div>`,
  },
  {
    id: "xem-anh", khung: "giua", moSan: true, ten: "Xem ảnh phóng to", loai: "hop-thoai", phamVi: "noi-bo", exports: ["Lightbox"], css: UI,
    moTa: "Bấm ảnh nhỏ để xem ảnh lớn trên nền tối.",
    khiNao: "Ảnh chụp hàng, ảnh bảo hành, chứng từ.",
    luat: ["Ảnh phải có chữ mô tả alt (mục 5.3)."], js: "mở và đóng ảnh", tuKhoa: "lightbox gallery hình",
    code: `import { useState } from "react";
import { Lightbox } from "@365/ui";

${ANH}

export default function XemAnh() {
  const [mo, setMo] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setMo(true)} aria-label="Phóng to ảnh ví dụ" style={{ padding: 0, border: 0, background: "none", cursor: "zoom-in" }}>
        <img src={ANH} alt="" width={160} height={120} style={{ display: "block", borderRadius: 12 }} />
      </button>
      <Lightbox open={mo} onClose={() => setMo(false)} src={ANH} alt="Ảnh hàng ví dụ" caption="Ảnh ví dụ, chụp ngày 22/12/2026" />
    </>
  );
}`,
    html: `<div class="ui-lightbox" role="dialog" aria-modal="true" aria-label="Ảnh hàng ví dụ">
  <button type="button" class="ui-lightbox__btn" aria-label="Đóng"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
  <img class="ui-lightbox__img" src="/duong-dan-anh.jpg" alt="Ảnh hàng ví dụ">
  <p class="ui-lightbox__caption">Ảnh ví dụ, chụp ngày 22/12/2026</p>
</div>`,
  },
  /* ------------------------------ NỘI BỘ: thông báo ------------------------------ */
  {
    id: "thong-bao-nhanh", khung: "giua", ten: "Thông báo nhanh ở góc", loai: "thong-bao", phamVi: "noi-bo", exports: ["Toaster"], css: UI,
    moTa: "Hiện ở góc màn hình vài giây rồi tự tắt.",
    khiNao: "Báo kết quả ngay sau khi lưu, gửi, xoá. Lỗi cần đọc kỹ thì dùng Khung thông báo.",
    luat: ["Báo cả khi thành công và khi thất bại (mục 5.2).", "Đặt Toaster 1 lần ở layout (README)."],
    js: "hiện và tự tắt sau 4 giây", tuKhoa: "toast snackbar",
    code: `import { Toaster, toast } from "@365/ui";

// Toaster chỉ đặt 1 lần ở layout của app
export default function ThongBaoNhanh() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <button type="button" className="ui-btn ui-touch" onClick={() => toast.success("Đã lưu phiếu PN-0001")}>Báo thành công</button>
      <button type="button" className="ui-btn ui-touch" onClick={() => toast.error("Chưa lưu được", "Mất mạng, bấm Lưu lại lần nữa.")}>Báo lỗi</button>
      <Toaster />
    </div>
  );
}`,
    html: `<div class="ui-toaster" aria-live="polite">
  <div class="ui-toast ui-toast--ok" role="status">
    <svg class="ui-toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
    <div class="ui-toast__body"><div class="ui-toast__title">Đã lưu phiếu PN-0001</div></div>
    <button type="button" class="ui-toast__close" aria-label="Đóng thông báo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
  </div>
</div>
<!-- Lỗi: ui-toast--danger. Cảnh báo: ui-toast--warn. Tin thường: ui-toast--info -->`,
  },
  {
    id: "khung-thong-bao", ten: "Khung thông báo trong trang", loai: "thong-bao", phamVi: "noi-bo", exports: ["Alert"], css: UI,
    moTa: "Dải thông báo nằm yên trong trang, có 4 mức: tin, tốt, cảnh báo, lỗi.",
    khiNao: "Khi người dùng cần đọc và xử lý trước khi làm tiếp.",
    luat: ["Nói rõ việc cần làm tiếp (mục 5.2).", "Không chỉ dùng màu, luôn có chữ (mục 5.3)."],
    tuKhoa: "alert cảnh báo lỗi",
    code: `import { Alert } from "@365/ui";

export default function KhungThongBao() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Alert tone="danger" title="Chưa gửi được phiếu">Thiếu kho nhận. Chọn kho rồi gửi lại.</Alert>
      <Alert tone="warn" title="Sắp hết hạn">3 phiếu cần duyệt trước 17:00 hôm nay.</Alert>
      <Alert tone="ok" title="Đã đồng bộ">Cập nhật lúc 09:05, 22/12/2026.</Alert>
      <Alert tone="info">Phiếu đã khoá, chỉ xem được.</Alert>
    </div>
  );
}`,
  },
  {
    id: "ghi-chu", ten: "Ghi chú bên cạnh nội dung", loai: "thong-bao", phamVi: "noi-bo", exports: ["Callout"], css: UI,
    moTa: "Đoạn lưu ý có vạch màu bên trái.",
    khiNao: "Giải thích thêm cho một phần của trang, không phải lỗi hay kết quả.",
    luat: ["Mỗi phần tối đa 1 ghi chú (mục 1)."],
    tuKhoa: "callout lưu ý",
    code: `import { Callout } from "@365/ui";

export default function GhiChu() {
  return <Callout title="Lưu ý">Phiếu sau khi duyệt không sửa được số lượng. Cần sửa thì tạo phiếu điều chỉnh.</Callout>;
}`,
  },
  {
    id: "nhan-trang-thai", ten: "Nhãn trạng thái", loai: "thong-bao", phamVi: "noi-bo", exports: ["StatusBadge", "Badge", "StatusDot"], css: ["kit.css", ...UI],
    moTa: "Nhãn nhỏ có màu theo trạng thái, số đếm và chấm tròn.",
    khiNao: "Cho biết trạng thái của phiếu, đơn, nhân viên trong bảng và đầu trang chi tiết.",
    luat: ["Xanh lá: xong. Vàng: chờ. Đỏ: từ chối, lỗi. Xanh dương: thông tin (mục 2.1).", "Mỗi loại trạng thái một nhãn riêng, không gộp (mục 5.1, luật 7).", "Trang mới dùng StatusBadge, Badge dành cho số đếm (mục 4b)."],
    tuKhoa: "badge chip tag",
    code: `import { Badge, StatusBadge, StatusDot } from "@365/ui";

export default function NhanTrangThai() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
      <StatusBadge tone="success">Đã duyệt</StatusBadge>
      <StatusBadge tone="warning">Chờ duyệt</StatusBadge>
      <StatusBadge tone="danger">Từ chối</StatusBadge>
      <StatusBadge tone="info">Đã xuất</StatusBadge>
      <StatusBadge>Nháp</StatusBadge>
      <Badge count={128} />
      <StatusDot tone="ok" label="Đang làm việc" />
    </div>
  );
}`,
  },
  {
    id: "chu-giai-thich", khung: "giua", ten: "Chữ giải thích khi rê chuột", loai: "thong-bao", phamVi: "noi-bo", exports: ["Tooltip"], css: UI,
    moTa: "Rê chuột hoặc chọn bằng bàn phím thì hiện chữ ngắn.",
    khiNao: "Giải thích nút chỉ có icon hoặc chữ viết tắt.",
    luat: ["Thông tin quan trọng phải viết thẳng ra trang, vì điện thoại không rê chuột được (mục 5.3)."],
    tuKhoa: "tooltip gợi ý",
    code: `import { Tooltip } from "@365/ui";
import { Printer } from "lucide-react";

export default function ChuGiaiThich() {
  return (
    <Tooltip text="In phiếu khổ A5">
      <button type="button" className="ui-btn ui-touch" aria-label="In phiếu"><Printer aria-hidden /></button>
    </Tooltip>
  );
}`,
  },
  /* ------------------------------ NỘI BỘ: trống, tải ------------------------------ */
  {
    id: "chua-co-du-lieu", ten: "Khi chưa có dữ liệu", loai: "trang-thai", phamVi: "noi-bo", exports: ["KitEmpty"], css: KIT,
    moTa: "Nói rõ chưa có gì và việc nên làm tiếp.",
    khiNao: "Danh sách trống, hoặc tìm không ra kết quả.",
    luat: ["Không để khung trắng (mục 5.2).", "Có nút làm việc tiếp theo nếu người dùng có quyền (mục 5.2)."],
    tuKhoa: "empty trống rỗng",
    code: `import { Button, KitEmpty } from "@365/ui";
import { PackageOpen } from "lucide-react";

export default function ChuaCoPhieu() {
  return (
    <KitEmpty icon={PackageOpen} title="Chưa có phiếu nhập" action={<Button variant="primary">Tạo phiếu</Button>}>
      Phiếu bạn tạo sẽ hiện ở đây.
    </KitEmpty>
  );
}`,
  },
  {
    id: "tai-loi", ten: "Khi không tải được", loai: "trang-thai", phamVi: "noi-bo", exports: ["EmptyState"], css: UI,
    moTa: "Báo lỗi tải và cho bấm thử lại.",
    khiNao: "Một phần của trang không lấy được dữ liệu. Bỏ error thì thành khung trống thường.",
    luat: ["Nói rõ cách làm tiếp, luôn có nút Thử lại (mục 5.2)."],
    tuKhoa: "error lỗi mạng",
    code: `import { EmptyState } from "@365/ui";
import { CloudOff } from "lucide-react";

export default function TaiLoi() {
  return (
    <EmptyState error icon={<CloudOff />} title="Chưa tải được danh sách" description="Kiểm tra mạng rồi thử lại."
      action={<button type="button" className="ui-btn ui-btn--primary ui-touch">Thử lại</button>} />
  );
}`,
  },
  {
    id: "dang-tai", ten: "Khi đang tải", loai: "trang-thai", phamVi: "noi-bo", exports: ["Skeleton", "Spinner"], css: UI,
    moTa: "Khung xám giữ chỗ cho danh sách, vòng quay cho chỗ nhỏ.",
    khiNao: "Khung xám khi tải bảng hoặc thẻ. Vòng quay khi chờ một nút.",
    luat: ["Vùng đang tải có aria-busy (mục 5.2)."],
    tuKhoa: "loading skeleton spinner",
    code: `import { Skeleton, Spinner } from "@365/ui";

export default function DangTai() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div className="ui-skeleton-list" aria-busy="true"><Skeleton variant="short" /><Skeleton /><Skeleton variant="block" /></div>
      <Spinner label="Đang tải phiếu" />
    </div>
  );
}`,
  },
  /* ------------------------------ NỘI BỘ: đầu trang ------------------------------ */
  {
    id: "dau-trang", ten: "Đầu trang", loai: "dau-trang", phamVi: "noi-bo", exports: ["PageHeader"], css: KIT,
    moTa: "Tiêu đề, một câu mô tả và nút bên phải.",
    khiNao: "Trang ngắn, không cần giữ tiêu đề khi cuộn.",
    luat: ["Mỗi trang đúng 1 tiêu đề h1 (mục 5.3).", "Mô tả tối đa 1 câu (mục 4b)."],
    tuKhoa: "header tiêu đề",
    code: `import { Button, PageHeader } from "@365/ui";
import { Plus } from "lucide-react";

export default function DauTrang() {
  return <PageHeader title="Phiếu nhập kho" description="Phiếu nhập của kho Hà Nội." actions={<Button variant="primary" icon={Plus}>Thêm phiếu</Button>} />;
}`,
  },
  {
    id: "dau-trang-dinh", ten: "Đầu trang dính khi cuộn", loai: "dau-trang", phamVi: "noi-bo", exports: ["StickyPageHeader"], css: KIT, khung: "noi-dung",
    moTa: "Tiêu đề, nút Quay về và nút chính luôn nằm trên khi cuộn.",
    khiNao: "Trang danh sách dài và trang chi tiết.",
    luat: ["Nút Quay về nằm trên tiêu đề, bên trái (mục 4b).", "Nút phụ để trong moreActions, điện thoại tự gom vào nút ba chấm (CHANGELOG 0.20.0)."],
    js: "viền dưới khi cuộn", tuKhoa: "sticky header",
    code: `import { Button, StickyPageHeader } from "@365/ui";
import { Pencil, Printer } from "lucide-react";

export default function DauTrangDinh() {
  return (
    <div style={{ minHeight: 900 }}>
      <StickyPageHeader title="Phiếu PN-0001" description="Tạo ngày 22/12/2026, dữ liệu ví dụ." backHref="#danh-sach"
        moreActions={<Button icon={Printer}>In phiếu</Button>} actions={<Button variant="primary" icon={Pencil}>Sửa</Button>} />
      <p>Cuộn xuống để thấy đầu trang đứng yên.</p>
    </div>
  );
}`,
  },
  {
    id: "khung-ung-dung", rongThe: 860, ten: "Khung hệ thống: menu trái và thanh trên", loai: "dau-trang", phamVi: "noi-bo", exports: [], css: ["base.css", "shell.css"], khung: "trang",
    moTa: "Khung chung của mọi hệ thống: menu trái, thanh trên, phần nội dung.",
    khiNao: "Dựng hệ thống mới hoặc thêm mục menu cho hệ thống đang có.",
    luat: ["Mẫu này chỉ có class CSS. Mỗi hệ thống có component mỏng riêng dùng các class này (README).", "Menu nhóm theo việc, chỉ hiện mục người dùng có quyền (mục 5.1, luật 10)."],
    js: "mở và thu menu: nạp thêm shell.js của @365/ui", tuKhoa: "sidebar shell layout navbar",
    code: `import { Bell, ClipboardList, House, Menu, Package } from "lucide-react";

const MENU = [
  { ten: "Tổng quan", icon: House, mau: "sky", href: "#tong-quan" },
  { ten: "Phiếu nhập", icon: ClipboardList, mau: "emerald", href: "#phieu-nhap" },
  { ten: "Tồn kho", icon: Package, mau: "amber", href: "#ton-kho" },
];

// Nút mở và thu menu chạy bằng shell.js của @365/ui
export default function KhungHeThong() {
  return (
    <div className="ui-shell" data-sidebar="expanded">
      <div className="ui-shell-scrim" hidden />
      <aside id="app-sidebar" className="ui-sidebar" aria-label="Điều hướng" data-open="false">
        <div className="ui-sidebar-head">
          <a className="ui-brand" href="#trang-chu"><span className="ui-brand-mark">365</span><span className="ui-brand-text"><span className="ui-brand-name">Kho</span><span className="ui-brand-sub">365 Group</span></span></a>
        </div>
        <nav className="ui-nav" aria-label="Menu chính">
          <div>
            <p className="ui-nav-title">Kho hàng</p>
            <ul>
              {MENU.map(({ ten, icon: Icon, mau, href }, i) => (
                <li key={ten}><a className="ui-nav-item" href={href} aria-current={i === 0 ? "page" : undefined}><span className="ui-nav-tile" data-tone={mau}><Icon aria-hidden /></span><span className="ui-nav-label">{ten}</span></a></li>
              ))}
            </ul>
          </div>
        </nav>
      </aside>
      <div className="ui-shell-main">
        <header className="ui-appbar">
          <button type="button" className="ui-iconbtn" data-shell-toggle aria-controls="app-sidebar" aria-expanded="true" aria-label="Mở hoặc thu menu"><Menu aria-hidden /></button>
          <h1 className="ui-appbar-title">Tổng quan</h1>
          <div className="ui-appbar-actions"><button type="button" className="ui-iconbtn" aria-label="Thông báo"><Bell aria-hidden /></button></div>
        </header>
        <main className="ui-shell-content">Nội dung trang ví dụ.</main>
      </div>
    </div>
  );
}`,
  },
  /* ------------------------------ NỘI BỘ: tiến trình ------------------------------ */
  {
    id: "cac-buoc", ten: "Các bước", loai: "tien-trinh", phamVi: "noi-bo", exports: ["Steps"], css: UI,
    moTa: "Cho biết đang ở bước mấy trên tổng số bước.",
    khiNao: "Quy trình từ 3 đến 5 bước: tạo phiếu, duyệt, nhập kho.",
    luat: ["Bước đang làm phải có chữ, không chỉ màu (mục 5.3)."],
    tuKhoa: "steps stepper quy trình",
    code: `import { Steps } from "@365/ui";

export default function CacBuoc() {
  return <Steps label="Tiến trình phiếu" current={1} steps={["Tạo phiếu", "Chờ duyệt", "Nhập kho", "Hoàn thành"]} />;
}`,
  },
  {
    id: "lich-su", ten: "Lịch sử thay đổi", loai: "tien-trinh", phamVi: "noi-bo", exports: ["Timeline"], css: UI,
    moTa: "Dòng thời gian ai làm gì, lúc nào.",
    khiNao: "Cuối trang chi tiết của phiếu, đơn hàng, hồ sơ.",
    luat: ["Ghi đủ người, giờ, giá trị trước và sau (mục 5.1, luật 9).", "Giờ 24h, ngày dd/mm/yyyy (mục 5.1)."],
    tuKhoa: "timeline nhật ký log",
    code: `import { Timeline } from "@365/ui";

export default function LichSu() {
  return (
    <Timeline items={[
      { time: "22/12/2026 09:05", datetime: "2026-12-22T09:05:00+07:00", title: "Trưởng kho ví dụ duyệt phiếu", tone: "ok" },
      { time: "21/12/2026 16:30", datetime: "2026-12-21T16:30:00+07:00", title: "Sửa số lượng", text: "Từ 10 thành 12, lý do: đếm lại.", tone: "warn" },
      { time: "21/12/2026 15:10", datetime: "2026-12-21T15:10:00+07:00", title: "Nhân viên ví dụ tạo phiếu" },
    ]} />
  );
}`,
  },
  {
    id: "thanh-tien-do", ten: "Thanh tiến độ", loai: "tien-trinh", phamVi: "noi-bo", exports: [], css: UI,
    moTa: "Vạch ngang cho biết đã xong bao nhiêu phần trăm.",
    khiNao: "Biết rõ tổng số: đang nhập 45 trên 100 dòng. Không biết tổng thì dùng vòng quay.",
    luat: ["Luôn kèm chữ hoặc số (mục 5.3).", "Mẫu này chỉ có class CSS, chưa có component React riêng (README)."],
    tuKhoa: "progress phần trăm",
    code: `export default function ThanhTienDo() {
  return (
    <div style={{ display: "grid", gap: 8, maxWidth: 420 }}>
      <span id="tien-do">Đã nhập 45 trên 100 dòng</span>
      <div className="ui-progress" role="progressbar" aria-labelledby="tien-do" aria-valuenow={45} aria-valuemin={0} aria-valuemax={100}>
        <div className="ui-progress__bar" style={{ width: "45%" }} />
      </div>
    </div>
  );
}`,
  },
  /* ------------------------------ WEB BÁN HÀNG ------------------------------ */
  {
    id: "web-the-san-pham", rongThe: 860, ten: "Thẻ sản phẩm có giá", loai: "the", phamVi: "web", exports: ["ShopProductCard"], css: SHOP,
    moTa: "Ảnh, tên, giá và nút xem. Không có giá thì hiện Liên hệ.",
    khiNao: "Trang danh mục, sản phẩm nổi bật, sản phẩm liên quan.",
    luat: ["Giá lấy từ dữ liệu thật của web, không tự nghĩ ra giá cũ để gạch.", "Không ghi sao hay số đánh giá nếu web không có đánh giá thật.", "Giá viết 1.250.000 đ (mục 5.1)."],
    tuKhoa: "product card hàng hoá",
    code: `import { ShopProductCard } from "@365/ui";

${ANH}

export default function TheSanPham() {
  return (
    <div className="shop-grid">
      <ShopProductCard name="Sản phẩm ví dụ A" href="#san-pham-a" image={ANH} price="1.000.000 đ" note="Giá ví dụ" />
      <ShopProductCard name="Sản phẩm ví dụ B, tên dài để xem chữ xuống hai dòng" href="#san-pham-b" image={ANH} price="2.000.000 đ" oldPrice="2.500.000 đ" badge="Giảm giá" note="Giá ví dụ" />
      <ShopProductCard name="Sản phẩm ví dụ C" href="#san-pham-c" image={ANH} note="Chưa có giá" />
      <ShopProductCard name="Sản phẩm ví dụ D" href="#san-pham-d" price="3.000.000 đ" note="Chưa có ảnh" />
    </div>
  );
}`,
  },
  {
    id: "web-goi-zalo", ten: "Khối nút gọi và Zalo", loai: "nut", phamVi: "web", exports: ["ShopContact"], css: SHOP,
    moTa: "Hai nút lớn: gọi ngay và nhắn Zalo. Số đổi theo web đang chọn.",
    khiNao: "Cuối trang sản phẩm, cuối bài viết và trang liên hệ.",
    luat: ["Dùng đúng hotline của từng web, chọn màu thương hiệu ở trên để lấy đúng số.", "Không hứa giờ gọi lại nếu chưa chốt với cửa hàng."],
    tuKhoa: "hotline điện thoại liên hệ call",
    code: `import { ShopContact } from "@365/ui";

export default function KhoiLienHe() {
  return <ShopContact title="Cần tư vấn cho xe của bạn?" text="Gọi hoặc nhắn Zalo, cho biết dòng xe và đời xe." phone="__HOTLINE__" zaloHref="__ZALO__" />;
}`,
  },
  {
    id: "web-bao-gia", ten: "Form nhận báo giá", loai: "form", phamVi: "web", exports: ["ShopQuoteForm"], css: SHOP,
    moTa: "Tên, số điện thoại, dòng xe, nhu cầu. Có báo sai số, đang gửi, gửi lỗi, đã gửi.",
    khiNao: "Sản phẩm cần tư vấn theo xe trước khi báo giá. Không dùng khi giá đã niêm yết và khách mua được ngay, hoặc khi chỉ cần nút gọi, nút Zalo.",
    luat: [
      "Chỉ bắt buộc tên và số điện thoại.", "Gửi lỗi phải giữ nguyên chữ khách đã nhập (mục 5.2).",
      "Ô số điện thoại: báo lỗi khi rời ô và khi gửi, không báo lúc đang gõ dở; sửa đúng thì xoá lỗi ngay.",
      "Không báo lỗi khi rời ô còn trống; ô bắt buộc để trống chỉ báo lúc gửi.",
      "Câu lỗi nói cách sửa, có chữ chứ không chỉ viền đỏ, nối với ô bằng aria-describedby và aria-invalid.",
      "Số hợp lệ: 0 hoặc +84 rồi 9 số, được cách bằng dấu cách, chấm, gạch. Máy chủ phải kiểm lại.",
    ],
    js: "kiểm số điện thoại khi rời ô và khi gửi (sai: đặt aria-invalid, thêm <span class=\"kit-error\" role=\"alert\"> và nối bằng aria-describedby; sửa đúng: gỡ ngay), báo kết quả. Trong Blade: thêm action, method=\"post\" và chỉ thị csrf của Laravel vào thẻ form",
    tuKhoa: "quote đăng ký tư vấn lead",
    code: `import { ShopQuoteForm } from "@365/ui";

export default function FormBaoGia() {
  return (
    <ShopQuoteForm title="Nhận báo giá theo xe" text="Điền thông tin, chúng tôi gọi lại tư vấn." phone="__HOTLINE__"
      needs={["Nâng cấp đèn", "Dán phim cách nhiệt", "Dán PPF", "Khác"]}
      onSubmit={async (yeuCau) => {
        // Bản xem thử không gửi đi đâu. Thay bằng lời gọi API thật, lỗi thì throw.
        console.info("Yêu cầu ví dụ", Object.keys(yeuCau).length, "ô");
        await new Promise((xong) => setTimeout(xong, 600));
      }} />
  );
}`,
  },
  {
    id: "web-hoi-dap", ten: "Hỏi đáp", loai: "menu", phamVi: "web", exports: ["Accordion"], css: UI,
    moTa: "Danh sách câu hỏi, bấm để mở câu trả lời.",
    khiNao: "Cuối trang sản phẩm, dịch vụ hoặc bài viết.",
    luat: ["Câu hỏi lấy từ khách hỏi thật, trả lời thẳng ở câu đầu.", "Dữ liệu FAQ cho Google phải khớp chữ đang hiện trên trang."],
    tuKhoa: "faq accordion câu hỏi",
    code: `import { Accordion } from "@365/ui";

// Nội dung ví dụ, thay bằng câu hỏi thật của khách
export default function HoiDap() {
  return (
    <section aria-labelledby="hoi-dap" style={{ display: "grid", gap: 12 }}>
      <h2 id="hoi-dap">Câu hỏi thường gặp</h2>
      <Accordion items={[
        { title: "Lắp đặt mất bao lâu?", content: "Câu trả lời ví dụ. Ghi thời gian thật của cửa hàng.", open: true },
        { title: "Bảo hành như thế nào?", content: "Câu trả lời ví dụ. Ghi đúng chính sách bảo hành của sản phẩm." },
        { title: "Có lắp tại nhà không?", content: "Câu trả lời ví dụ. Ghi khu vực phục vụ thật." },
      ]} />
    </section>
  );
}`,
  },
  {
    id: "web-the-bai-viet", rongThe: 860, ten: "Thẻ bài viết", loai: "the", phamVi: "web", exports: ["ShopPostCard"], css: SHOP,
    moTa: "Ảnh, chuyên mục, ngày, tiêu đề và đoạn tóm tắt ngắn.",
    khiNao: "Trang tin tức, bài liên quan, tin mới ở trang chủ.",
    luat: ["Ngày viết dd/mm/yyyy, dateTime viết yyyy-mm-dd (mục 5.1).", "Tóm tắt tối đa 2 dòng, dài hơn tự cắt."],
    tuKhoa: "blog tin tức news post",
    code: `import { ShopPostCard } from "@365/ui";

${ANH}

export default function TheBaiViet() {
  return (
    <div className="shop-grid" data-cols="3">
      <ShopPostCard title="Bài viết ví dụ về chọn đèn cho xe" href="#bai-1" image={ANH} category="Kinh nghiệm" date="22/12/2026" dateTime="2026-12-22" excerpt="Đoạn tóm tắt ví dụ, tối đa hai dòng để các thẻ cao đều nhau." />
      <ShopPostCard title="Bài viết ví dụ về dán phim" href="#bai-2" image={ANH} category="Hướng dẫn" date="20/12/2026" dateTime="2026-12-20" excerpt="Đoạn tóm tắt ví dụ." />
      <ShopPostCard title="Bài viết ví dụ chưa có ảnh" href="#bai-3" date="18/12/2026" dateTime="2026-12-18" />
    </div>
  );
}`,
  },
  {
    id: "web-duong-dan", khung: "giua", ten: "Đường dẫn trang (breadcrumb)", loai: "menu", phamVi: "web", exports: ["Breadcrumbs"], css: [...UI, "shop.css"],
    moTa: "Trang chủ, danh mục, sản phẩm. Điện thoại chỉ giữ cấp trên và trang đang xem.",
    khiNao: "Đầu mọi trang danh mục, sản phẩm và bài viết.",
    luat: ["Dữ liệu breadcrumb cho Google phải khớp chữ đang hiện.", "Mục cuối là trang đang xem, không có link (mục 3)."],
    tuKhoa: "breadcrumb",
    code: `import { Breadcrumbs } from "@365/ui";

export default function DuongDanWeb() {
  return (
    <div className="shop-crumbs">
      <Breadcrumbs items={[{ label: "Trang chủ", href: "#trang-chu" }, { label: "Danh mục ví dụ", href: "#danh-muc" }, { label: "Sản phẩm ví dụ A" }]} />
    </div>
  );
}`,
  },
  {
    id: "web-cam-ket", ten: "Dải cam kết", loai: "thong-bao", phamVi: "web", exports: ["ShopPromises"], css: SHOP,
    moTa: "Ba hoặc bốn điều cửa hàng cam kết, mỗi điều một icon.",
    khiNao: "Dưới ảnh đầu trang chủ và gần nút mua ở trang sản phẩm.",
    luat: ["Chỉ ghi điều cửa hàng làm được thật.", "Mỗi mục 1 tiêu đề ngắn và 1 câu."],
    tuKhoa: "uy tín bảo hành usp trust",
    code: `import { ShopPromises } from "@365/ui";
import { Headphones, MapPin, ShieldCheck, Wrench } from "lucide-react";

// Nội dung ví dụ, sửa theo chính sách thật của từng web
export default function DaiCamKet() {
  return (
    <ShopPromises items={[
      { icon: ShieldCheck, title: "Hàng chính hãng", text: "Có tem và phiếu bảo hành" },
      { icon: Wrench, title: "Lắp tại cửa hàng", text: "Kỹ thuật viên lắp và chỉnh" },
      { icon: MapPin, title: "Nhiều chi nhánh", text: "Chọn nơi gần bạn" },
      { icon: Headphones, title: "Tư vấn trước khi mua", text: "Theo đúng dòng xe" },
    ]} />
  );
}`,
  },
  {
    id: "web-menu-chan-trang", ten: "Menu chân trang điện thoại", loai: "menu", phamVi: "web", exports: ["ShopBottomBar"], css: SHOP, mobile: true, khung: "trang",
    moTa: "Thanh dính đáy điện thoại: gọi, Zalo, chỉ đường, tư vấn. Máy tính tự ẩn.",
    khiNao: "Mọi trang của web bán hàng khi xem trên điện thoại.",
    luat: ["Tối đa 5 mục, chỉ 1 mục tô màu thương hiệu (mục 3).", "Chừa chỗ cuối trang: body có padding-bottom: var(--shop-bottombar-h)."],
    tuKhoa: "bottom bar footer gọi zalo",
    code: `import { ShopBottomBar } from "@365/ui";
import { FileText, MapPin, MessageCircle, Phone } from "lucide-react";

export default function MenuChanTrang() {
  return (
    <>
      <p style={{ padding: 16 }}>Nội dung trang ví dụ. Thanh bên dưới chỉ hiện trên điện thoại.</p>
      <ShopBottomBar items={[
        { label: "Gọi", icon: Phone, href: "tel:__HOTLINE__" },
        { label: "Zalo", icon: MessageCircle, href: "__ZALO__" },
        { label: "Chỉ đường", icon: MapPin, href: "#chi-nhanh" },
        { label: "Báo giá", icon: FileText, href: "#bao-gia", primary: true },
      ]} />
    </>
  );
}`,
  },
];

/** Ví dụ gợi ý trong ô tìm → id mẫu phải ra đầu tiên (library.test.mjs kiểm). */
export const GOI_Y_TIM = { "bang gia": "bang-du-lieu", "nút xoá": "nut" };

/** Lọc mẫu khớp mọi từ trong `q`; `fold` là foldVi của @365/ui (bỏ dấu, chữ thường). */
export const timMau = (ds, q, fold) => {
  const tu = fold(q).split(/\s+/).filter(Boolean);
  return ds.filter((m) => {
    const chu = fold([m.ten, m.moTa, m.khiNao, m.tuKhoa, LOAI[m.loai], PHAM_VI[m.phamVi], ...m.exports].join(" "));
    return tu.every((t) => chu.includes(t));
  });
};

/* ------------------------------ Nội dung các nút chép ------------------------------ */

/** Thay hotline, Zalo theo thương hiệu đang chọn. */
export const theoMau = (s, mauSac) => s.replaceAll("__HOTLINE__", mauSac.hotline ?? "").replaceAll("__ZALO__", mauSac.zalo ?? "");

/** CSS một mẫu cần. Web bán hàng không nạp base.css vì file đó đổi giao diện cả trang có sẵn. */
export const cssCanNap = (m) => [...new Set(["theme.css", ...(m.phamVi === "noi-bo" ? ["base.css"] : []), ...m.css])];

export function maReact(m, mauSac) {
  return `"use client";\n// Mẫu: ${m.ten}. CSS nạp 1 lần ở app: ${cssCanNap(m).map((c) => `@365/ui/${c}`).join(", ")}\n${theoMau(m.code, mauSac)}\n`;
}

export function maHtml(m, mauSac) {
  return `<!-- Mẫu: ${m.ten}. Chưa có component x-ui.* cho Blade: dán HTML này vào file .blade.php là dùng được.
     CSS nạp 1 lần: ${cssCanNap(m).map((c) => (c === "theme.css" ? "tokens.css" : c)).join(", ")} (gói @365/ui). Web không có Tailwind v4: chép biến màu trong tokens.css, đổi @theme thành :root.${m.js ? `\n     Cần JavaScript riêng để: ${m.js}.` : ""} -->\n${theoMau(m.html, mauSac)}\n`;
}

export function lenhAI(m, mauSac) {
  return `Dùng mẫu "${m.ten}" của bộ giao diện chung @365/ui${m.exports.length ? ` (component ${m.exports.join(", ")})` : " (chỉ có class CSS, chưa có component React)"}.

Khi nào dùng: ${m.khiNao}

Luật phải theo (DESIGN.md của 365-ui):
${[...m.luat, ...LUAT_CHUNG].map((l) => `- ${l}`).join("\n")}

CSS cần nạp: ${cssCanNap(m).map((c) => `@365/ui/${c}`).join(", ")}
Màu (${mauSac.ten}): ${Object.entries(mauSac.vars).map(([k, v]) => `${k}: ${v}`).join("; ")}
Laravel/Blade: chưa có x-ui.*, dùng HTML với đúng các class của mẫu.${m.js ? ` Tự viết JavaScript để: ${m.js}.` : ""}

Mã mẫu (React), giữ cấu trúc, chỉ thay dữ liệu ví dụ bằng dữ liệu thật:
\`\`\`tsx
${theoMau(m.code, mauSac)}
\`\`\`
`;
}
