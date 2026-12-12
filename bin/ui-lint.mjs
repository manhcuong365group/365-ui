#!/usr/bin/env node
/**
 * @365/ui — cổng lint giao diện (0.19.0). Chặn LỖI MỚI, lỗi cũ ghi trong baseline.
 * Luật:
 *   px-text      text-[13px] / text-[0.8rem]…   → dùng thang chữ (text-xs/sm/base… của @365/ui)
 *   hard-color   #hex, rgb()/rgba(), bg-[#…]    → dùng token (bg-primary, text-fg-muted…)
 *   font-bold    font-bold/extrabold/black      → font-semibold; chỉ được ở file trong "allowBold"
 *   css-size     (file .css) font-size ngoài {12,13,14,16,20,24}px  (0.20.0)
 *   css-weight   (file .css) font-weight > 600 / bold            (0.20.0)
 *   raw-button   <button>/<a>/<Link> tự tô bg-* → dùng kit-btn / <Button>/<ButtonLink> (@365/ui)
 *   0.25.0: phủ .vue/.svelte/.php/.html/.scss; mặc định tự dò thư mục theo stack (hoặc cả gốc); bỏ worktree lồng + thư mục ẩn;
 *           --json (số lỗi theo luật, cho Quality Gate); --design-sync (mã màu DESIGN.md §2 phải có trong token css của code).
 * Dùng:   node node_modules/@365/ui/bin/ui-lint.mjs            (kiểm, exit 1 nếu có lỗi mới)
 *         node node_modules/@365/ui/bin/ui-lint.mjs --update   (ghi lại baseline = hiện trạng)
 * Cấu hình (tuỳ chọn) ui-lint.config.json ở gốc repo:
 *   { "dirs": ["src"], "ignore": ["src/legacy/"], "allowBold": ["src/app/login/"], "baseline": ".ui-lint-baseline.json" }
 * Bỏ qua 1 dòng: thêm chú thích  ui-lint-ignore  trên cùng dòng.
 */
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = process.cwd();
const cfgPath = join(root, "ui-lint.config.json");
const cfg = existsSync(cfgPath) ? JSON.parse(readFileSync(cfgPath, "utf8")) : {};
// 0.25.0: mặc định phủ cả Laravel/Blade, PHP/HTML tĩnh, Vue; không có thư mục quen thuộc nào thì quét cả gốc repo.
const DEFAULT_DIRS = ["src", "app", "components", "resources", "public/css", "public/assets", "assets", "css", "templates", "views", "pages"];
let dirs = (cfg.dirs ?? DEFAULT_DIRS).filter((d) => existsSync(join(root, d)));
if (!cfg.dirs && dirs.length === 0) dirs = ["."];
const ignore = cfg.ignore ?? [];
const allowBold = cfg.allowBold ?? [];
const baselinePath = join(root, cfg.baseline ?? ".ui-lint-baseline.json");
const EXT = /\.(tsx|jsx|vue|svelte|blade\.php|php|html?|s?css)$/;
const SIZES = new Set([12, 13, 14, 16, 20, 24]); // thang chữ đã chốt (0.20.0)
const SKIP_DIR = new Set(["node_modules", ".next", "vendor", "dist", "build", ".git", "storage", "coverage", "cache"]);

function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIR.has(name) || name.startsWith(".")) continue; // thư mục ẩn (.codegraph…)
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) { if (existsSync(join(p, ".git"))) continue; walk(p, out); } // bỏ worktree/repo lồng (vd moray/)
    else if (EXT.test(name) && !/\.(test|spec|stories|min)\./.test(name)) out.push(p);
  }
  return out;
}

const RULES = {
  "px-text": (line) => line.match(/\btext-\[\d+(?:\.\d+)?(?:px|rem|em)\]/g) ?? [],
  "hard-color": (line) => [
    ...(line.match(/\b(?:bg|text|border|ring|fill|stroke|from|to|via|outline|shadow|decoration|divide|accent|caret)-\[(?:#|rgb|hsl)[^\]]*\]/g) ?? []),
    ...(line.replace(/href=(["'])#[^"']*\1/g, "").match(/(?<![\w&/=-])#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![\w-])(?=["'`;\s),}])/g) ?? []),
    ...(line.match(/\brgba?\(\s*\d/g) ?? []),
  ],
  "font-bold": (line, file) => (allowBold.some((a) => file.startsWith(a)) ? [] : line.match(/\bfont-(?:bold|extrabold|black)\b/g) ?? []),
};

// raw-button: cần cả thẻ (có thể nhiều dòng) → quét theo văn bản, quy về số dòng.
function rawButtons(text) {
  const hits = [];
  const re = /<(button|a|Link)\b/g;
  let m;
  while ((m = re.exec(text))) {
    let i = re.lastIndex, depth = 0, end = -1;
    for (; i < text.length && i - m.index < 1500; i++) {
      const c = text[i];
      if (c === "{") depth++;
      else if (c === "}") depth--;
      else if (c === ">" && depth <= 0 && text[i - 1] !== "=") { end = i; break; }
    }
    if (end < 0) continue;
    const tag = text.slice(m.index, end);
    const cls = tag.match(/class(?:Name)?=(?:"[^"]*"|'[^']*'|\{[^]*?\}(?=\s|\/?$))/)?.[0] ?? "";
    if (/\bbg-(?!transparent\b|none\b|inherit\b)[a-z]/.test(cls.replace(/hover:bg-\S+|focus[-\w]*:bg-\S+|aria-[\w[\]=-]*:bg-\S+|data-[\w[\]=-]*:bg-\S+/g, ""))
        && !/\b(kit-btn|ui-btn|kit-tab|ui-tab|ui-chip|kit-link)\b/.test(cls)) {
      hits.push(text.slice(0, m.index).split("\n").length);
    }
  }
  return hits;
}

const results = {}; // file -> rule -> [{line, text}]
const files = dirs.flatMap((d) => walk(join(root, d), []));
for (const abs of files) {
  const file = relative(root, abs).split(sep).join("/");
  if (ignore.some((g) => file.startsWith(g))) continue;
  const text = readFileSync(abs, "utf8");
  const lines = text.split("\n");
  const add = (rule, ln, what) => {
    if (/ui-lint-ignore/.test(lines[ln - 1] ?? "")) return;
    ((results[file] ??= {})[rule] ??= []).push({ line: ln, what });
  };
  if (/\.s?css$/.test(file)) {
    // Bỏ chú thích (kể cả nhiều dòng) nhưng giữ xuống dòng để số dòng đúng.
    const clean = text.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " ")).split("\n");
    const badSize = (num, unit) => { const px = unit === "rem" ? parseFloat(num) * 16 : parseFloat(num); return !SIZES.has(px); };
    clean.forEach((line, idx) => {
      for (const m of line.matchAll(/font-size:\s*([0-9.]+)(px|rem)\b/g)) if (badSize(m[1], m[2])) add("css-size", idx + 1, m[0]);
      for (const m of line.matchAll(/font-weight:\s*(bold|bolder|[7-9]00)\b/g)) add("css-weight", idx + 1, m[0]);
      // Viết gộp: font: [style] [weight] size[/line-height] family
      for (const m of line.matchAll(/(?<![\w-])font:\s*([^;}]+)/g)) {
        const v = m[1];
        const s = v.match(/(?:^|\s)([0-9.]+)(px|rem)(?=\s*\/|\s)/);
        if (s && badSize(s[1], s[2])) add("css-size", idx + 1, m[0].trim());
        if (/(?:^|\s)(bold|bolder|[7-9]00)(?=\s)/.test(v)) add("css-weight", idx + 1, m[0].trim());
      }
    });
    continue;
  }
  lines.forEach((line, idx) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return; // bỏ chú thích
    for (const [rule, fn] of Object.entries(RULES)) for (const w of fn(line, file)) add(rule, idx + 1, w);
  });
  for (const ln of rawButtons(text)) add("raw-button", ln, "<button/a> tự tô bg-*");
}

const counts = Object.fromEntries(Object.entries(results).map(([f, r]) => [f, Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v.length]))]));

if (process.argv.includes("--update")) {
  const sorted = Object.fromEntries(Object.keys(counts).sort().map((k) => [k, counts[k]]));
  writeFileSync(baselinePath, JSON.stringify(sorted, null, 1) + "\n");
  const total = Object.values(counts).reduce((s, r) => s + Object.values(r).reduce((a, b) => a + b, 0), 0);
  console.log(`ui-lint: ghi baseline ${relative(root, baselinePath)} — ${total} lỗi cũ ở ${Object.keys(counts).length} file.`);
  process.exit(0);
}

if (process.argv.includes("--design-sync")) {
  // DESIGN.md §2 (token) phải khớp token trong CODE: mọi mã màu ghi ở §2 phải có trong file css token. Nguồn UI duy nhất = code.
  const dm = join(root, "DESIGN.md");
  if (!existsSync(dm)) { console.log("design-sync: không có DESIGN.md — bỏ qua."); process.exit(0); }
  const hexRe = /#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g;
  const norm = (h) => { h = h.toLowerCase(); return h.length === 4 ? "#" + [...h.slice(1)].map((c) => c + c).join("") : h; };
  const doc = readFileSync(dm, "utf8");
  const sec = doc.match(/^## 2\.[\s\S]*?(?=^## 3\.)/m)?.[0] ?? "";
  const design = new Set((sec.match(hexRe) ?? []).map(norm));
  const code = new Set();
  for (const abs of files) if (/\.s?css$/.test(abs)) for (const h of readFileSync(abs, "utf8").match(hexRe) ?? []) code.add(norm(h));
  const drift = [...design].filter((h) => !code.has(h));
  console.log(`design-sync: DESIGN.md §2 có ${design.size} mã màu, code có ${code.size}; ${sec ? "" : "KHÔNG thấy mục '## 2.' — "}lệch ${drift.length}${drift.length ? ": " + drift.join(", ") : ""}.`);
  process.exit(drift.length || !sec ? 1 : 0);
}

const base = existsSync(baselinePath) ? JSON.parse(readFileSync(baselinePath, "utf8")) : {};
let fail = 0, fixed = 0;
for (const [file, rules] of Object.entries(results)) {
  for (const [rule, hits] of Object.entries(rules)) {
    const allowed = base[file]?.[rule] ?? 0;
    if (hits.length > allowed) {
      fail += hits.length - allowed;
      console.error(`✗ ${file} [${rule}] ${hits.length} (baseline ${allowed}):`);
      for (const h of hits.slice(0, 8)) console.error(`    dòng ${h.line}: ${h.what}`);
    }
  }
}
for (const [file, rules] of Object.entries(base)) for (const [rule, n] of Object.entries(rules)) if ((counts[file]?.[rule] ?? 0) < n) fixed += n - (counts[file]?.[rule] ?? 0);
if (process.argv.includes("--json")) {
  const tot = {}; for (const r of Object.values(counts)) for (const [k, v] of Object.entries(r)) tot[k] = (tot[k] ?? 0) + v;
  console.log(JSON.stringify({ tool: "ui-lint", files: files.length, dirs, newErrors: fail, byRule: tot }));
}
console.log(`ui-lint: ${files.length} file, lỗi mới ${fail}${fixed ? `, đã bớt ${fixed} lỗi cũ (chạy --update để hạ baseline)` : ""}.`);
if (fail) {
  console.error("Sửa theo @365/ui (DESIGN.md mục Mẫu trang chuẩn). Ngoại lệ có lý do: chú thích ui-lint-ignore trên dòng đó.");
  process.exit(1);
}
