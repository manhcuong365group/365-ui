import type { MauSac } from "./mau"
import { doiMau } from "./mau"

/* Bản Laravel Blade và HTML của mẫu web. Nguồn: web/blade, public/web (dựng bằng scripts/web.mjs). */
const blade = import.meta.glob<string>("../../web/blade/{x365,vi-du}/*.blade.php", {
  query: "?raw",
  import: "default",
})
const tep = (id: string) => id.replace(/\B[A-Z]/g, "-$&").toLowerCase()
export const coBanWeb = (id: string) => "../../web/blade/x365/" + tep(id) + ".blade.php" in blade

/** Hai bản chép của một mẫu web, theo màu thương hiệu đang chọn. */
export async function banWeb(id: string, mau: MauSac) {
  const ten = tep(id)
  const lay = (d: string) => blade["../../web/blade/" + d + ".blade.php"]()
  const [phan, viDu, trang] = await Promise.all([
    lay("x365/" + ten),
    lay("vi-du/" + ten),
    fetch("/web/" + ten + ".html").then((r) => r.text()),
  ])
  const than = trang
    .match(/<!-- mẫu -->\n([\s\S]*?)\n\s*<!-- hết mẫu -->/)![1]
    .replace(/^ {2}/gm, "")
  const css =
    "<style>:root { " +
    Object.entries(mau.vars)
      .map(([k, v]) => k + ": " + v)
      .join("; ") +
    " }</style>"
  // Phần dùng chung mà mẫu gọi tới, kể cả gọi qua một phần dùng chung khác.
  const dungChung: [string, string][] = []
  for (const cho = [phan]; cho.length;)
    for (const [, t] of cho.pop()!.matchAll(/x365\.(chung-[\w-]+|so-dep|icon)\b/g))
      if (!dungChung.some(([x]) => x === t)) {
        const ma = await lay("x365/" + t)
        dungChung.push([t, ma])
        cho.push(ma)
      }
  return {
    blade: doiMau(
      [
        `{{-- 1. Chép 365-web.css và 365-web.js vào public/, nạp một lần trong layout --}}
<link rel="stylesheet" href="{{ asset('365-web.css') }}">
${css}
<script src="{{ asset('365-web.js') }}" defer></script>`,
        "{{-- 2. Đặt vào trang --}}\n" + viDu.trim(),
        ...[[ten, phan] as const, ...dungChung].map(
          ([t, ma], i) =>
            `{{-- ${i + 3}. File resources/views/components/x365/${t}.blade.php${i ? " (dùng chung, chép một lần)" : ""} --}}\n${ma.trim()}`,
        ),
      ].join("\n\n"),
      mau,
    ),
    html: doiMau(
      `<!-- Nạp một lần trong trang -->
<link rel="stylesheet" href="/365-web.css">
${css}
<script src="/365-web.js" defer></script>

<!-- Đặt vào trang. PHP, Twig: thay chữ, giá, link và lặp phần giống nhau -->
${than}`,
      mau,
    ),
    trang: "/web/" + ten + ".html",
  }
}
