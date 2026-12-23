import { test, expect, type Locator, type Page } from "@playwright/test"

/* Đầu trang kho mẫu và 20 mẫu cả trang. Mẫu web chạy cùng một kịch bản trên bản React và bản HTML. */
test.describe.configure({ timeout: 60000 })
const loi: string[] = []
test.beforeEach(({ page }) => {
  loi.length = 0
  page.on("console", (m) => m.type() === "error" && loi.push(m.text()))
  page.on("pageerror", (e) => loi.push(e.message))
  page.on("request", (r) => {
    if (/^http/.test(r.url()) && !r.url().startsWith("http://127.0.0.1")) loi.push(r.url())
  })
})
test.afterEach(() => expect(loi).toEqual([]))

const the = (page: Page) => page.locator("article[data-piece]")
const mo = async (page: Page, tep: string) => {
  await page.goto("/?piece=365-" + tep)
  const k = page.locator("dialog[open] .actual [class^=t365-]")
  await expect(k).toBeVisible({ timeout: 20000 })
  return k
}
const web = (ten: string, tep: string, viec: (k: Locator, page: Page) => Promise<void>) => {
  test(ten + ", React", async ({ page }) => viec(await mo(page, tep), page))
  test(ten + ", HTML", async ({ page }) => {
    await page.goto("/web/" + tep + ".html")
    await viec(page.locator("[class^=t365-]"), page)
  })
}

test("kho mẫu: hai nút lối vào lọc mẫu 365, mẫu 365 đứng đầu, thứ tự giữ nguyên khi tải lại", async ({
  page,
}) => {
  const ds = () => the(page).evaluateAll((e) => e.map((x) => x.getAttribute("data-piece")))
  await page.goto("/")
  await expect(the(page).first()).toContainText("365")
  const lan1 = await ds()
  await page.reload()
  await expect(the(page).first()).toBeVisible()
  expect(await ds()).toEqual(lan1)
  const vao = page.locator(".loiVao")
  await vao.getByRole("button", { name: /Web bán hàng/ }).click()
  await expect(page).toHaveURL(/nguon=365.*dungCho=web/)
  const soWeb = await the(page).count()
  await expect(the(page).filter({ hasText: "Trang giỏ hàng" })).toHaveCount(1)
  await expect(the(page).filter({ hasText: "Trang tổng quan" })).toHaveCount(0)
  await vao.getByRole("button", { name: /Hệ thống nội bộ/ }).click()
  await expect(the(page).filter({ hasText: "Trang tổng quan" })).toHaveCount(1)
  expect(await the(page).count()).not.toBe(soWeb)
})

test("kho mẫu ở 390px: bộ lọc gom vào một nút, mẫu đầu tiên trong màn hình đầu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 1001 })
  await page.goto("/")
  await expect(the(page).first()).toBeVisible()
  expect((await the(page).first().boundingBox())!.y).toBeLessThan(844)
  const nut = page.getByRole("button", { name: /^Bộ lọc/ })
  await expect(page.locator("#bo-loc")).toBeHidden()
  await nut.press("Enter")
  await expect(nut).toHaveAttribute("aria-expanded", "true")
  await expect(page.locator("#bo-loc")).toBeVisible()
})

test("tab mã: giấy phép thu gọn, chép và tải về vẫn có dòng bản quyền", async ({ page }) => {
  await mo(page, "trang-gio-hang")
  const hop = page.locator("dialog[open]")
  await hop.getByRole("button", { name: "React" }).click()
  const phep = hop.locator("details.giayPhep")
  await expect(phep).not.toHaveAttribute("open")
  await expect(hop.locator("pre").last()).not.toContainText("Webkul")
  await hop.getByRole("button", { name: "Sao chép", exact: true }).click()
  await expect(hop.getByRole("button", { name: "Đã chép", exact: true })).toBeVisible()
  const chep = await page.evaluate(() => navigator.clipboard.readText())
  expect(chep).toContain("Copyright 2010-2025, Webkul Software")
  const [tep] = await Promise.all([
    page.waitForEvent("download"),
    hop.getByRole("button", { name: "Tải về" }).click(),
  ])
  const { readFileSync } = await import("node:fs")
  expect(readFileSync(await tep.path(), "utf8")).toContain("Webkul Software")
  await phep.locator("summary").click()
  await expect(phep).toContainText("Webkul Software")
})

test("ô xem trước ghi Đang tải trong lúc chờ; mẫu tham chiếu có tên tiếng Việt đứng trước", async ({
  page,
}) => {
  let tha = () => {}
  const cho = new Promise<void>((r) => (tha = r))
  await page.route("**/assets/TrangChu-*.js", async (r) => (await cho, r.continue()))
  await page.goto("/?nguon=365&dungCho=web")
  const o = page.locator('[data-piece="TrangChu"]')
  await o.scrollIntoViewIfNeeded()
  await expect(o.getByText("Đang tải")).toBeVisible()
  tha()
  await expect(o.getByText("Đang tải")).toHaveCount(0)
  await page.goto("/?nguon=hyperui")
  await page.locator(".search input").fill("pricing")
  const ten = page.locator("[data-nguon] .title").first()
  await expect(ten.locator("small")).toContainText(/pricing/i)
  await expect(ten).toContainText(/giá/i)
})

for (const [ten, tep, nut, mot, het] of [
  ["Trang chủ: lọc sản phẩm theo việc", "trang-chu", "Lắp camera", ".sp", 4],
  ["Chi nhánh: lọc theo vùng", "chi-nhanh", "Miền Bắc", "section > ul > li", 4],
] as const)
  web(ten, tep, async (k) => {
    const muc = k.locator(mot.replace(".sp", "article")).filter({ visible: true })
    await expect(muc).toHaveCount(het)
    await k.getByRole("button", { name: nut }).press("Enter")
    await expect(muc).toHaveCount(1)
    await expect(k.getByRole("button", { name: nut })).toHaveAttribute("aria-pressed", "true")
    await k.getByRole("button", { name: "Tất cả" }).click()
    await expect(muc).toHaveCount(het)
  })

web("Trang danh mục: lọc hãng, giá, sắp xếp, hết món, bỏ lọc", "trang-danh-muc", async (k) => {
  const sp = k.locator("article").filter({ visible: true })
  const dem = k.getByRole("status")
  await k.getByLabel("X-Light").check()
  await expect(dem).toHaveText("4 sản phẩm")
  await k.getByLabel("Sắp xếp").selectOption("tang")
  await expect(sp.first()).toContainText("3.600.000 đ")
  await k.getByLabel("Sắp xếp").selectOption("giam")
  await expect(sp.first()).toContainText("11.000.000 đ")
  await k.getByLabel("X-Light").uncheck()
  await k.getByLabel("70mai").check()
  await k.getByLabel("Trên 10 triệu").check()
  await expect(k.getByText("Không có món nào khớp")).toBeVisible()
  await k.getByRole("button", { name: "Bỏ lọc" }).last().click()
  await expect(sp).toHaveCount(8)
  await expect(k.getByLabel("Mọi giá")).toBeChecked()
})

web("Trang sản phẩm: đổi ảnh, phân loại, không có form", "trang-san-pham", async (k) => {
  await k.getByRole("button", { name: /^Ảnh 2/ }).click()
  await expect(k.getByAltText("Xe trong xưởng lắp đặt")).toBeVisible()
  await k.getByRole("button", { name: "Hai cặp" }).click()
  await expect(k.getByRole("status")).toHaveText("21.000.000 đ")
  await k.getByRole("button", { name: "Theo xe" }).click()
  await expect(k.getByRole("status")).toHaveText("Liên hệ")
  await expect(k.locator("form, input, textarea")).toHaveCount(0)
})

web("Giỏ hàng: số lượng, bỏ, hoàn tác, giỏ trống", "trang-gio-hang", async (k) => {
  const tong = k.locator("aside dd").first()
  await expect(tong).toHaveText("19.580.000 đ")
  await expect(k.getByText("Giỏ hàng đang trống")).toBeHidden()
  await k.getByRole("button", { name: "Bớt một" }).last().click()
  await expect(tong).toHaveText("15.290.000 đ")
  await expect(k.getByRole("button", { name: "Bớt một" }).last()).toBeDisabled()
  await k.getByRole("button", { name: /^Bỏ Bi LED/ }).click()
  await expect(k.getByRole("status")).toBeFocused()
  await expect(tong).toHaveText("4.290.000 đ")
  await k.getByRole("button", { name: "Hoàn tác" }).click()
  await expect(k.locator("ul li").first()).toContainText("Bi LED")
  await expect(tong).toHaveText("15.290.000 đ")
  await k.getByRole("button", { name: /^Bỏ / }).first().click()
  await k.getByRole("button", { name: /^Bỏ / }).first().click()
  await expect(k.getByText("Giỏ hàng đang trống")).toBeVisible()
  await expect(k.locator("aside")).toBeHidden()
})

web("Tìm kiếm: không dấu, gợi ý, không thấy", "trang-tim-kiem", async (k) => {
  const dem = k.getByText(/\d sản phẩm, \d bài viết/)
  await k.getByRole("searchbox").fill("den gam")
  await expect(dem).toHaveText("1 sản phẩm, 0 bài viết")
  await k.getByRole("button", { name: "bi led" }).click()
  await expect(dem).toHaveText("2 sản phẩm, 0 bài viết")
  await k.getByRole("searchbox").fill("lốp dự phòng")
  await expect(k.getByText("Chưa thấy kết quả")).toBeVisible()
  await expect(k.getByRole("link", { name: "Nhắn Zalo" })).toBeVisible()
})

web("Trước và sau: kéo bằng phím", "truoc-sau", async (k) => {
  const o = k.getByRole("slider", { name: /Nhìn gần kính sườn/ })
  await o.press("ArrowRight")
  await expect(o).toHaveAttribute("aria-valuetext", "Trước 51%")
  expect(await o.evaluate((e) => e.closest("figure")!.style.getPropertyValue("--x"))).toBe("51%")
})

web("Video: chưa bấm thì chưa tải, bấm danh sách thì phát", "video-xuong", async (k) => {
  await expect(k.locator("video")).toHaveCount(0)
  await k.getByRole("button", { name: /^Video mẫu 2/ }).click()
  const v = k.locator("video")
  await expect(v).toHaveAttribute("aria-label", /Video mẫu 2/)
  await expect.poll(() => v.evaluate((e) => (e as HTMLVideoElement).videoWidth)).toBeGreaterThan(0)
})

web("Chọn dòng xe: ô sau mở theo ô trước", "chon-dong-xe", async (k) => {
  await expect(k.getByLabel("Dòng xe")).toBeDisabled()
  await k.getByLabel("Hãng xe").selectOption("Mazda")
  await k.getByLabel("Dòng xe").selectOption("CX-5")
  await k.getByLabel("Năm sản xuất").selectOption("2025")
  await k.getByRole("button", { name: "Xem món hợp xe" }).click()
  await expect(k.getByRole("status")).toHaveText("Đang xem món cho Mazda CX-5 2025")
  await k.getByLabel("Hãng xe").selectOption("Toyota")
  await expect(k.getByLabel("Dòng xe")).toHaveValue("")
  await expect(k.getByLabel("Năm sản xuất")).toBeDisabled()
})

test("nội bộ: danh sách tìm, lọc, chọn nhiều, sang trang", async ({ page }) => {
  const k = await mo(page, "trang-danh-sach")
  const dong = k.locator("tbody tr")
  await expect(dong).toHaveCount(8)
  await k.getByRole("button", { name: "Trang sau" }).click()
  await expect(k.getByRole("status")).toHaveText("9 đến 16 trong 23 phiếu")
  await k.getByRole("searchbox").fill("phu gam 103")
  await expect(k.getByRole("status")).toHaveText("1 đến 3 trong 3 phiếu")
  await k.getByLabel("Chọn cả trang").check()
  await expect(k.getByText("Đã chọn 3 phiếu")).toBeVisible()
  await k.getByRole("button", { name: "Xuất Excel" }).click()
  await expect(k.getByRole("status")).toHaveText("Đã xuất 3 phiếu")
  await k.getByRole("searchbox").fill("không có")
  await expect(k.getByText("Không có phiếu nào khớp")).toBeVisible()
  await k.getByRole("button", { name: "Bỏ lọc" }).last().click()
  await expect(dong).toHaveCount(8)
})

test("nội bộ: duyệt phiếu ghi vào lịch sử, tổng quan đổi sang bảng, trang lỗi", async ({
  page,
}) => {
  let k = await mo(page, "chi-tiet-phieu")
  await k.getByRole("button", { name: "Duyệt phiếu" }).click()
  await expect(k.getByRole("status")).toContainText("Phiếu đã duyệt")
  await expect(k.locator("ol li").first()).toContainText("Bạn duyệt phiếu")
  await k.getByLabel("Ghi chú").fill("Khách đến 15:00")
  await k.getByRole("button", { name: "Ghi", exact: true }).click()
  await expect(k.locator("ol li").first()).toContainText("Khách đến 15:00")
  k = await mo(page, "trang-tong-quan")
  await k.getByRole("button", { name: "Xem bảng" }).click()
  await expect(k.getByRole("row", { name: "T7 24" })).toBeVisible()
  k = await mo(page, "trang-trong-loi")
  await k.getByRole("button", { name: "500" }).click()
  await expect(k.getByRole("heading")).toHaveText("Hệ thống đang lỗi")
})

test("nội bộ: form ba bước báo lỗi, quay lại còn chữ, lưu", async ({ page }) => {
  const k = await mo(page, "form-nhieu-buoc")
  const tiep = k.getByRole("button", { name: "Tiếp theo" })
  await tiep.click()
  await expect(k.getByLabel("Tên khách")).toBeFocused()
  await expect(k.getByLabel("Tên khách")).toHaveAccessibleDescription("Nhập tên khách")
  await k.getByLabel("Tên khách").fill("Khách mẫu")
  await k.getByLabel("Số điện thoại").fill("0900 000 000")
  await k.getByLabel("Dòng xe và năm").fill("Xe ví dụ 2025")
  await tiep.click()
  await expect(k.getByRole("heading", { name: "Việc cần làm" })).toBeFocused()
  await k.getByLabel("Việc", { exact: true }).selectOption({ index: 1 })
  await k.getByLabel("Ngày hẹn").fill("2026-12-28")
  await k.getByRole("button", { name: "Quay lại" }).click()
  await expect(k.getByLabel("Tên khách")).toHaveValue("Khách mẫu")
  await tiep.click()
  await tiep.click()
  await expect(k.locator("dl")).toContainText("28/12/2026")
  await k.getByRole("button", { name: "Lưu phiếu" }).click()
  await expect(k.getByRole("status")).toContainText("Đã tạo phiếu")
})

test("nội bộ: cài đặt chỉ lưu khi có đổi, đăng nhập báo ô thiếu", async ({ page }) => {
  let k = await mo(page, "trang-cai-dat")
  const luu = k.getByRole("button", { name: "Lưu", exact: true })
  await expect(luu).toBeDisabled()
  await k.getByRole("button", { name: "Thông báo" }).click()
  await k.getByRole("switch", { name: /Tóm tắt cuối ngày/ }).click()
  await luu.click()
  await expect(k.getByRole("status")).toHaveText("Đã lưu")
  k = await mo(page, "trang-dang-nhap")
  await k.getByLabel("Tên đăng nhập").fill("mau")
  await k.getByRole("button", { name: "Đăng nhập", exact: true }).click()
  await expect(k.getByLabel("Mật khẩu", { exact: true })).toBeFocused()
  await k.getByLabel("Mật khẩu", { exact: true }).fill("chi-la-mau")
  await k.getByRole("button", { name: "Hiện mật khẩu" }).click()
  await expect(k.getByLabel("Mật khẩu", { exact: true })).toHaveAttribute("type", "text")
  await k.getByRole("button", { name: "Đăng nhập", exact: true }).click()
  await expect(k.getByRole("status")).toContainText("Đã đăng nhập")
})
