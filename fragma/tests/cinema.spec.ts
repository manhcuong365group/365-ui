import { test, expect } from "@playwright/test"

test("cinema scenes render, switch variants and resize without losing state", async ({ page }) => {
  test.setTimeout(120000)
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(error.message))
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text())
  })
  await page.goto("/")
  const available = await page.evaluate(() =>
    Boolean(document.createElement("canvas").getContext("webgl")),
  )
  const dialog = page.locator("dialog")
  for (const name of [
    "Mercury Type",
    "Crystal Bloom",
    "Solar Lens",
    "Signal Flag",
    "Liquid Chrome",
  ]) {
    await page.locator(".title").filter({ hasText: name }).click()
    const button = dialog.locator(".fg-surface")
    if (available) await expect(button.locator("canvas")).toHaveAttribute("data-ready", "true")
    await button.click()
    await expect(button).toHaveAttribute("aria-pressed", "true")
    await dialog.getByLabel("Cinema view").click()
    const bounds = await dialog.boundingBox()
    expect(bounds?.width).toBe(page.viewportSize()!.width)
    await page.keyboard.press("Escape")
    await expect(dialog).toBeVisible()
    await expect(button).toHaveAttribute("aria-pressed", "true")
    await page.keyboard.press("Escape")
    await expect(dialog).toHaveCount(0)
  }
  expect(errors).toEqual([])
})
test("custom flag text, exported code and AI spec stay in sync", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("link", { name: "Signal Flag", exact: true }).click()
  const dialog = page.locator("dialog")
  await dialog.getByLabel("Playground").click()
  const value = 'Mỹ "$&"'
  await dialog.getByLabel("Flag text").fill(value)
  await dialog.getByLabel("Pointer gain").focus()
  await page.keyboard.press("Home")
  await dialog.getByText("React", { exact: true }).click()
  const code = dialog.locator("pre")
  await expect(code).toContainText("function Surface(")
  await expect(code).not.toContainText("../fx/")
  await expect(code).toContainText("wordmark = " + JSON.stringify(value))
  await expect(code).toContainText("intensity = 0")
  await dialog.getByText("AI prompt", { exact: true }).click()
  await expect(code).toContainText(JSON.stringify(value))
  await dialog.getByText("Design spec", { exact: true }).click()
  expect(JSON.parse(await code.innerText())).toMatchObject({ wordmark: value, pointerGain: 0 })
})
test("fallback with WebGL disabled and touch input", async ({ browser }) => {
  const page = await browser.newPage({
    viewport: { width: 375, height: 812 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  })
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
      return kind === "webgl" ? null : Reflect.apply(original, this, [kind, ...args])
    } as typeof original
  })
  await page.goto("/")
  for (const name of [
    "Mercury Type",
    "Crystal Bloom",
    "Solar Lens",
    "Signal Flag",
    "Liquid Chrome",
  ]) {
    await page.getByRole("link", { name, exact: true }).tap()
    const dialog = page.locator("dialog")
    await dialog.getByLabel("Cinema view").tap()
    await expect(dialog.locator(".fallback")).toBeVisible()
    await dialog.locator(".fg-surface").tap()
    await expect(dialog.locator(".fg-surface")).toHaveAttribute("aria-pressed", "true")
    await dialog.getByLabel("Exit cinema").tap()
    await dialog.getByLabel("Close", { exact: true }).tap()
  }
  await page.close()
})
