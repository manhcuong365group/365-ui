import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { test } from "node:test";
import { css, loadUi, root, staticHtml } from "./build.mjs";
import { cssCanNap, GOI_Y_TIM, lenhAI, LOAI, maHtml, maReact, MAU, MAU_SAC, PHAM_VI, timMau } from "./catalog.mjs";

const ts = createRequire(import.meta.url)("typescript");
const { ui, run } = loadUi();
const mauCua = (m) => MAU_SAC.filter((x) => x.phamVi === m.phamVi);
const htmlCua = (m, c) => { const h = staticHtml(m, run); return typeof h === "string" ? h : h[c.id]; };

test("component nào export từ @365/ui cũng có mẫu trong danh mục", () => {
  const component = Object.keys(ui).filter((k) => /^[A-Z]/.test(k) && typeof ui[k] === "function");
  const trongDanhMuc = new Set(MAU.flatMap((m) => m.exports));
  assert.ok(component.length > 40, "phải đọc được danh sách export");
  assert.deepEqual(component.filter((c) => !trongDanhMuc.has(c)), [], "thiếu mẫu: thêm vào MAU trong library/catalog.mjs");
  assert.deepEqual([...trongDanhMuc].filter((c) => !component.includes(c)), [], "danh mục ghi component không tồn tại");
});

test("mỗi mẫu đủ thông tin, dùng đúng component đã ghi", () => {
  assert.equal(new Set(MAU.map((m) => m.id)).size, MAU.length, "trùng id");
  assert.ok(MAU.filter((m) => m.phamVi === "web").length <= 8);
  for (const m of MAU) {
    assert.match(m.id, /^[a-z0-9-]+$/);
    assert.ok(LOAI[m.loai] && PHAM_VI[m.phamVi], m.id);
    assert.ok(m.ten && m.moTa && m.khiNao && m.luat.length, m.id);
    for (const f of m.css) assert.ok(existsSync(join(root, f)), `${m.id}: không có file ${f}`);
    for (const e of m.exports) assert.match(m.code, new RegExp(`\\b${e}\\b|useConfirm`), `${m.id}: mã không dùng ${e}`);
  }
});

test("mã React chép ra: file nào cũng qua kiểm kiểu nghiêm ngặt", () => {
  const files = new Map(MAU.map((m) => [join(root, "library", `dan-thu-${m.id}.tsx`).replaceAll("\\", "/"), maReact(m, mauCua(m)[0])]));
  const { options } = ts.parseJsonConfigFileContent(ts.readConfigFile(join(root, "tsconfig.json"), ts.sys.readFile).config, ts.sys, root);
  const host = ts.createCompilerHost(options);
  const { readFile, fileExists, getSourceFile } = host;
  host.readFile = (f) => files.get(f) ?? readFile(f);
  host.fileExists = (f) => files.has(f) || fileExists(f);
  host.getSourceFile = (f, v, ...r) => (files.has(f) ? ts.createSourceFile(f, files.get(f), v) : getSourceFile(f, v, ...r));
  const loi = ts.getPreEmitDiagnostics(ts.createProgram([...files.keys()], options, host));
  assert.deepEqual(loi.map((d) => `${d.file?.fileName}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`), []);
});

const lopTrongCss = (s) => new Set([...s.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/\.((?:\\.|[\w-])+)/g)].map((x) => x[1].replaceAll("\\", "")));
const MAC_DINH = "ui-alert--info"; // info là kiểu mặc định của .ui-alert, không cần luật CSS riêng
const MINI = lopTrongCss(readFileSync(join(root, "library/tailwind-mini.css"), "utf8"));

test("mã HTML/Blade: đủ nội dung, class nào cũng có trong CSS mà mẫu khai báo", () => {
  for (const m of MAU) {
    const c = mauCua(m)[0], html = htmlCua(m, c);
    const co = lopTrongCss(cssCanNap(m).map(css).join("\n"));
    const thieu = [...html.matchAll(/class="([^"]*)"/g)].flatMap((x) => x[1].split(/\s+/)).filter((k) => k && !k.startsWith("lucide") && !co.has(k) && k !== MAC_DINH && !(m.phamVi === "noi-bo" && MINI.has(k)));
    assert.deepEqual([...new Set(thieu)], [], m.id);
    const ra = maHtml({ ...m, html }, c);
    assert.doesNotMatch(ra + maReact(m, c) + lenhAI(m, c), /__(HOTLINE|ZALO)__|_R_\w/, m.id);
    assert.doesNotMatch(ra, /undefined|\[object/, m.id);
    assert.match(ra, /Chưa có component x-ui/);
  }
});

test("hotline đúng theo từng web, có trong cả 3 nội dung chép", () => {
  const dung = { "auto365": "0365365911", "auto365-phim": "0365365365", "x-light": "19009365", "gtr": "19009365", "titan": "19009365", "3m": "19009365", "aescar": "0586365365", "titanmoto": "0586365365" };
  assert.deepEqual(Object.fromEntries(MAU_SAC.filter((x) => x.phamVi === "web").map((x) => [x.id, x.hotline])), Object.fromEntries(MAU_SAC.filter((x) => x.phamVi === "web").map((x) => [x.id, dung[x.id]])));
  const m = MAU.find((x) => x.id === "web-goi-zalo");
  for (const c of mauCua(m)) for (const s of [maReact(m, c), maHtml({ ...m, html: htmlCua(m, c) }, c), lenhAI(m, c)]) assert.ok(s.includes(c.hotline) && s.includes(c.zalo), c.id);
});

test("tailwind-mini.css đủ lớp Tailwind mà src/ đang dùng", () => {
  const rieng = new Set(readdirSync(root).filter((f) => f.endsWith(".css")).flatMap((f) => [...lopTrongCss(readFileSync(join(root, f), "utf8"))]));
  const lop = new Set();
  const gom = (n, trong) => {
    const o = trong || (ts.isJsxAttribute(n) && n.name.getText() === "className");
    if (o && (ts.isStringLiteralLike(n) || ts.isTemplateHead(n) || ts.isTemplateMiddleOrTemplateTail(n))) n.text.split(/\s+/).filter(Boolean).forEach((x) => lop.add(x));
    ts.forEachChild(n, (c) => gom(c, o));
  };
  for (const f of readdirSync(join(root, "src")).filter((x) => x.endsWith(".tsx"))) gom(ts.createSourceFile(f, readFileSync(join(root, "src", f), "utf8"), 99, true), false);
  assert.ok(lop.has("inline-flex") && lop.has("sm:absolute"));
  assert.deepEqual([...lop].filter((x) => !MINI.has(x) && !rieng.has(x) && !/^(ui|kit|soft|shop)-|^(neutral|primary|actions|md)$/.test(x)), []);
});

test("ví dụ gợi ý trong ô tìm ra đúng mẫu ở vị trí đầu", () => {
  for (const [q, id] of Object.entries(GOI_Y_TIM)) assert.equal(timMau(MAU, q, ui.foldVi)[0]?.id, id, q);
});
