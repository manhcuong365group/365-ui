import { test, expect } from "@playwright/test"

const buttons = [
  "ReelRoll",
  "IonBurst",
  "ZipTrail",
  "GridShift",
  "VelvetCue",
  "LemonPress",
  "PixelDive",
  "TideLens",
  "CarbonPrint",
  "AirSpring",
]
test("Kinetic buttons are in Access and keep focus through a reduced motion round trip", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await page.locator(".partFilters").getByText("Access", { exact: true }).click()
  const kind = page.getByLabel("Component type")
  await kind.selectOption("button")
  await expect(page.locator("article")).toHaveCount(24)
  await expect(page.locator('[data-piece="WarpDrive"]')).toHaveCount(1)
  await page.locator(".search input").fill("kinetic")
  await expect(page.locator("article")).toHaveCount(10)
  for (const id of buttons) {
    const card = page.locator('[data-piece="' + id + '"]')
    await card.scrollIntoViewIfNeeded()
    const action = card.locator(".demo button")
    const screen = card.locator(".screen12")
    await expect(action).toHaveAttribute("aria-expanded", "false")
    await action.press("Enter")
    await expect(action).toBeFocused()
    await expect(action).toHaveAccessibleName("Back")
    await expect(screen).toHaveAttribute("aria-hidden", "false")
    await expect(screen.locator("strong, .paper12").first()).toBeVisible()
    await expect(card.locator(".face12")).toHaveCSS("opacity", "0")
    expect(
      await card.locator(".demo").evaluate((e) => e.getAnimations({ subtree: true }).length),
    ).toBe(0)
    await action.press("Space")
    await expect(action).toHaveAttribute("aria-expanded", "false")
    await expect(screen).toHaveAttribute("inert", "")
  }
})

test("widgets, date pickers, switches and actions do not appear as headers or backgrounds", async ({
  page,
}) => {
  await page.goto("/")
  const selectPart = (name: string) =>
    page.locator(".partFilters").getByText(name, { exact: true }).click()
  const kind = page.getByLabel("Component type")
  const ids = () => page.locator("article").evaluateAll((els) => els.map((e) => e.dataset.piece))
  await selectPart("Header")
  expect(await ids()).toEqual([
    "HollyMarket",
    "SantaSearch",
    "AlpineHeader",
    "MarketHeader",
    "GrooveHeader",
    "IndexHeader",
    "LucentHeader",
    "GlacierHeader",
    "SummitBar",
    "NovaHeader",
    "SearchHeader",
    "ShopHeader",
  ])
  await selectPart("Background")
  expect(await ids()).not.toContain("FluxOrb")
  expect(await ids()).not.toContain("WarpDrive")
  expect(await ids()).toContain("SolarLens")
  await selectPart("Access")
  await kind.selectOption("switch")
  expect(await ids()).toContain("FluxOrb")
  await kind.selectOption("overlay")
  expect(await ids()).toContain("StayHeader")
  await kind.selectOption("widget")
  expect((await ids()).sort()).toEqual([
    "AeroIsland",
    "FlipClock",
    "IslandScore",
    "LoopStatus",
    "LumenClock",
    "SilkTimer",
  ])
})

test("button motion runs on touch, survives rapid replay and copies a usable destination slot", async ({
  browser,
}) => {
  const page = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 360, height: 780 },
  })
  await page.goto("/?piece=ion-burst")
  const dialog = page.locator("dialog")
  const action = dialog.locator(".tap12")
  await action.tap()
  await expect(action).toHaveAttribute("aria-expanded", "true")
  await expect(dialog.locator(".screen12")).toHaveCSS("animation-name", "fgIonReveal")
  await action.press("Enter")
  await action.press("Space")
  await expect(dialog.getByText("First light")).toBeVisible()
  await action.tap()
  await expect(action).toHaveAccessibleName("Ignite")
  await dialog.locator(".tools button").nth(1).click()
  await expect(dialog.locator("pre")).toContainText("children ??")
  await expect(dialog.locator("pre")).toContainText("onOpenChange?.(!open)")
  await page.close()
})
