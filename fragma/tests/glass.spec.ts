import { visitPreviews } from "./visit"
import { test, expect } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
  await page.getByRole("button", { name: "Glass", exact: true }).click()
  await visitPreviews(page, "LiquidDock", "TideGauge")
})

test("glass collection, navigation, keyboard and blur exports", async ({ page }) => {
  await expect(page.locator("article")).toHaveCount(45)
  const dock = page.locator(".fg-liquiddock")
  await dock.getByLabel("Favorites").click()
  await expect(dock.getByLabel("Favorites")).toHaveAttribute("aria-pressed", "true")
  await dock.getByLabel("Favorites").press("ArrowRight")
  await expect(dock.getByLabel("Profile")).toBeFocused()
  const rail = page.locator(".fg-vistarail")
  await rail.getByLabel("Expand rail").click()
  await rail.getByLabel("Coast").click()
  await expect(rail.locator("strong")).toHaveText("Laguna")
  for (const name of ["Liquid Dock", "Mist Player", "Vista Rail"]) {
    const dialog = page.locator("dialog")
    await page.getByRole("link", { name, exact: true }).click()
    await dialog.getByLabel("Playground").click()
    await dialog.getByLabel("Glass blur").press("End")
    await expect(dialog.locator(".demo nav,.demo section")).toHaveCSS(
      "backdrop-filter",
      /blur\(40px\)/,
    )
    await dialog.getByText("React", { exact: true }).click()
    await expect(dialog.locator("pre")).toContainText("var(--fg-frost,40px)")
    await dialog.getByText("AI prompt", { exact: true }).click()
    await expect(dialog.locator("pre")).toContainText("Glass blur 40px")
    await dialog.getByText("Design spec", { exact: true }).click()
    expect(JSON.parse(await dialog.locator("pre").innerText()).glassBlur).toBe("40px")
    await page.keyboard.press("Escape")
  }
  await page.getByLabel("Tiếng Việt").click()
  await expect(page.getByRole("button", { name: "Kính", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  )
  await page.getByLabel("Platform", { exact: true }).selectOption("Mobile")
  await expect(page.locator("article")).toHaveCount(39)
})

test("drag the glass lens, toggle power and set water level on touch screens", async ({
  browser,
}) => {
  const page = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 340, height: 800 },
    reducedMotion: "reduce",
  })
  await page.goto("/")
  await page.getByRole("button", { name: "Glass", exact: true }).tap()
  await visitPreviews(page, "LiquidDock", "TideGauge")
  const session = await page.context().newCDPSession(page)
  for (const selector of [
    ".fg-liquiddock nav",
    ".fg-dewswitch button",
    ".fg-tidegauge [role=slider]",
  ]) {
    const target = page.locator(selector)
    await target.evaluate((n) => n.scrollIntoView({ block: "center" }))
    const box = (await target.boundingBox())!
    const vertical = selector.includes("slider")
    for (let i = 0; i < 7; i++) {
      const x = box.x + box.width * (vertical ? 0.5 : 0.8 - 0.1 * i)
      const y = box.y + box.height * (vertical ? 0.8 - 0.1 * i : 0.5)
      await session.send("Input.dispatchTouchEvent", {
        type: i === 0 ? "touchStart" : "touchMove",
        touchPoints: [{ x, y }],
      })
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] })
  }
  await expect(page.locator(".fg-liquiddock button").first()).toHaveAttribute(
    "aria-pressed",
    "true",
  )
  await expect(page.getByRole("switch", { name: "Power" })).toHaveAttribute("aria-checked", "false")
  const gauge = page.getByRole("slider", { name: "Water level" })
  await expect(gauge).toHaveAttribute("aria-valuenow", "80")
  await gauge.press("End")
  await expect(page.getByLabel("Increase level")).toBeDisabled()
  await gauge.press("Home")
  await expect(page.getByLabel("Decrease level")).toBeDisabled()
  await expect(page.locator(".fg-tidegauge .sea svg").first()).toHaveCSS("animation-name", "none")
  await page.close()
})

test("audio starts only on play and favorites belong to the selected loop", async ({ page }) => {
  const errors: string[] = []
  page.on("pageerror", (e) => errors.push(e.message))
  const player = page.locator(".fg-mistplayer")
  await expect(player).toHaveAttribute("data-playing", "false")
  const heart = player.getByLabel("Favorite track")
  await heart.click()
  await player.getByLabel("Play loop").click()
  await expect(player).toHaveAttribute("data-playing", "true")
  await player.getByLabel("Next loop").click()
  await expect(player.locator("strong")).toHaveText("Glacial air")
  await expect(heart).toHaveAttribute("aria-pressed", "false")
  await player.getByLabel("Previous loop").click()
  await expect(heart).toHaveAttribute("aria-pressed", "true")
  await player.getByLabel("Pause loop").click()
  await expect(player).toHaveAttribute("data-playing", "false")
  expect(errors).toEqual([])
})
