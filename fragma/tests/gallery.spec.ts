import { visitPreviews } from "./visit"
import { test, expect } from "@playwright/test"

test("gallery, filtering, preferences and saved items", async ({ page }) => {
  await page.goto("/")
  const cards = page.locator("article")
  await expect(cards).toHaveCount(195)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(900)
  await page.screenshot({ path: "test-results/desktop.jpg" })
  const parts = page.getByRole("group", { name: "UI part", exact: true })
  for (const [name, count] of Object.entries({
    Header: 12,
    Content: 70,
    Footer: 10,
    "Menu Bar": 30,
    Access: 55,
    Background: 18,
  })) {
    await parts.getByRole("button", { name, exact: true }).click()
    await expect(cards).toHaveCount(count)
  }
  await parts.getByRole("button", { name: "All" }).click()
  await page.keyboard.press("/")
  await page.keyboard.type("orbit")
  await expect(cards).toHaveCount(1)
  await page.locator(".mark").click()
  await page.locator(".locale").click()
  await page.locator(".theme").click()
  await page.reload()
  await page.getByText("Đã lưu", { exact: false }).first().click()
  await expect(cards).toHaveCount(1)
  await expect(page.locator(".light")).toBeVisible()
  await page.locator(".mark").click()
  await expect(cards).toHaveCount(0)
})
test("live interactions", async ({ page }) => {
  await page.goto("/")
  test.setTimeout(360000)
  const pieces = page.locator(".demo")
  await expect(pieces).toHaveCount(195)
  for (const piece of await pieces.all()) {
    await piece.locator("..").scrollIntoViewIfNeeded()
    const first = piece.locator("button,a,select,input[type=radio]").first()
    if (await first.evaluate((el) => el.tagName === "SELECT")) await first.selectOption("VI")
    else await first.click()
  }
  await expect(page.locator(".fg-photostack img").nth(1)).toHaveAttribute("data-depth", "0")
  await expect(page.locator(".fg-frostforecast")).toContainText("75°F")
  await expect(page.locator(".fg-pulselike")).toContainText("129")
  await expect(page.locator(".fg-localefooter")).toContainText("Bảo mật")
  await page.locator(".fg-orbitdock button").last().click()
  await expect(page.locator(".fg-orbitdock button").last()).toHaveAttribute("aria-pressed", "true")
  await page.locator(".fg-searchheader input").fill("Test")
  await page.locator(".fg-searchheader input").press("Enter")
  await expect(page.locator(".stage output").filter({ hasText: "Test" })).toBeVisible()
})
test("every code sample and prompt copies, mobile and desktop previews open", async ({ page }) => {
  test.setTimeout(540000)
  // Clipboard coverage does not need to replay 195 modal entrance animations.
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await expect(page.locator("article")).toHaveCount(195)
  const dialog = page.locator("dialog")
  const mapping: Record<string, string> = {
    "Midnight Express": "MidnightExpress",
    "Stocking Dock": "StockingDock",
    "Holly Market": "HollyMarket",
    "Solstice Vale": "SolsticeVale",
    "Ginger Tabs": "GingerTabs",
    "Santa Search": "SantaSearch",
    "Brass Noel": "BrassNoel",
    "Bauble Bar": "BaubleBar",
    "Alpine Header": "AlpineHeader",
    "Snow Globe": "SnowGlobe",
    "Velvet Parcel": "VelvetParcel",
    "Fir Lights": "FirLights",
    "Advent House": "AdventHouse",
    "Cocoa Switch": "CocoaSwitch",
    "Polar Post": "PolarPost",
    "Cherry Pop": "CherryPop",
    "Alloy Wave": "AlloyWave",
    "Market Header": "MarketHeader",
    "Magma Lock": "MagmaLock",
    "Petal Bar": "PetalBar",
    "Carbon Copy": "CarbonCopy",
    "Boreal Tide": "BorealTide",
    "Crew Signup": "CrewSignup",
    "Star Vault": "StarVault",
    "Groove Header": "GrooveHeader",
    "Leaf Window": "LeafWindow",
    "Mint Charge": "MintCharge",
    Velour: "Velour",
    "Night Bell": "NightBell",
    "Pocket Print": "PocketPrint",
    "Lunar Bar": "LunarBar",
    "Seat Meter": "SeatMeter",
    "Clip Ticket": "ClipTicket",
    "Key Reset": "KeyReset",
    "Week Planner": "WeekPlanner",
    "Summit Hero": "SummitHero",
    "Route Chart": "RouteChart",
    "Vocal Ribbon": "VocalRibbon",
    "Ink Proof": "InkProof",
    "Cut Loop": "CutLoop",
    "Harbor Sheet": "HarborSheet",
    "Trail Tree": "TrailTree",
    "Quick Atlas": "QuickAtlas",
    "Post Footer": "PostFooter",
    "Note Composer": "NoteComposer",
    "Reel Roll": "ReelRoll",
    "Ion Burst": "IonBurst",
    "Zip Trail": "ZipTrail",
    "Grid Shift": "GridShift",
    "Velvet Cue": "VelvetCue",
    "Lemon Press": "LemonPress",
    "Pixel Dive": "PixelDive",
    "Tide Lens": "TideLens",
    "Carbon Print": "CarbonPrint",
    "Air Spring": "AirSpring",
    "Fusion OTP": "FusionOtp",
    "Airfold Mail": "AirfoldMail",
    "Runway OTP": "RunwayOtp",
    "Portico Login": "PorticoLogin",
    "Aster OTP": "AsterOtp",
    "Pulse Login": "PulseLogin",
    "Bloom OTP": "BloomOtp",
    "Tube Mail": "TubeMail",
    "Event Horizon": "EventHorizon",
    "Night Login": "NightLogin",
    "Prism Shift": "PrismShift",
    "Studio Shell": "StudioShell",
    "Cipher OTP": "CipherOtp",
    "Ring World": "RingWorld",
    "Polar Veil": "PolarVeil",
    "Air Mail": "AirMail",
    "Echo Hero": "EchoHero",
    "Spiral Atlas": "SpiralAtlas",
    "Petal Nav": "PetalNav",
    "Seed Signup": "SeedSignup",
    "Focal Point": "FocalPoint",
    "Metro Shell": "MetroShell",
    "Print Carousel": "PrintCarousel",
    "Flux Garden": "FluxGarden",
    "Code Cabin": "CodeCabin",
    "Postmark Link": "PostmarkLink",
    "Helio Flare": "HelioFlare",
    "Plan Switch": "PlanSwitch",
    "Browser Shelf": "BrowserShelf",
    "Dispatch Inbox": "DispatchInbox",
    "Branch Path": "BranchPath",
    "Column Desk": "ColumnDesk",
    "Team Invite": "TeamInvite",
    "Loop Status": "LoopStatus",
    "Page Turn": "PageTurn",
    "Vault Reset": "VaultReset",
    "Pulse Report": "PulseReport",
    "Chapter Track": "ChapterTrack",
    "Daybook Shell": "DaybookShell",
    "Paper FAQ": "PaperFaq",
    "Ripple Type": "RippleType",
    "Lustre Wallet": "LustreWallet",
    "Star Thread": "StarThread",
    "Pearl Bar": "PearlBar",
    "Plasma Keys": "PlasmaKeys",
    "Silk Timer": "SilkTimer",
    "Marble Switch": "MarbleSwitch",
    "Glacier Map": "GlacierMap",
    "Vinyl Crate": "VinylCrate",
    "Archive Lens": "ArchiveLens",
    "Beacon Rail": "BeaconRail",
    "Neon Trace": "NeonTrace",
    "Mosaic Field": "MosaicField",
    "Wax Seal": "WaxSeal",
    "Pour Measure": "PourMeasure",
    "Index Header": "IndexHeader",
    "Solar Planner": "SolarPlanner",
    "Tempo Pad": "TempoPad",
    "Iris Compare": "IrisCompare",
    "Polar Menu": "PolarMenu",
    "Relay Toggle": "RelayToggle",
    "Drift Inbox": "DriftInbox",
    "Stay Header": "StayHeader",
    "Ribbon Trim": "RibbonTrim",
    "Stack Board": "StackBoard",
    "Stamp Footer": "StampFooter",
    "Crystal Files": "CrystalFiles",
    "Courier Lane": "CourierLane",
    "Focus Rail": "FocusRail",
    "Contrast Bench": "ContrastBench",
    "Island Score": "IslandScore",
    "Atlas Footer": "AtlasFooter",
    "Light Console": "LightConsole",
    "Voice Atlas": "VoiceAtlas",
    "Folio Stack": "FolioStack",
    "Raked Sound": "RakedSound",
    "Frost Trace": "FrostTrace",
    "Morph Rail": "MorphRail",
    "Reed Glass": "ReedGlass",
    "Particle Relay": "ParticleRelay",
    "Lagoon Tabs": "LagoonTabs",
    "Lumen Clock": "LumenClock",
    "Halo Mixer": "HaloMixer",
    "Mercury Type": "MercuryType",
    "Satin Palette": "SatinPalette",
    "Lucent Header": "LucentHeader",
    "Aero Island": "AeroIsland",
    "Echo Thread": "EchoThread",
    "Iris Rail": "IrisRail",
    "Melt Menu": "MeltMenu",
    "Ripple Pass": "RipplePass",
    "Shutter Dial": "ShutterDial",
    "Paper Index": "PaperIndex",
    "Pixel Stamp": "PixelStamp",
    "Vector Spring": "VectorSpring",
    "Liquid Dock": "LiquidDock",
    "Crystal Bloom": "CrystalBloom",
    "Mist Player": "MistPlayer",
    "Vista Rail": "VistaRail",
    "Dew Switch": "DewSwitch",
    "Tide Gauge": "TideGauge",
    "Solar Lens": "SolarLens",
    "Signal Flag": "SignalFlag",
    "Liquid Chrome": "LiquidChrome",
    "Silk Field": "SilkField",
    "Atlas Workspace": "AtlasWorkspace",
    "Reel Deck": "ReelDeck",
    "Drift Tabs": "DriftTabs",
    "Gravity Well": "GravityWell",
    "Glacier Header": "GlacierHeader",
    "Command Deck": "CommandDeck",
    "Window Frame": "WindowFrame",
    "Studio Menu": "StudioMenu",
    "Folio Footer": "FolioFooter",
    "Tide Sheet": "TideSheet",
    "Summit Bar": "SummitBar",
    "Flux Orb": "FluxOrb",
    "Prism Pass": "PrismPass",
    "Slice Gallery": "SliceGallery",
    "Spring Menu": "SpringMenu",
    "Warp Drive": "WarpDrive",
    "Flip Clock": "FlipClock",
    "Orbit Dock": "OrbitDock",
    "Photo Stack": "PhotoStack",
    "Copy Link": "CopyLink",
    "Studio Sidebar": "StudioRail",
    "Glass Weather": "FrostForecast",
    "Nova Header": "NovaHeader",
    "Sliding Tabs": "SegmentTabs",
    "Pulse Like": "PulseLike",
    "Index Footer": "IndexFooter",
    "Boarding Pass": "PassCard",
    "Icon Rail": "IconRail",
    "Archive Search": "SearchHeader",
    "Studio Contact": "ContactFooter",
    "Bubble Nav": "BubbleNav",
    "Launch Button": "LaunchButton",
    "Flora Header": "ShopHeader",
    "Locale Footer": "LocaleFooter",
    "Folder Tree": "FolderTree",
  }
  for (const card of await page.locator("article").all()) {
    await card.scrollIntoViewIfNeeded()
    const name = await card.locator(".title").innerText()
    const expected = mapping[name]
    await expect(card.locator(".demo > div")).toHaveClass("fg-" + expected.toLowerCase())
    await card.locator(".source").click()
    for (const tab of name === "Sliding Tabs" ? [1, 2, 3, 4] : [1, 2, 3]) {
      await dialog.locator(".tools button").nth(tab).click()
      const content = await dialog.locator("pre").innerText()
      if (tab === 1) expect(content).toContain("export default function " + expected)
      else if (tab === 2) expect(content).toContain("Implement " + name + " in React")
      else if (tab === 3 && name === "Sliding Tabs") expect(content).toContain("pub fn SlidingTabs")
      else expect(JSON.parse(content).name).toEqual(name)
      await dialog.locator(".cta").click()
      const clipboard = await page.evaluate(() => navigator.clipboard.readText())
      expect(clipboard.replaceAll("\r\n", "\n")).toEqual(content.replaceAll("\r\n", "\n"))
    }
    await dialog.locator(".tools button").first().click()
    await dialog.getByLabel("Mobile", { exact: true }).click()
    await expect(dialog.locator(".mobile .demo")).toBeVisible()
    await dialog.getByLabel("Desktop", { exact: true }).click()
    await expect(dialog.locator(".desktop .demo")).toBeVisible()
    await page.keyboard.press("Escape")
  }
})
test("phone viewport and narrow widths", async ({ page }) => {
  test.setTimeout(120000)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/")
  await expect(page.locator("article")).toHaveCount(195)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(900)
  await page.screenshot({ path: "test-results/phone.jpg" })
  await visitPreviews(page)
  for (const width of [320, 375, 640, 768, 1024, 1120, 1440]) {
    await page.setViewportSize({ width, height: 840 })
    await page.waitForTimeout(100)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(
      await page.locator(".demo").evaluateAll((nodes) =>
        nodes
          .filter((node) => {
            const frame = node.parentElement!.getBoundingClientRect(),
              rect = node.getBoundingClientRect()
            return rect.width > frame.width + 1 || rect.height > frame.height + 1
          })
          .map((node) => node.firstElementChild?.className),
      ),
    ).toEqual([])
  }
})
