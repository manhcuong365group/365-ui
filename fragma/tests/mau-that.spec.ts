import { readFileSync } from "node:fs"
import { expect, test, type Page } from "@playwright/test"

type M = { nghiepVu: string[]; duAn: string[]; thietBi: string[]; taiSuDung: boolean }
const DL = JSON.parse(readFileSync("../nguon-ui/mau-that.json", "utf8"))
const mau: M[] = DL.mau
const m = {
  id: "thu",
  ten: "Phiếu thử",
  sanPham: "365",
  duAn: ["cua-hang"],
  loaiTrang: "Phiếu nhập",
  nghiepVu: ["tiep-nhan-xe"],
  chucNang: "c",
  thietBi: ["mobile"],
  mucTieu: "m",
  lyDoHop: "l",
  canTranh: "t",
  url: "",
  ngayKiem: "2026-12-31",
  giayPhep: "g",
  taiSuDung: true,
  anh: ["365/a.webp"],
  loi: [{ cau: "duyệt lên", ngay: "2026-12-30", nguon: "thử" }],
}
const SO = {
  daDuyet: [m],
  tuChoi: [{ ...m, ten: "Phiếu dài", loi: [{ ...m.loi[0], cau: "vẫn dài" }], khongLap: "Đo chiều dài" }],
  chuaDuBangChung: [{ id: "c", ten: "Trang chờ", duAn: ["cua-hang"], url: "", vi: "Thiếu lời", anh: [] }],
}
// CI không có dữ liệu nội bộ, nên cả hai nơi đều thử với sổ và ảnh giả.
async function gia(page: Page, co: boolean) {
  await page.route("**/kho-mau-ui/**", (r) =>
    !co
      ? r.fulfill({ status: 404 })
      : r.request().url().endsWith(".json")
        ? r.fulfill({ json: SO })
        : r.fulfill({ contentType: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg"/>' }),
  )
}

test("mẫu thật: chỉ tải khi mở, tìm theo việc, lọc, hồ sơ dự án, sổ duyệt", async ({ page }) => {
  const tai: string[] = []
  page.on("request", (r) => tai.push(r.url()))
  await gia(page, true)
  await page.goto("/")
  await expect(page.locator("article").first()).toBeVisible()
  expect(tai.filter((u) => /MauThat|kho-mau-ui/.test(u))).toEqual([])
  await page.getByRole("button", { name: /^Mẫu thật/ }).click()
  await expect(page).toHaveURL(/muc=mau-that/)
  const the = page.locator("[data-mau]")
  const dem = page.locator(".mauThat [role=status]")
  const xoa = page.getByRole("button", { name: "Xóa lọc" })
  await expect(the).toHaveCount(mau.length)

  await page.getByLabel("Tìm theo việc").fill("tra số seri")
  await expect(the).toHaveCount(mau.filter((x) => x.nghiepVu.includes("seri")).length)
  await expect(the.first()).toContainText("seri")
  await page.getByLabel("Tìm theo việc").fill("nấu phở")
  await expect(dem).toHaveText("Không có mẫu nào hợp")
  await xoa.click()

  await page.getByLabel("Thiết bị").selectOption("Điện thoại")
  await page.getByLabel("Tái sử dụng").selectOption("Dùng lại mã được")
  await expect(the).toHaveCount(mau.filter((x) => x.taiSuDung && x.thietBi.includes("mobile")).length)
  await xoa.click()

  await page.getByRole("button", { name: /^App và dashboard/ }).click()
  await expect(the).toHaveCount(DL.app.length)
  await expect(page.locator(".anhMau")).toHaveCount(0)
  await page.getByLabel("Tìm theo việc").fill("tổng quan cửa hàng sửa xe")
  await expect(the.first()).toContainText("sửa xe")
  await xoa.click()
  await page.getByLabel("Loại trang").selectOption("Khung quản trị")
  await expect(the).toHaveCount(1)
  await xoa.click()

  await page.getByRole("button", { name: /^Hồ sơ dự án/ }).click()
  await page.getByRole("button", { name: "Xem mẫu của Kho", exact: true }).click()
  await expect(the).toHaveCount(mau.filter((x) => x.duAn.includes("kho")).length)
  await expect(page.locator(".chiLink")).toContainText("Odoo")
  await xoa.click()

  await page.getByRole("button", { name: /^Luồng/ }).click()
  await expect(page.locator("[data-luong]")).toHaveCount(DL.luong.length)
  await page.getByRole("button", { name: /^Đã duyệt/ }).click()
  await expect(the).toHaveCount(1)
  await expect(the).toContainText("duyệt lên")
  await expect(page.locator(".chuaDu")).toContainText("Thiếu lời")
  await page.getByRole("button", { name: /^Bị từ chối/ }).click()
  await expect(page.locator("[data-tu-choi]")).toContainText("Đo chiều dài")
  await page.getByRole("button", { name: /^Ý tưởng/ }).click()
  await expect(page).toHaveURL(/muc=y-tuong/)
})

test("mẫu thật: máy không có sổ và ảnh thì nói rõ, không vỡ khung", async ({ page }) => {
  await gia(page, false)
  for (const width of [1920, 768, 390]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto("/?muc=mau-that")
    await expect(page.locator(".trongAnh").first()).toHaveText("Chưa có ảnh trên máy này")
    for (const phan of ["Màn thật", "App và dashboard", "Hồ sơ dự án", "Luồng", "Đã duyệt", "Bị từ chối"]) {
      await page.getByRole("button", { name: new RegExp("^" + phan) }).click()
      const loi = await page.evaluate(() => [
        document.documentElement.scrollWidth - innerWidth,
        ...[...document.querySelectorAll<HTMLElement>(".mauThat :is(button, a, select)")]
          .filter((e) => e.getBoundingClientRect().height < 44)
          .map((e) => e.textContent),
      ])
      expect(loi, width + " " + phan).toEqual([0])
    }
    await expect(page.locator(".mauThat [role=status]")).toHaveText("Máy này không có sổ duyệt")
  }
})
