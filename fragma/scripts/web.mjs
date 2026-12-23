// Bản dùng ngoài React của mẫu web 365: CSS, JS chung, biểu tượng Blade và trang HTML.
//   node scripts/web.mjs                 CSS, JS, biểu tượng (từ src/365/pieces và web/)
//   node scripts/web.mjs --kiem          chỉ kiểm ba phần đó còn khớp, không ghi
//   node scripts/web.mjs --laravel <dir> thêm trang HTML, dựng từ chính bản Blade bằng một Laravel cài sẵn ở <dir>
import { execFileSync } from "node:child_process"
import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { join } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { transform } from "lightningcss"
import * as lucide from "lucide-react"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"

const goc = fileURLToPath(new URL("..", import.meta.url))
const doc = (f) => readFileSync(join(goc, f), "utf8").replaceAll("\r\n", "\n")
const kebab = (s) => s.replace(/\B[A-Z]/g, "-$&").toLowerCase()
/** Mẫu web nào có bản Blade thì có cả ba bản. */
export const MAU_WEB = JSON.parse(doc("src/365/moi.json"))
  .map((m) => ({ id: m.id, ten: m.name, nguon: m.nguonMau ?? m.tu, tep: kebab(m.id) }))
  .filter((m) => readdirSync(join(goc, "web/blade/x365")).includes(m.tep + ".blade.php"))

// lightningcss không tự đi vào trong :not(), :is(), :has() nên phải gọi lại.
const doiLop = (c) =>
  c.type === "class" && !/^(t365|lucide)/.test(c.name)
    ? { ...c, name: "t365__" + c.name }
    : Array.isArray(c.selectors)
      ? { ...c, selectors: c.selectors.map((s) => s.map(doiLop)) }
      : c
/** CSS lấy từ thẻ <style> của mẫu React: một nguồn, sửa ở mẫu React. Lớp bên trong thêm tiền tố t365__ để không đụng CSS của web. */
export function css() {
  const goc1 = MAU_WEB.map(
    (m) => doc(`src/365/pieces/${m.id}.tsx`).match(/<style>\{`([\s\S]*?)`\}<\/style>/)[1],
  )
  // Mẫu Tết nào cũng khai phông Phudu; ghép lại chỉ cần một lần.
  const phong = new Set()
  const chu = goc1.join("\n").replace(/@font-face \{[^}]*\}/g, (f) => (phong.add(f), ""))
  const { code } = transform({
    filename: "365-web.css",
    code: Buffer.from([...phong, chu, doc("web/them.css")].join("\n")),
    // Safari 16.2, Chrome 111 trở lên: trình duyệt cũ hơn chưa có color-mix và @container.
    targets: { safari: (16 << 16) | (2 << 8), chrome: 111 << 16, firefox: 113 << 16 },
    visitor: {
      Selector: (s) => s.map(doiLop),
    },
  })
  return (
    "/*! 365-web.css: mẫu web 365, không cần Tailwind. Tạo bởi fragma/scripts/web.mjs, đừng sửa tay.\n" +
    "   Đổi màu: đặt --color-primary, --color-primary-hover, --color-primary-soft trên :root của web.\n" +
    "   Bố cục dựng theo HyperUI (Copyright (c) Mark Mead), Flowbite (Copyright (c) Themesberg), Fragma UI (Copyright (c) Pham Hoang Bao Minh),\n   Bagisto (Copyright 2010-2025, Webkul Software), Meraki UI (Copyright (c) 2021 Khatab Wedaa), giấy phép MIT. */\n" +
    code
  )
}

const tenLucide = (t) => t.replace(/(^|-)(\w)/g, (_, _2, c) => c.toUpperCase())
const svg = (t) => renderToStaticMarkup(createElement(lucide[tenLucide(t)]))
const cac = (chu, mau) => [...new Set([...chu.matchAll(mau)].map((x) => x[1]))].sort()
export function js() {
  const s = doc("web/365-web.js")
  const ten = cac(s, /(?:icon: |hinh\(|, )"([a-z]+(?:-[a-z]+)*)"/g).concat("check", "arrow-right")
  const co = [...new Set(ten)].filter((t) => lucide[tenLucide(t)])
  return s.replace(
    "/*@@icon*/ {}",
    JSON.stringify(Object.fromEntries(co.map((t) => [t, svg(t)])), null, 2),
  )
}
export function icon() {
  const chu = ["x365", "vi-du"]
    .flatMap((d) =>
      readdirSync(join(goc, "web/blade", d))
        .filter((f) => f !== "icon.blade.php")
        .map((f) => doc(`web/blade/${d}/${f}`)),
    )
    .join("\n")
  const ten = cac(chu, /(?:<x-x365\.icon ten="|'icon' => ')([a-z0-9-]+)/g).concat(
    "phone",
    "message-circle",
    "map-pin",
    "file-text",
  )
  return (
    "{{-- Biểu tượng Lucide (https://lucide.dev), Copyright (c) Lucide Contributors, giấy phép ISC. Tạo bởi fragma/scripts/web.mjs.\n" +
    "     Thêm biểu tượng: chép thẻ svg từ lucide.dev vào một dòng @case. --}}\n@props(['ten'])\n@switch($ten)\n" +
    [...new Set(ten)]
      .sort()
      .map((t) => `@case('${t}')${svg(t)}@break\n`)
      .join("") +
    "@endswitch\n"
  )
}

const PHP = `<?php
error_reporting(E_ALL & ~E_DEPRECATED & ~E_USER_DEPRECATED);
require 'vendor/autoload.php';
$app = require 'bootstrap/app.php';
$app->make(Illuminate\\Contracts\\Console\\Kernel::class)->bootstrap();
error_reporting(E_ALL & ~E_DEPRECATED & ~E_USER_DEPRECATED);
Illuminate\\Support\\Facades\\Artisan::call('view:clear');
$ra = [];
foreach (array_slice($argv, 1) as $t) $ra[$t] = view('vi-du.' . $t)->render();
echo json_encode(['ban' => $app->version(), 'ra' => $ra], JSON_THROW_ON_ERROR);
`
/** Dựng từng ví dụ Blade bằng Laravel ở `dir`. Không tạo .env: khoá thử chỉ nằm trong biến môi trường của lần chạy này. */
export function dungBlade(dir) {
  const v = join(dir, "resources/views")
  cpSync(join(goc, "web/blade/x365"), join(v, "components/x365"), { recursive: true })
  cpSync(join(goc, "web/blade/vi-du"), join(v, "vi-du"), { recursive: true })
  writeFileSync(join(dir, "x365-dung.php"), PHP)
  const env = {
    ...process.env,
    APP_KEY: "base64:" + Buffer.alloc(32, 1).toString("base64"),
    APP_DEBUG: "true",
  }
  return JSON.parse(
    execFileSync(
      "php",
      ["-d", "display_errors=stderr", "x365-dung.php", ...MAU_WEB.map((m) => m.tep)],
      { cwd: dir, env, encoding: "utf8" },
    ),
  )
}

const trang = (m, than) => `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${m.ten}, bản HTML</title>
  <link rel="icon" href="/mark.svg">
  <link rel="stylesheet" href="/web/365-web.css">
  <style>body { margin: 0; }</style>
</head>
<body>
${m.id === "MenuChanTrang" ? "  <p>Thanh này nằm ở đáy màn hình và chỉ hiện khi rộng dưới 768px.</p>\n" : ""}  <!-- mẫu -->
${than}
  <!-- hết mẫu -->
  <script src="/web/365-web.js" defer></script>
</body>
</html>
`

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const ra = join(goc, "public/web")
  mkdirSync(join(ra, "anh"), { recursive: true })
  for (const [tep, chu] of [
    ["public/web/365-web.css", css()],
    ["public/web/365-web.js", js()],
    ["web/blade/x365/icon.blade.php", icon()],
  ]) {
    if (!process.argv.includes("--kiem")) writeFileSync(join(goc, tep), chu)
    else if (doc(tep) !== chu) throw Error(tep + " đã cũ, chạy lại node scripts/web.mjs")
  }
  const i = process.argv.indexOf("--laravel")
  if (i > 0) {
    const { ban, ra: html } = dungBlade(process.argv[i + 1])
    const { html: dep } = createRequire(import.meta.url)("js-beautify")
    for (const m of MAU_WEB) {
      const than = dep(html[m.tep].replace(/^\s*\n/gm, ""), {
        indent_size: 2,
        wrap_line_length: 0,
        preserve_newlines: false,
        unformatted: ["svg"],
      })
      writeFileSync(join(ra, m.tep + ".html"), trang(m, than.replace(/^/gm, "  ")))
    }
    console.log("HTML dựng từ Laravel", ban)
  }
  console.log(MAU_WEB.length, "mẫu web")
}
