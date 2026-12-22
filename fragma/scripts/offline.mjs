import { build } from "vite"
import { readFileSync, writeFileSync, mkdirSync } from "node:fs"

function embed(path) {
  const mime = path.endsWith(".svg") ? "image/svg+xml" : "image/" + path.split(".").pop()
  return "data:" + mime + ";base64," + readFileSync("public" + path, "base64")
}
function images(text) {
  return text.replace(
    /\/images\/[\w-]+\.webp|\/mark\.svg|\/(?:favicon|apple-touch-icon)\.png/g,
    embed,
  )
}
const result = await build({
  plugins: [
    {
      name: "embed-demo-images",
      enforce: "pre",
      transform(code, id) {
        if (id.endsWith(".tsx")) return images(code)
      },
    },
  ],
  build: {
    write: false,
    assetsInlineLimit: Infinity,
    rolldownOptions: { output: { codeSplitting: false } },
  },
})
const files = result.output
if (files.filter((file) => file.type === "chunk").length !== 1)
  throw new Error("Offline build needs one inline JS chunk")
const js = files.find((f) => f.type === "chunk" && f.isEntry).code
const css = files.find((f) => f.fileName.endsWith(".css")).source
const html = images(files.find((f) => f.fileName === "index.html").source)
  .replace(
    /<script [^>]*src=[^>]*><\/script>/,
    () => '<script type="module">' + js.replaceAll("</script", "<\\/script") + "</script>",
  )
  .replace(/<link rel="stylesheet"[^>]*>/, () => "<style>" + images(css) + "</style>")
  .replace(
    "</body>",
    () =>
      '<script type="text/plain" id="licenses">' +
      readFileSync("public/NOTICE.txt", "utf8") +
      "</script></body>",
  )
mkdirSync("dist", { recursive: true })
writeFileSync("dist/Fragma UI.html", html)
