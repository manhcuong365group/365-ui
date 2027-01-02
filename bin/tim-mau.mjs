#!/usr/bin/env node
// Tìm mẫu giao diện cho agent: mẫu đã duyệt, mẫu 365, mẫu app và dashboard, màn thật cùng nghiệp vụ, nguồn ngoài, cuối cùng là mục Ý tưởng. Tiếng Việt có/không dấu hoặc tiếng Anh. Xem nguon-ui/README.md.
// Dùng: node bin/tim-mau.mjs "tiếp nhận xe" [--du-an "Cửa hàng"] [--loai form] [--cong-nghe react|html|blade|tailwind|bootstrap]
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { diem, kemCha, LOAI, nhanLoai, tachTu, tenLoai } from "../nguon-ui/loai.mjs";
import { GOC, mau365 } from "../nguon-ui/mau-365.mjs";
import { anhMau, mauThat, soDuyet } from "../nguon-ui/mau-that.mjs";
import { DU_AN, locTheoViec, nhanDuAn, nhanViec } from "../nguon-ui/nghiep-vu.mjs";
import { hieuCau } from "../nguon-ui/ten-goi.mjs";
import { nhacBanCu } from "../nguon-ui/ban-moi.mjs";
import { anhCua, coYTuong, layCode, timYTuong } from "../nguon-ui/y-tuong.mjs";

const docJson = (f) => JSON.parse(readFileSync(new URL(`../nguon-ui/${f}`, import.meta.url), "utf8"));
const TOI_DA_365 = 6, TOI_DA_NGOAI = 12, TOI_DA_Y_TUONG = 8, TOI_DA_THAT = 5, TOI_DA_APP = 3;

/** → { nghiepVu, duyet, tuChoi, that, app, ten, loaiTim, trong365, ngoai, yTuong }, mỗi danh sách đã xếp hạng (chưa cắt). */
export function tim(cau, { loai, congNghe, duAn } = {}) {
  const { ten, chac, loaiTim, tuTim, mau, dungTen } = hieuCau(cau);
  const nghiepVu = nhanViec(cau), duAnTim = duAn ? [duAn] : nhanDuAn(cau);
  const theoViec = (ds) => locTheoViec(duAn ? ds.filter((m) => m.duAn.includes(duAn.id)) : ds, nghiepVu, duAnTim);
  const so = soDuyet(), { mau: manThat, app } = mauThat();
  // Câu là đúng tên một mẫu giao diện ("nút gọi") thì mẫu đó đứng đầu, còn lại mẫu của việc đứng đầu.
  const mauViec = dungTen ? [] : [...new Set(nghiepVu.slice(0, 2).flatMap((v) => v.mau))];
  // Không nhận ra loại và tên thì phải trùng phần lớn câu, một chữ "xe" trùng nhau chưa phải là hợp.
  // Câu dài mà chỉ dính một chữ như "thẻ", "ngày", "trong" thì cũng vậy.
  const tu = [...new Set(tachTu(cau))], coLoai = loaiTim.length && (tu.length <= 5 || nghiepVu.length);
  const phaiTrung = coLoai || chac.length ? 0 : tu.length * 0.6;
  const trung = (e) => { const c = tachTu(`${e.ten} ${e.tuKhoa ?? ""}`); return tu.filter((t) => c.includes(t)).length >= phaiTrung; };
  const cong = (e) => (mau.includes(e.id) ? 30 - mau.indexOf(e.id) : 0) + (mauViec.includes(e.id) ? 60 - mauViec.indexOf(e.id) : 0);
  const nguon = docJson("nguon.json"), thuTu = new Map(nguon.map((n, i) => [n.ten, i]));
  const xep = (ds) => ds
    .filter((e) => (!loai || e.loai.some((l) => kemCha(l).includes(loai))) && (!congNghe || e.congNghe.includes(congNghe)))
    .map((e) => ({ e, d: (trung(e) ? diem(e, loaiTim, tuTim) : 0) + cong(e) })).filter((x) => x.d > 0)
    .sort((a, b) => b.d - a.d || a.e.ten.length - b.e.ten.length);
  // Cùng điểm thì lấy xen kẽ từng nguồn, để 12 kết quả đầu không dồn hết vào một nguồn.
  const dem = new Map();
  const ngoai = xep(docJson("muc-luc.json")).map((x) => {
    const k = `${x.e.nguon}|${x.d}`, luot = dem.get(k) ?? 0;
    dem.set(k, luot + 1);
    return { ...x, luot };
  }).sort((a, b) => b.d - a.d || a.luot - b.luot || thuTu.get(a.e.nguon) - thuTu.get(b.e.nguon));
  return { nghiepVu, duyet: theoViec(so.daDuyet), tuChoi: theoViec(so.tuChoi), that: theoViec(manThat), app: theoViec(app), ten, loaiTim, trong365: xep(mau365()).map((x) => x.e), ngoai: ngoai.map((x) => x.e), yTuong: timYTuong(cau) };
}

function main() {
  const dung = 'Dùng: node bin/tim-mau.mjs "tiếp nhận xe" [--du-an "Cửa hàng"] [--loai form] [--cong-nghe react|html|blade|tailwind|bootstrap]';
  let a;
  try {
    a = parseArgs({ allowPositionals: true, options: { loai: { type: "string" }, "cong-nghe": { type: "string" }, "du-an": { type: "string" } } });
  } catch (e) {
    console.error(`${e.message}\n${dung}`);
    process.exit(2);
  }
  const cau = a.positionals.join(" ").trim();
  if (!cau) { console.error(dung); process.exit(2); }
  const loai = a.values.loai && (LOAI.includes(a.values.loai) ? a.values.loai : nhanLoai(a.values.loai)[0]);
  if (a.values.loai && !loai) { console.error(`Không có loại "${a.values.loai}". Các loại: ${LOAI.join(", ")}`); process.exit(2); }
  const congNghe = a.values["cong-nghe"]?.toLowerCase();
  if (congNghe && !["react", "html", "blade", "tailwind", "bootstrap"].includes(congNghe)) { console.error(`Không có công nghệ "${congNghe}".\n${dung}`); process.exit(2); }
  const duAn = a.values["du-an"] && (DU_AN.find((d) => d.id === a.values["du-an"]) ?? nhanDuAn(a.values["du-an"])[0]);
  if (a.values["du-an"] && !duAn) { console.error(`Không có dự án "${a.values["du-an"]}". Các dự án: ${DU_AN.map((d) => d.ten).join(", ")}`); process.exit(2); }
  const { nghiepVu, duyet, tuChoi, that, app, ten, loaiTim, trong365, ngoai, yTuong } = tim(cau, { loai, congNghe, duAn });
  const nguon = new Map(docJson("nguon.json").map((n) => [n.ten, n]));
  const goc = join(homedir(), "nguon-ui");
  const nhan = (e) => `[${e.loai.map(tenLoai).join(", ")}] ${e.congNghe.join("+")}`;
  const con = (ds, n, cach = "--loai hoặc --cong-nghe") => ds.length > n && console.log(`   … còn ${ds.length - n} mẫu, thêm từ khoá, ${cach} để thu hẹp`);

  const inMan = (m, i, ...them) => console.log([`${i + 1}. ${m.sanPham}: ${m.ten} [${m.loaiTrang}]`, `Vì sao hợp: ${m.lyDoHop}`, `Học được: ${m.chucNang}`, `Cần tránh: ${m.canTranh}`, `Mở: ${m.url} (kiểm ${m.ngayKiem}) · ${m.giayPhep}`, ...them].join("\n   "));

  const nhac = nhacBanCu(fileURLToPath(GOC));
  if (nhac) console.log(`${nhac}\n`);
  if (ten.length) console.log(`TÊN GỌI\n${ten.slice(0, 3).map((e) => `   ${e.vi} = ${e.en.join(" / ")}. ${e.dung} Còn gọi: ${e.goi.join(", ")}`).join("\n")}\n`);
  if (nghiepVu.length) console.log(`Nghiệp vụ: ${nghiepVu.map((v) => v.ten).join(", ")}`);
  if (loaiTim.length) console.log(`Hiểu là: ${loaiTim.map(tenLoai).join(", ")}`);
  else if (!nghiepVu.length) console.log("Không nhận ra nghiệp vụ hay loại mẫu, chỉ tìm theo tên. Thử nói việc người dùng làm, ví dụ: tiếp nhận xe, tra số seri");
  const loi = (m) => m.loi.map((l) => `"${l.cau}" (${l.ngay}, ${l.nguon})`).join("; ");
  if (duyet.length) {
    console.log("\nĐÃ DUYỆT (xem trước tiên)");
    duyet.forEach((m, i) => console.log([`${i + 1}. ${m.ten} [${m.loaiTrang}]`, `Lời duyệt: ${loi(m)}`, `Học được: ${m.chucNang}`, `Cần tránh: ${m.canTranh}`, m.url && `Mở: ${m.url}`, ...anhMau(m, "").map((f) => `Ảnh: ${f}`)].filter(Boolean).join("\n   ")));
  }
  if (tuChoi.length) {
    console.log("\nBỊ TỪ CHỐI (đừng lặp lại)");
    tuChoi.forEach((m, i) => console.log(`${i + 1}. ${m.ten}: ${loi(m)}\n   Không lặp lại: ${m.khongLap}`));
  }
  console.log("\nMẪU 365 (dùng trước)");
  if (!trong365.length) console.log("   Chưa có mẫu 365 phù hợp.");
  trong365.slice(0, TOI_DA_365).forEach((e, i) => console.log(`${i + 1}. ${e.ten}${e.component?.length ? ` · ${e.component.join(", ")}` : ""} ${nhan(e)}\n   ${fileURLToPath(new URL(e.file, GOC))}:${e.dong}`));
  con(trong365, TOI_DA_365);
  if (app.length) {
    console.log("\nMẪU APP VÀ DASHBOARD (chỉ link và ghi chú, học bố cục rồi dựng bằng token 365)");
    app.slice(0, TOI_DA_APP).forEach((m, i) => inMan(m, i));
    con(app, TOI_DA_APP, "--du-an");
  }
  console.log("\nMÀN THẬT CÙNG NGHIỆP VỤ (học cách làm, không chép giao diện)");
  if (!that.length) console.log("   Không có màn thật phù hợp.");
  that.slice(0, TOI_DA_THAT).forEach((m, i) => inMan(m, i, `Ảnh: ${anhMau(m).join(" | ") || "không có trên máy này"}`));
  con(that, TOI_DA_THAT);
  console.log("\nNGUỒN NGOÀI (chỉ tham chiếu; chép thì đổi sang token 365 và giữ dòng ghi công)");
  if (!existsSync(goc)) console.log(`   ! Chưa tải nguồn về máy: node ${fileURLToPath(new URL("nguon-ui/tai.mjs", GOC))}`);
  if (!ngoai.length) console.log("   Không có mẫu phù hợp.");
  ngoai.slice(0, TOI_DA_NGOAI).forEach((e, i) => {
    const n = nguon.get(e.nguon);
    console.log(`${i + 1}. ${e.nguon} · ${e.ten} ${nhan(e)}${n.vaiTro === "hanh-vi" ? " · chỉ tham chiếu bàn phím/trợ năng" : ""}\n   ${join(goc, e.nguon, e.file)}\n   ${e.link}\n   Ghi công: ${n.repo}@${n.commit.slice(0, 10)}, ${n.banQuyen}, ${n.giayPhep}`);
  });
  con(ngoai, TOI_DA_NGOAI);
  console.log(`\nÝ TƯỞNG (trang mẫu bên ngoài, xem cách sắp xếp khối${loai || congNghe ? "; phần này không lọc theo --loai, --cong-nghe" : ""})`);
  if (!coYTuong()) return console.log("   Chỉ có khi chạy trong repo 365-ui, gói cài không mang theo.");
  if (!yTuong.length) console.log("   Không có mẫu phù hợp.");
  yTuong.slice(0, TOI_DA_Y_TUONG).forEach((m, i) => {
    const anh = anhCua(m);
    console.log([
      `${i + 1}. ${m.ten} [${m.chuDe.join(", ")}] · ${layCode(m) ? `Lấy code được, ${m.gp}` : `Chỉ xem ý tưởng, không chép (${m.kho === "sapo" ? "Sapo" : "Haravan"})`}`,
      m.hoc && `Học được: ${m.hoc}`, m.dung && `Đề xuất dựng: ${m.dung}`,
      `Demo: ${m.demo}`, layCode(m) ? `Mã nguồn: ${m.gt}\n   Ghi công: ${m.bq}, ${m.gp}` : `Giới thiệu: ${m.gt}`,
      `Ảnh chụp: ${anh.length ? anh.join(" | ") : "không có trên máy này, mở demo để xem"}`,
    ].filter(Boolean).join("\n   "));
  });
  if (yTuong.length > TOI_DA_Y_TUONG) console.log(`   … còn ${yTuong.length - TOI_DA_Y_TUONG} mẫu, thêm từ khoá để thu hẹp`);
}
// realpath: pnpm đặt gói trong node_modules bằng liên kết.
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) main();
