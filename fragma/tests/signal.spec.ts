import { visitPreviews } from "./visit"
import { test, expect } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
  await page.locator(".search input").fill("reworked")
})

test("per-room lights, five movable lamps, stored look and power", async ({ page }) => {
  const panel = page.locator(".fg-lightconsole")
  const levels = panel.getByLabel("Fixture brightness")
  await expect(panel.locator(".map button")).toHaveCount(5)
  const lamp = panel.getByLabel("Amber lamp")
  await lamp.click()
  await lamp.press("ArrowRight")
  await expect(lamp).toHaveAttribute("style", /left: 22%/)

  await panel.getByText("Read", { exact: true }).click()
  await expect(levels).toHaveValue("82")
  const kelvin = panel.getByLabel("Light temperature")
  await expect(kelvin).toHaveValue("5100")
  await levels.press("End")
  await kelvin.press("Home")
  await panel.getByLabel("Save look").click()
  await lamp.press("ArrowRight")
  await expect(lamp).toHaveAttribute("style", /left: 25%/)
  await panel.getByText("Night", { exact: true }).click()
  await panel.getByLabel("Recall look").click()
  await expect(levels).toHaveValue("100")
  await expect(kelvin).toHaveValue("2200")
  await expect(lamp).toHaveAttribute("style", /left: 22%/)
  const power = panel.getByLabel("All lamps")
  await power.click()
  await expect(levels).toHaveValue("0")
  await expect(panel.locator("strong").first()).toHaveText("0%")
  await power.click()
  await expect(panel.locator("strong").first()).toHaveText("100%")
  await panel.getByLabel("Change room", { exact: false }).click()
  await expect(panel.getByLabel("Recall look")).toBeDisabled()
})

test("voice dial modes respond, animate, and respect reduced motion", async ({ page }) => {
  await page.getByRole("link", { name: "Voice Atlas", exact: true }).click()
  const voice = page.locator("dialog .fg-voiceatlas")
  await expect(voice.locator("canvas")).toHaveCount(1)
  for (const name of [
    "Listening",
    "Thinking",
    "Speaking",
    "Recording",
    "Connecting",
    "Transcribing",
    "Filtering",
    "Sending",
  ]) {
    const mode = voice.getByRole("button", { name, exact: true })
    await mode.click()
    await expect(voice.locator("canvas")).toHaveCount(1)
    const snapshot = () =>
      voice.locator("canvas").evaluate((el) => (el as HTMLCanvasElement).toDataURL())
    const start = await snapshot()
    await expect.poll(snapshot).not.toEqual(start)
    await expect(mode).toHaveAttribute("aria-pressed", "true")
    await expect(voice.locator("strong")).toHaveText(name)
  }
  await voice.getByLabel("Signal gain").fill("24")
  const scope = voice.getByLabel("Enlarge voice display")
  await scope.click()
  await expect(voice.locator("nav")).toBeHidden()
  await scope.click()
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.waitForTimeout(300)
  const capture = () =>
    voice
      .locator("canvas")
      .evaluateAll((nodes) => nodes.map((n) => (n as HTMLCanvasElement).toDataURL()))
  const still = await capture()
  await page.waitForTimeout(160)
  expect(await capture()).toEqual(still)
})
test("filmstrip browser, ice instrument, cassette and transit rail", async ({ page }) => {
  await visitPreviews(page, "LightConsole", "RakedSound")
  const album = page.locator(".fg-foliostack")
  await album.getByLabel("Pacific collection").click()
  await album.getByLabel("Pacific print 3").click()
  await album.getByLabel("Enlarge selected photo").click()
  const initial = await album.locator(".full img").getAttribute("src")
  await album.getByLabel("Next photograph").click()
  await expect(album.locator(".full img")).not.toHaveAttribute("src", initial!)
  await page.keyboard.press("Escape")
  await expect(album.locator(".full")).toHaveCount(0)
  const mixer = page.locator(".fg-rakedsound")
  await mixer.getByLabel("Play soundscape").click()
  await mixer.getByLabel("Next soundscape").click()
  await expect(mixer.locator("strong")).toHaveText("Quiet rain")
  await mixer.getByLabel("Tape volume").press("Home")
  await mixer.getByLabel("Pause soundscape").click()
  const frost = page.locator(".fg-frosttrace")
  await frost.getByLabel("Forecast hour").fill("14")
  await expect(frost.locator("canvas")).toHaveCSS("opacity", "0")
  await frost.getByLabel("Change temperature unit").click()
  await expect(frost.locator("button")).toContainText("50°")
  const rail = page.locator(".fg-morphrail")
  await rail.getByLabel("Inbox").click()
  await rail.getByLabel("Inbox").press("ArrowDown")
  await expect(rail.locator("aside strong")).toHaveText("Projects")
  await rail.getByLabel("Fold workspace rail").click()
  await expect(rail.getByLabel("Projects")).toHaveAttribute("aria-pressed", "true")
})
test("drag a lamp, touch a prism and change ink shapes", async ({ browser }) => {
  const mobile = await browser.newPage({
    viewport: { width: 360, height: 800 },
    hasTouch: true,
    isMobile: true,
  })
  try {
    await mobile.goto("/")
    await mobile.locator(".search input").fill("reworked")
    const lamp = mobile.locator(".fg-lightconsole").getByLabel("Amber lamp")
    await lamp.scrollIntoViewIfNeeded()
    const rect = (await lamp.boundingBox())!
    const cdp = await mobile.context().newCDPSession(mobile)
    for (const dx of [0, 6, 12, 18, 24]) {
      await cdp.send("Input.dispatchTouchEvent", {
        type: dx ? "touchMove" : "touchStart",
        touchPoints: [{ x: rect.x + rect.width / 2 + dx, y: rect.y + rect.height / 2 }],
      })
    }
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] })
    await expect(lamp).not.toHaveAttribute("style", /left: 19%/)
    await visitPreviews(mobile, "ReedGlass", "ParticleRelay")
    const reed = mobile.locator(".fg-reedglass button")
    await reed.tap()
    await expect(reed).toHaveAttribute("aria-label", /Forest/)
    const relay = mobile.locator(".fg-particlerelay")
    await relay.getByText("Tide", { exact: true }).tap()
    await expect(relay.getByText("Tide", { exact: true })).toHaveAttribute("aria-pressed", "true")
    await relay.getByLabel("Run sequence").tap()
    await expect(relay.getByText("Shell", { exact: true })).toHaveAttribute(
      "aria-pressed",
      "true",
      {
        timeout: 5000,
      },
    )
    await relay.getByLabel("Pause sequence").tap()
  } finally {
    await mobile.close()
  }
})

test("cinema lamp controls and a drag across poster lettering", async ({ page }) => {
  await page.setViewportSize({ width: 660, height: 440 })
  await page.getByRole("link", { name: "Light Console", exact: true }).click()
  await page.getByLabel("Cinema view").click()
  const d = page.locator("dialog")
  await d.getByLabel("All lamps").click()
  const exit = (await d.getByLabel("Exit cinema").boundingBox())!
  const power = (await d.getByLabel("All lamps").boundingBox())!
  expect(power.x + power.width).toBeLessThan(exit.x)
  await page.keyboard.press("Escape")
  await page.keyboard.press("Escape")
  await page.getByRole("link", { name: "Reed Glass", exact: true }).click()
  await page.getByLabel("Cinema view").click()
  const poster = d.locator(".fg-reedglass button")
  await poster.hover()
  const r = (await poster.boundingBox())!
  await page.mouse.move(r.x + 50, r.y + r.height * 0.49)
  await page.mouse.down()
  await page.mouse.move(r.x + r.width - 65, r.y + r.height * 0.48, { steps: 14 })
  await page.mouse.up()
  await expect(poster).toHaveAttribute("aria-label", /Solstice/)
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe("")
})
