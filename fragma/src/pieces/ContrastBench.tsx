import { useState } from "react"
import { ArrowLeftRight, WandSparkles } from "lucide-react"

export default function ContrastBench() {
  const [fg, ink] = useState("#301547"),
    [bg, paper] = useState("#e5bdff")
  function lum(hex: string) {
    return [1, 3, 5].reduce((sum, k, i) => {
      const c = parseInt(hex.slice(k, k + 2), 16) / 255
      return (
        sum +
        [0.2126, 0.7152, 0.0722][i] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
      )
    }, 0)
  }
  const x = lum(fg) + 0.05,
    y = lum(bg) + 0.05,
    ratio = Math.max(x / y, y / x)

  return (
    <div className="fg-contrastbench">
      <section>
        <div style={{ color: fg, background: bg }}>
          <strong>Aa</strong>
          <b>
            {ratio.toFixed(2)} : 1
            <small>{ratio >= 7 ? "≥ 7" : ratio >= 4.5 ? "≥ 4.5" : "< 4.5"}</small>
          </b>
        </div>
        <nav>
          <label>
            <input
              type="color"
              value={fg}
              onChange={(e) => ink(e.target.value)}
              aria-label="Text color"
            />
            {fg}
          </label>
          <button
            type="button"
            aria-label="Swap colors"
            onClick={() => {
              ink(bg)
              paper(fg)
            }}
          >
            <ArrowLeftRight />
          </button>
          <label>
            <input
              type="color"
              value={bg}
              onChange={(e) => paper(e.target.value)}
              aria-label="Paper color"
            />
            {bg}
          </label>
          <button
            type="button"
            aria-label="Pick black or white"
            onClick={() => ink(y / 0.05 > 1.05 / y ? "#000000" : "#ffffff")}
          >
            <WandSparkles />
          </button>
        </nav>
      </section>
      <style>{`
.fg-contrastbench {
  position: relative;
  display: grid;
  place-items: center;
  isolation: isolate;
  overflow: hidden;
  container-type: size;
  width: 100%;
  height: 100%;
  min-height: 180px;
  color: #fff;
  font:
    500 14px/1.3 "Inter Variable",
    system-ui,
    sans-serif;
  & * {
    box-sizing: border-box;
  }
  & button,
  & input {
    font: inherit;
    color: inherit;
    border: none;
    background: none;
    padding: 0;
    min-width: 0;
  }
  & button {
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    gap: 0.5em;
    transition:
      transform calc(0.28s / var(--fg-rate,1)),
      background-color 0.22s,
      color 0.22s;
  }
  & button:active {
    transform: scale(0.96);
  }
  & button:disabled {
    cursor: default;
    opacity: 0.48;
  }
  & :focus-visible {
    outline: 2px solid #438dff;
    outline-offset: 2px;
  }
  & svg.lucide {
    width: 1.35em;
    height: 1.35em;
    flex: none;
  }
  & > section {
    position: relative;
    font-size: clamp(9px, min(3.35cqw, 5cqh), 22px);
  }
  background: #211d28;
  & section {
    width: 24em;
    background: #121116;
    padding: 0.8em;
    border-radius: 1.7em;
    box-shadow: 0 0.6em 1.3em #0006;
  }
  & section > div,
  & nav,
  & label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.45em;
  }
  & section > div {
    height: 10.5em;
    border-radius: 1em;
    padding: 1.4em;
    transition: background-color calc(0.24s / var(--fg-rate,1));
  }
  & strong {
    font: 7em Georgia;
    letter-spacing: -0.09em;
  }
  & b {
    font-size: 1.38em;
    letter-spacing: -0.04em;
  }
  & small {
    display: block;
    font-size: 0.65em;
    font-weight: 500;
    margin-top: 0.48em;
  }
  & nav {
    margin: 0.8em 0.3em 0;
  }
  & label {
    font: 1em monospace;
  }
  & input {
    width: 2.2em;
    height: 2.5em;
    cursor: pointer;
  }
  & button {
    width: 2.7em;
    height: 2.7em;
    border-radius: 50%;
    background: #ffffff14;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-contrastbench *,
  .fg-contrastbench *::before,
  .fg-contrastbench *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
