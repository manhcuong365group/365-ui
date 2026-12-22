import { test, expect } from "@playwright/test"
import { readFileSync, existsSync } from "node:fs"
import { pathToFileURL } from "node:url"
const registry: { part: string }[] = JSON.parse(readFileSync("src/registry.json", "utf8"))

test("Footer links work after filtering and on saved items", async ({ page }) => {
  await page.goto("/?theme=christmas")
  const foot = page.locator(".siteFoot")
  // Bản 365 bỏ form góp ý, giữ link ghi công về repo và tác giả.
  await expect(foot.locator(".footContact")).toHaveCount(0)
  await expect(foot.locator('a[href="https://github.com/minh-kendo25/Fragma-UI"]')).toHaveCount(1)
  await foot.getByText("Header", { exact: true }).click()
  await expect(page).toHaveURL(/\?part=header$/)
  await expect(page.locator("article")).toHaveCount(
    registry.filter((p) => p.part === "header").length,
  )
  await page.reload()
  await page.locator(".bar nav button").last().click()
  await expect(foot).toBeVisible()
  await foot.getByText("Privacy policy").click()
  await expect(page.locator(".readingPage h1")).toHaveText("Privacy policy")
  await page.locator(".locale").click()
  await expect(page.locator(".readingPage h1")).toHaveText("Chính sách bảo mật")
  for (const width of [320, 390, 768, 1320]) {
    await page.setViewportSize({ width, height: 750 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }
  await foot.getByText("Giấy phép MIT", { exact: true }).click()
  await expect(page.locator(".mitText")).toContainText("Copyright (c) 2026 Fragma UI contributors")
  await foot.getByText("Bộ sưu tập Giáng sinh").click()
  await expect(page.locator("article")).toHaveCount(15)
})
test("Direct pages have a preview, tools and related links", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator("article a.title")).toHaveCount(registry.length)
  await expect(page.locator('[data-piece="AlpineHeader"] a.title')).toHaveAttribute(
    "href",
    "/components/alpine-header/",
  )
  await page.goto("/components/alpine-header/")
  await expect(page.locator(".piecePage h1")).toHaveText("Alpine Header")
  await page.locator(".pieceStage .fg-alpineheader button").click()
  await page.locator(".pieceStage").getByText("Trails").click()
  await page.locator(".pieceTools").getByText("React").click()
  await expect(page.locator("dialog pre")).toContainText("function AlpineHeader")
  await page.keyboard.press("Escape")
  await expect(page.locator("dialog")).toHaveCount(0)
  await expect(page).toHaveURL(/\/components\/alpine-header\/$/)
  await page.locator(".morePieces a").first().click()
  await expect(page.locator(".piecePage h1")).not.toHaveText("Alpine Header")
})
test("Static pages match the sitemap and have unique metadata", () => {
  test.skip(!existsSync("dist/components"), "Build static pages first")
  const xml = readFileSync("dist/sitemap.xml", "utf8")
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  expect(new Set(urls).size).toBe(registry.length + 7)
  const titles = new Set()
  const descriptions = new Set()
  for (const url of urls) {
    const html = readFileSync("dist" + new URL(url).pathname + "index.html", "utf8")
    expect(html).toContain('rel="canonical" href="' + url + '"')
    expect(html).toContain('property="og:url" content="' + url + '"')
    expect(html).toContain('rel="icon" type="image/png" sizes="96x96" href="/favicon.png"')
    expect(html).toContain("<h1>")
    titles.add(html.match(/<title>(.*?)<\/title>/)![1])
    descriptions.add(html.match(/<meta name="description" content="([^"]+)"/)![1])
  }
  expect(titles.size).toBe(urls.length)
  expect(descriptions.size).toBe(urls.length)
})
test("Offline footer pages remain available without the network", async ({ page }) => {
  const file = "dist/Fragma UI.html"
  test.skip(!existsSync(file), "Build offline first")
  await page.context().setOffline(true)
  await page.goto(pathToFileURL(file).href)
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", /^data:image\/png;base64,/)
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
    "href",
    /^data:image\/png;base64,/,
  )
  const foot = page.locator(".siteFoot")
  await foot.getByText("About Fragma UI").click()
  await expect(page.locator(".readingPage h1")).toHaveText("About Fragma UI")
  await foot.getByText("Menu Bar").click()
  await expect(page.locator("article")).toHaveCount(
    registry.filter((p) => p.part === "menu").length,
  )
})
