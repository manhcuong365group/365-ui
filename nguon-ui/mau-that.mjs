// Màn thật của phần mềm và web khác (mau-that.json, trong gói) và sổ mẫu đã duyệt, bị từ chối (chỉ có trên máy 365, không vào repo).
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

/** Thư mục gốc của dữ liệu nội bộ và ảnh chụp. Máy khác hoặc CI không có thì mọi thứ vẫn chạy, chỉ thiếu ảnh và sổ. */
export const KHO_MAU = process.env.KHO_MAU_UI || "D:/365-IT-Control/data/kho-mau-ui";
export const mauThat = () => JSON.parse(readFileSync(new URL("mau-that.json", import.meta.url), "utf8"));
export const soDuyet = () => {
  const f = join(KHO_MAU, "so-duyet.json");
  return existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : { daDuyet: [], tuChoi: [], chuaDuBangChung: [] };
};
/** Đường dẫn ảnh có thật trên máy này. `thu`: "that" cho màn ngoài, "" cho sổ duyệt (tên ảnh đã có thư mục). */
export const anhMau = (m, thu = "that") => m.anh.map((a) => join(KHO_MAU, "anh", thu, a)).filter((f) => existsSync(f));
