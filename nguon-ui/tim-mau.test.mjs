// Chạy: node --test nguon-ui/tim-mau.test.mjs   (phần cần file nguồn tự bỏ qua khi máy chưa chạy tai.mjs, ví dụ CI)
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { tim } from "../bin/tim-mau.mjs";
import { nhacBanCu } from "./ban-moi.mjs";
import { LOAI } from "./loai.mjs";
import { GOC, mau365 } from "./mau-365.mjs";
import { hieuCau, TEN_GOI } from "./ten-goi.mjs";

const doc = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const nguon = doc("nguon.json"), mucLuc = doc("muc-luc.json");
const goc = join(homedir(), "nguon-ui");
const skip = existsSync(goc) ? false : "chưa có ~/nguon-ui (chạy node nguon-ui/tai.mjs)";
const lenh = (...a) => execFileSync(process.execPath, [fileURLToPath(new URL("bin/tim-mau.mjs", GOC)), ...a], { encoding: "utf8" });

// [câu tìm, loại phải ra, mẫu 365 phải đứng trong 3 mẫu đầu (null = 365 chưa có), nguồn phải có trong 12 kết quả ngoài]
const CAU = [
  ["nút", "nut", "Button", "shadcn-ui"],
  ["bảng dữ liệu", "bang", "Bảng (.kit-table)", "flowbite"],
  ["form", "form", "Ô nhập và form phiếu", "hyperui"],
  ["hộp thoại", "hop-thoai", "Dialog", "radix"],
  ["hop thoai", "hop-thoai", "Dialog", "radix"],
  ["menu di động", "menu-di-dong", "SoftTabBar", "daisyui"],
  ["bộ lọc", "bo-loc", "FilterBar", "hyperui"],
  ["phân trang", "phan-trang", "Pagination", "bootstrap"],
  ["tải ảnh", "tai-tep", null, "tabler"],
  ["thông báo", "thong-bao", "Alert", "shadcn-ui"],
  ["thẻ sản phẩm", "the-san-pham", null, "hyperui"],
  ["ô chọn có tìm", "o-chon", "SearchSelect", "headlessui"],
  ["date picker", "ngay", "DateInput", "react-spectrum"],
  ["trạng thái trống", "trong", "KitEmpty", "tabler"],
  ["thanh dieu huong", "dieu-huong", "SystemSwitcher", "flowbite"],
  ["đăng nhập", "dang-nhap", null, "shadcn-ui"],
];
for (const [cau, loai, ten365, nguonCo] of CAU) {
  test(`tìm "${cau}" → ${loai}`, () => {
    const r = tim(cau), dau = r.ngoai.slice(0, 12);
    assert.deepEqual(r.loaiTim, [loai]);
    assert.ok(dau.length >= 5);
    for (const e of [...dau.slice(0, 3), ...r.trong365.slice(0, 1)]) assert.equal(e.loai[0], loai, e.ten);
    for (const e of dau) assert.ok(e.loai.includes(loai), e.ten);
    assert.ok(dau.some((e) => e.nguon === nguonCo), `thiếu ${nguonCo}`);
    if (ten365) assert.ok(r.trong365.slice(0, 3).some((e) => e.ten === ten365 || e.component?.includes(ten365)), `thiếu ${ten365}`);
  });
}

test("mẫu trong trang thư viện cũng tìm được", () => {
  assert.equal(tim("nút gọi").trong365[0].ten, "Khối nút gọi và Zalo");
  assert.equal(tim("so sánh trước sau").trong365[0].ten, "So sánh dán phim");
  assert.equal(tim("lightbox").trong365[0].loai.includes("anh"), true);
});

test("mẫu cả trang tìm được bằng tiếng Việt", () => {
  for (const [cau, ten] of [
    ["trang chủ", "Trang chủ web bán hàng"], ["trang danh mục có lọc", "Trang danh mục sản phẩm có lọc"], ["chi tiet san pham", "Trang chi tiết sản phẩm"], ["giỏ hàng", "Trang giỏ hàng"],
    ["kết quả tìm kiếm", "Trang kết quả tìm kiếm"], ["trang bài viết", "Trang bài viết"], ["trang dịch vụ", "Trang dịch vụ"], ["bảng giá gói", "Bảng giá theo gói"], ["quy trình bốn bước", "Quy trình bốn bước"],
    ["trước và sau", "Trước và sau, hai việc"], ["video", "Video trong xưởng"], ["chọn theo dòng xe", "Chọn theo dòng xe"], ["chi nhánh", "Danh sách chi nhánh"], ["danh sách có lọc", "Trang danh sách có lọc"],
    ["chi tiết phiếu", "Trang chi tiết phiếu"], ["tổng quan", "Trang tổng quan"], ["form nhiều bước", "Form nhiều bước"], ["trang cài đặt", "Trang cài đặt"], ["trang lỗi", "Trang trống và trang lỗi"], ["đăng nhập", "Trang đăng nhập"],
  ]) assert.ok(tim(cau).trong365.slice(0, 3).some((e) => e.ten === ten), `"${cau}": ${tim(cau).trong365.slice(0, 3).map((e) => e.ten).join(", ")}`);
});

test("từ điển tên gọi: loại và mẫu có thật, không tên nào trỏ hai nơi", () => {
  const moi = new Set(doc("../fragma/src/365/moi.json").map((m) => m.id)), thay = new Map();
  for (const e of TEN_GOI) {
    assert.ok(LOAI.includes(e.loai) && e.vi && e.dung && e.goi.every(Boolean), e.vi);
    for (const m of e.mau) assert.ok(moi.has(m), `${e.vi}: không có mẫu ${m}`);
    for (const k of new Set(e.khoa)) {
      assert.ok(!thay.has(k), `"${k}" vừa là ${thay.get(k)} vừa là ${e.vi}`);
      thay.set(k, e.vi);
    }
  }
});

// [câu tìm, tên chuẩn, mẫu 365 đứng đầu]
for (const [cau, en, ten365] of [
  ["nút gọi", "Call button", "Khối nút gọi và Zalo"],
  ["bảng trượt từ dưới lên", "Bottom sheet", "Ngăn kéo cạnh màn hình"],
  ["bang truot tu duoi len", "Bottom sheet", "Ngăn kéo cạnh màn hình"],
  ["làm nút gọi cho web", "Call button", "Khối nút gọi và Zalo"],
  ["nút ba chấm", "Row menu", "Menu thao tác của một dòng"],
  ["khung xám chờ tải", "Skeleton", "Khi đang tải"],
]) test(`tên gọi "${cau}" → ${en}`, () => {
  assert.equal(hieuCau(cau).ten[0].en[0], en);
  assert.equal(tim(cau).trong365[0].ten, ten365);
  assert.ok(tim(cau).ngoai.length);
});

test("--loai và --cong-nghe chỉ giữ mẫu khớp", () => {
  const { trong365, ngoai } = tim("hộp thoại", { loai: "form", congNghe: "html" });
  assert.ok(ngoai.length && trong365.length);
  for (const e of [...trong365, ...ngoai]) assert.ok(e.congNghe.includes("html") && e.loai.includes("hop-thoai"), e.ten);
});

test("--cong-nghe blade ra mẫu web có bản Blade", () => {
  const ds = tim("nút gọi", { congNghe: "blade" }).trong365;
  assert.equal(ds[0].ten, "Khối nút gọi và Zalo");
  assert.ok(ds.every((e) => e.congNghe.includes("blade")));
});

test("lệnh in 365 trước nguồn ngoài, có đường dẫn và ghi công; sai tham số thì thoát 2", () => {
  const ra = lenh("hộp thoại", "--loai", "biểu mẫu");
  assert.ok(ra.indexOf("MẪU 365") < ra.indexOf("NGUỒN NGOÀI"));
  assert.match(ra, /Ghi công: .+Copyright.+(MIT|Apache-2\.0)/);
  for (const a of [[], ["nút", "--loai", "xyz"], ["nút", "--cong-nghe", "vue"], ["nút", "--sai"]]) assert.throws(() => lenh(...a), (e) => e.status === 2);
});

test("mẫu 365: component nào cũng có loại, class và file có thật", () => {
  for (const e of mau365()) {
    assert.ok(e.loai.length, `${e.ten}: chưa nhận ra loại, thêm từ vào loai.mjs hoặc RIENG trong mau-365.mjs`);
    assert.ok(e.dong > 0, `${e.ten}: không còn trong ${e.file}`);
    assert.ok(existsSync(new URL(e.file, GOC)), e.file);
    for (const l of e.loai) assert.ok(LOAI.includes(l), l);
  }
});

test("mục lục đủ trường, không trùng, đủ 11 nguồn", () => {
  const theo = new Map(nguon.map((n) => [n.ten, n]));
  for (const e of mucLuc) {
    assert.ok(e.ten && e.file && e.link.startsWith("https://") && e.congNghe.length && e.loai.length, e.file);
    assert.equal(e.giayPhep, theo.get(e.nguon).giayPhep);
    for (const l of e.loai) assert.ok(LOAI.includes(l), l);
  }
  assert.equal(new Set(mucLuc.map((e) => `${e.nguon}/${e.file}`)).size, mucLuc.length);
  assert.deepEqual(new Set(mucLuc.map((e) => e.nguon)), new Set(theo.keys()));
});

test("mục Ý tưởng không lẫn vào mẫu 365 và nguồn mã mở", () => {
  const yTuong = JSON.parse(readFileSync(new URL("fragma/src/365/y-tuong.json", GOC), "utf8"));
  const link = new Set(yTuong.flatMap((m) => [m.demo, m.gt]));
  assert.ok(yTuong.length > 900);
  assert.deepEqual(mucLuc.filter((e) => link.has(e.link) || /sapo|haravan/i.test(e.link)), []);
  assert.deepEqual(mau365().filter((e) => /y-tuong/.test(e.file)), []);
});

test("Ý tưởng: tìm theo chủ đề, câu học được và đề xuất dựng", () => {
  const dau = (cau, n) => tim(cau).yTuong.slice(0, n);
  assert.equal(dau("gara ô tô", 1)[0].id, "mo-danyloskrypka-kfz-werkstatt-website-demo");
  assert.ok(dau("gara ô tô", 8).every((m) => /Ô tô|Chăm sóc xe/.test(m.chuDe.join())));
  assert.equal(dau("gara o to", 1)[0].id, dau("gara ô tô", 1)[0].id);
  assert.match(dau("bảng giá", 1)[0].dung, /^Bảng giá/);
  assert.ok(dau("trang quản trị", 27).length === 27 && dau("trang quản trị", 27).every((m) => m.chuDe.includes("Trang quản trị")));
  assert.ok(dau("form báo giá", 5).filter((m) => /báo giá/.test(m.hoc)).length >= 3);
  assert.deepEqual(tim("zzkhongco").yTuong, []);
});

test("lệnh in Ý tưởng sau cùng, đúng nhãn, có demo và ảnh", () => {
  const ra = lenh("gara ô tô"), phan = ra.slice(ra.indexOf("\nÝ TƯỞNG"));
  assert.ok(ra.indexOf("NGUỒN NGOÀI") < ra.indexOf("\nÝ TƯỞNG"));
  const mau = phan.split(/\n(?=\d+\. )/).slice(1);
  assert.equal(mau.length, 8);
  for (const m of mau) {
    assert.match(m, /Demo: https?:/);
    assert.match(m, /Ảnh chụp: /);
    if (/Lấy code được, MIT/.test(m)) assert.match(m, /Mã nguồn: https:\/\/github\.com.+\n.+Ghi công: Copyright.+MIT/);
    else assert.ok(/Chỉ xem ý tưởng, không chép \((Sapo|Haravan)\)/.test(m) && !/Mã nguồn|Ghi công/.test(m), m);
  }
  assert.ok(mau.some((m) => /Lấy code được/.test(m)) && mau.some((m) => /không chép/.test(m)));
});

test("nhắc khi bản đang chạy thấp hơn origin/main đã tải", () => {
  const d = mkdtempSync(join(tmpdir(), "ban-cu-")), git = (...a) => execFileSync("git", ["-C", d, "-c", "user.name=t", "-c", "user.email=t@t", ...a], { stdio: "ignore" });
  const ban = (v) => writeFileSync(join(d, "package.json"), JSON.stringify({ version: v }));
  try {
    ban("0.9.0");
    assert.equal(nhacBanCu(d), undefined); // gói cài trong app, không có .git
    git("init");
    assert.equal(nhacBanCu(d), undefined); // chưa tải origin/main
    ban("0.10.0");
    git("add", "."); git("commit", "-m", "x"); git("update-ref", "refs/remotes/origin/main", "HEAD");
    assert.equal(nhacBanCu(d), undefined);
    ban("0.9.0");
    assert.match(nhacBanCu(d), /0\.9\.0.+0\.10\.0.+pull --ff-only/);
    ban("0.11.0");
    assert.equal(nhacBanCu(d), undefined);
  } finally { rmSync(d, { recursive: true, force: true }); }
});

test("mọi đường dẫn trong mục lục tồn tại", { skip }, () => {
  assert.deepEqual(mucLuc.filter((e) => !existsSync(join(goc, e.nguon, e.file))).map((e) => e.file), []);
});

for (const n of nguon) {
  test(`${n.ten}: đúng commit ghim, có LICENSE ${n.giayPhep}`, { skip }, () => {
    assert.equal(readFileSync(join(goc, n.ten, ".git/HEAD"), "utf8").trim(), n.commit);
    const giay = readFileSync(join(goc, n.ten, n.license), "utf8");
    if (n.giayPhep === "MIT") assert.ok(giay.includes(n.banQuyen) && giay.includes("Permission is hereby granted, free of charge"));
    else assert.ok(/Apache License\s+Version 2\.0/.test(giay) && existsSync(join(goc, n.ten, "NOTICE.txt")));
  });
}
