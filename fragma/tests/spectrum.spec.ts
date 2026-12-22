import { visitPreviews } from "./visit"
import { test, expect } from "@playwright/test"
import { readFileSync } from "node:fs"
const pieces: {
  features: string[]
  id: string
  palette: Record<string, string>
  edition: number
}[] = JSON.parse(readFileSync("src/registry.json", "utf8"))
const taxonomy = JSON.parse(readFileSync("src/taxonomy.json", "utf8"))
test("all functions have alternatives and chips represent preview colors independently of themes", async ({
  page,
}) => {
  for (const f of Object.keys(taxonomy.features))
    expect(pieces.filter((p) => p.features.includes(f)).length, f).toBeGreaterThanOrEqual(2)
  await page.goto("/")
  const colors = page.locator(".paletteFilters")
  const choose = (name: string) => colors.getByRole("button", { name, exact: true }).click()
  await choose("Pink")
  await expect(page.locator('[data-piece="CherryPop"] .swatches14 i').first()).toHaveCSS(
    "background-color",
    "rgb(255, 179, 179)",
  )
  await page.locator(".themeFilters").getByText("Playful", { exact: true }).click()
  await expect(page.locator('[data-piece="CherryPop"]')).toHaveCount(1)
  await page.locator(".themeFilters").getByText("All", { exact: true }).click()
  for (const [key, props] of Object.entries(taxonomy.colors) as [string, { en: string }][]) {
    if (key === "pink") continue
    await choose(props.en)
    expect(
      await page.locator("article").evaluateAll((nodes) => nodes.map((n) => n.dataset.piece)),
    ).toEqual(pieces.filter((p) => p.palette[key]).map((p) => p.id))
  }
  await page.locator(".locale").click()
  await expect(colors.getByRole("button", { name: "Đen" })).toHaveAttribute("aria-pressed", "true")
  await page.locator(".search input").fill("butom")
  await page.getByText("Xem cả 24 nút").click()
  await expect(page.locator("article")).toHaveCount(24)
  await page.getByText("Xóa lọc", { exact: true }).click()
  await page.locator(".search input").fill("button")
  await expect(page.locator("article")).toHaveCount(24)
})
test("new buttons provide copy, hold, undo, download and like feedback", async ({ page }) => {
  await page.goto("/")
  await page.locator(".search input").fill("spectrum")
  await expect(page.locator("article")).toHaveCount(30)
  await visitPreviews(page)
  for (const id of ["CherryPop", "StarVault", "NightBell"]) {
    const b = page.locator('[data-piece="' + id + '"] .demo button')
    await b.scrollIntoViewIfNeeded()
    await b.click()
    await expect(b).toHaveAttribute("aria-pressed", "true")
    await b.click()
    await expect(b).toHaveAttribute("aria-pressed", "false")
  }
  for (const id of ["MagmaLock", "MintCharge"]) {
    const b = page.locator('[data-piece="' + id + '"] .demo [data-mode]')
    await b.press("Space")
    await expect(b).toHaveAttribute("data-mode", "ready")
    await b.focus()
    await page.keyboard.down("Enter")
    await expect(b).toHaveAttribute("data-mode", "done")
    await page.keyboard.up("Enter")
    await b.locator("..").getByText("Again").click()
  }
  for (const id of ["CarbonCopy", "ClipTicket"]) {
    const b = page.locator('[data-piece="' + id + '"] .demo button')
    await b.click()
    await expect(b).toHaveAttribute("data-copied", "true")
  }
  const file = page.waitForEvent("download")
  await page.locator(".fg-pocketprint button").click()
  expect((await file).suggestedFilename()).toBe("Sundown.svg")
})
test("search, cart, tabs and local forms work at phone width", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 814 })
  await page.goto("/")
  const find = async (id: string) => {
    await page.locator(".search input").fill(id)
    const demo = page.locator('[data-piece="' + id + '"] .demo')
    await demo.scrollIntoViewIfNeeded()
    return demo
  }
  for (const [id, term, item] of [
    ["MarketHeader", "pea", "Peach"],
    ["GrooveHeader", "night", "Night Beat"],
  ]) {
    const ui = await find(id)
    await ui.getByRole("textbox").fill(term)
    await ui.getByLabel("Add " + item).click()
    await ui.getByLabel("Shopping bag").click()
    await ui.getByLabel("Remove " + item).click()
    await expect(ui.getByText(item, { exact: true })).toHaveCount(0)
  }
  for (const id of ["LunarBar", "PetalBar"]) {
    const ui = await find(id)
    await ui.getByLabel("Profile").click()
    await expect(ui.locator("strong")).toHaveText("Profile")
  }
  const signup = await find("CrewSignup")
  await signup.getByText("Create profile").click()
  await signup.getByText("Preview invite").click()
  await expect(signup.getByRole("status")).toContainText("linh@example.com")
  const reset = await find("KeyReset")
  await reset.getByLabel("Repeat demo text").fill("demo123")
  await reset.getByText("Check match").click()
  await expect(reset.getByRole("status")).toHaveText("Match confirmed")
  const chat = await find("NoteComposer")
  await chat.getByRole("textbox").press("Enter")
  await expect(chat.getByRole("status")).toHaveText("See you at six")
})
