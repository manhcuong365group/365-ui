import { test, expect, type Page } from "@playwright/test"
import { existsSync, readFileSync } from "node:fs"
import { MAU } from "../../library/catalog.mjs"

const doc = (f: string) => JSON.parse(readFileSync(f, "utf8"))
const goc: { id: string }[] = doc("src/registry.json")
const moi: {
  id: string
  name: string
  slug?: string
  dungCho: string
  thay?: string[]
  lo?: number
  trang?: boolean
}[] = doc("src/365/moi.json")
const daThay = moi.flatMap((m) => m.thay ?? [])
const cu = MAU.filter((m) => !daThay.includes(m.id))
const duong = (m: { id: string; slug?: string }) =>
  m.slug ?? "365-" + m.id.replace(/\B[A-Z]/g, "-$&").toLowerCase()

const o = (page: Page) => page.locator(".search input")
const the = (page: Page) => page.locator("article[data-piece]")
const chep = (page: Page) => page.evaluate(() => navigator.clipboard.readText())

test.describe.configure({ timeout: 90000 })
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
    for (const url of ["/", "/?nguon=365", "/?part=content", "/about/"]) {
      await page.goto(url)
      await expect(page.locator("h1").first()).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    }
  }
  await page.goto("/")
  await expect(page.locator("html")).toHaveAttribute("lang", "vi")
  await expect(the(page)).toHaveCount(goc.length + cu.length + moi.length)
})

test("tìm không dấu và lọc nguồn, nơi dùng", async ({ page }) => {
  await page.goto("/")
  await o(page).fill("bang the crm")
  await expect(page.locator('[data-piece="BangTheCrm"]')).toBeVisible()
  await o(page).fill("iris compare")
  await expect(page.locator('[data-piece="IrisCompare"]')).toBeVisible()
  await o(page).fill("")
  const nguon = page.locator(".nguon365")
  await nguon.getByRole("button", { name: /^Fragma/ }).click()
  await expect(the(page)).toHaveCount(goc.length)
  await nguon.getByRole("button", { name: /^365\s*\d+$/ }).click()
  await expect(the(page)).toHaveCount(cu.length + moi.length)
  const dung = page.locator(".dungCho365")
  await dung.getByRole("button", { name: "Web bán hàng" }).click()
  await expect(the(page)).toHaveCount(
    cu.filter((m) => m.phamVi === "web").length + moi.filter((m) => m.dungCho === "web").length,
  )
})

const mucLuc: { nguon: string; file: string; ten: string }[] = doc("../nguon-ui/muc-luc.json")
const BO_MO = {
  Flowbite: "flowbite",
  HyperUI: "hyperui",
  daisyUI: "daisyui",
  "shadcn/ui": "shadcn-ui",
  Tabler: "tabler",
  Bootstrap: "bootstrap",
  Radix: "radix",
  "Headless UI": "headlessui",
  "React Spectrum": "react-spectrum",
  "Tailwind CSS": "tailwindcss",
}
test("bộ mở: đúng số mẫu trong mục lục, tìm được, mở được, mẫu 365 đứng trước", async ({
  page,
}) => {
  await page.goto("/")
  await expect(the(page).first()).toContainText("365")
  const nguon = page.locator(".nguon365")
  const dem = page.locator(".nguonDau [role=status]")
  for (const [ten, id] of Object.entries(BO_MO)) {
    const so = mucLuc.filter((m) => m.nguon === id).length
    const nut = nguon.getByRole("button", {
      name: new RegExp("^" + ten + "\\s*" + so + "$"),
    })
    await nut.click()
    await expect(dem).toContainText(so + " mẫu")
    await expect(the(page)).toHaveCount(0)
  }
  await page.goto("/?nguon=flowbite")
  await o(page).fill("hộp thoại")
  await expect(page.locator("[data-nguon]").first()).toContainText("hộp thoại")
  await page.locator("[data-nguon] .title").first().click()
  const hop = page.locator("dialog[open]")
  await expect(hop.locator(".ghiCong")).toContainText("MIT")
  await expect(hop.getByRole("link", { name: "Trang gốc" }).first()).toHaveAttribute(
    "href",
    /^https:/,
  )
  await page.keyboard.press("Escape")
  await expect(hop).toHaveCount(0)
  await expect(page.locator("[data-nguon] .title").first()).toBeFocused()
})

// Cần ~/nguon-ui (node nguon-ui/tai.mjs) và Tailwind trên máy, CI không có.
test("bộ mở: dựng xem thử trong khung kín, chép mã kèm ghi công", async ({ page }) => {
  test.skip(
    !existsSync((process.env.RA ?? "dist") + "/nguon/flowbite.css"),
    "chưa tải nguồn về máy",
  )
  await page.goto("/?nguon=flowbite&mau=flowbite/assets/agentic/modal/popup.html")
  const hop = page.locator("dialog[open]")
  await expect(hop.locator("iframe")).toHaveAttribute("sandbox", "allow-scripts")
  const khung = hop.frameLocator("iframe")
  // Playwright tính sai toạ độ trong khung thu nhỏ nên gửi thẳng sự kiện bấm.
  // Nút hiện trước khi script trong khung chạy xong, bấm sớm thì không có gì xảy ra.
  await expect
    .poll(() => khung.locator("html").evaluate(() => document.readyState))
    .toBe("complete")
  await khung.getByRole("button", { name: "Toggle modal" }).dispatchEvent("click")
  await expect(khung.getByText("Are you sure")).toBeVisible()
  await khung.getByRole("button", { name: "No, cancel" }).dispatchEvent("click")
  await expect(khung.getByText("Are you sure")).toBeHidden()
  await hop.getByRole("button", { name: "Mã nguồn" }).click()
  await hop.getByRole("button", { name: "Sao chép" }).click()
  await expect(hop.getByRole("button", { name: "Sao chép" })).toBeEnabled()
  expect(await chep(page)).toContain("Copyright (c) 2023 Bergside Inc.")
  await page.goto("/?nguon=tailwindcss")
  await expect(page.locator(".nguonDau")).toContainText("chưa có mẫu xem thử được")
})

test("bộ mở: mẫu React và Tabler chạy thật, trang chính không tải thư viện của chúng", async ({
  page,
}) => {
  test.skip(!existsSync("public/nguon/r/radix.js"), "máy chưa dựng phần xem thử")
  const tai: string[] = []
  page.on("request", (r) => tai.push(r.url()))
  await page.goto("/")
  await expect(the(page).first()).toBeVisible()
  expect(tai.filter((u) => u.includes("/nguon/"))).toEqual([])
  for (const [bo, tim, nut, hien] of [
    ["shadcn-ui", "alert dialog basic", "Show Dialog", "[role=alertdialog]"],
    ["headlessui", "listbox", "Wade Cooper", "[role=listbox]"],
    ["tabler", "dropdown (tài liệu)", "Open dropdown", ".dropdown-menu.show"],
  ]) {
    await page.goto("/?nguon=" + bo)
    await page.getByPlaceholder(/Tìm/).fill(tim.replace(/ \(.*/, ""))
    await page.locator("[data-nguon] .title", { hasText: tim }).first().click()
    const khung = page.frameLocator("dialog iframe")
    const n = khung.getByText(nut, { exact: true }).first()
    // Chữ hiện trước khi mã của bộ mở gắn xong, nên bấm lại tới khi mở.
    await expect(async () => {
      for (const e of ["pointerdown", "mousedown", "pointerup", "mouseup", "click"])
        await n.dispatchEvent(e, { button: 0, pointerType: "mouse" })
      await expect(khung.locator(hien).first()).toBeVisible({ timeout: 2000 })
    }).toPass({ timeout: 15000 })
  }
  expect(tai.filter((u) => /^http/.test(u) && !u.startsWith("http://127.0.0.1"))).toEqual([])
})

test("mọi mẫu 365 trong khung đều hiện nội dung", async ({ page }) => {
  await page.goto("/")
  for (const m of cu) {
    await page.goto("about:blank")
    await page.goto("/xem365.html#" + m.id + "/" + (m.phamVi === "web" ? "auto365" : "kho"))
    await expect
      .poll(
        () =>
          page.evaluate(
            () =>
              document.body.innerText.trim().length + document.querySelectorAll("button").length,
          ),
        { message: m.id },
      )
      .toBeGreaterThan(0)
  }
})

test("chép mã mẫu 365, mẫu dựng từ Fragma và mẫu Fragma", async ({ page }) => {
  await page.goto("/?piece=365-tab")
  const hop = page.locator("dialog[open]")
  for (const [tab, chu] of [
    ["React", "export function HangTab"],
    ["Prompt AI", "Hỗ trợ cảm ứng, bàn phím"],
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
  expect(ma).toContain("mẫu pricing/2")
  expect(ma).toContain("Copyright (c) Mark Mead")

  await page.goto("/?piece=iris-compare")
  await hop.getByRole("button", { name: "React" }).click()
  await hop.getByRole("button", { name: "Sao chép", exact: true }).click()
  expect(await chep(page)).toContain("mẫu IrisCompare")
})

async function mo(page: Page, slug: string) {
  await page.goto("/?piece=" + slug)
  const khung = page.locator("dialog[open] .actual")
  // Máy bận thì mã mẫu tải lâu hơn 5 giây mặc định.
  await expect(khung.locator("[class^=t365-]")).toBeVisible({ timeout: 20000 })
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
  await k.getByRole("button", { name: "Mercedes GLE 450" }).click()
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
  await k.getByRole("button", { name: "Minicar" }).click()
  await expect(k.locator(".gia").first()).toHaveText("5.900.000 đ")
  await k.getByRole("button", { name: "Chọn 3M Ceramic NR" }).click()
  await k.getByRole("button", { name: "Chọn Crystalline Hybrid" }).focus()
  await page.keyboard.press("Enter")
  await expect(k.getByRole("button", { pressed: true })).toHaveCount(2)
  await expect(k.locator("article").getByRole("button", { pressed: true })).toHaveAccessibleName(
    "Chọn Crystalline Hybrid",
  )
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
  await expect(hop).toBeVisible()
  await hop.getByRole("button", { name: "Đóng" }).click()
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

// Chia bốn phần để chạy song song được, và để biết ngay mẫu nào hỏng.
for (const phan of [0, 1, 2, 3])
  test(`Mẫu trong moi.json vừa khung điện thoại, nút đủ 44px (${phan + 1}/4)`, async ({ page }) => {
    const ds = moi.filter((_, i) => i % 4 === phan)
    test.setTimeout(ds.length * 8000)
    await page.setViewportSize({ width: 390, height: 844 })
    for (const m of ds)
      await test.step(m.id, async () => {
        const k = await mo(page, duong(m))
        await page.locator("dialog[open]").getByRole("button", { name: "Mobile" }).click()
        const nho = await k.locator(".stage").evaluate((s) => {
          const g = s.querySelector<HTMLElement>("[class^=t365-]")!
          // Cành hoa mẫu Tết vươn quá mép là chủ ý, khung đã cắt: ẩn hình rồi mới đo chữ và nút.
          if (g.className.startsWith("t365-tet-"))
            for (const h of g.querySelectorAll<HTMLElement>("img, i"))
              if (getComputedStyle(h).position === "absolute") h.style.display = "none"
          const nut = [...g.querySelectorAll<HTMLElement>("button")].filter(
            (b) => b.offsetHeight && b.offsetHeight < 44,
          )
          return {
            tran: g.scrollWidth - g.clientWidth,
            nut: nut.map((b) => b.outerHTML.slice(0, 80)),
          }
        })
        expect(nho, m.id).toEqual({ tran: 0, nut: [] })
      })
  })

const chonTT = (page: Page, ten: string) =>
  page
    .locator("dialog[open]")
    .getByRole("combobox", { name: "Trạng thái", exact: true })
    .selectOption({ label: ten })

test("lọc riêng lô làm mới, ô nhỏ không cắt ngang", async ({ page }) => {
  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: 850 })
    await page.goto("/?nguon=365-moi")
    await expect(the(page)).toHaveCount(moi.filter((m) => m.lo).length)
    // Mẫu cả trang ở lưới là bản thu nhỏ, cắt phần dưới là chủ ý.
    for (const c of await the(page).all()) {
      const id = await c.getAttribute("data-piece")
      if (moi.some((m) => m.id === id && m.trang)) continue
      await c.scrollIntoViewIfNeeded()
      const g = c.locator("[class^=t365-]")
      await expect(g).toBeVisible()
      const tran = await g.evaluate((e) => [
        e.scrollWidth - e.clientWidth,
        e.scrollHeight - e.clientHeight,
      ])
      expect(Math.max(...tran), (await c.getAttribute("data-piece"))!).toBeLessThanOrEqual(1)
    }
  }
})

test("Nút bấm: duyệt phiếu hiện đang chạy rồi xong", async ({ page }) => {
  const k = await mo(page, "365-nut")
  await k.getByRole("button", { name: "Duyệt phiếu" }).press("Enter")
  await expect(k.getByRole("button", { name: "Đang duyệt" })).toBeFocused()
  await expect(k.getByRole("status")).toHaveText("Đã duyệt")
})

test("Form phiếu: báo lỗi đúng ô, tính tiền, lưu, lưu hỏng, khoá", async ({ page }) => {
  const k = await mo(page, "365-o-nhap")
  await k.getByLabel("Ngày nhập").fill("31/02/2026")
  await k.getByRole("button", { name: "Lưu phiếu" }).click()
  const ncc = k.getByLabel("Nhà cung cấp")
  await expect(ncc).toBeFocused()
  await expect(ncc).toHaveAccessibleDescription("Chọn nhà cung cấp")
  await expect(k.getByLabel("Ngày nhập")).toHaveAttribute("aria-invalid", "true")
  await ncc.selectOption({ index: 1 })
  await k.getByLabel("Ngày nhập").fill("22/12/2026")
  await k.getByLabel("Số lượng").fill("1000")
  await expect(k.getByLabel("Số lượng")).toHaveValue("1.000")
  await expect(k.getByRole("status")).toContainText("1.250.000.000 đ")
  await k.getByRole("button", { name: "Lưu phiếu" }).click()
  await expect(k.getByRole("status")).toContainText("Đã lưu phiếu")
  await chonTT(page, "Lưu bị lỗi")
  await k.getByLabel("Nhà cung cấp").selectOption({ index: 1 })
  await k.getByRole("button", { name: "Lưu phiếu" }).click()
  await expect(k.getByRole("status")).toContainText("Chưa lưu được")
  await expect(k.getByLabel("Nhà cung cấp")).toHaveValue("Vật tư Minh An")
  await chonTT(page, "Đang khoá")
  await expect(k.getByLabel("Số lượng")).toBeDisabled()
})

test("Bảng dữ liệu: tìm, lọc, sắp xếp, sang trang, trống, tải, lỗi", async ({ page }) => {
  const k = await mo(page, "365-bang-du-lieu")
  const dong = k.locator("tbody tr")
  await expect(dong).toHaveCount(5)
  await k.getByRole("button", { name: "Trang sau" }).click()
  await expect(dong).toHaveCount(3)
  await k.getByRole("button", { name: /Số tiền/ }).press("Enter")
  await expect(k.getByRole("columnheader", { name: /Số tiền/ })).toHaveAttribute(
    "aria-sort",
    "descending",
  )
  await k.getByRole("button", { name: "Trang trước" }).click()
  await expect(dong.first()).toContainText("96.200.000")
  await k.getByRole("searchbox").fill("hai dang")
  await expect(dong).toHaveCount(2)
  await k.getByRole("button", { name: /Từ chối/ }).click()
  await expect(k.getByText("Không có phiếu nào khớp")).toBeVisible()
  await k.getByRole("button", { name: "Bỏ lọc" }).click()
  await expect(dong).toHaveCount(5)
  await chonTT(page, "Đang tải")
  await expect(k.locator("table")).toHaveAttribute("aria-busy", "true")
  await chonTT(page, "Lỗi tải")
  await expect(k.getByRole("alert")).toContainText("Không tải được")
  await chonTT(page, "Chưa có dữ liệu")
  await expect(k.getByText("Chưa có phiếu nhập")).toBeVisible()
})

test("Hộp thoại: sửa, giữ Tab, Esc trả tiêu điểm, hỏi lại khi xoá, xoá lỗi", async ({ page }) => {
  const k = await mo(page, "365-hop-thoai")
  const sua = k.getByRole("button", { name: "Sửa PN-1024" })
  await sua.press("Enter")
  const hop = k.getByRole("dialog", { name: "Sửa phiếu PN-1024" })
  await expect(hop.getByLabel("Kho nhận")).toBeFocused()
  await page.keyboard.press("Shift+Tab")
  await expect(hop.getByRole("button", { name: "Đóng" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(hop).toHaveCount(0)
  await expect(sua).toBeFocused()
  await expect(page.locator("dialog[open]")).toBeVisible()
  await sua.click()
  await hop.getByLabel("Kho nhận").selectOption("Kho Đà Nẵng")
  await hop.getByRole("button", { name: "Lưu" }).click()
  await expect(k.getByRole("status")).toHaveText("Đã đổi PN-1024 sang Kho Đà Nẵng")
  await k.getByRole("button", { name: "Xoá PN-1024" }).click()
  const hoi = k.getByRole("alertdialog", { name: "Xoá phiếu PN-1024?" })
  await expect(hoi.getByRole("button", { name: "Giữ lại" })).toBeFocused()
  await hoi.getByRole("button", { name: "Xoá phiếu" }).click()
  await expect(k.locator("article")).toHaveCount(2)
  await expect(k.getByRole("heading", { name: "Phiếu chờ duyệt" })).toBeFocused()
  await chonTT(page, "Xoá bị lỗi")
  await k.getByRole("button", { name: "Xoá PN-1024" }).click()
  await hoi.getByRole("button", { name: "Xoá phiếu" }).click()
  await expect(hoi.getByRole("alert")).toContainText("Chưa làm được")
  await expect(k.locator("article")).toHaveCount(3)
})

test("Web: thẻ sản phẩm, gọi và Zalo theo thương hiệu, gửi báo giá", async ({ page }) => {
  let k = await mo(page, "365-web-the-san-pham")
  await k.getByRole("button", { name: /Thêm Camera/ }).press("Enter")
  await expect(k.getByText("Đã thêm")).toBeVisible()
  await chonTT(page, "Hết hàng, giảm giá, thiếu ảnh")
  await expect(k.getByText("Giảm 20%")).toBeVisible()
  await expect(k.getByText("Chưa có ảnh", { exact: true })).toBeVisible()

  k = await mo(page, "365-web-goi-zalo")
  await page.getByLabel("Màu thương hiệu").selectOption("x-light")
  await expect(k.getByRole("link", { name: "Gọi 1900 9365" })).toHaveAttribute(
    "href",
    "tel:19009365",
  )
  await page.locator("dialog[open]").getByRole("button", { name: "React" }).click()
  await expect(page.locator("dialog[open] pre")).toContainText('dienThoai = "19009365"')

  k = await mo(page, "365-web-bao-gia")
  // Gõ dở chưa báo; rời ô mới báo; sửa đúng hết ngay. Đi bằng bàn phím.
  const sdt = k.getByLabel("Số điện thoại")
  await sdt.pressSequentially("090")
  await expect(sdt).toHaveAttribute("aria-invalid", "false")
  await sdt.press("Tab")
  await expect(sdt).toHaveAccessibleDescription(/Nhập 10 số/)
  await expect(k.getByRole("alert")).toContainText("Nhập 10 số")
  await expect(sdt).toHaveValue("090")
  await k.getByRole("button", { name: "Nhận báo giá" }).click()
  await expect(k.getByLabel("Họ tên")).toBeFocused()
  await sdt.fill("0900000000")
  await expect(sdt).toHaveAttribute("aria-invalid", "false")
  await expect(sdt).toHaveAccessibleDescription("")
  await sdt.fill("")
  await k.getByRole("button", { name: "Nhận báo giá" }).click()
  await expect(k.getByLabel("Họ tên")).toBeFocused()
  await k.getByLabel("Họ tên").fill("Khách mẫu")
  await k.getByLabel("Số điện thoại").fill("+84 900 000 000")
  await k.getByRole("button", { name: "Nhận báo giá" }).click()
  await expect(k.getByRole("status")).toContainText("0900 000 000")
  await chonTT(page, "Gửi bị lỗi")
  await k.getByLabel("Họ tên").fill("Khách mẫu")
  await k.getByLabel("Số điện thoại").fill("0900000000")
  await k.getByRole("button", { name: "Nhận báo giá" }).click()
  await expect(k.getByRole("alert")).toContainText("Chưa gửi được")
  await expect(k.getByLabel("Họ tên")).toHaveValue("Khách mẫu")
})

test("từ điển: tìm bằng tên hay gọi ra tên chuẩn và mẫu 365", async ({ page }) => {
  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: 850 })
    await page.goto("/")
    const tim = page.getByPlaceholder("Tìm mẫu giao diện")
    for (const [cau, en, mau] of [
      ["nút gọi", "Call button", "GoiZalo"],
      ["bang truot tu duoi len", "Bottom sheet", "NganKeo"],
    ]) {
      await tim.fill(cau)
      await expect(page.locator(".tenGoi article").first()).toContainText(en)
      await expect(the(page).first()).toHaveAttribute("data-piece", mau)
    }
    await page.getByRole("button", { name: "Chép tên Bottom sheet" }).click()
    expect(await chep(page)).toBe("Bottom sheet")
    await page.getByRole("button", { name: "Tên gọi", exact: true }).click()
    const hop = page.getByRole("dialog", {
      name: "Tên gọi các phần giao diện",
    })
    await page.keyboard.type("nut ba cham")
    await expect(hop.getByRole("listitem")).toHaveCount(1)
    await page.keyboard.press("Tab")
    await page.keyboard.press("Enter")
    await expect(hop).toBeHidden()
    await expect(tim).toHaveValue("Menu ba chấm")
    await expect(the(page).first()).toHaveAttribute("data-piece", "MenuDong")
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0)
  }
})

test("bộ Tết: đứng đầu lưới, chủ đề Tết trước Giáng sinh, đang xem Fragma vẫn mở được", async ({
  page,
}) => {
  const tet = moi.filter((m) => m.themes?.includes("tet"))
  expect(tet).toHaveLength(24)
  await page.goto("/")
  for (const i of [0, 23]) await expect(the(page).nth(i)).toHaveAttribute("data-piece", tet[i].id)
  await page.goto("/?nguon=fragma")
  const chuDe = page.getByRole("group", { name: "Chủ đề" }).getByRole("button")
  await expect(chuDe.nth(1)).toHaveText("Tết")
  await expect(chuDe.nth(2)).toHaveText("Giáng sinh")
  await page.getByRole("button", { name: /^Tết Đinh Mùi/ }).click()
  await expect(the(page)).toHaveCount(24)
  await chuDe.nth(2).click()
  await expect(the(page)).toHaveCount(15)
})

test("bộ Tết: lì xì mở bằng phím, giảm chuyển động thì đứng yên, 320px không tràn", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto("/?piece=365-tet-li-xi")
  const k = page.locator("dialog[open] .actual .t365-tet-li-xi")
  await k.getByRole("button", { name: "Mở lì xì" }).press("Enter")
  await expect(k.getByRole("heading", { name: "Đi đâu cũng tới, về nhà bình an" })).toBeVisible()
  expect(
    await k.evaluate((e) =>
      [e, ...e.querySelectorAll("*")].every((x) => getComputedStyle(x).animationName === "none"),
    ),
  ).toBe(true)
  for (const m of moi.filter((x) => x.themes?.includes("tet"))) {
    const tep = m.id.replace(/\B[A-Z]/g, "-$&").toLowerCase()
    await page.goto("/web/" + tep + ".html")
    const rong = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(rong, m.id).toBeLessThanOrEqual(320)
  }
})

// Câu lỗi hiện lúc rời ô làm bố cục dịch xuống: cú bấm thẳng từ ô số không được mất.
// Bấm sát mép trên để chỗ dịch 24px đủ làm trượt.
for (const width of [1366, 390]) {
  test(`Web: báo giá ${width}, bấm thẳng nút gửi khi còn ở ô số`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 })
    const k = await mo(page, "365-web-bao-gia")
    await k.getByLabel("Số điện thoại").fill("090")
    await k.getByRole("button", { name: "Nhận báo giá" }).click({ position: { x: 20, y: 4 } })
    await expect(k.getByLabel("Họ tên")).toBeFocused()
  })
  test(`Web: báo giá ${width}, bấm thẳng ô chọn khi còn ở ô số`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 })
    const k = await mo(page, "365-web-bao-gia")
    await k.getByLabel("Số điện thoại").fill("090")
    await k.locator("label", { hasText: "Dán PPF" }).click({ position: { x: 20, y: 4 } })
    await expect(k.getByRole("radio", { name: "Dán PPF" })).toBeChecked()
    await k.getByLabel("Ghi chú").focus()
    await expect(k.getByLabel("Số điện thoại")).toHaveAccessibleDescription(/Nhập 10 số/)
  })
}
