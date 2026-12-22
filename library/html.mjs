/* Làm gọn HTML sinh từ component. Trang cũ (build.mjs) và trang mới (fragma/) dùng chung. */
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

/** Đổi id React tự sinh thành id đọc được rồi xuống dòng. */
export function gonHtml(html, id) {
  const seen = new Map();
  return pretty(html.replace(/_R_\w*?_(?![A-Za-z0-9])/g, (x) => { if (!seen.has(x)) seen.set(x, `${id}-${seen.size + 1}`); return seen.get(x); }));
}
