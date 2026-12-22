import { test, expect } from "@playwright/test"
import { visitPreviews } from "./visit"
test("Christmas filter, replay, calendar, lights, cocoa and unsent greeting", async ({ page }) => {
  await page.goto("/?theme=christmas")
  await expect(page.locator("article")).toHaveCount(15)
  await visitPreviews(page)
  const globe = page.locator(".fg-snowglobe")
  await globe.getByText("Shake snow").click()
  await expect(globe.locator(".drift")).toHaveCSS("animation-name", "fgSwirl")
  await globe.getByText("Shake again").click()
  const gift = page.locator(".fg-velvetparcel button")
  await gift.press("Enter")
  await expect(gift).toHaveAttribute("aria-expanded", "true")
  await gift.press("Space")
  await expect(gift).toHaveAttribute("aria-expanded", "false")
  const fir = page.locator(".fg-firlights")
  await fir.getByText("Frost").click()
  await expect(fir.getByText("Frost")).toHaveAttribute("aria-pressed", "true")
  const advent = page.locator(".fg-adventhouse")
  await advent.getByText("Reset").click()
  for (const btn of await advent.locator(".doors button").all()) await btn.click()
  await expect(advent.getByRole("status")).toHaveText("Merry Christmas!")
  await page.getByRole("switch", { name: "Warm cocoa" }).click()
  await expect(page.getByRole("switch", { name: "Warm cocoa" })).toBeChecked()
  const mail = page.locator(".fg-polarpost")
  await mail.locator("input").fill("   ")
  await expect(mail.locator("button")).toBeDisabled()
  await mail.locator("input").fill("Giáng sinh vui vẻ!")
  await mail.locator("button").click()
  await expect(mail.getByRole("status")).toContainText("local demo")
  await expect(mail.locator("input")).toHaveAttribute("readonly", "")
  await page.locator(".locale").click()
  await page.locator(".themeFilters").getByText("Giáng sinh").click()
  await expect(page).toHaveURL(/\/$/)
  for (const q of ["noel", "giang sinh", "xmas"]) {
    await page.locator(".search input").fill(q)
    await expect(page.locator("article")).toHaveCount(15)
  }
})
test("Project links and keyboard navigation on a narrow screen", async ({ page }) => {
  test.setTimeout(75000)
  await page.setViewportSize({ width: 320, height: 780 })
  await page.goto("/")
  await page.locator(".locale").click()
  await expect(page.locator(".repoLink")).toHaveAttribute(
    "href",
    "https://github.com/minh-kendo25/Fragma-UI",
  )
  await page.getByRole("button", { name: "Giới thiệu" }).click()
  const panel = page.locator(".projectInfo")
  await expect(panel).toBeVisible()
  await expect(panel.locator("h3")).toHaveText("Pham Hoang Bao Minh")
  await expect(panel.getByText("The Ocean Dev")).toHaveAttribute("href", "https://theoceandev.com/")
  await expect(panel.getByText("Hồ sơ GitHub")).toHaveAttribute(
    "href",
    "https://github.com/minh-kendo25",
  )
  expect(await panel.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
  await page.keyboard.press("Escape")
  await expect(panel).toHaveCount(0)
  await page.locator(".themeFilters").getByText("Giáng sinh").click()
  await expect(page).toHaveURL(/theme=christmas/)
  for (const card of await page.locator("article").all()) {
    const name = await card.locator(".title").innerText()
    await card.locator(".title").click()
    await page.locator("dialog .tools button").nth(1).click()
    await expect(page.locator("dialog pre")).toContainText(
      "export default function " + name.replaceAll(" ", ""),
    )
    if (await card.locator(".fg-snowfall").count()) {
      await expect(page.locator("dialog pre")).toContainText("function Snowfall(")
      await expect(page.locator("dialog pre")).not.toContainText("../fx/")
    }
    await page.locator("dialog .tools button").nth(2).click()
    await expect(page.locator("dialog pre")).toContainText(name)
    await page.keyboard.press("Escape")
    await expect(page).toHaveURL(/theme=christmas$/)
  }
})

test("Snowfall scenes, decorated navigation and header actions", async ({ page }) => {
  await page.goto("/?theme=christmas")
  await visitPreviews(page, "MidnightExpress", "AlpineHeader")
  const snow = page.locator(".fg-snowfall")
  await expect(snow).toHaveCount(9)
  await expect(snow.first()).toHaveCSS("pointer-events", "none")
  await expect(snow.first().locator("svg").first()).toHaveCSS("animation-name", "fgSnowDrop")
  for (const id of ["midnightexpress", "solsticevale", "brassnoel"]) {
    const action = page.locator(".fg-" + id + " button")
    const before = await action.getAttribute("aria-pressed")
    await action.click()
    await expect(action).toHaveAttribute("aria-pressed", before === "false" ? "true" : "false")
  }
  for (const id of ["stockingdock", "baublebar", "gingertabs"]) {
    const buttons = page.locator(".fg-" + id + " nav button")
    await buttons.last().press("Enter")
    await expect(buttons.last()).toHaveAttribute("aria-pressed", "true")
    await expect(buttons.first()).toHaveAttribute("aria-pressed", "false")
  }
  const holly = page.locator(".fg-hollymarket")
  await holly.locator(".bag").click()
  await holly.getByLabel("Add one").click()
  await expect(holly.locator(".bag")).toHaveText("2")
  await holly.getByLabel("Remove one").press("Escape")
  await expect(holly.locator(".bag")).toBeFocused()
  const alpine = page.locator(".fg-alpineheader")
  await alpine.locator("button").click()
  await alpine.getByText("Trails").click()
  await expect(alpine.locator("strong")).toHaveText("Trails")
  const santa = page.locator(".fg-santasearch")
  await santa.locator("button").click()
  await santa.locator("input").fill("rUD")
  await santa.getByText("Rudolph").click()
  await expect(santa.locator("input")).toHaveValue("Rudolph")
  await santa.locator("input").press("Escape")
  await expect(santa.locator("input")).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(snow.first().locator("svg").first()).toHaveCSS("animation-name", "none")
  for (const part of ["Background", "Menu Bar", "Header"]) {
    await page.locator(".partFilters").getByText(part, { exact: true }).click()
    await expect(page.locator("article")).toHaveCount(3)
  }
})
