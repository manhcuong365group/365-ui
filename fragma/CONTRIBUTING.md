# Contributing to Fragma UI

Run `npm ci` and `npm run dev` from the repository root. Use a branch and include desktop and mobile screenshots in your pull request.

1. Add a default-exported React component in `src/pieces/Name.tsx`. Keep the sample copyable. Scope its styles to a root class formed from `fg-` and the lowercase export name. Use semantic buttons, meaningful labels, visible focus and a reduced-motion variant.
2. Add one entry to `src/registry.json`. The ID matches the filename. Choose the primary UI role in `part`, a matching subtype in `kind`, one or more supported functions in `features` and one or more visual `themes` from `src/taxonomy.json`. The first theme is the default card label. Use palette for the dominant color and clearly visible accents of the initial preview. Map each color family from src/taxonomy.json to its representative six-digit hex value. Use `edition` only for release history. Include device targets, dimensions and matching English and Vietnamese behavior descriptions. Choose `immersive` for a full-stage preview.
3. For adjustable motion, use `var(--fg-rate,1)` as the divisor for CSS durations and delays. Use `var(--fg-accent,#rrggbb)` for a six-digit color and `var(--fg-curve,cubic-bezier(...))` for an adjustable curve. Match visible defaults to the copied code. Pause continuous canvas work while hidden and clean up listeners on unmount.
4. Use assets you can redistribute. Include attribution and license information. Keep the offline gallery free of network dependencies.
5. Extend the gallery mapping, count assertions and interaction tests. Run `npm run verify` before submitting. Validate keyboard, touch, reduced motion, offline behavior, copied code and narrow widths.

Report rendering issues with the component, platform, browser version and steps to reproduce. Keep credentials, private URLs and personal data out of screenshots.

## Registry and Playground exports

Keep the README count, package version, lockfile and CLI archive name in sync. Each name yields a unique lowercase, hyphenated CLI slug and share link. Mark WebGL previews with `webgl: true`. Use `cssOnly: true` only for CSS interactions with no JavaScript event handlers. For Rust, set `rust` to a simple snake_case filename in `rust/src`, re-export the component in `lib.rs` and check the crate. The CLI and gallery read that same file.

The source transformer in `src/design.ts` matches literal defaults. Use `var(--fg-frost,16px)` for blur and the exact CSS tokens in step 3. Reserve `power = 32` or `bend = 32` for Optic refraction, `speed = 1` for motion, `intensity = 1` for Surface pointer gain, `bounce = 0.82` for Gravity Well and `wordmark = "Fragma"` for Signal Flag. Avoid matching assignments in unrelated code or comments. When adding a setting, update controls, the preview, tuned export, design spec and prompt together. Test the changed value in downloaded source and restore defaults.
