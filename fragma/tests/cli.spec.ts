import { test, expect } from "@playwright/test"
import { spawnSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { join } from "node:path"
test("CLI registry, install and overwrite protection", async ({}, info) => {
  const dir = info.outputPath("app")
  const run = (...args: string[]) =>
    spawnSync(process.execPath, ["cli.mjs", ...args], { encoding: "utf8" })
  expect(run("list").stdout.trim().split("\n")).toHaveLength(195)
  expect(run("add", "fusion-otp", "--dir", dir).status).toBe(0)
  const otp = readFileSync(join(dir, "FusionOtp.tsx"), "utf8")
  expect(otp).toContain("function useDemoCode(")
  expect(otp).not.toContain("../fx/")
  expect(run("add", "event-horizon", "--dir", dir).status).toBe(0)
  const scene = readFileSync(join(dir, "EventHorizon.tsx"), "utf8")
  expect(scene).toContain("function Observatory(")
  expect(scene).not.toContain("../fx/")
  expect(run("add", "signal-flag", "--dir", dir).status).toBe(0)
  const flag = readFileSync(join(dir, "SignalFlag.tsx"), "utf8")
  expect(flag).toContain("function Surface(")
  expect(flag).not.toContain("../fx/")
  expect(JSON.parse(run("info", "tide-sheet").stdout).id).toBe("TideSheet")
  const install = () => run("add", "slice-gallery", "--dir", dir)
  expect(install().status).toBe(0)
  const src = () => readFileSync(join(dir, "SliceGallery.tsx"), "utf8")
  const before = src()
  expect(before).toContain("images.unsplash.com")
  expect(install().status).toBe(1)
  expect(src()).toEqual(before)
  expect(run("add", "sliding-tabs", "--rust", "--dir", dir).status).toBe(0)
  expect(readFileSync(join(dir, "sliding_tabs.rs"), "utf8")).toContain("pub fn SlidingTabs")
  expect(run("add", "../test", "--dir", dir).status).toBe(1)
})
