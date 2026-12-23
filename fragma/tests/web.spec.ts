import { test, expect, type Page } from "@playwright/test"
import { execFileSync } from "node:child_process"
import { existsSync } from "node:fs"
import moi from "../src/365/moi.json" with { type: "json" }

const MAU_WEB = moi
  .map((m) => ({
    id: m.id,
    slug: m.slug,
    tep: m.id.replace(/\B[A-Z]/g, "-$&").toLowerCase(),
  }))
  .filter((m) => existsSync("web/blade/x365/" + m.tep + ".blade.php"))
const mo = async (page: Page, tep: string) => {
  const loi: string[] = []
  page.on("pageerror", (e) => loi.push(e.message))
  page.on("request", (r) => {
    if (/^http/.test(r.url()) && !r.url().startsWith("http://127.0.0.1")) loi.push(r.url())
  })
  await page.goto("/web/" + tep + ".html")
  return { k: page.locator("[class^=t365-]"), loi }
}

test("CSS, JS và biểu tượng trong repo khớp mẫu React hiện tại (node scripts/web.mjs)", () => {
  expect(MAU_WEB).toHaveLength(moi.filter((m) => m.dungCho === "web").length)
  execFileSync(process.execPath, ["scripts/web.mjs", "--kiem"], {
    stdio: "pipe",
  })
})

test("bản HTML có cùng cấu trúc và chữ với bản React", async ({ page }) => {
  test.setTimeout(120000)
  // Bỏ phần riêng của mỗi bản: thẻ style, tiền tố lớp, id tự sinh, dữ liệu cho script, ảnh vẽ sẵn.
  const gon = (goc: Element) => {
    const ra: string[] = []
    const di = (e: Element, bac: number) => {
      if (e.tagName === "STYLE") return
      const tt = [...e.attributes]
        .filter(
          (a) =>
            !/^(id|for|data-(ma|id|gia|bo|san|dinh|dinh-den|da-toi|nhom|hang|xe|video|ten)|novalidate|method|aria-describedby|style)$/.test(
              a.name,
            ) && !(a.name === "src" && /^data:|\/web\/anh\//.test(a.value)),
        )
        .map((a) => a.name + "=" + a.value.replaceAll("t365__", ""))
      const chu = [...e.childNodes]
        .filter((n) => n.nodeType === 3)
        .map((n) => n.textContent)
        .join("")
        .replace(/\s+/g, " ")
        .trim()
      ra.push(" ".repeat(bac) + e.tagName + " " + tt.sort().join(" ") + " " + chu)
      for (const c of e.children) di(c, bac + 1)
    }
    di(goc, 0)
    return ra.join("\n")
  }
  // Mẫu đếm ngược: hai bản phải tính từ cùng một thời điểm.
  await page.clock.setFixedTime(new Date("2026-12-23T08:00:00+07:00"))
  for (const m of MAU_WEB) {
    const slug = m.slug ?? "365-" + m.tep
    const chon = m.id === "MenuChanTrang" ? "nav" : "[class^=t365-]"
    await page.goto("/?piece=" + slug)
    const r = page.locator("dialog[open] .actual [class^=t365-]")
    await expect(r).toBeVisible({ timeout: 20000 })
    const react = await page.locator("dialog[open] .actual").locator(chon).first().evaluate(gon)
    await page.goto("/web/" + m.tep + ".html")
    expect(await page.locator(chon).first().evaluate(gon), m.id).toBe(react)
  }
})

test("trang HTML trống: không tràn ngang, nút đủ 44px, không lỗi, không gọi ra ngoài", async ({
  page,
}) => {
  for (const width of [1366, 390])
    for (const m of MAU_WEB) {
      await page.setViewportSize({ width, height: 850 })
      const { loi } = await mo(page, m.tep)
      const o = await page.evaluate(() => ({
        tran: document.documentElement.scrollWidth - innerWidth,
        nho: [...document.querySelectorAll<HTMLElement>("button, .t365__nut")]
          .filter((b) => b.offsetHeight && b.offsetHeight < (innerWidth < 640 ? 44 : 40))
          .map((b) => b.outerHTML.slice(0, 80)),
      }))
      expect({ ...o, loi }, m.id + " " + width).toEqual({
        tran: 0,
        nho: [],
        loi: [],
      })
    }
})

test("HTML: thêm giỏ báo sự kiện, ảnh hỏng thay bằng khung xám", async ({ page }) => {
  await page.route("**/camera-70mai-a810s.webp", (r) => r.abort())
  const { k } = await mo(page, "the-san-pham")
  await expect(k.getByText("Chưa có ảnh", { exact: true })).toBeVisible()
  const tin = page.evaluate(
    () =>
      new Promise((xong) =>
        document.addEventListener("x365:them-gio", (e) => xong((e as CustomEvent).detail)),
      ),
  )
  const nut = k.getByRole("button", { name: /Thêm Bi LED Titan/ })
  await nut.press("Enter")
  await expect(nut).toHaveText("Đã thêm")
  expect(await tin).toEqual({
    ma: "SP04",
    ten: "Bi LED Titan Black 2026",
    href: "/bi-led-titan-black-2026",
  })
  await expect(nut).toHaveText("Thêm vào giỏ")
})

test("HTML: đổi nhóm xe, chọn gói", async ({ page }) => {
  const { k } = await mo(page, "goi-phim")
  await k.getByRole("button", { name: "Minicar" }).click()
  await expect(k.getByText("5.900.000 đ")).toBeVisible()
  await k.getByRole("button", { name: "Chọn 3M Ceramic NR" }).click()
  await k.getByRole("button", { name: "Chọn Crystalline Hybrid" }).click()
  await expect(k.getByText("Đã chọn")).toHaveCount(1)
  await expect(k.getByRole("button", { name: "Chọn Crystalline Hybrid" })).toHaveAttribute(
    "aria-pressed",
    "true",
  )
})

test("HTML: hai form báo giá trong một trang chạy riêng, gửi thật, gửi hỏng", async ({ page }) => {
  const nhan: string[] = []
  let ma = 500
  await page.route("**/nhan-bao-gia", (r) => {
    nhan.push(r.request().postData()!)
    return r.fulfill({ status: ma, body: "{}" })
  })
  await mo(page, "bao-gia")
  await page.evaluate(() => {
    const a = document.querySelector(".t365-bao-gia")!
    const b = a.cloneNode(true) as HTMLElement
    b.removeAttribute("data-san")
    b.querySelector("form")!.setAttribute("action", "/nhan-bao-gia")
    a.after(b)
    ;(window as unknown as { x365: { chay(): void } }).x365.chay()
  })
  const [mot, hai] = [page.locator(".t365-bao-gia").first(), page.locator(".t365-bao-gia").last()]
  expect(
    await page.evaluate(() => {
      const id = [...document.querySelectorAll("[id]")].map((e) => e.id)
      return id.length - new Set(id).size
    }),
  ).toBe(0)
  await hai.getByRole("button", { name: "Nhận báo giá" }).click()
  await expect(hai.getByLabel("Họ tên")).toBeFocused()
  await expect(hai.locator(".t365__loi")).toHaveCount(2)
  await expect(mot.locator(".t365__loi")).toHaveCount(0)
  await hai.getByLabel("Họ tên").fill("Khách mẫu")
  await hai.getByLabel("Số điện thoại").fill("+84 900 000 000")
  await hai.getByRole("button", { name: "Nhận báo giá" }).click()
  await expect(hai.getByRole("alert")).toContainText("Chưa gửi được")
  await expect(hai.getByLabel("Họ tên")).toHaveValue("Khách mẫu")
  ma = 200
  await hai.getByRole("button", { name: "Nhận báo giá" }).click()
  await expect(hai.getByRole("status")).toContainText("0900 000 000")
  await expect(hai.getByRole("status")).toBeFocused()
  expect(nhan).toHaveLength(2)
  expect(nhan[1]).toContain("0900000000")
  await hai.getByRole("button", { name: "Gửi yêu cầu khác" }).click()
  await expect(hai.getByLabel("Họ tên")).toHaveValue("")
  await expect(mot.locator("form")).toBeVisible()
})

test("HTML: so sánh ảnh bằng phím và nút đảo; bộ ảnh xem to, Esc trả tiêu điểm", async ({
  page,
}) => {
  let { k } = await mo(page, "so-sanh-dan-phim")
  const keo = k.getByRole("slider")
  await keo.press("ArrowRight")
  await expect(keo).toHaveAttribute("aria-valuetext", "Chưa dán 51%, Đã dán phim 49%")
  await k.getByRole("button", { name: "Đảo hai bên" }).click()
  await expect(keo).toHaveAttribute("aria-valuetext", "Đã dán phim 51%, Chưa dán 49%")
  const o = (await k.locator("section").boundingBox())!
  await page.mouse.click(o.x + o.width * 0.25, o.y + 100)
  await expect(keo).toHaveValue("25")

  k = (await mo(page, "bo-anh-xe")).k
  await k.getByRole("button", { name: "Mercedes GLE 450" }).click()
  await expect(k.locator(".t365__nho button")).toHaveCount(2)
  const lon = k.getByRole("button", { name: /Xem to/ })
  await lon.press("Enter")
  const hop = k.getByRole("dialog", { name: "Xem ảnh to" })
  await page.keyboard.press("ArrowRight")
  await expect(hop.getByRole("status")).toHaveText("2/2. Mercedes GLE 450, dán kính sườn")
  await page.keyboard.press("Tab")
  await expect(hop.getByRole("button", { name: "Đóng" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(hop).toHaveCount(0)
  await expect(lon).toBeFocused()
})

test("trang thư viện: lọc Công nghệ, chép Blade và HTML theo màu thương hiệu, mẫu khác ghi Chỉ React", async ({
  page,
}) => {
  await page.goto("/")
  const cards = page.locator("article[data-piece]")
  for (const [cn, so] of [
    ["blade", MAU_WEB.length],
    ["html", MAU_WEB.length],
    ["react", 280],
  ] as const) {
    await page.getByLabel("Công nghệ", { exact: true }).selectOption(cn)
    await expect(cards).toHaveCount(so)
  }
  await page.goto("/?piece=365-web-goi-zalo")
  const hop = page.locator("dialog[open]")
  await hop.getByLabel("Màu thương hiệu").selectOption("x-light")
  for (const [tab, chu] of [
    ["Laravel Blade", "<x-x365.goi-zalo"],
    ["HTML, PHP", '<div class="t365-goi-zalo">'],
  ]) {
    await hop.getByRole("button", { name: tab }).click()
    await hop.getByRole("button", { name: "Sao chép", exact: true }).click()
    await expect(hop.getByRole("button", { name: "Đã chép", exact: true })).toBeVisible()
    const ma = await page.evaluate(() => navigator.clipboard.readText())
    expect(ma).toContain(chu)
    expect(ma).toContain("19009365")
    expect(ma).not.toContain("0365365911")
    expect(ma).not.toContain("#d0161d")
  }
  await expect(hop.getByText("Chỉ React")).toHaveCount(0)
  await page.goto("/?piece=365-tab")
  await expect(hop.getByText("Chỉ React")).toBeVisible()
  await expect(hop.getByRole("button", { name: "Laravel Blade" })).toHaveCount(0)
})

test("HTML Tết: mở lì xì, đếm ngược, đổi hoa, thiệp theo tên khách", async ({ page }) => {
  let { k } = await mo(page, "tet-li-xi")
  const bao = k.getByRole("button", { name: "Mở lì xì" })
  await expect(k.getByRole("heading", { level: 3 })).toHaveCount(0)
  await bao.press("Enter")
  await expect(k.getByRole("button", { expanded: true })).toHaveText("Bóc bao khác")
  await expect(k.getByRole("heading", { name: "Đi đâu cũng tới, về nhà bình an" })).toBeVisible()
  await k.getByRole("button").press("Enter")
  await k.getByRole("button").press("Enter")
  await expect(k.getByRole("heading", { name: "Kiểm tra đèn trước chuyến đi xa" })).toBeVisible()

  await page.clock.setFixedTime(new Date("2027-02-04T22:58:57+07:00"))
  k = (await mo(page, "tet-dem-nguoc")).k
  await expect(k.locator("strong")).toHaveText(["01", "01", "01", "03"])
  await page.clock.setFixedTime(new Date("2027-02-06T00:00:01+07:00"))
  await expect(k.getByRole("heading")).toHaveText("Chúc mừng năm mới Đinh Mùi")

  k = (await mo(page, "tet-nen")).k
  await k.getByRole("button", { name: "Hoa đào" }).click()
  await expect(k).toHaveAttribute("data-hoa", "dao")

  k = (await mo(page, "tet-thiep")).k
  await k.getByLabel("Tên khách trên thiệp").fill("<b>chị Lan</b>")
  await expect(k.getByRole("heading")).toHaveText("Kính gửi <b>chị Lan</b>,")
  await k.getByRole("button", { name: "Chép lời chúc" }).click()
  await expect(k.getByRole("status")).toHaveText("Đã chép, dán vào Zalo để gửi")
  // Windows đổi xuống dòng trong bộ nhớ tạm thành CRLF.
  const chep = (await page.evaluate(() => navigator.clipboard.readText())).replaceAll("\r\n", "\n")
  expect(chep).toContain("Kính gửi <b>chị Lan</b>,\nNăm Đinh Mùi")
})
