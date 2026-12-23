import { readFileSync } from "node:fs"
import { expect, test } from "@playwright/test"

type M = Record<string, string> & { gia?: number; anh?: 1; chuDe: string[] }
const ds: M[] = JSON.parse(readFileSync("src/365/y-tuong.json", "utf8"))
const so = (n: number) => n.toLocaleString("vi-VN")

test("danh sách ý tưởng: đủ link, nhãn đúng nguồn, mã mở có giấy phép và commit", () => {
  expect(new Set(ds.map((m) => m.id)).size).toBe(ds.length)
  for (const m of ds) {
    expect(m.demo, m.id).toMatch(/^https?:\/\//)
    expect(m.gt, m.id).toMatch(/^https:\/\//)
    expect(m.chuDe.length, m.id).toBeGreaterThan(0)
    if (m.kho === "mo") {
      expect(m.gp, m.id).toMatch(/^(MIT|Apache-2\.0)$/)
      expect(m.commit, m.id).toMatch(/^[0-9a-f]{40}$/)
      expect(m.bq, m.id).toBeTruthy()
    } else {
      expect(["sapo", "haravan"], m.id).toContain(m.kho)
      expect(m.gp ?? m.commit ?? m.dung, m.id).toBeUndefined()
    }
  }
  expect(ds.filter((m) => m.dung).length).toBeLessThanOrEqual(15)
})

test("mục Ý tưởng: chỉ tải khi mở, lọc nhãn và chủ đề, tìm không dấu, sang trang", async ({
  page,
}) => {
  const tai: string[] = []
  page.on("request", (r) => tai.push(r.url()))
  // Bản trên CI không có ảnh, nên cả hai nơi đều thử với ảnh giả.
  await page.route("**/anh-y-tuong/*", (r) =>
    r.fulfill({ contentType: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg"/>' }),
  )
  await page.goto("/")
  await expect(page.locator("article").first()).toBeVisible()
  expect(tai.filter((u) => /YTuong|anh-y-tuong/.test(u))).toEqual([])
  await page.getByRole("button", { name: /^Ý tưởng/ }).click()
  await expect(page).toHaveURL(/muc=y-tuong/)
  const the = page.locator("[data-y-tuong]")
  const dem = page.locator(".dauYTuong [role=status]")
  await expect(the).toHaveCount(24)
  await expect(dem).toHaveText(`1 đến 24 trong ${so(ds.length)} mẫu`)

  await page.getByRole("button", { name: /^Lấy code được/ }).click()
  const mo = ds.filter((m) => m.kho === "mo")
  await expect(dem).toContainText(`trong ${so(mo.length)} mẫu`)
  await expect(the.filter({ hasText: "Chỉ xem ý tưởng" })).toHaveCount(0)
  await page.getByRole("button", { name: /^Sau/ }).click()
  await expect(dem).toHaveText(`25 đến 48 trong ${so(mo.length)} mẫu`)
  await page.getByLabel("Nguồn").selectOption("sapo")
  await expect(dem).toHaveText("Không có mẫu nào khớp")
  await page.getByRole("button", { name: "Xóa lọc" }).click()

  await page.getByLabel("Tìm ý tưởng").fill("noi that")
  await page.getByLabel("Chủ đề").selectOption("Nội thất")
  await expect(the.first()).toContainText("Nội thất")
  await page.getByLabel("Tìm ý tưởng").fill("")
  await page.getByLabel("Chủ đề").selectOption("Trang quản trị")
  for (const [ten, so] of [
    ["CoreUI", 5],
    ["Filament", 6],
    ["React Admin", 4],
    ["Refine", 3],
  ] as const) {
    await page.getByLabel("Tìm ý tưởng").fill(`${ten}:`)
    await expect(the.filter({ hasText: `${ten}:` }), ten).toHaveCount(so)
  }
  await page.getByRole("button", { name: /^Hệ thống nội bộ/ }).click()
  await expect(page).not.toHaveURL(/muc=/)
  await expect(page.locator("[data-piece]").first()).toBeVisible()
})

test("mục Ý tưởng: máy không có ảnh thì hiện link, không vỡ khung", async ({ page }) => {
  await page.route("**/anh-y-tuong/*", (r) => r.fulfill({ status: 404 }))
  for (const width of [1920, 1366, 768, 390]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto("/?muc=y-tuong")
    const o = page.locator("[data-y-tuong] .anhYTuong").first()
    await expect(o).toContainText("Chưa có ảnh trên máy này")
    await expect(o).toHaveAttribute("href", /^https?:/)
    expect((await o.boundingBox())!.height).toBe(260)
    const loi = await page.evaluate(() => [
      document.documentElement.scrollWidth - innerWidth,
      ...[...document.querySelectorAll<HTMLElement>(".yTuong :is(button, a, select)")]
        .filter((e) => e.getBoundingClientRect().height < 44)
        .map((e) => e.textContent),
    ])
    expect(loi, String(width)).toEqual([0])
  }
})
