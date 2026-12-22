import { readFileSync, readdirSync } from "node:fs"
import assert from "node:assert/strict"

const read = (file) => readFileSync(file, "utf8")
const registry = JSON.parse(read("src/registry.json"))
const taxonomy = JSON.parse(read("src/taxonomy.json"))
const { version } = JSON.parse(read("package.json"))
const lock = JSON.parse(read("package-lock.json"))
const readme = read("README.md")
assert.equal(lock.version, version, "Stale lockfile version")
assert.equal(lock.packages[""].version, version, "Stale root package in lockfile")
assert.equal(
  readme.match(/^(\d+) interactive interface examples/m)?.[1],
  String(registry.length),
  "Update the README count",
)
assert(read("CHANGELOG.md").includes("## " + version + "\n"), "Missing release notes")
assert.deepEqual(
  registry.map((p) => p.id + ".tsx").sort(),
  readdirSync("src/pieces")
    .filter((f) => f.endsWith(".tsx"))
    .sort(),
  "Registry and React files differ",
)
const moi = JSON.parse(read("src/365/moi.json"))
assert.deepEqual(
  moi.map((m) => m.id + ".tsx").sort(),
  readdirSync("src/365/pieces").sort(),
  "src/365/moi.json và src/365/pieces lệch nhau",
)
const deXuat = JSON.parse(read("src/365/de-xuat.json"))
for (const id of [
  ...moi.flatMap((m) => m.tu ?? []),
  ...(Array.isArray(deXuat) ? deXuat : Object.keys(deXuat)),
])
  assert(
    registry.some((p) => p.id === id),
    "Không có mẫu Fragma " + id,
  )
const slugs = new Set()
for (const p of registry) {
  assert(Object.hasOwn(taxonomy.parts, p.part), "Missing UI part for " + p.id)
  assert.equal(taxonomy.kinds[p.kind]?.part, p.part, "Wrong component type for " + p.id)
  assert(
    Array.isArray(p.themes) && p.themes.length && new Set(p.themes).size === p.themes.length,
    "Invalid themes for " + p.id,
  )
  for (const theme of p.themes)
    assert(Object.hasOwn(taxonomy.themes, theme), "Unknown theme for " + p.id)
  assert(
    Array.isArray(p.features) &&
      p.features.length &&
      new Set(p.features).size === p.features.length,
    "Missing or duplicate features for " + p.id,
  )
  for (const id of p.features)
    assert.equal(taxonomy.features[id]?.part, p.part, "Invalid feature " + id + " for " + p.id)
  const palette = Object.entries(p.palette ?? {})
  assert(
    palette.length && new Set(Object.values(p.palette)).size === palette.length,
    "Check palette for " + p.id,
  )
  for (const [id, hex] of palette) {
    assert(Object.hasOwn(taxonomy.colors, id), "Missing color family " + id)
    assert.match(hex, /^#[a-f0-9]{6}$/i)
  }
  const slug = p.name.toLowerCase().replaceAll(" ", "-")
  assert(!slugs.has(slug), "Duplicate link " + slug)
  slugs.add(slug)
  const src = read("src/pieces/" + p.id + ".tsx")
  assert.equal(
    !!p.webgl,
    /<Surface\b|getContext\(["']webgl/.test(src),
    "Check WebGL flag for " + p.id,
  )
  if (p.cssOnly)
    assert(
      !/\bon[A-Z]\w*=|\buse[A-Z]\w*\(|addEventListener|<Surface\b/.test(src),
      "Check CSS effects flag for " + p.id,
    )
}
for (const [id, feature] of Object.entries(taxonomy.features)) {
  assert(feature.en && feature.vi, "Missing feature label for " + id)
  assert(
    registry.some((p) => p.features.includes(id)),
    "No examples for " + id,
  )
}
console.log(registry.length + " components · " + version)
