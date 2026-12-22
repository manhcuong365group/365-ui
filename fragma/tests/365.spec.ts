import { test, expect, type Page } from "@playwright/test"
import { readFileSync } from "node:fs"
import { MAU } from "../../library/catalog.mjs"

const doc = (f: string) => JSON.parse(readFileSync(f, "utf8"))
const goc: { id: string }[] = doc("src/registry.json")
const moi: { id: string; name: string }[] = doc("src/365/moi.json")

const o = (page: Page) => page.locator(".search input")
const the = (page: Page) => page.locator("article[data-piece]")
const chep = (page: Page) => page.evaluate(() => navigator.clipboard.readText())

// Mọi test: không lỗi console, không gọi ra ngoài.
const loi: string[] = []
test.beforeEach(({ page }) => {
  loi.length = 0
  page.on("console", (m) => m.type() === "error" && loi.push(m.text()))
  page.on("pageerror", (e) => loi.push(e.message))
  page.on("request", (r) => {
    const u = new URL(r.url())
    if (u.protocol.startsWith("http") && u.hostname !== "127.0.0.1")
      loi.push("ra ngoài: " + r.url())
  })
})
test.afterEach(() => expect(loi).toEqual([]))

test("mở ra tiếng Việt, đủ mẫu, không tràn ngang ở 1366 và 390", async ({ page }) => {
  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: 850 })
    for (const duong of ["/", "/?nguon=365", "/?part=content", "/about/"]) {
      await page.goto(duong)
      await expect(page.locator("h1").first()).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    }
  }
  await page.goto("/")
  await expect(page.locator("html")).toHaveAttribute("lang", "vi")
  await expect(the(page)).toHaveCount(goc.length + MAU.length + moi.length)
})

test("tìm không dấu và lọc nguồn, nơi dùng", async ({ page }) => {
  await page.goto("/")
  await o(page).fill("bang the crm")
  await expect(page.locator('[data-piece="BangTheCrm"]')).toBeVisible()
  await o(page).fill("iris compare")
  await expect(page.locator('[data-piece="IrisCompare"]')).toBeVisible()
  await o(page).fill("")
  const nguon = page.locator(".nguon365")
  await nguon.getByRole("button", { name: "Fragma", exact: true }).click()
  await expect(the(page)).toHaveCount(goc.length)
  await nguon.getByRole("button", { name: "365", exact: true }).click()
  await expect(the(page)).toHaveCount(MAU.length + moi.length)
  const dung = page.locator(".dungCho365")
  await dung.getByRole("button", { name: "Web bán hàng" }).click()
  await expect(the(page)).toHaveCount(MAU.filter((m) => m.phamVi === "web").length + 3)
})

test("mọi mẫu 365 trong khung đều hiện nội dung", async ({ page }) => {
  await page.goto("/")
  for (const m of MAU) {
    await page.goto("about:blank")
    await page.goto("/xem365.html#" + m.id + "/" + (m.phamVi === "web" ? "auto365" : "kho"))
    await expect
      .poll(() => page.evaluate(() => document.body.innerText.trim().length + document.querySelectorAll("button").length), { message: m.id })
      .toBeGreaterThan(0)
  }
})

test("chép mã mẫu 365, mẫu dựng từ Fragma và mẫu Fragma", async ({ page }) => {
  await page.goto("/?piece=365-nut")
  const hop = page.locator("dialog[open]")
  for (const [tab, chu] of [
    ["React", "@365/ui"],
    ["Prompt AI", "365"],
    ["HTML/Blade", "class="],
  ]) {
    await hop.getByRole("button", { name: tab }).click()
    await hop.getByRole("button", { name: "Sao chép", exact: true }).click()
    await expect(hop.getByRole("button", { name: "Đã chép", exact: true })).toBeVisible()
    expect(await chep(page)).toContain(chu)
  }

  await page.goto("/?piece=365-goi-phim")
  await hop.getByLabel("Màu thương hiệu").selectOption("x-light")
  const mau = await hop
    .locator(".actual .stage")
    .evaluate((e) => e.style.getPropertyValue("--color-primary"))
  expect(mau).not.toBe("#d0161d")
  await hop.getByRole("button", { name: "React" }).click()
  await hop.getByRole("button", { name: "Sao chép", exact: true }).click()
  const ma = await chep(page)
  expect(ma).toContain("--chinh: var(--color-primary," + mau + ")")
  expect(ma).toContain("mẫu PlanSwitch")
  expect(ma).toContain("Copyright (c) 2026 Fragma UI contributors")

  await page.goto("/?piece=iris-compare")
  await hop.getByRole("button", { name: "React" }).click()
  await hop.getByRole("button", { name: "Sao chép", exact: true }).click()
  expect(await chep(page)).toContain("mẫu IrisCompare")
})

async function mo(page: Page, slug: string) {
  await page.goto("/?piece=" + slug)
  const khung = page.locator("dialog[open] .actual")
  await expect(khung.locator(".stage")).toBeVisible()
  return khung
}

test("So sánh dán phim: kéo, phím mũi tên, đảo bên", async ({ page }) => {
  const k = await mo(page, "365-so-sanh-dan-phim")
  const vach = k.getByRole("slider")
  await vach.focus()
  await page.keyboard.press("ArrowRight")
  await expect(vach).toHaveValue("51")
  const b = (await k.locator("section").boundingBox())!
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 3)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width / 4, b.y + b.height / 3, { steps: 4 })
  await page.mouse.up()
  await expect(vach).toHaveValue(/^2[456]$/)
  await k.getByRole("button", { name: "Đảo hai bên" }).click()
  await expect(k.locator(".nhan").first()).toHaveText("Đã dán phim")
})

test("Bộ ảnh xe: đổi xe, xem to, mũi tên, Esc trả tiêu điểm", async ({ page }) => {
  const k = await mo(page, "365-bo-anh-xe")
  await k.getByRole("button", { name: "Xe ví dụ B" }).click()
  const lon = k.locator(".lon")
  await expect(lon).toContainText("1/2")
  await lon.focus()
  await page.keyboard.press("Enter")
  const xem = k.getByRole("dialog", { name: "Xem ảnh to" })
  await page.keyboard.press("ArrowRight")
  await expect(xem.getByRole("status")).toContainText("2/2")
  await page.keyboard.press("Tab")
  await expect(xem.getByRole("button", { name: "Đóng" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(xem).toHaveCount(0)
  await expect(lon).toBeFocused()
  await expect(page.locator("dialog[open]")).toBeVisible()
})

test("So sánh gói phim: chọn bằng chuột và bàn phím", async ({ page }) => {
  const k = await mo(page, "365-goi-phim")
  await k.getByRole("button", { name: "Chọn Gói ví dụ A" }).click()
  await k.getByRole("button", { name: "Chọn Gói ví dụ B" }).focus()
  await page.keyboard.press("Enter")
  await expect(k.getByRole("button", { pressed: true })).toHaveCount(1)
  await expect(k.getByRole("button", { pressed: true })).toHaveAccessibleName("Chọn Gói ví dụ B")
})

test("Bảng thẻ CRM: kéo thả, nút mũi tên, hoàn tác", async ({ page }) => {
  const k = await mo(page, "365-bang-the-crm")
  const cot = (ten: string) => k.getByRole("region", { name: ten })
  await k.locator('[data-the="1"]').dragTo(cot("Đã báo giá"))
  await expect(cot("Đã báo giá").locator("article")).toHaveCount(2)
  await k.getByRole("button", { name: "Hoàn tác" }).click()
  await expect(cot("Khách mới").locator("article")).toHaveCount(2)
  await k.getByRole("button", { name: "Chuyển Khách Ví Dụ An sang Đang tư vấn" }).focus()
  await page.keyboard.press("Enter")
  await expect(cot("Đang tư vấn").locator('[data-the="1"]')).toBeFocused()
  await expect(k.getByRole("status")).toHaveText("Đã chuyển Khách Ví Dụ An sang Đang tư vấn")
})

test("Các bước giao hàng: bước hiện tại, xem chi tiết", async ({ page }) => {
  const k = await mo(page, "365-buoc-giao-hang")
  await expect(k.locator('[aria-current="step"]')).toContainText("Đang giao")
  await k.getByRole("button", { name: "Chi tiết" }).focus()
  await page.keyboard.press("Enter")
  await expect(k.locator("dl")).toContainText("Khách Ví Dụ An")
  await k.getByRole("button", { name: "Hành trình" }).click()
  await expect(k.locator("ol")).toBeVisible()
})

test("Tìm lệnh nhanh: Ctrl+K, gõ không dấu, Enter, Esc, chuột", async ({ page }) => {
  const k = await mo(page, "365-lenh-nhanh")
  const hop = k.getByRole("dialog", { name: "Tìm lệnh" })
  await expect(k.getByRole("button", { name: /Tìm lệnh/ })).toBeVisible()
  await page.keyboard.press("Control+k")
  await expect(k.getByRole("combobox")).toBeFocused()
  await page.keyboard.type("ton kho")
  await expect(k.getByRole("option")).toHaveCount(1)
  await page.keyboard.press("Enter")
  await expect(hop).toHaveCount(0)
  await expect(k.getByRole("status")).toHaveText("Đã chạy: Tồn kho")
  await k.getByRole("button", { name: /Tìm lệnh/ }).click()
  await k.getByRole("option", { name: "Khách hàng" }).click()
  await expect(k.getByRole("status")).toHaveText("Đã chạy: Khách hàng")
  await page.keyboard.press("Control+k")
  await page.keyboard.press("Escape")
  await expect(hop).toHaveCount(0)
  await expect(page.locator("dialog[open]")).toBeVisible()
})

test("6 mẫu mới vừa khung điện thoại, nút đủ 44px", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const m of moi) {
    const k = await mo(page, "365-" + m.id.replace(/\B[A-Z]/g, "-$&").toLowerCase())
    await page.locator("dialog[open]").getByRole("button", { name: "Mobile" }).click()
    const nho = await k.locator(".stage").evaluate((s) => {
      const g = s.querySelector<HTMLElement>("[class^=t365-]")!
      const nut = [...g.querySelectorAll<HTMLElement>("button")].filter((b) => b.offsetHeight < 44)
      return { tran: g.scrollWidth - g.clientWidth, nut: nut.map((b) => b.outerHTML.slice(0, 80)) }
    })
    expect(nho, m.id).toEqual({ tran: 0, nut: [] })
  }
})
