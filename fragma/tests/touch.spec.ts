import { visitPreviews } from "./visit"
import { test, expect } from "@playwright/test"
import { pathToFileURL } from "node:url"
import { existsSync } from "node:fs"

test.use({
  hasTouch: true,
  isMobile: true,
  viewport: { width: 375, height: 812 },
})
test("touch navigation, photo swipe and phone sheet", async ({ page }) => {
  await page.goto("/")
  await visitPreviews(page, "OrbitDock", "OrbitDock")
  await page.locator(".fg-orbitdock button").nth(2).tap()
  await expect(page.locator(".fg-orbitdock button").nth(2)).toHaveAttribute("aria-pressed", "true")
  const title = page.getByRole("link", { name: "Photo Stack", exact: true })
  await title.tap()
  const preview = page.getByRole("dialog", { name: "Photo Stack" })
  await expect(preview).toBeVisible()
  const photo = preview.locator(".fg-photostack button")
  await preview.evaluate(async (node) => {
    await Promise.all(node.getAnimations().map((animation) => animation.finished))
  })
  const box = (await photo.boundingBox())!
  const session = await page.context().newCDPSession(page)
  const point = { x: box.x + 38, y: box.y + 60 }
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [point],
  })
  // A one-frame jump produces a high-velocity fling that suppresses the next tap in Chrome.
  for (const offset of [15, 42, 69, 87, 93, 95]) {
    await page.waitForTimeout(32)
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ ...point, x: point.x + offset }],
    })
  }
  await page.waitForTimeout(120)
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  })
  await expect(photo.locator("img").last()).toHaveAttribute("data-depth", "0")
  await photo.evaluate(async (node) => {
    await Promise.all(node.getAnimations({ subtree: true }).map((animation) => animation.finished))
  })
  await preview.getByLabel("Close", { exact: true }).tap()
  await expect(page.locator("dialog")).toHaveCount(0)
})

test("tap to flip and swipe to change landscapes", async ({ page }) => {
  await page.goto("/")
  await visitPreviews(page, "FluxOrb", "FlipClock")
  const pass = page.getByLabel("Flip Prism pass")
  await pass.tap()
  await expect(pass).toHaveAttribute("aria-pressed", "true")
  const land = page.locator(".land")
  await land.evaluate((el) => el.scrollIntoView({ block: "center" }))
  await expect(land).toBeInViewport({ ratio: 0.99 })
  const box = (await land.boundingBox())!
  const session = await page.context().newCDPSession(page)
  const point = { x: box.x + box.width * 0.72, y: box.y + box.height / 2 }
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [point],
  })
  await session.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ ...point, x: point.x - 110 }],
  })
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  })
  await expect(land.getByRole("heading")).toHaveText("Coast")
  await expect(land.locator(".slices")).toHaveCount(0)
})

test("standalone HTML renders without network", async ({ page }) => {
  const file = "dist/Fragma UI.html"
  test.skip(!existsSync(file), "Run npm run offline first")
  await page.context().setOffline(true)
  await page.goto(pathToFileURL(file).href)
  await expect(page.locator("article")).toHaveCount(195)
  expect(
    await page.locator("img").evaluateAll((imgs) => imgs.every((img) => img.naturalWidth > 0)),
  ).toBe(true)
  await page.locator(".locale").tap()
  await page.evaluate(() => document.fonts.ready)
  await expect(page.locator(".intro h1")).toHaveText("Thư viện UI.")
  await expect(page.locator(".intro h1")).toHaveCSS("font-family", /Fraunces/)
  await expect(page.locator(".cardName h2 .title").first()).toHaveCSS("font-family", /Fraunces/)
  await expect(page.locator(".intro p")).toHaveCSS("font-family", /Inter/)
  await expect(page.locator(".filterRow > b").first()).toHaveCSS("font-family", /JetBrains Mono/)
  const loaded = await page.evaluate(() =>
    Array.from(document.fonts)
      .filter((face) => face.status === "loaded")
      .map((face) => face.family),
  )
  expect(loaded).toEqual(
    expect.arrayContaining(["Fraunces Variable", "Inter Variable", "JetBrains Mono Variable"]),
  )
  await page.locator(".locale").tap()
  await page.getByLabel("Code Photo Stack").tap()
  await expect(page.locator("pre")).toContainText("images.unsplash.com")
})
