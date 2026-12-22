import { expect, test } from "@playwright/test"

test("part, type, theme and language remain independent", async ({ page }) => {
  await page.goto("/")
  const part = page.locator(".partFilters")
  const themes = page.locator(".themeFilters")
  const cards = page.locator("article")
  const type = page.getByLabel("Component type")
  await expect(part.getByRole("button")).toHaveCount(7)
  await expect(themes.getByRole("button")).toHaveCount(10)
  await part.getByText("Menu Bar").click()
  await type.selectOption("sidebar")
  await expect(cards).toHaveCount(9)
  await expect(cards.locator(".title")).toContainText(["Trail Tree"])
  await themes.getByText("Glass").click()
  await expect(cards).toHaveCount(4)
  await expect(cards.locator(".title")).toHaveText([
    "Morph Rail",
    "Beacon Rail",
    "Iris Rail",
    "Vista Rail",
  ])
  await part.getByText("Header").click()
  await expect(type).toHaveValue("")
  await expect(cards).toHaveCount(3)
  await expect(cards.locator(".title")).toHaveText([
    "Alpine Header",
    "Lucent Header",
    "Glacier Header",
  ])
  await page.locator(".locale").click()
  await expect(themes.getByText("Kính")).toHaveAttribute("aria-pressed", "true")
  await part.getByText("Chân trang").click()
  await expect(cards).toHaveCount(1)
  await themes.getByText("Vũ trụ").click()
  await expect(cards).toHaveCount(0)
  await page.getByRole("button", { name: "Xóa lọc" }).click()
  await expect(cards).toHaveCount(195)
  await page.locator(".search input").fill("anh sang vu tru")
  await expect(page.locator('[data-piece="EventHorizon"]')).toHaveCount(1)
  await page.locator('[data-piece="EventHorizon"] .title').click()
  await expect(page.locator(".identity")).toContainText("Vũ trụ · Ánh sáng")
})

test("headings, captions and filter labels fit in both languages", async ({ page }) => {
  await page.goto("/")
  for (const lang of ["en", "vi"]) {
    if (lang === "vi") await page.locator(".locale").click()
    await page.evaluate(() => document.fonts.ready)
    for (const width of [320, 360, 375, 414, 600, 768, 1024, 1101, 1280, 1536]) {
      await page.setViewportSize({ width, height: 760 })
      const overflowing = await page
        .locator(
          ".intro h1, .cardName, .cardName .title, .cardName small, .browsePanel, .filterRow > b, .filters, .filters button",
        )
        .evaluateAll((elements) =>
          elements.filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => el.textContent),
        )
      expect(overflowing, lang + " " + width).toEqual([])
    }
  }
})
