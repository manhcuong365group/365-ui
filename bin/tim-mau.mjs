#!/usr/bin/env node
// Tìm mẫu giao diện cho agent: mẫu 365 trước, nguồn ngoài sau. Tiếng Việt có/không dấu hoặc tiếng Anh. Xem nguon-ui/README.md.
// Dùng: node bin/tim-mau.mjs "hộp thoại" [--loai form] [--cong-nghe react|html|tailwind|bootstrap]
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { kemCha, LOAI, nhanLoai, tachTu, tenLoai } from "../nguon-ui/loai.mjs";
import { GOC, mau365 } from "../nguon-ui/mau-365.mjs";

const docJson = (f) => JSON.parse(readFileSync(new URL(`../nguon-ui/${f}`, import.meta.url), "utf8"));
const TOI_DA_365 = 6, TOI_DA_NGOAI = 12;

function diem(e, loaiTim, tuTim) {
  const ten = tachTu(e.ten), khoa = tachTu(e.tuKhoa ?? "");
  const trung = tuTim.reduce((s, t) => s + (ten.includes(t) ? 2 : khoa.includes(t) ? 1 : 0), 0);
  let d = 0;
  for (const l of loaiTim) d += e.loai[0] === l ? 10 : e.loai.includes(l) ? 5 : e.loai.some((x) => kemCha(x).includes(l)) ? 3 : 0;
  // Câu có loại thì phải đúng loại; câu không nhận ra loại thì tìm theo tên.
  return loaiTim.length && !d ? 0 : d + trung;
}

/** → { loaiTim, trong365, ngoai }, mỗi danh sách đã xếp hạng (chưa cắt). */
export function tim(cau, { loai, congNghe } = {}) {
  const loaiTim = nhanLoai(cau), tuTim = tachTu(cau);
  const nguon = docJson("nguon.json"), thuTu = new Map(nguon.map((n, i) => [n.ten, i]));
  const xep = (ds) => ds
    .filter((e) => (!loai || e.loai.some((l) => kemCha(l).includes(loai))) && (!congNghe || e.congNghe.includes(congNghe)))
    .map((e) => ({ e, d: diem(e, loaiTim, tuTim) })).filter((x) => x.d > 0)
    .sort((a, b) => b.d - a.d || a.e.ten.length - b.e.ten.length);
  // Cùng điểm thì lấy xen kẽ từng nguồn, để 12 kết quả đầu không dồn hết vào một nguồn.
  const dem = new Map();
  const ngoai = xep(docJson("muc-luc.json")).map((x) => {
    const k = `${x.e.nguon}|${x.d}`, luot = dem.get(k) ?? 0;
    dem.set(k, luot + 1);
    return { ...x, luot };
  }).sort((a, b) => b.d - a.d || a.luot - b.luot || thuTu.get(a.e.nguon) - thuTu.get(b.e.nguon));
  return { loaiTim, trong365: xep(mau365()).map((x) => x.e), ngoai: ngoai.map((x) => x.e) };
}

function main() {
  const dung = 'Dùng: node bin/tim-mau.mjs "hộp thoại" [--loai form] [--cong-nghe react|html|tailwind|bootstrap]';
  let a;
  try {
    a = parseArgs({ allowPositionals: true, options: { loai: { type: "string" }, "cong-nghe": { type: "string" } } });
  } catch (e) {
    console.error(`${e.message}\n${dung}`);
    process.exit(2);
  }
  const cau = a.positionals.join(" ").trim();
  if (!cau) { console.error(dung); process.exit(2); }
  const loai = a.values.loai && (LOAI.includes(a.values.loai) ? a.values.loai : nhanLoai(a.values.loai)[0]);
  if (a.values.loai && !loai) { console.error(`Không có loại "${a.values.loai}". Các loại: ${LOAI.join(", ")}`); process.exit(2); }
  const congNghe = a.values["cong-nghe"]?.toLowerCase();
  if (congNghe && !["react", "html", "tailwind", "bootstrap"].includes(congNghe)) { console.error(`Không có công nghệ "${congNghe}".\n${dung}`); process.exit(2); }
  const { loaiTim, trong365, ngoai } = tim(cau, { loai, congNghe });
  const nguon = new Map(docJson("nguon.json").map((n) => [n.ten, n]));
  const goc = join(homedir(), "nguon-ui");
  const nhan = (e) => `[${e.loai.map(tenLoai).join(", ")}] ${e.congNghe.join("+")}`;
  const con = (ds, n) => ds.length > n && console.log(`   … còn ${ds.length - n} mẫu, thêm từ khoá, --loai hoặc --cong-nghe để thu hẹp`);

  console.log(loaiTim.length ? `Hiểu là: ${loaiTim.map(tenLoai).join(", ")}` : "Không nhận ra loại mẫu, tìm theo tên");
  console.log("\nMẪU 365 (dùng trước)");
  if (!trong365.length) console.log("   Chưa có mẫu 365 phù hợp.");
  trong365.slice(0, TOI_DA_365).forEach((e, i) => console.log(`${i + 1}. ${e.ten}${e.component?.length ? ` · ${e.component.join(", ")}` : ""} ${nhan(e)}\n   ${fileURLToPath(new URL(e.file, GOC))}:${e.dong}`));
  con(trong365, TOI_DA_365);
  console.log("\nNGUỒN NGOÀI (chỉ tham chiếu; chép thì đổi sang token 365 và giữ dòng ghi công)");
  if (!existsSync(goc)) console.log(`   ! Chưa tải nguồn về máy: node ${fileURLToPath(new URL("nguon-ui/tai.mjs", GOC))}`);
  if (!ngoai.length) console.log("   Không có mẫu phù hợp.");
  ngoai.slice(0, TOI_DA_NGOAI).forEach((e, i) => {
    const n = nguon.get(e.nguon);
    console.log(`${i + 1}. ${e.nguon} · ${e.ten} ${nhan(e)}${n.vaiTro === "hanh-vi" ? " · chỉ tham chiếu bàn phím/trợ năng" : ""}\n   ${join(goc, e.nguon, e.file)}\n   ${e.link}\n   Ghi công: ${n.repo}@${n.commit.slice(0, 10)}, ${n.banQuyen}, ${n.giayPhep}`);
  });
  con(ngoai, TOI_DA_NGOAI);
}
// realpath: pnpm đặt gói trong node_modules bằng liên kết.
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) main();
