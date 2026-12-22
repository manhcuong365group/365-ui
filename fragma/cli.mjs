#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { join, resolve } from "node:path"
import { parseArgs } from "node:util"

const read = (path) => readFile(new URL(path, import.meta.url), "utf8")
const registry = JSON.parse(await read("./src/registry.json"))
const slug = (piece) => piece.name.toLowerCase().replaceAll(" ", "-")
const help = `fragma-ui list
fragma-ui info <component>
fragma-ui add <component> [--dir src/components] [--rust]
fragma-ui add sliding-tabs --rust --dir src`

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      dir: { type: "string", short: "d" },
      rust: { type: "boolean" },
      help: { type: "boolean", short: "h" },
    },
  })
  const [action, name] = positionals
  if (values.help || !action) {
    console.log(help)
    return
  }
  if (action === "list" && positionals.length === 1) {
    console.log(
      registry.map((piece) => slug(piece).padEnd(24) + piece.devices.join(", ")).join("\n"),
    )
    return
  }
  if (!["info", "add"].includes(action) || positionals.length !== 2) throw new Error(help)
  const piece = registry.find(
    (p) => slug(p) === name.toLowerCase() || p.id.toLowerCase() === name.toLowerCase(),
  )
  if (!piece) throw new Error("Unknown component. Run fragma-ui list.")
  if (action === "info") {
    console.log(JSON.stringify(piece, null, 2))
    return
  }
  if (values.rust && !/^[a-z][a-z0-9_]*\.rs$/.test(piece.rust ?? ""))
    throw new Error("No Rust export for " + piece.name + ".")
  const filename = values.rust ? piece.rust : piece.id + ".tsx"
  const directory = resolve(values.dir ?? (values.rust ? "src" : "src/components"))
  let code = values.rust
    ? await read("./rust/src/" + filename)
    : (await read("./src/pieces/" + filename)).replace(
        /\/images\/([\w-]+)\.webp/g,
        "https://images.unsplash.com/photo-$1?w=900&q=85&fit=crop&fm=jpg",
      )
  if (code.includes("../fx/Snowfall")) {
    const snow = await read("./src/fx/Snowfall.tsx")
    code = code.replace(/^import .* from ["']\.\.\/fx\/Snowfall["']$/m, () => snow)
  }
  if (code.includes("../fx/Observatory")) {
    const sky = await read("./src/fx/Observatory.tsx")
    code = code.replace(/^import .* from ["']\.\.\/fx\/Observatory["']$/m, () => sky)
  }
  if (code.includes("../fx/DemoCode")) {
    const helper = await read("./src/fx/DemoCode.tsx")
    code = code.replace(/^import .* from ["']\.\.\/fx\/DemoCode["']$/m, () => helper)
  }
  if (code.includes("../fx/Surface")) {
    const surface = await read("./src/fx/Surface.tsx")
    code = code.replace(/import \{ Surface \} from ["']\.\.\/fx\/Surface["']/, () => surface)
  }
  if (code.includes("../fx/Optic")) {
    const optic = await read("./src/fx/Optic.tsx")
    code = code.replace(/import \{ Optic \} from ["']\.\.\/fx\/Optic["']/, () => optic)
  }
  const license = await read("./LICENSE")
  const file = join(directory, filename)
  await mkdir(directory, { recursive: true })
  try {
    await writeFile(file, "/*\n" + license + "*/\n" + code, { flag: "wx" })
  } catch (error) {
    if (error.code === "EEXIST") throw new Error("File already exists: " + file)
    throw error
  }
  console.log("Added " + file)
  if (values.rust) console.log("Requires Dioxus 0.7")
  else if (code.includes("lucide-react"))
    console.log("Requires lucide-react. Install with npm i lucide-react")
  if (piece.background === "immersive") console.log("Give the parent a height, for example 320px.")
}
main().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
