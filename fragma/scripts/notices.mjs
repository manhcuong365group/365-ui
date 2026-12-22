import { readFile, writeFile } from "node:fs/promises"
const sections = [await readFile("LICENSE", "utf8"), await readFile("THIRD_PARTY.md", "utf8")]
for (const dep of [
  "react",
  "react-dom",
  "scheduler",
  "lucide-react",
  "@vercel/analytics",
  "@fontsource-variable/fraunces",
  "@fontsource-variable/inter",
  "@fontsource-variable/jetbrains-mono",
]) {
  sections.push(dep + "\n\n" + (await readFile("node_modules/" + dep + "/LICENSE", "utf8")))
}
await writeFile("public/NOTICE.txt", sections.join("\n\n"))
