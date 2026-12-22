#!/usr/bin/env node
// Dựng muc-luc.json từ ~/nguon-ui (chạy sau tai.mjs, khi đổi commit ghim hoặc sửa loai.mjs). Chỉ đọc file, không chạy mã nguồn ngoài.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { nhanLoai } from "./loai.mjs";

const goc = join(homedir(), "nguon-ui");
const nguon = JSON.parse(readFileSync(new URL("./nguon.json", import.meta.url), "utf8"));
const doc = (n, f) => readFileSync(join(goc, n, f), "utf8");
const gach = (s) => s.replace(/([a-z\d])([A-Z])/g, "$1-$2").toLowerCase();

// HyperUI đặt tên file 1.html, 2.html; tên thật nằm trong collection.
const tenHyper = (nhom, bo, so) => {
  const ten = [...doc("hyperui", `src/content/collection/${nhom}/${bo}.mdx`).split("\ncomponents:")[1].matchAll(/[\s{-] title: (?:'([^']*)'|"([^"]*)"|([^,\n}]+))/g)][so - 1];
  if (!ten) throw new Error(`hyperui ${nhom}/${bo}/${so}: không có tên trong collection`);
  return ten[1] ?? ten[2] ?? ten[3].trim();
};
// Trang tài liệu chỉ có cho component chính; phần phụ trợ (menu, focus-scope, Dialog của starter…) không có trang nên trỏ GitHub.
const RADIX_KHONG_TRANG = /^(accessible-icon|announce|dismissable-layer|focus-guards|focus-scope|menu|portal|roving-focus-group|use-[\w-]+|visually-hidden)$/;
const linkRadix = (c) => (RADIX_KHONG_TRANG.test(c) ? undefined : `https://www.radix-ui.com/primitives/docs/components/${c}`);
const linkAria = (c) => (existsSync(join(goc, "react-spectrum/packages/dev/s2-docs/pages/react-aria", `${c}.mdx`)) ? `https://react-aria.adobe.com/${c}` : undefined);
const fragma = new Map((existsSync(join(goc, "fragma-ui")) ? JSON.parse(doc("fragma-ui", "src/registry.json")) : []).map((r) => [r.id, r]));

// Mỗi luật: [regex đường dẫn, (nhóm bắt được) => { ten, link?, tu? }]. `tu` là chữ để nhận loại, mặc định bằng ten. Không có link thì trỏ GitHub.
const LUAT = {
  "shadcn-ui": [
    [/new-york-v4\/ui\/([a-z][\w-]*)\.tsx$/, (c) => ({ ten: c, link: `https://ui.shadcn.com/docs/components/radix/${c}` })],
    [/new-york-v4\/blocks\/([\w-]+)\/page\.tsx$/, (c) => ({ ten: `block ${c}`, link: "https://ui.shadcn.com/blocks" })],
    [/new-york-v4\/charts\/(chart-(\w+)[\w-]*)\.tsx$/, (c, l) => ({ ten: c, tu: "chart", link: `https://ui.shadcn.com/charts/${l}` })],
    [/examples\/radix\/((?!.*-rtl)[a-z][\w-]*)\.tsx$/, (c) => ({ ten: c })],
    [/docs\/components\/radix\/([\w-]+)\.mdx$/, (c) => ({ ten: `${c} (tài liệu)`, tu: c, link: `https://ui.shadcn.com/docs/components/radix/${c}` })],
  ],
  flowbite: [
    [/assets\/agentic\/([\w-]+)\/([\w-]+)\.html$/, (c, v) => ({ ten: `${c}: ${v}` })],
    [/content\/(components|forms|plugins)\/([\w-]+)\.md$/, (n, c) => ({ ten: `${c} (tài liệu)`, tu: c, link: `https://flowbite.com/docs/${n}/${c}/` })],
  ],
  bootstrap: [
    [/content\/docs\/(components|forms|content)\/([\w-]+)\.mdx$/, (n, c) => ({ ten: `${c} (tài liệu)`, tu: c, link: `https://getbootstrap.com/docs/5.3/${n}/${c}/` })],
    [/assets\/examples\/((?!.*-rtl)[\w-]+)\/index\.astro$/, (c) => ({ ten: `ví dụ ${c}`, tu: c, link: `https://getbootstrap.com/docs/5.3/examples/${c}/` })],
  ],
  hyperui: [
    [/public\/examples\/(\w+)\/([\w-]+)\/(\d+)\.html$/, (n, c, so) => ({ ten: `${c}: ${tenHyper(n, c, so)}`, link: `https://hyperui.dev/components/${n}/${c}` })],
  ],
  tabler: [
    [/docs\/content\/ui\/(components|forms)\/((?!index)[\w-]+)\.mdx$/, (n, c) => ({ ten: `${c} (tài liệu)`, tu: c, link: `https://docs.tabler.io/ui/${n}/${c}` })],
    [/preview\/pages\/((?!marketing)[\w-]+)\.astro$/, (c) => ({ ten: `trang ${c}`, tu: c, link: `https://preview.tabler.io/${c}.html` })],
    [/shared\/(?:ui|components|layouts)\/(?:[\w-]+\/)*(\w+)\.astro$/, (c) => ({ ten: gach(c) })],
  ],
  daisyui: [
    [/\(routes\)\/components\/([\w-]+)\/\+page\.md$/, (c) => ({ ten: c, link: `https://daisyui.com/components/${c}/` })],
  ],
  "fragma-ui": [
    [/src\/pieces\/(\w+)\.tsx$/, (id) => { const r = fragma.get(id); return { ten: `${r?.name ?? id}`, tu: r ? `${r.features.join(" , ")} , ${r.kind}` : id }; }],
  ],
  radix: [
    [/stories\/([\w-]+)\.stories\.tsx$/, (c) => ({ ten: `${c} (ví dụ)`, tu: c, link: linkRadix(c) })],
    [/packages\/react\/([\w-]+)\/src\/\1\.tsx$/, (c) => ({ ten: c, link: linkRadix(c) })],
  ],
  headlessui: [
    [/src\/components\/(button|checkbox|combobox|dialog|disclosure|fieldset|input|listbox|menu|popover|radio-group|select|switch|tabs|textarea)\/\1\.tsx$/, (c) => ({ ten: c, link: `https://headlessui.com/react/${c}` })],
    [/src\/components\/(focus-trap|tooltip)\/\1\.tsx$/, (c) => ({ ten: c })],
    [/page-examples\/(?:[\w-]+\/)*([\w-]+)\.tsx$/, (c) => ({ ten: `ví dụ ${c}`, tu: c })],
  ],
  "react-spectrum": [
    [/pages\/react-aria\/([A-Z]\w+)\.mdx$/, (c) => ({ ten: `${gach(c)} (tài liệu)`, tu: c, link: `https://react-aria.adobe.com/${c}` })],
    [/starters\/(docs|tailwind)\/src\/([A-Z]\w+)\.tsx$/, (k, c) => ({ ten: `${gach(c)} (starter ${k === "docs" ? "css" : k})`, tu: c, link: linkAria(c), them: k === "docs" ? [] : [k] })],
    [/react-aria-components\/src\/([A-Z]\w+)\.tsx$/, (c) => ({ ten: gach(c), tu: c })],
  ],
  tailwindcss: [
    [/packages\/tailwindcss\/(theme|preflight|utilities|index)\.css$/, (c) => ({ ten: `${c}.css`, tu: "utility" })],
    [/packages\/tailwindcss\/src\/(utilities|variants)\.ts$/, (c) => ({ ten: `${c}.ts`, tu: "utility" })],
  ],
};

const ra = [];
for (const n of nguon) {
  const files = readdirSync(join(goc, n.ten), { recursive: true }).map((f) => f.replaceAll("\\", "/")).filter((f) => !f.startsWith(".git/")).sort();
  let dem = 0, bo = 0;
  for (const file of files) {
    for (const [re, tao] of LUAT[n.ten]) {
      const m = file.match(re);
      if (!m) continue;
      const { ten, tu = ten, link, them = [] } = tao(...m.slice(1));
      const loai = nhanLoai(tu, true);
      if (!loai.length) { bo++; break; }
      if (!loai.includes("form") && /<form[\s>]/i.test(doc(n.ten, file))) loai.push("form");
      const astro = file.endsWith(".astro") ? ["astro"] : [];
      ra.push({ loai, ten: String(ten).replaceAll("-", " "), nguon: n.ten, file, congNghe: [...n.congNghe, ...astro, ...them], giayPhep: n.giayPhep, link: link ?? `https://github.com/${n.repo}/blob/${n.commit}/${encodeURI(file)}` });
      dem++;
      break;
    }
  }
  console.log(`${n.ten.padEnd(15)} ${String(dem).padStart(4)} mẫu, bỏ ${bo} file không nhận ra loại`);
}
writeFileSync(new URL("./muc-luc.json", import.meta.url), `[\n${ra.map((e) => JSON.stringify(e)).join(",\n")}\n]\n`);
console.log(`Tổng ${ra.length} mẫu`);
