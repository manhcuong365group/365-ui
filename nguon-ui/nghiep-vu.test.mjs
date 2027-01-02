// Tìm theo việc người dùng làm. Chạy: node --test nguon-ui/nghiep-vu.test.mjs
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { tim } from "../bin/tim-mau.mjs";
import { mau365 } from "./mau-365.mjs";
import { DU_AN, NGHIEP_VU } from "./nghiep-vu.mjs";

// Viết trước khi sửa cách tìm. [câu người dùng nói, nghiệp vụ phải ra, một trong các mẫu 365 này phải nằm trong 3 mẫu đầu]
export const CAU = [
  ["tiếp nhận xe", "tiep-nhan-xe", ["FormPhieu", "FormNhieuBuoc", "ChiTietPhieu"]],
  ["khách mang xe tới gara, nhân viên ghi phiếu", "tiep-nhan-xe", ["FormPhieu", "FormNhieuBuoc", "ChiTietPhieu"]],
  ["ghi lại vết trầy xước trước khi nhận xe", "kiem-xe", ["XemAnh", "OTick", "FormPhieu"]],
  ["lập báo giá cho khách duyệt", "bao-gia", ["ChiTietPhieu", "BangDuLieu", "FormPhieu"]],
  ["chia việc cho thợ, xem xe nào đang làm", "thi-cong", ["BangTheCrm", "CacBuoc", "TienDo"]],
  ["thu tiền và đặt cọc", "thu-tien", ["ChiTietPhieu", "FormPhieu", "HopThoai"]],
  ["xem lại lịch sử sửa xe của khách", "lich-su-khach", ["LichSu", "ChiTietPhieu"]],
  ["hàng này còn bao nhiêu, ở kho nào", "ton-kho", ["TrangDanhSach", "BangDuLieu"]],
  ["tra số seri", "seri", ["LichSu", "TrangDanhSach", "ChonTim"]],
  ["chuyen hang giua hai kho", "chuyen-kho", ["ChiTietPhieu", "FormPhieu", "CacBuoc"]],
  ["kiểm kê kho cuối tháng", "kiem-ke", ["BangDuLieu", "FormPhieu", "TienDo"]],
  ["khách tìm phụ kiện hợp với xe của mình", "tim-theo-xe", ["ChonDongXe"]],
  ["so sánh các gói phim", "so-sanh", ["GoiPhim", "BangGiaGoi"]],
  ["đặt lịch dán phim", "dat-lich", ["ChonNgay", "FormNhieuBuoc", "BaoGia"]],
  ["cho khách xem xe đã làm để tin tay nghề", "tay-nghe", ["TruocSau", "SoSanhDanPhim", "BoAnhXe", "VideoXuong"]],
  ["tìm đại lý gần nhà", "tim-chi-nhanh", ["ChiNhanh"]],
  ["duyệt đơn xin nghỉ phép", "nghi-phep", ["ChiTietPhieu", "TrangDanhSach", "NhanTrangThai"]],
  ["sếp xem doanh thu và KPI tháng", "doanh-thu", ["TrangTongQuan", "TheSoLieu", "TienDo"]],
  ["việc SEO nào cần sửa trước", "loi-seo", ["TrangDanhSach", "NhanTrangThai", "BangDuLieu"]],
  ["chăm khách mới để lại số điện thoại", "khach-moi", ["BangTheCrm", "TrangDanhSach", "ChiTietPhieu"]],
  ["tổng quan cửa hàng sửa xe", "tong-quan", ["TrangTongQuan"]],
  ["dashboard kho nhập xuất tồn", "ton-kho", ["TrangTongQuan"]],
  ["bảng KPI nhân viên", "kpi-nhan-vien", ["TrangTongQuan", "TheSoLieu"]],
];

test("23 câu tìm theo nghiệp vụ, đạt từ 21", () => {
  const hong = CAU.flatMap(([cau, viec, mau]) => {
    const r = tim(cau), dau = r.trong365.slice(0, 3).map((e) => e.id ?? e.ten);
    const loi = [
      !mau.some((m) => dau.includes(m)) && `mẫu 365: ${dau.join(", ") || "không có"}`,
      r.nghiepVu?.[0]?.id !== viec && `nghiệp vụ: ${r.nghiepVu?.[0]?.id}`,
      !r.that?.[0]?.nghiepVu.includes(viec) && `mẫu thật: ${r.that?.[0]?.ten ?? "không có"}`,
    ].filter(Boolean);
    return loi.length ? [`"${cau}" → ${loi.join("; ")}`] : [];
  });
  console.log(`Đạt ${CAU.length - hong.length}/${CAU.length}`);
  assert.equal(CAU.length, 23);
  assert.ok(hong.length <= 2, hong.join("\n"));
});

test("màn quản trị, dashboard: 3 mẫu đầu của nhóm app có đúng mẫu, mẫu 365 là trang tổng quan", () => {
  for (const [cau, app, mau] of [
    ["tổng quan cửa hàng sửa xe", "gsheets-tiem-sua-xe", "TrangTongQuan"],
    ["dashboard kho nhập xuất tồn", "gsheets-nhap-xuat-ton", "TrangTongQuan"],
    ["bảng KPI nhân viên", "gsheets-kpi", "TrangTongQuan"],
    // Nói kiểu khác, không có trong đề bài.
    ["màn hình chính của gara", "gsheets-tiem-sua-xe", "TrangTongQuan"],
    ["man quan tri kho", "gsheets-nhap-xuat-ton", "TrangTongQuan"],
    ["chấm điểm nhân viên cuối tháng", "gsheets-kpi", "TrangTongQuan"],
    ["dashboard dự án IT Control", "gsheets-du-an", "TrangTongQuan"],
    ["dashboard nhân sự", "gsheets-kpi", "TrangTongQuan"],
  ]) {
    const r = tim(cau), ba = (ds) => ds.slice(0, 3).map((e) => e.id);
    assert.ok(ba(r.app).includes(app), `${cau}: ${ba(r.app)}`);
    assert.ok(ba(r.trong365).includes(mau), `${cau}: ${ba(r.trong365)}`);
  }
  // Mẫu quản trị chung không chen vào việc không phải xem tổng quan.
  assert.deepEqual(tim("tiếp nhận xe").app.map((m) => m.sanPham), ["gsheets.vn"]);
  // Chữ rời trong tên hàng không phải là xem tổng quan.
  assert.deepEqual(tim("màn che nắng chính hãng").nghiepVu, []);
  assert.ok(tim("dashboard", { duAn: DU_AN.find((d) => d.id === "kho") }).app.every((m) => m.duAn.includes("kho")));
});

test("nói kiểu khác, không dấu vẫn ra đúng việc", () => {
  for (const [cau, viec] of [
    ["kiem tra hang ton", "ton-kho"], ["đếm lại hàng trong kho", "kiem-ke"], ["khách còn thiếu bao nhiêu tiền", "thu-tien"],
    ["địa chỉ cửa hàng ở Đà Nẵng", "tim-chi-nhanh"], ["hôm nay ai đi làm", "cham-cong"], ["nhan vien xin nghi om", "nghi-phep"],
  ]) assert.equal(tim(cau).nghiepVu[0]?.id, viec, cau);
});

test("không có mẫu hợp thì trả về rỗng, một chữ trùng nhau chưa phải là hợp", () => {
  for (const cau of ["công thức nấu phở", "máy bay giấy", "đặt vé xem phim", "Bị sốt cao mấy ngày thì nên khám ở đâu"]) {
    const r = tim(cau);
    assert.deepEqual([r.nghiepVu, r.duyet, r.tuChoi, r.that, r.app, r.trong365, r.ngoai, r.yTuong].map((x) => x.length), [0, 0, 0, 0, 0, 0, 0, 0], cau);
  }
});

const chay = (kho, ...a) => execFileSync(process.execPath, [fileURLToPath(new URL("../bin/tim-mau.mjs", import.meta.url)), ...a], { encoding: "utf8", stdio: "pipe", env: { ...process.env, KHO_MAU_UI: kho } });

test("sổ duyệt nằm ngoài repo: có thì mẫu đã duyệt đứng đầu, không có thì vẫn tìm được", () => {
  const d = mkdtempSync(join(tmpdir(), "kho-mau-"));
  try {
    assert.doesNotMatch(chay(d, "tiếp nhận xe"), /ĐÃ DUYỆT|BỊ TỪ CHỐI/);
    const m = { id: "a", ten: "Phiếu thử", duAn: ["cua-hang"], loaiTrang: "Phiếu nhập", nghiepVu: ["tiep-nhan-xe"], chucNang: "c", canTranh: "t", url: "https://vi.du/", anh: [], loi: [{ cau: "được", ngay: "2026-01-01", nguon: "thử" }] };
    writeFileSync(join(d, "so-duyet.json"), JSON.stringify({ daDuyet: [m], tuChoi: [{ ...m, ten: "Phiếu dài", khongLap: "Đừng dài" }], chuaDuBangChung: [] }));
    const ra = chay(d, "tiếp nhận xe"), viTri = ["ĐÃ DUYỆT", "Phiếu thử", "BỊ TỪ CHỐI", "Đừng dài", "MẪU 365", "MẪU APP VÀ DASHBOARD", "MÀN THẬT", "NGUỒN NGOÀI"].map((c) => ra.indexOf(c));
    assert.ok(viTri.every((v, i) => v > (viTri[i - 1] ?? -1)), viTri.join());
    assert.doesNotMatch(chay(d, "tra số seri"), /ĐÃ DUYỆT/);
    assert.doesNotMatch(chay(d, "tiếp nhận xe", "--du-an", "Kho"), /ĐÃ DUYỆT/);
    assert.throws(() => chay(d, "tiếp nhận xe", "--du-an", "zz"), (e) => e.status === 2);
  } finally { rmSync(d, { recursive: true }); }
});

test("mẫu thật đủ trường, trỏ đúng việc, dự án và mẫu 365", () => {
  const { mau, app, luong, link } = JSON.parse(readFileSync(new URL("mau-that.json", import.meta.url), "utf8"));
  const viec = new Set(NGHIEP_VU.map((v) => v.id)), duAn = new Set(DU_AN.map((d) => d.id)), theo = new Map(mau.map((m) => [m.id, m]));
  assert.equal(new Set([...mau, ...app].map((m) => m.id)).size, mau.length + app.length);
  assert.deepEqual([...new Set(app.map((m) => m.sanPham))], ["gsheets.vn", "Tabler", "Tremor", "Shadcn Admin", "TailAdmin"]);
  for (const m of [...mau, ...app]) {
    for (const k of ["ten", "sanPham", "loaiTrang", "chucNang", "mucTieu", "lyDoHop", "canTranh", "giayPhep"]) assert.ok(m[k]?.trim(), `${m.id}: thiếu ${k}`);
    assert.match(m.url, /^https:\/\//, m.id);
    assert.match(m.ngayKiem, /^\d{4}-\d\d-\d\d$/, m.id);
    assert.equal(typeof m.taiSuDung, "boolean", m.id);
    // Nhóm app chỉ lưu link và ghi chú, không lưu ảnh.
    assert.equal(m.anh.length > 0, !app.includes(m), m.id);
    assert.ok(m.thietBi.length && m.nghiepVu.length && m.duAn.length, m.id);
    assert.ok(m.anh.every((a) => /^[\w-]+\.webp$/.test(a)), m.id);
    assert.ok(m.nghiepVu.every((v) => viec.has(v)) && m.duAn.every((d) => duAn.has(d)), m.id);
  }
  for (const l of luong) for (const [ten, id, anh] of l.buoc) assert.ok(ten && theo.get(id)?.anh[anh], `${l.id}: ${id}`);
  for (const l of link) assert.ok(l.sanPham && l.vi && l.url.startsWith("https://"), l.url);
  const co = new Set(mau365().map((e) => e.id));
  for (const v of NGHIEP_VU) {
    assert.ok(mau.some((m) => m.nghiepVu.includes(v.id)), `${v.ten}: chưa có màn thật`);
    for (const id of v.mau) assert.ok(co.has(id), `${v.ten}: không có mẫu ${id}`);
  }
});

test("repo công khai: không có lời Owner, mã mục việc, link nội bộ", () => {
  const chu = ["mau-that.json", "nghiep-vu.mjs"].map((f) => readFileSync(new URL(f, import.meta.url), "utf8")).join("\n");
  assert.doesNotMatch(chu, /owner|mục \d{3,}|365group\.com|cuahang\./i);
});
