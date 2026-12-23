// Nhắc khi thư mục 365-ui đang chạy cũ hơn origin/main đã tải về. Chỉ đọc git trên máy, không gọi mạng.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const cuHon = (a, b) => {
  const [x, y] = [a, b].map((v) => v.split(".").map(Number)), i = x.findIndex((n, k) => n !== y[k]);
  return i >= 0 && x[i] < y[i];
};

/** → dòng nhắc, hoặc undefined khi đã mới hay không biết. */
export function nhacBanCu(goc) {
  // Trong node_modules không có .git riêng; hỏi git ở đó sẽ ra repo của app.
  if (!existsSync(join(goc, ".git"))) return;
  try {
    const dang = JSON.parse(readFileSync(join(goc, "package.json"), "utf8")).version;
    const moi = JSON.parse(execFileSync("git", ["-C", goc, "show", "origin/main:package.json"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], timeout: 5000 })).version;
    if (cuHon(dang, moi)) return `! Kho mẫu đang chạy bản ${dang}, bản mới là ${moi}. Cập nhật: git -C "${goc}" pull --ff-only`;
  } catch { /* không có git hoặc chưa tải origin/main: vẫn tìm bình thường */ }
}
