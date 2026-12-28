// Mẫu của chính @365/ui. Component React đọc thẳng từ src/ lúc tìm nên không bao giờ cũ; class CSS và trang mẫu ghi tay.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { nhanLoai } from "./loai.mjs";

export const GOC = new URL("../", import.meta.url);
const BO = new Set(["Tabs"]); // bản cũ, đã chốt KitTabs là Tabs duy nhất (0.25.0)
const RIENG = { SearchSelect: ["o-chon", "tim-kiem"], TableToolbar: ["bang", "nhom-nut"], ConfirmProvider: ["hop-thoai"], SoftGrid: ["danh-sach", "dieu-huong"], SoftSection: ["the", "khung-trang"], KitEmpty: ["trong"], TaiLoi: ["trong", "trang-loi"], FormPhieu: ["form", "o-nhap"], ChonNgay: ["ngay", "o-chon"],
  TrangChu: ["khung-trang", "tiep-thi"], TrangDanhMuc: ["bo-loc", "the-san-pham", "khung-trang"], TrangSanPham: ["the-san-pham", "khung-trang"], TrangTimKiem: ["tim-kiem", "khung-trang"], TrangBaiViet: ["tiep-thi", "khung-trang"], TrangDichVu: ["khung-trang", "bang-gia"],
  QuyTrinhBonBuoc: ["tien-trinh"], VideoXuong: ["anh"], ChonDongXe: ["o-chon", "form", "bo-loc"], ChiNhanh: ["ban-do", "danh-sach"], TrangDanhSach: ["danh-sach", "bang", "bo-loc", "phan-trang", "khung-trang"], ChiTietPhieu: ["form", "khung-trang", "dong-thoi-gian"], TrangTongQuan: ["tong-quan", "so-lieu", "bieu-do"], TrangCaiDat: ["ho-so", "form", "khung-trang"],
  TetDauTrang: ["dau-trang", "dieu-huong", "tim-kiem"], TetChanTrang: ["chan-trang"], TetBanner: ["tiep-thi"], TetThongBao: ["dau-trang"], TetDemNguoc: ["ngay", "tiep-thi"], TetLiXi: ["the", "tiep-thi"], TetNen: ["anh", "mau-sac"], TetThiep: ["the", "tiep-thi"], TetNutGoi: ["nhom-nut", "nut"],
  TetUuDai: ["khung-trang", "tiep-thi"], TetThanhUuDai: ["dau-trang", "ngay"], TetCombo: ["bang-gia", "tich-chon"], TetLichChiNhanh: ["ngay", "danh-sach"], TetHopChao: ["hop-thoai", "tiep-thi"], TetKhungAnh: ["anh"],
  TetHoaRoi: ["anh"], TetPhaoHoa: ["anh"], TetDenLong: ["anh"], TetDe: ["anh"], TetXuRoi: ["nut"], TetAnhVang: ["the-san-pham", "nut"] };

// [tên, class gốc, file, loại]
const CSS = [
  ["Nút", ".kit-btn", "kit.css", ["nut"]],
  ["Link chữ", ".kit-link", "kit.css", ["lien-ket"]],
  ["Ô nhập + nhãn + lỗi", ".kit-field", "form-controls.css", ["form", "o-nhap"]],
  ["Form phiếu", ".workflow-form", "theme.css", ["form"]],
  ["Trường form (nhãn, gợi ý, lỗi)", ".form-field", "theme.css", ["form", "o-nhap"]],
  ["Ô chọn có tìm", ".kit-combobox", "form-controls.css", ["o-chon", "tim-kiem"]],
  ["Ô ngày", ".kit-date", "form-controls.css", ["ngay"]],
  ["Công tắc", ".ui-switch", "components.css", ["tich-chon"]],
  ["Ô tích", ".ui-check", "components.css", ["tich-chon"]],
  ["Thanh lọc", ".kit-filterbar", "kit.css", ["bo-loc"]],
  ["Chip lọc", ".ui-chips", "patterns.css", ["bo-loc"]],
  ["Bảng", ".kit-table", "kit.css", ["bang"]],
  ["Bảng thành thẻ ở điện thoại", ".ui-table-cards", "patterns.css", ["bang", "the"]],
  ["Phân trang", ".kit-pagination", "kit.css", ["phan-trang"]],
  ["Menu ⋮ của hàng bảng", ".kit-row-menu", "row-menu.css", ["menu"]],
  ["Menu thả", ".ui-menu", "components.css", ["menu"]],
  ["Tab dưới (điện thoại)", ".app-tabbar", "tabbar.css", ["menu-di-dong"]],
  ["Tab dưới viên thuốc", ".soft-tabbar", "soft.css", ["menu-di-dong"]],
  ["Khung app: sidebar + thanh trên, ngăn kéo ở điện thoại", ".ui-shell", "shell.css", ["dieu-huong", "khung-trang", "menu-di-dong"]],
  ["Ô tìm thanh trên", ".ui-search", "shell.css", ["tim-kiem"]],
  ["Đầu trang dính", ".kit-page-header", "kit.css", ["dau-trang"]],
  ["Hộp thoại", ".app-dialog", "theme.css", ["hop-thoai"]],
  ["Hộp xác nhận", ".ui-dialog--confirm", "components.css", ["hop-thoai"]],
  ["Ngăn kéo / tấm trượt", ".ui-drawer", "components.css", ["ngan-keo"]],
  ["Tab", ".kit-tabs", "kit.css", ["tab"]],
  ["Đường dẫn trang", ".ui-breadcrumbs", "components.css", ["breadcrumb"]],
  ["Thẻ", ".kit-card", "kit.css", ["the"]],
  ["Thẻ số liệu", ".kit-stat", "kit.css", ["so-lieu", "the"]],
  ["Thông báo nổi", ".ui-toast", "components.css", ["thong-bao"]],
  ["Cảnh báo trong trang", ".ui-alert", "components.css", ["thong-bao"]],
  ["Trạng thái trống / lỗi", ".ui-state", "patterns.css", ["trong"]],
  ["Khung chờ tải", ".ui-skeleton", "patterns.css", ["dang-tai"]],
  ["Vòng xoay", ".ui-spinner", "components.css", ["dang-tai"]],
  ["Tiến độ", ".ui-progress", "components.css", ["tien-trinh"]],
  ["Các bước", ".ui-steps", "components.css", ["tien-trinh"]],
  ["Dòng thời gian", ".ui-timeline", "components.css", ["dong-thoi-gian"]],
  ["Huy hiệu trạng thái", ".ui-badge", "components.css", ["huy-hieu"]],
  ["Gợi ý nổi", ".ui-tooltip", "components.css", ["goi-y"]],
  ["Gập mở", ".ui-accordion", "components.css", ["gap-mo"]],
  ["Ảnh đại diện", ".ui-avatar", "components.css", ["avatar"]],
  ["Xem ảnh lớn", ".ui-lightbox", "components.css", ["anh"]],
  ["Vạch ngăn", ".ui-divider", "components.css", ["vach-ngan"]],
  ["Danh sách kiểu cài đặt", ".soft-list", "soft.css", ["danh-sach"]],
];
const TRANG = [ // không nằm trong gói cài, chỉ hiện khi chạy trong repo 365-ui
  ["Trang mẫu: danh sách, form, hộp thoại (kit)", "docs/ui-kit.html", ["khung-trang", "bang", "form", "hop-thoai"]],
  ["Trang mẫu: ô chọn, ô ngày, bộ lọc, bảng", "docs/data-controls.html", ["bang", "o-chon", "ngay", "bo-loc"]],
  ["Trang mẫu: khung app", "docs/shell.html", ["khung-trang", "dieu-huong"]],
  ["Trang mẫu: điện thoại thẻ trắng", "soft-demo.html", ["khung-trang", "menu-di-dong", "danh-sach"]],
];

// Danh mục trang thư viện, không nằm trong gói cài nên chỉ có khi chạy trong repo 365-ui.
const DANH_MUC = new URL("library/catalog.mjs", GOC);
const MAU = existsSync(DANH_MUC) ? (await import(DANH_MUC)).MAU : [];

// Mẫu dựng trên trang Fragma; mẫu có `thay` thì đứng thay mẫu cũ trong danh mục.
const TEP_MOI = new URL("fragma/src/365/moi.json", GOC);
const MOI = existsSync(TEP_MOI) ? JSON.parse(readFileSync(TEP_MOI, "utf8")) : [];
const DA_THAY = new Set(MOI.flatMap((m) => m.thay ?? []));

// Mẫu web có thêm bản Laravel Blade và HTML.
const coBlade = (id) => existsSync(new URL(`fragma/web/blade/x365/${id.replace(/\B[A-Z]/g, "-$&").toLowerCase()}.blade.php`, GOC));

function thuVien(chung) {
  if (!MAU.length) return [];
  const dong = readFileSync(DANH_MUC, "utf8").split("\n");
  const moi = MOI.map((m) => ({
    ...chung, id: m.id, ten: m.name, tuKhoa: m.tuKhoa, congNghe: coBlade(m.id) ? ["react", "html", "blade"] : ["react"], file: `fragma/src/365/pieces/${m.id}.tsx`, dong: 1,
    component: MAU.filter((x) => m.thay?.includes(x.id)).flatMap((x) => x.exports), loai: RIENG[m.id] ?? nhanLoai(`${m.name} ${m.tuKhoa}`),
  }));
  const cu = MAU.filter((m) => !DA_THAY.has(m.id)).map((m) => ({
    ...chung, ten: m.ten, tuKhoa: m.tuKhoa, component: m.exports, congNghe: ["react", "html"], file: "library/catalog.mjs",
    loai: [...new Set([...nhanLoai(m.ten), m.loai === "trang-thai" ? "trong" : m.loai])],
    dong: dong.findIndex((d) => d.includes(`id: "${m.id}"`)) + 1,
  }));
  return [...moi, ...cu];
}

export function mau365() {
  const chung = { nguon: "365", giayPhep: "nội bộ 365", link: "DESIGN.md" };
  const react = readdirSync(new URL("src/", GOC)).filter((f) => f.endsWith(".tsx")).flatMap((f) =>
    readFileSync(new URL(`src/${f}`, GOC), "utf8").split("\n").flatMap((dong, i) => {
      const ten = dong.match(/^export (?:function|const) ([A-Z][a-z]\w+)/)?.[1];
      return ten && !BO.has(ten) ? [{ ...chung, ten, loai: RIENG[ten] ?? nhanLoai(ten, true), file: `src/${f}`, dong: i + 1, congNghe: ["react"] }] : [];
    }));
  const css = CSS.map(([ten, lop, file, loai]) => {
    const dong = readFileSync(new URL(file, GOC), "utf8").split("\n").findIndex((d) => d.includes(lop)) + 1;
    return { ...chung, ten: `${ten} (${lop})`, loai, file, dong, congNghe: ["html"] };
  });
  return [...react, ...css, ...thuVien(chung), ...TRANG.filter(([, file]) => existsSync(new URL(file, GOC))).map(([ten, file, loai]) => ({ ...chung, ten, loai, file, dong: 1, congNghe: ["html"] }))];
}
