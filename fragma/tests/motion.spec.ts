import { visitPreviews } from "./visit"
import { test, expect } from "@playwright/test"

test("motion controls, scene transitions and split-flap time", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1000 })
  const errors: string[] = []
  page.on("pageerror", (e) => errors.push(e.message))
  await page.goto("/")
  await visitPreviews(page, "FluxOrb", "FlipClock")
  await expect(page.locator("article")).toHaveCount(195)
  await page.evaluate(() => document.fonts.ready)
  await page
    .locator(".filters button")
    .nth(1)
    .evaluate(async (node) => {
      await Promise.all(node.getAnimations().map((animation) => animation.finished))
    })
  await page.getByRole("heading", { name: "Alpine", exact: true }).scrollIntoViewIfNeeded()
  await expect(page.getByRole("heading", { name: "Alpine", exact: true })).toHaveCSS("opacity", "1")
  await page.screenshot({ path: "test-results/motion.jpg", quality: 90 })
  const orb = page.getByRole("button", { name: "Toggle pulse" })
  await orb.click()
  await expect(orb).toHaveAttribute("aria-pressed", "true")
  const pass = page.getByLabel("Flip Prism pass")
  await pass.click()
  await expect(pass).toHaveAttribute("aria-pressed", "true")
  await expect(page.locator(".fg-prismpass .back")).toHaveAttribute("aria-hidden", "false")
  await page.locator(".fg-springmenu").getByLabel("Camera", { exact: true }).click()
  await expect(page.locator(".fg-springmenu output")).toHaveText("Camera")
  await page.getByLabel("Create", { exact: true }).click()
  await expect(page.getByLabel("Create", { exact: true })).toHaveAttribute("aria-expanded", "true")
  const launch = page.locator(".fg-warpdrive button")
  await launch.click()
  await expect(launch).toBeDisabled()
  await expect(launch).toBeEnabled()
  await page.getByLabel("Next scene").click()
  await expect(page.locator(".fg-slicegallery h3")).toHaveText("Coast")
  await expect(page.locator(".slices")).toHaveCount(0)
  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("ArrowRight")
  await expect(page.locator(".fg-slicegallery h3")).toHaveText("Alpine")
  await expect(page.locator(".slices")).toHaveCount(0)
  const clock = page.locator(".fg-flipclock button")
  await clock.click()
  await expect(clock).toHaveAttribute("aria-label", /AM|PM/)
  const label = await clock.getAttribute("aria-label")
  await expect(clock).not.toHaveAttribute("aria-label", label!)
  expect(errors).toEqual([])
})

test("reduced motion keeps actions operable and both canvases still", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize({ width: 1200, height: 990 })
  await page.goto("/")
  await visitPreviews(page, "FluxOrb", "FlipClock")
  const orb = page.getByLabel("Toggle pulse")
  await orb.click()
  await page.getByLabel("Next scene").click()
  await expect(page.locator(".fg-slicegallery h3")).toHaveText("Coast")
  await page.locator(".fg-warpdrive button").click()
  const canvases = page.locator(".fg-fluxorb canvas,.fg-warpdrive canvas")
  const snapshot = () =>
    canvases.evaluateAll((nodes) => nodes.map((node) => (node as HTMLCanvasElement).toDataURL()))
  const stills = await snapshot()
  expect(stills).toHaveLength(2)
  expect(stills.every((frame) => frame.length > 15000)).toBeTruthy()
  await page.waitForTimeout(200)
  expect(await snapshot()).toEqual(stills)
  expect(
    await page.evaluate(
      () => document.getAnimations().filter((a) => a.playState === "running").length,
    ),
  ).toBe(0)
})
