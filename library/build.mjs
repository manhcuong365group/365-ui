/**
 * Dựng trang thư viện mẫu vào library/dist (không đưa vào git) rồi mở máy chủ tại http://localhost:3650.
 *   node library/build.mjs            dựng + chạy     ·  PORT=4000 node library/build.mjs   đổi cổng
 *   node library/build.mjs --no-serve chỉ dựng
 * Không cần công cụ đóng gói: TypeScript biên dịch từng file, nối lại thành một file JS. Cần các gói CI đang cài (xem library/README.md).
 */
import { createServer } from "node:http";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import vm from "node:vm";
import { cssCanNap, MAU, MAU_SAC, theoMau } from "./catalog.mjs";

const here = dirname(fileURLToPath(import.meta.url));
export const root = resolve(here, "..");
const need = createRequire(import.meta.url);
const ts = need("typescript");
const nm = (p) => join(root, "node_modules", p);
const read = (p) => readFileSync(p, "utf8");

/** TS/TSX/MJS → CommonJS. */
export const compile = (src) => ts.transpileModule(src, { fileName: "x.tsx", compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } }).outputText;

const PKG = {
  "react": "react/cjs/react.production.js",
  "react/jsx-runtime": "react/cjs/react-jsx-runtime.production.js",
  "react-dom": "react-dom/cjs/react-dom.production.js",
  "react-dom/client": "react-dom/cjs/react-dom-client.production.js",
  "scheduler": "scheduler/cjs/scheduler.production.js",
};

/** Gom module từ các file đầu vào. Khoá = đường dẫn tuyệt đối hoặc tên gói. */
export function bundle(entries) {
  const mods = new Map();
  const lucide = lucideExports();
  const add = (id, file) => {
    if (mods.has(id)) return;
    mods.set(id, null);
    let js = PKG[id] ? read(nm(PKG[id])) : compile(read(file));
    js = js.replace(/require\("([^"]+)"\)/g, (_, name) => {
      if (PKG[name]) { add(name); return `require(${JSON.stringify(name)})`; }
      if (name === "lucide-react" || name === "@365/ui") return `require(${JSON.stringify(name)})`;
      const path = ["", ".tsx", ".ts", ".mjs"].map((x) => resolve(dirname(file), name + x)).find((p) => existsSync(p) && extname(p));
      if (!path) throw new Error(`Không thấy "${name}" (từ ${file ?? id})`);
      add(path, path);
      return `require(${JSON.stringify(path)})`;
    });
    mods.set(id, js);
  };
  for (const [id, file] of entries) add(id, file);
  // Chỉ đóng gói icon có dùng, cả bộ lucide nặng 1,4 MB.
  const codes = [...MAU.map((m) => m.code), ...[...mods.keys()].filter((k) => /\.tsx?$/.test(k)).map(read), read(join(root, "src/index.ts"))];
  const icons = new Set(codes.flatMap((c) => [...c.matchAll(/import (?!type)\{([^}]+)\} from "lucide-react"/g)].flatMap((m) => m[1].split(",").map((x) => x.trim().split(" as ")[0])).filter((x) => x && !x.startsWith("type "))));
  const lines = [...icons].map((name) => {
    if (!lucide.has(name)) throw new Error(`lucide-react không có icon "${name}"`);
    const path = nm(`lucide-react/dist/esm/${lucide.get(name)}`);
    add(path, path);
    return `exports[${JSON.stringify(name)}] = require(${JSON.stringify(path)}).default;`;
  });
  mods.set("lucide-react", lines.join("\n"));
  const ids = new Map([...mods.keys()].map((k) => [k, k.startsWith(root) ? k.slice(root.length + 1).split(sep).join("/") : k]));
  const body = [...mods].map(([id, js]) => `${JSON.stringify(ids.get(id))}: function (module, exports, require) {\n${js.replace(/require\(("[^"]+")\)/g, (_, s) => `require(${JSON.stringify(ids.get(JSON.parse(s)) ?? JSON.parse(s))})`)}\n}`).join(",\n");
  return `var __mods = {\n${body}\n};\nvar __cache = {};\nfunction __req(id) {\n  if (__cache[id]) return __cache[id].exports;\n  if (!__mods[id]) throw new Error("Thiếu module " + id);\n  var m = (__cache[id] = { exports: {} });\n  __mods[id](m, m.exports, __req);\n  return m.exports;\n}\n`;
}

function lucideExports() {
  const map = new Map();
  for (const [, names, file] of read(nm("lucide-react/dist/esm/lucide-react.mjs")).matchAll(/export \{([^}]+)\} from '\.\/(icons\/[^']+)'/g))
    for (const [, n] of names.matchAll(/default as (\w+)/g)) map.set(n, file);
  return map;
}

/** CSS của gói viết cho Tailwind v4; trang này không có Tailwind nên đổi @theme thành :root và chép thẳng file @import. */
export function css(file) {
  return read(join(root, file)).replace(/@import "\.\/([^"]+)";/g, (_, f) => css(f)).replace(/@source [^;]+;/g, "").replace(/@theme\b/g, ":root");
}

const BLOCK = "div|section|article|header|footer|main|nav|aside|ul|ol|li|table|caption|thead|tbody|tr|th|td|form|fieldset|legend|label|button|p|h1|h2|h3|details|summary";
/** Xuống dòng quanh thẻ khối để người đọc được; không thêm khoảng trắng giữa chữ và thẻ trong dòng. */
export function pretty(html) {
  const lines = html.replace(new RegExp(`(<(?:${BLOCK})\\b[^>]*>)(?=<)`, "g"), "$1\n").replace(new RegExp(`>(?=<(?:${BLOCK})\\b)`, "g"), ">\n").replace(new RegExp(`>(?=</(?:${BLOCK})>)`, "g"), ">\n").replace(new RegExp(`(</(?:${BLOCK})>)(?=<)`, "g"), "$1\n").split("\n");
  let depth = 0;
  return lines.map((l) => {
    const open = (l.match(new RegExp(`<(?:${BLOCK})\\b`, "g")) ?? []).length, close = (l.match(new RegExp(`</(?:${BLOCK})>`, "g")) ?? []).length;
    if (l.startsWith("</")) depth -= 1;
    const out = "  ".repeat(Math.max(0, depth)) + l;
    depth += open - close + (l.startsWith("</") ? 1 : 0);
    return out;
  }).join("\n");
}

/** Nạp @365/ui và các mẫu trong Node: dùng cho sinh HTML và cho test. Dùng chung React của Node để react-dom/server chạy được. */
export function loadUi() {
  const code = bundle([["@365/ui", join(root, "src/index.ts")]]);
  const ctx = vm.createContext({ console, setTimeout, Intl, Date, __react: need("react"), __jsx: need("react/jsx-runtime"), __dom: need("react-dom") });
  vm.runInContext(`${code}\n__cache["react"] = { exports: __react }; __cache["react/jsx-runtime"] = { exports: __jsx }; __cache["react-dom"] = { exports: __dom };`, ctx);
  const run = (js) => vm.runInContext(`(function () { var module = { exports: {} }; (function (module, exports, require) {\n${js}\n})(module, module.exports, __req); return module.exports; })()`, ctx);
  return { ui: vm.runInContext(`__req("@365/ui")`, ctx), run };
}

/** HTML tĩnh của một mẫu, sinh từ chính component thật. Mẫu có hotline thì mỗi thương hiệu một bản. */
export function staticHtml(m, run) {
  if (m.html) return m.html;
  const { createElement } = need("react");
  const { renderToStaticMarkup } = need("react-dom/server");
  const one = (mau) => {
    const seen = new Map();
    const html = renderToStaticMarkup(createElement(run(compile(theoMau(m.code, mau))).default));
    return pretty(html.replace(/_R_\w*?_(?![A-Za-z0-9])/g, (id) => { if (!seen.has(id)) seen.set(id, `${m.id}-${seen.size + 1}`); return seen.get(id); }));
  };
  if (!/__(HOTLINE|ZALO)__/.test(m.code)) return one(MAU_SAC[0]);
  return Object.fromEntries(MAU_SAC.filter((x) => x.phamVi === m.phamVi).map((x) => [x.id, one(x)]));
}

export function build(out = join(here, "dist")) {
  const { run } = loadUi();
  rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, "css"), { recursive: true });
  const mau = MAU.map((m) => ({ ...m, html: staticHtml(m, run), js_react: compile(m.code) }));
  writeFileSync(join(out, "bundle.js"), bundle([["@365/ui", join(root, "src/index.ts")], ["react-dom/client"], [join(here, "app.tsx"), join(here, "app.tsx")], [join(here, "xem.tsx"), join(here, "xem.tsx")]]));
  writeFileSync(join(out, "data.js"), `window.MAU_DU_LIEU = ${JSON.stringify(mau).replaceAll("<", "\\u003c")};\n`);
  for (const f of new Set(["kit.css", "components.css", "patterns.css", ...MAU.flatMap(cssCanNap)])) writeFileSync(join(out, "css", f), css(f));
  for (const f of ["tailwind-mini.css", "app.css"]) cpSync(join(here, f), join(out, "css", f));
  for (const f of ["index.html", "xem.html"]) cpSync(join(here, f), join(out, f));
  cpSync(join(root, "shell.js"), join(out, "shell.js"));
  return out;
}

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const out = build();
  console.log(`Đã dựng ${MAU.length} mẫu vào ${out}`);
  if (!process.argv.includes("--no-serve")) {
    const port = Number(process.env.PORT ?? 3650);
    // Chỉ nghe trên máy này (127.0.0.1), không mở ra mạng.
    createServer((req, res) => {
      const path = new URL(req.url, "http://x").pathname;
      const file = resolve(out, "." + (path === "/" ? "/index.html" : decodeURIComponent(path)));
      if (!file.startsWith(out + sep) || !TYPES[extname(file)] || !existsSync(file)) { res.writeHead(404).end("Không có trang này"); return; }
      res.writeHead(200, { "content-type": TYPES[extname(file)], "cache-control": "no-cache" }).end(readFileSync(file));
    }).listen(port, "127.0.0.1", () => console.log(`Mở http://localhost:${port}  (Ctrl+C để tắt)`));
  }
}
