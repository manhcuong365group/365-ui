import { expect, type Page } from "@playwright/test"
import registry from "../src/registry.json" with { type: "json" }

const registryIds = registry.map((piece) => piece.id)

// Scroll through the requested previews so tests can address their inner controls.
export async function visitPreviews(page: Page, first?: string, last?: string) {
  const cards = page.locator("article[data-piece]")
  await cards.first().waitFor()
  const ids = await cards.evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("data-piece")),
  )
  // Named ranges describe the source registry, even when All is shuffled.
  const start = first ? registryIds.indexOf(first) : 0
  const end = last ? registryIds.indexOf(last) : registryIds.length - 1
  expect(start).toBeGreaterThanOrEqual(0)
  expect(end).toBeGreaterThanOrEqual(start)
  if (first) expect(ids).toContain(first)
  if (last) expect(ids).toContain(last)
  const selected = registryIds.slice(start, end + 1).filter((id) => ids.includes(id))
  // Wait until layout is stable before measuring rows for the lazy previews.
  await page.evaluate(() => document.fonts.ready)
  await cards.evaluateAll(async (nodes, ids) => {
    let bottom = 0
    for (const node of nodes) {
      if (!ids.includes(node.getAttribute("data-piece"))) continue
      const y = node.getBoundingClientRect().top + scrollY
      if (y < bottom) continue
      node.scrollIntoView({ block: "start", behavior: "instant" })
      bottom = scrollY + innerHeight
      if (ids.length > 100) {
        // Give the observer time to mount this row even on software-rendered CI.
        const until = performance.now() + 1500
        while (!node.querySelector(".demo > div") && performance.now() < until) {
          await new Promise((resolve) => requestAnimationFrame(resolve))
        }
      }
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    }
    scrollTo({ top: 0, behavior: "instant" })
  }, selected)
  await expect(
    page.locator(selected.map((id) => 'article[data-piece="' + id + '"] .demo > div').join(",")),
  ).toHaveCount(selected.length)
}
