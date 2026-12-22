import { cp, readFile, writeFile, copyFile, mkdir, chmod } from "node:fs/promises"
import { dirname, join } from "node:path"
const { version } = JSON.parse(await readFile("package.json", "utf8"))
const registry = JSON.parse(await readFile("src/registry.json", "utf8"))
const target = "work/cli"
const files = [
  "cli.mjs",
  "LICENSE",
  "README.md",
  "docs",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "CHANGELOG.md",
  "THIRD_PARTY.md",
  "src/registry.json",
  "src/taxonomy.json",
  "src/fx/Snowfall.tsx",
  "src/fx/Surface.tsx",
  "src/fx/Observatory.tsx",
  "src/fx/DemoCode.tsx",
  "src/fx/Optic.tsx",
  ...registry.flatMap((p) => (p.rust ? ["rust/src/" + p.rust] : [])),
  ...registry.map((p) => "src/pieces/" + p.id + ".tsx"),
]
for (const file of files) {
  if (file === "docs") continue
  const dest = join(target, file)
  await mkdir(dirname(dest), { recursive: true })
  await copyFile(file, dest)
}
await cp("docs", join(target, "docs"), { recursive: true })
await chmod(join(target, "cli.mjs"), 0o755)
await writeFile(
  join(target, "package.json"),
  JSON.stringify(
    {
      name: "fragma-ui",
      version,
      private: true,
      license: "MIT",
      type: "module",
      bin: { "fragma-ui": "cli.mjs" },
      engines: { node: ">=22.12" },
      files,
    },
    null,
    2,
  ),
)
await mkdir("dist", { recursive: true })
