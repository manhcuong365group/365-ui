import { test, expect, type Page } from "@playwright/test"
import { readFileSync } from "node:fs"

const registry: { id: string; name: string; features: string[] }[] = JSON.parse(
  readFileSync("src/registry.json", "utf8"),
)
function filters(page: Page) {
  const part = (name: string) =>
    page.locator(".partFilters").getByRole("button", { name, exact: true }).click()
  const actions = page.locator(".featureFilters")
  const feature = (name: string) => actions.getByRole("button", { name, exact: true })
  const ids = () =>
    page.locator("article").evaluateAll((nodes) => nodes.map((n) => n.dataset.piece))
  return { part, actions, feature, ids }
}
test("part-specific functions combine with themes, language and component type", async ({
  page,
}) => {
  await page.goto("/")
  const { part, feature, actions, ids } = filters(page)
  await part("Header")
  await feature("Search").click()
  expect(await ids()).toEqual(["SantaSearch", "MarketHeader", "GrooveHeader", "SearchHeader"])
  await feature("Title").click()
  expect(await ids()).toContain("SummitBar")
  await feature("Show menu").click()
  expect(await ids()).toEqual(["AlpineHeader", "IndexHeader", "LucentHeader", "NovaHeader"])
  await page.locator(".themeFilters").getByText("Glass", { exact: true }).click()
  expect(await ids()).toEqual(["AlpineHeader", "LucentHeader"])
  await expect(feature("Title")).toContainText("3")
  await part("Content")
  await expect(feature("Show menu")).toHaveCount(0)
  await expect(feature("All")).toHaveAttribute("aria-pressed", "true")
  await feature("OTP code").click()
  expect(await ids()).toEqual(["FusionOtp"])
  await page.locator(".themeFilters").getByText("All", { exact: true }).click()
  expect(await ids()).toEqual(["FusionOtp", "RunwayOtp", "AsterOtp", "BloomOtp", "CipherOtp"])
  await page.locator(".locale").click()
  await expect(feature("Mã OTP")).toHaveAttribute("aria-pressed", "true")
  await feature("Thêm").click()
  await feature("Hộp thư").click()
  await feature("Thu gọn").click()
  await expect(feature("Hộp thư")).toHaveAttribute("aria-pressed", "true")
  expect(await ids()).toEqual(["DispatchInbox", "DriftInbox"])
  await page.getByLabel("Loại thành phần").selectOption("app-shell")
  await expect(feature("Mã OTP")).toHaveCount(0)
  await expect(feature("Tất cả")).toHaveAttribute("aria-pressed", "true")
  await part("Tiện ích")
  await feature("Nút bấm").click()
  expect((await ids()).length).toBe(24)
  await page.getByText("Xóa lọc", { exact: true }).click()
  await expect(actions).toHaveCount(0)
  await page.locator(".search input").fill("ma otp")
  expect((await ids()).length).toBe(5)
})
test("Logout opens signed-in previews and Login restores the entry state", async ({ page }) => {
  await page.goto("/")
  const { part, feature, ids } = filters(page)
  await part("Content")
  await feature("Login").click()
  expect((await ids()).length).toBe(5)
  await feature("Logout").click()
  const logouts = registry.filter((p) => p.features.includes("logout"))
  expect(logouts.length).toBe(4)
  expect(await ids()).toEqual(logouts.map((p) => p.id))
  for (const p of logouts) {
    const card = page.locator('[data-piece="' + p.id + '"]')
    await card.scrollIntoViewIfNeeded()
    const signout = card.getByRole("button", { name: "Sign out", exact: true })
    await expect(signout).toBeVisible()
    await card.locator(".title").click()
    const dialog = page.locator("dialog")
    await dialog.getByRole("button", { name: "Sign out", exact: true }).click()
    await expect(dialog.getByText("Sign out", { exact: true })).toHaveCount(0)
    await dialog.getByText("React", { exact: true }).click()
    await expect(dialog.locator("pre")).toContainText("startSignedIn = true")
    await page.keyboard.press("Escape")
    await expect(signout).toBeVisible()
  }
  await feature("Login").click()
  await expect(page.getByText("Sign out", { exact: true })).toHaveCount(0)
})
test("functions wrap on phones, retain selected labels and respect reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  const { part, feature, actions } = filters(page)
  await page.locator(".locale").click()
  for (const p of ["Nội dung", "Tiện ích", "Đầu trang", "Thanh menu", "Chân trang", "Hình nền"]) {
    await part(p)
    if (await feature("Thêm").count()) await feature("Thêm").click()
    await expect(actions).toBeVisible()
    expect(await actions.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(1)
  }
  await feature("Lỗ đen").click()
  await expect(page.locator("article")).toHaveCount(2)
  await part("Nội dung")
  await feature("Đăng nhập").click()
  await page.locator('[data-piece="PulseLogin"]').scrollIntoViewIfNeeded()
  const pulse = page.locator(".fg-pulselogin")
  await expect(pulse.locator(".iris ellipse")).toHaveCount(28)
  await pulse.getByRole("button", { name: "Play demo" }).click()
  await expect(pulse.getByRole("status")).toHaveText("Gathering light…")
  await expect(pulse.getByRole("status")).toHaveText("Signed in")
  expect(await pulse.evaluate((e) => e.getAnimations({ subtree: true }).length)).toBe(0)
})
test("the upper light stays concentric when the lens tilts", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/?piece=event-horizon")
  const demo = page.locator("dialog .demo")
  const canvas = demo.locator("canvas")
  for (const shift of [false, true]) {
    if (shift) await demo.getByRole("button", { name: "Lens shift" }).click()
    await expect
      .poll(() =>
        canvas.evaluate((el, m) => {
          const { width: w, height: h } = el
          if (w < 340) return false
          const scale = Math.min(w / 600, h / 400)
          const data = el.getContext("2d")!.getImageData(0, 0, w, h).data
          const red = (radius: number, a: number) => {
            const x = Math.floor(w / 2 + radius * scale * Math.cos(a))
            const y = Math.floor(h / 2 + radius * scale * Math.sin(a))
            return data[4 * (y * w + x)]
          }
          // The bright crown starts five design pixels outside the photon ring.
          const core = m ? 87 : 78
          for (let k = -7; k <= 7; k++) {
            const a = -Math.PI / 2 + (m ? 0.17 : -0.22) + k * 0.1
            if (red(core - 6, a) > 100) return false
            if (![4, 5, 6, 7].some((d) => red(core + d, a) > 170)) return false
          }
          return true
        }, shift),
      )
      .toBe(true)
  }
})
