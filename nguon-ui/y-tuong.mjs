// Tìm trong mục Ý tưởng của trang kho (fragma/src/365/y-tuong.json, dữ liệu duy nhất). Gói cài không mang file này nên ở app thì trả rỗng.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const FILE = new URL("../fragma/src/365/y-tuong.json", import.meta.url);
/** Ảnh chụp nằm ngoài git. Trang kho (fragma/vite.config.mjs) dùng cùng chỗ này. */
export const ANH = process.env.ANH_Y_TUONG || "D:/09_Scratch/kho-y-tuong/anh";
export const coYTuong = () => existsSync(FILE);
export const layCode = (m) => m.kho === "mo";
/** Đường dẫn ảnh máy tính và điện thoại có thật trên máy này. */
export const anhCua = (m) => (m.anh ? ["may", "dt"].map((k) => join(ANH, `${m.id}-${k}.webp`)).filter((f) => existsSync(f)) : []);

const boDau = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d");
const tach = (s) => s.normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
// Chữ khách hay gõ mà nhận xét dùng chữ khác.
const CUNG_NGHIA = { gara: ["sửa xe", "chăm sóc xe"], garage: ["sửa xe", "chăm sóc xe"], admin: ["quản trị"], dashboard: ["quản trị", "tổng quan"] };

const TOI_THIEU = 0.3;

/** Mẫu khớp câu tìm, xếp theo độ khớp. Câu có dấu thì so có dấu ("bảng giá" không ra "bằng"), câu không dấu thì so không dấu. */
export function timYTuong(cau) {
  const coDau = boDau(cau.toLowerCase().normalize("NFC")) !== cau.toLowerCase().normalize("NFC");
  const chuan = (s) => ` ${tach(s).map((t) => (coDau ? t : boDau(t))).join(" ")} `;
  const tu = chuan(cau).trim().split(" ").filter(Boolean);
  if (!tu.length || !coYTuong()) return [];
  const ds = JSON.parse(readFileSync(FILE, "utf8"))
    .map((m) => ({ m, chu: chuan([m.ten, ...m.chuDe, ...(m.nganh ?? []), m.hoc, m.dung].filter(Boolean).join(" . ")) }));
  // Một âm tiết như "ô" nói lên ít, hai âm tiết liền nhau mới thành từ. Từ càng hiếm trong kho thì càng nặng.
  const don = [
    ...tu.map((t) => [[t], tu.length > 1 && !CUNG_NGHIA[t] ? 0.4 : 1]),
    ...tu.slice(1).map((t, i) => [[`${tu[i]} ${t}`], 1]),
    ...tu.filter((t) => CUNG_NGHIA[t]).map((t) => [CUNG_NGHIA[t].map((c) => chuan(c).trim()), 1]),
  ].map(([cum, he]) => {
    const co = new Set(ds.filter((x) => cum.some((c) => x.chu.includes(` ${c} `))));
    return { co, nang: co.size ? he * Math.log(1 + ds.length / co.size) : 0, day: he * Math.log(1 + ds.length / (co.size || 1)) };
  });
  const xep = ds.map((x) => ({ m: x.m, d: don.reduce((s, u) => s + (u.co.has(x) ? u.nang : 0), 0) })).filter((x) => x.d > 0);
  const nhat = Math.max(0, ...xep.map((x) => x.d));
  // Mẫu khớp nhất mà vẫn chỉ trùng phần nhỏ của câu thì coi như không có.
  if (nhat < don.reduce((s, u) => s + u.day, 0) * TOI_THIEU) return [];
  return xep.filter((x) => x.d >= nhat / 2)
    .sort((a, b) => b.d - a.d || layCode(b.m) - layCode(a.m) || !!b.m.hoc - !!a.m.hoc).map((x) => x.m);
}
