// Chạy: node --test nguon-ui/tim-mau.test.mjs   (phần cần file nguồn tự bỏ qua khi máy chưa chạy tai.mjs, ví dụ CI)
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { tim } from "../bin/tim-mau.mjs";
import { LOAI } from "./loai.mjs";
import { GOC, mau365 } from "./mau-365.mjs";

const doc = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const nguon = doc("nguon.json"), mucLuc = doc("muc-luc.json");
const goc = join(homedir(), "nguon-ui");
const skip = existsSync(goc) ? false : "chưa có ~/nguon-ui (chạy node nguon-ui/tai.mjs)";
const lenh = (...a) => execFileSync(process.execPath, [fileURLToPath(new URL("bin/tim-mau.mjs", GOC)), ...a], { encoding: "utf8" });

// [câu tìm, loại phải ra, mẫu 365 phải đứng trong 3 mẫu đầu (null = 365 chưa có), nguồn phải có trong 12 kết quả ngoài]
const CAU = [
  ["nút", "nut", "Button", "shadcn-ui"],
  ["bảng dữ liệu", "bang", "Bảng (.kit-table)", "flowbite"],
  ["form", "form", "Form phiếu (.workflow-form)", "hyperui"],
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

test("--loai và --cong-nghe chỉ giữ mẫu khớp", () => {
  const { trong365, ngoai } = tim("hộp thoại", { loai: "form", congNghe: "html" });
  assert.ok(ngoai.length && trong365.length);
  for (const e of [...trong365, ...ngoai]) assert.ok(e.congNghe.includes("html") && e.loai.includes("hop-thoai"), e.ten);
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
