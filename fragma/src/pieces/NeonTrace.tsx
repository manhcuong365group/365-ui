import { useState } from "react"
import { Power } from "lucide-react"

export default function NeonTrace() {
  const [word, write] = useState("Saigon"),
    [lit, toggle] = useState(true),
    [hue, tint] = useState("#ff467e")

  return (
    <div className="fg-neontrace">
      <section>
        <div
          style={{ color: hue, fontSize: Math.min(6, 26 / Math.max(word.length, 1)) + "em" }}
          data-lit={lit}
          aria-hidden="true"
        >
          {Array.from(word).map((ch, i) => (
            <i key={i + ch} style={{ animationDelay: i * 0.08 + "s" }}>
              {ch}
            </i>
          ))}
        </div>
        <nav>
          <button
            type="button"
            aria-label="Neon power"
            aria-pressed={lit}
            onClick={() => toggle(!lit)}
          >
            <Power />
          </button>
          <input
            aria-label="Sign text"
            maxLength={10}
            value={word}
            onChange={(e) => write(e.target.value)}
          />
          {["#ff467e", "#48cbff", "#b990ff"].map((c) => (
            <button
              type="button"
              aria-label={"Tube " + c}
              key={c}
              style={{ background: c }}
              aria-pressed={c === hue}
              onClick={() => tint(c)}
            />
          ))}
        </nav>
      </section>
      <style>{`
.fg-neontrace {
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
  background: repeating-linear-gradient(#fff0 0 22px, #0006 23px 24px), radial-gradient(ellipse, #30202f, #090b13);
  & section {
    width: 26em;
    text-align: center;
  }
  & section > div {
    height: 10rem;
    max-height: 55cqh;
    display: flex;
    justify-content: center;
    align-items: center;
    white-space: pre;
    font:
      italic 6em/1 Georgia,
      serif;
    letter-spacing: -0.055em;
  }
  & i {
    color: transparent;
    -webkit-text-stroke: 1.5px #544355;
  }
  & [data-lit="true"] i {
    color: inherit;
    -webkit-text-stroke: 1.6px white;
    text-shadow:
      0 0 0.09em,
      0 0 0.24em,
      0 0 0.6em;
    animation: traceGlow calc(0.63s / var(--fg-rate,1)) both;
  }
  & nav {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.9em;
    padding: 1em;
  }
  & button {
    border-radius: 50%;
    width: 1.7em;
    height: 1.7em;
  }
  & button[aria-pressed="true"] {
    outline: 1px solid white;
    outline-offset: 3px;
  }
  & input {
    background: #ffffff15;
    border-radius: 2em;
    padding: 0.74em 1em;
    width: 10em;
  }
}
@keyframes traceGlow {
  from {
    opacity: 0.1;
    translate: 0 0.14em;
  }
  48% {
    opacity: 0.8;
  }
  65% {
    opacity: 0.35;
  }
  to {
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-neontrace *,
  .fg-neontrace *::before,
  .fg-neontrace *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
