# Changelog

## 1.0.0

The first stable release includes 195 React examples, 9 themes and 6 UI parts. It adds standalone component pages, a bilingual guide, local CLI and offline gallery. Exports include the MIT notice.

## Release candidates

### RC16 · Snowfall

[Browse 15 Christmas pieces](https://fragmaui.io.vn/?theme=christmas). The nine new examples include three backgrounds, three menu bars and three headers. Search for `rc16` or filter by **Background → Snowfall**. Snow stays still with reduced motion. Copied React files include the snowfall effect. The menus expose an optional onNavigate callback and Santa Search uses onSelect with a local list.

### RC15 · Christmas

Select **Christmas** or **Giáng sinh** to try six original interactive examples. Search for `Noel` or `Xmas` in either language. Polar Post stamps a local preview without sending messages. Open **About** for the maintainer profile and project links.

### RC14 · Spectrum

Search for `spectrum` to try 30 new components. Every function now has at least two examples. **Access → Buttons** includes likes, press-and-hold, copy, download and notification actions. **Menu Bar → Bottom navigation** includes the new Petal Bar and Lunar Bar.

Color is independent of theme. The swatches describe the initial preview, including prominent accents. A color may change during interaction. `palette` maps color families to representative hex values. These colors are for discovery and are not a replacement for the component's design tokens.

### RC13 · Find by function

Choose a UI part to see its functions. Try **Header → Search**, **Content → OTP code**, or **Access → Buttons**. More shows the remaining functions. Counts reflect the active type, theme, platform, technology, saved items and search. An example can support several functions.

Choosing **Content → Logout** starts supported previews signed in. To reproduce that state in an exported component, pass `startSignedIn={true}`. This is local demo state only. Pulse Login now gathers rings of light during a hold, and Event Horizon uses concentric arcs for the light passing above the black hole.

### RC12 · Kinetic

Search `kinetic` or open **Access → Buttons** for ten button transitions. Try Reel Roll or Ion Burst, then use Back to replay. Pass React children to replace the sample destination, and use `onOpenChange(open)` for local state. The callback fires on activation, including when motion is reduced. Provide a parent with a definite width and height. The sample screens are visual examples.

Classify by the component's main job. Site and app bars belong in Header. Buttons, switches, pickers, status widgets and timers belong in Access. Background holds visual scenes and textures, even when a small control adjusts the scene. Themes describe how a component looks. Existing links and saved IDs are unchanged.

### RC11 · Keylight

Search for `keylight` to try nine studies in **Content → Account & Mail**. Fusion, Runway, Aster and Bloom animate six digits into a seal, a departure board, a constellation and a flower. Cipher keeps manual verification. Use **Play demo**, type the sample shown, or paste six digits in one go. Resend switches between two sample codes. Tap a digit to replace it.

Portico and Pulse explore profile selection and hold-to-confirm. Airfold and Tube Mail let you undo a delivery mid-flight. Everything runs locally with public example data. These previews don't authenticate, read biometrics or send mail. Use fictional data only.

### RC10 · Browse by UI part and theme

Choose one **UI part** (Header, Content, Footer, Menu Bar, Access or Background), then optionally narrow it by component type. **Access** covers small reusable controls, buttons, switches, sheets and pickers. **Content** includes forms, sections, cards and app shells. Find sidebars under **Menu Bar**.

Choose a **Theme** independently. A piece can match several themes. Try Menu Bar → Sidebar with Glass, or Background with Cosmos. Selecting a different part clears its component type and keeps the theme. Platform, technology, saved items and text search can narrow the result further. Search for Stellar, Reworked or RC6 for previous releases.

Registry metadata and CLI info use `part`, `kind`, `features` and `themes` in place of numeric groups and the glass flag. See [taxonomy.json](src/taxonomy.json) for IDs and bilingual labels. The existing `background` field only controls the preview surface.

### RC9 · Stellar

Search for **Stellar** for the RC9 collection. Explore eight **Cosmos** scenes, eight **Account & Mail** examples, six new **App Shells**, five **Navigation** controls and five **Sections**. Each includes responsive preview, standalone React TSX and bilingual prompts. The CLI embeds the canvas helper in each applicable export. Give immersive previews a parent with a defined height, for example 400px.

- **Event Horizon**, **Ring World**, **Spiral Atlas**, **Polar Veil**, **Helio Flare**, **Prism Shift**, **Focal Point** and **Flux Garden** are artistic simulations. Use the scene button, move the pointer or try Cinema view. Motion pauses when hidden and respects reduced motion.
- Try **Night Login**, **Seed Signup**, **Cipher OTP**, **Vault Reset**, **Postmark Link**, **Team Invite**, **Air Mail** and **Dispatch Inbox** with fictional data. These front-end demos have no authentication or delivery service. The OTP is a visible local example. No password, code or email is sent or persisted by the components.
- Combine the layout patterns in **Studio Shell**, **Metro Shell**, **Column Desk**, **Code Cabin**, **Page Turn** and **Daybook Shell** with a navigation component or section. All editor and workspace data lives in memory.

### RC8 · Browse and share

The web gallery loads previews as they approach the viewport and fetches copyable code on opening a detail. The standalone HTML embeds the entire collection. On the web, use **Copy link** to share a component page such as [Morph Rail](https://fragmaui.io.vn/components/morph-rail/). Older `?piece=morph-rail` links still open the quick preview. Links use CLI slugs and leave local settings and other URL parameters out. Sharing requires access to the same hosted site.

Combine the platform and technology menus with the **Glass** theme. **Rust ready** means a Dioxus source file is included. **WebGL** includes effects with a fallback. **CSS effects** means the interaction needs no JavaScript event handlers. These are still React components with Lucide icons.

**Include React reference** adds the current Playground TSX to a full AI prompt for any target. It defaults to off and leaves Short spec JSON unchanged. Sliding Tabs is a single time-range choice, with native radio inputs and arrow-key navigation in React and Dioxus.

Run `npm run check:catalog` to validate shipping metadata. The web, offline and CLI builds run it automatically.

### RC7 · Reworked

Search for **Reworked** or **Thiết kế lại**. The same eight React exports and CLI names now render new designs. RC7 brought the collection to 100 examples.

- **Light Console** places five lamps on a floor plan. Drag a number or use its arrow keys, then edit brightness and white point. The saved look includes positions in the running demo. The existing callbacks report the levels and color temperature.
- **Frost Trace** uses a 24-hour sample histogram to transform a six-armed crystal into a sun. **Morph Rail** pairs a collapsible navigation line with a route diagram.
- **Voice Atlas** uses one polar display. Choose a number for a voice mode, adjust gain or enlarge the scope. The standalone VoiceGlyph still supports amplitude and mode.
- **Folio Stack** is a filmstrip viewer. Choose a slide and press the large image for detail. **Raked Sound** plays three synthesized tracks from a twin-reel cassette deck.
- **Reed Glass** rotates concentric prisms over landscapes. **Particle Relay** draws a koi, tide, shell and lotus from 840 ink dots.

These replace the previous layouts. If you used custom styles targeting internal markup or automated interactions, update those selectors. None of the lighting, weather or voice examples connect to hardware or live data.

### RC6

Search for **RC6** to browse the additions. Combine the collection with a device or text search. **Glass** now includes 41 examples. The RC6 collection included 12 app shells.

- **Ripple Type** simulates damped waves on a pixel grid. Drag a finger across the lettering, press Enter or change the print. The stand-alone export needs a CORS-enabled image. **Star Thread** connects seven stars by pointer or keyboard. **Mosaic Field**, **Neon Trace**, **Archive Lens** and **Iris Compare** explore tile transitions, lit type, magnification and film color.
- **Pearl Bar**, **Marble Switch**, **Beacon Rail** and **Stay Header** use optical bevels. **Lustre Wallet** displays fictional passes. **Polar Menu**, **Focus Rail**, **Index Header**, **Atlas Footer** and **Stamp Footer** include keyboard-friendly navigation and forms. The local examples send no form data.
- **Silk Timer** measures elapsed time. **Plasma Keys** and **Tempo Pad** use Web Audio only after input. Focus the piano to play A S D F G H J K. **Vinyl Crate** is a sleeve browser. **Contrast Bench** calculates sRGB contrast. **Pour Measure**, **Wax Seal** and **Relay Toggle** handle direct manipulation, hold and Boolean states.
- **Stack Board** supports drag, click and undo. **Drift Inbox** supports swipe and undo. **Crystal Files** is a mock file picker. **Solar Planner** uses fixed UTC offsets. **Glacier Map**, **Island Score**, **Ribbon Trim** and **Courier Lane** use illustrative routes, scores, stills and delivery data.

Each new sample includes standalone React/TypeScript, design settings and English/Vietnamese prompts. Rust remains available for Sliding Tabs. Run the default CLI export from the repository with `node cli.mjs add ripple-type`.

### RC4

The first 15 examples cover photo navigation, world time, quick controls, type refraction, sketching, travel, flight details, chat, image adjustments, an expanding shortcut menu, an entry ticket, a camera dial, a folded footer, LED editing and a swinging pass. The audio and brightness sliders in Halo Mixer only change the demo. Echo Thread keeps messages local. Use its `onSend` callback to connect your own application.

Nine components use `src/fx/Optic.tsx` for bevel displacement. On Chromium the effect uses a generated normal map and an SVG backdrop filter. Other browsers retain CSS highlights, blur and tint. Adjust Refraction from 0 to 60 in Playground and copy the React code, including the helper, or export the matching prompt and spec. The CLI exports default settings. Lumen Clock uses a canvas pixel buffer for transparent numerals. Provide a same-origin image or a CORS-enabled URL when customizing. Mercury Type uses a WebGL shader and a simplified CSS fallback.

## Glass collection

Choose **Glass** or **Kính** to browse 45 examples across categories. Drag the **Liquid Dock** lens between destinations or use the arrow keys. Slide **Dew Switch** to toggle it. Set **Tide Gauge** with a vertical drag, the arrow keys or the two buttons. Open **Vista Rail** to switch landscapes. **Mist Player** synthesizes three ambient loops using Web Audio after pressing play. **Crystal Bloom** refracts the poster through a moving glass flower. Tap to change the cut. It uses WebGL with a CSS fallback.

Adjust the glass blur in Playground for Liquid Dock, Mist Player and Vista Rail. React, design specs and prompts follow the selected blur. To use a custom background, pass Liquid Dock a CSS image string via `wallpaper`. The lens magnifies a copy of that layer. Put these demos inside a sized parent, for example 360 × 260 px. Mist Player and Vista Rail use the included images in gallery previews and remote Unsplash URLs in exported code.

## Motion and cinema

Move your pointer over Solar Lens to steer the luminous disk, then tap to change its temperature. Signal Flag maps editable lettering onto a waving fabric mesh. Liquid Chrome reflects simulated studio lights as its surface morphs between two shapes. Open a preview and use the expand icon for Cinema view. Escape returns to the preview. Press Escape again to close it.

The three scenes use WebGL with simplified CSS artwork when unavailable. Playground can adjust playback speed, pointer sensitivity and the flag inscription. Each copied or installed scene includes its renderer. In the repository, the shared renderer lives in `src/fx/Surface.tsx`.
