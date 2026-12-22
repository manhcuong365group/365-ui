import { test, expect } from "@playwright/test"

test("About fits both themes, respects reduced motion and restores focus", async ({ page }) => {
  await page.route("https://avatars.githubusercontent.com/**", (route) => route.abort())
  await page.goto("/")
  await page.emulateMedia({ reducedMotion: "reduce" })
  const trigger = page.locator(".aboutLink")
  const panel = page.locator(".projectInfo")
  const art = panel.locator(".authorArt")
  for (const width of [1280, 821, 390, 320]) {
    await page.setViewportSize({ width, height: 760 })
    if (width === 390) await page.locator(".locale").click()
    await page.locator(".theme").click()
    await trigger.press("Enter")
    await expect(panel).toBeVisible()
    await expect(panel.locator(".avatar")).toHaveText("PM")
    await expect(art.locator("svg")).toHaveCSS("animation-name", "none")
    await expect(panel.locator("dd").first()).toHaveText(
      String(await page.locator("article").count()),
    )
    await page.evaluate(() => document.fonts.ready)
    expect(await panel.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
    expect(
      await art.evaluate(
        (el) => el.querySelector("svg")!.getBoundingClientRect().width >= el.clientWidth,
      ),
    ).toBe(true)
    if (width > 820) await page.keyboard.press("Escape")
    else await panel.locator(".closeAbout").click()
    await expect(trigger).toBeFocused()
  }
})
