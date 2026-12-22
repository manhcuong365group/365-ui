> Bản dùng trong 365: đọc [HUONG-DAN.md](HUONG-DAN.md). Phần dưới là README gốc của Fragma UI, giữ để ghi nguồn; các mục về CLI, Rust, bản offline và sitemap không còn áp dụng ở đây.

<p align="center">
  <a href="https://fragmaui.io.vn/"><img src="docs/fragma.svg" width="100%" alt="Fragma UI — interactive React components" /></a>
</p>
<p align="center">
  <a href="https://fragmaui.io.vn/"><img src="docs/open.svg" width="212" alt="Open Fragma UI" /></a>
  &nbsp;
  <a href="https://theoceandev.com/"><img src="docs/ocean.svg" width="212" alt="Visit The Ocean Dev" /></a>
</p>
<p align="center">
  <a href="https://fragmaui.io.vn/guide/">Guide</a> ·
  <a href="https://fragmaui.io.vn/changelog/">Changelog</a> ·
  <a href="https://theoceandev.com/feedback">Feedback</a> ·
  <a href="https://github.com/minh-kendo25/Fragma-UI/actions/workflows/verify.yml">CI</a> ·
  <a href="LICENSE">MIT license</a>
</p>

# Fragma UI

![Version 1.0.0, React 19, TypeScript, MIT](docs/badges.svg)

195 interactive interface examples for React and TypeScript. Preview a header, dock, form or animated scene at different screen sizes. Tune the motion, copy the code or generate a prompt for another framework. The gallery speaks English and Vietnamese.

**[Open Fragma UI](https://fragmaui.io.vn/)** · Built by [Pham Hoang Bao Minh](https://github.com/minh-kendo25) at [The Ocean Dev](https://theoceandev.com/).

## Try a component in 30 seconds

1. Open [Liquid Dock](https://fragmaui.io.vn/components/liquid-dock/) and choose **Preview**.
2. Switch to **Mobile**. In **Playground**, adjust the glass blur and try the dock.
3. Select **React** and copy the tuned component, or choose **AI prompt** and select your stack.

<p align="center"><a href="https://fragmaui.io.vn/components/stocking-dock/"><img src="docs/dock.gif" width="420" alt="Stocking Dock switches between four destinations" /></a></p>

## Explore the collection

[![Interactive examples from the gallery](docs/gallery.jpg)](https://fragmaui.io.vn/)

| UI part | Try it live |
| --- | --- |
| [Headers](https://fragmaui.io.vn/?part=header) | [Alpine Header](https://fragmaui.io.vn/components/alpine-header/) |
| [Content](https://fragmaui.io.vn/?part=content) | [Fusion OTP](https://fragmaui.io.vn/components/fusion-otp/) |
| [Footers](https://fragmaui.io.vn/?part=footer) | [Studio Contact](https://fragmaui.io.vn/components/studio-contact/) |
| [Menu bars](https://fragmaui.io.vn/?part=menu) | [Orbit Dock](https://fragmaui.io.vn/components/orbit-dock/) |
| [Access](https://fragmaui.io.vn/?part=access) | [Ion Burst](https://fragmaui.io.vn/components/ion-burst/) |
| [Backgrounds](https://fragmaui.io.vn/?part=background) | [Midnight Express](https://fragmaui.io.vn/components/midnight-express/) |

Browse [Glass](https://fragmaui.io.vn/?theme=glass), [Christmas](https://fragmaui.io.vn/?theme=christmas) or [Cosmos](https://fragmaui.io.vn/?theme=cosmos). Components use local demo data. Connect your own authentication, mail, navigation and application services before shipping.

## Run locally

Use Node.js 22.12 or newer and npm. The release was tested with Node 24.

```sh
git clone https://github.com/minh-kendo25/Fragma-UI.git
cd Fragma-UI
npm ci
npm run dev
```

## Use the CLI

Run these commands from the repository root. The CLI refuses to overwrite existing files.

```sh
node cli.mjs list
node cli.mjs info orbit-dock
node cli.mjs add orbit-dock --dir src/components
node cli.mjs add sliding-tabs --rust --dir rust-examples
```

Use **Copy** in the gallery or the CLI to get a standalone file. Some files under `src/pieces` import shared helpers from `src/fx`. Both exporters inline those helpers. Install `lucide-react` if the exported file imports it. Give immersive scenes a parent with an explicit height, such as 320px. Replace sample photos with your own assets for offline use.

The CLI exports base templates. Playground exports customized React code. **Sliding Tabs** also includes a Rust implementation for Dioxus 0.7.

To install the CLI in a different project, run `npm run pack:cli` here, then copy the archive from `dist` to the other project and run the following commands.

```sh
npm install -D ./fragma-ui-1.0.0.tgz
npx --no-install fragma-ui add spring-menu
```

## Build and verify

```sh
npx playwright install chromium
npm run verify
```

On Windows with Google Chrome installed, set `$env:CHROME_CHANNEL = "chrome"` in PowerShell to use it instead. To check Rust separately, run `cargo check --locked --manifest-path rust/Cargo.toml`.

| Script | Output |
| --- | --- |
| `npm run build` | Type checks, dependency notices, site HTML and sitemap |
| `npm run offline` | Standalone `dist/Fragma UI.html` |
| `npm run pack:cli` | Local CLI archive |
| `npm test` | Playwright tests |

Build the site before the offline HTML and CLI because Vite refreshes `dist`. Serve directories with index.html support. Rebuild after changing the registry and commit the refreshed sitemap. The production build creates a static page for every component. Older links such as `?piece=morph-rail` still open the gallery preview.

## Community

- [Contribute](CONTRIBUTING.md) · [Release notes](CHANGELOG.md) · [Report a security issue privately](SECURITY.md)
- [The Ocean Dev](https://theoceandev.com/) · [Feedback and support](https://theoceandev.com/feedback) · [theocean2505@gmail.com](mailto:theocean2505@gmail.com)

Original code is licensed under [MIT](LICENSE). Keep the copyright and permission notice when redistributing the software or substantial portions of it. Review [third-party notices](THIRD_PARTY.md) for photos, fonts and dependencies.
