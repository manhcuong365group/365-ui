import { useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

export default function VinylCrate() {
  const [n, set] = useState(0),
    [open, pull] = useState(false)
  const discs = [
    ["Tonic", "#ff6738", "Melon", "Fig", "Guava"],
    ["Cove", "#a9e2ee", "Stone", "Tide", "Coral"],
    ["Frame", "#dded83", "Focal", "Red", "Light"],
  ]
  const [title, hue, ...tracks] = discs[n]
  function step(k: number) {
    set((n + k + 3) % 3)
    pull(false)
  }

  return (
    <div className="fg-vinylcrate">
      <section
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault()
            step(e.key === "ArrowLeft" ? -1 : 1)
          }
        }}
      >
        <button
          type="button"
          key={n}
          aria-label="Show tracklist"
          aria-expanded={open}
          onClick={() => pull(!open)}
        >
          <i style={{ backgroundColor: hue }} />
          <div style={{ backgroundColor: hue }}>
            <strong>{title}</strong>
            {open ? (
              tracks.map((t, i) => (
                <span key={t}>
                  0{i + 1} / {t}
                </span>
              ))
            ) : (
              <b style={{ rotate: n * 35 + "deg" }} />
            )}
          </div>
        </button>
        <nav>
          <button type="button" aria-label="Previous record" onClick={() => step(-1)}>
            <ArrowLeft />
          </button>
          <small>SIDE A · 0{n + 1} / 03</small>
          <button type="button" aria-label="Next record" onClick={() => step(1)}>
            <ArrowRight />
          </button>
        </nav>
      </section>
      <style>{`
.fg-vinylcrate {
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
  background: #e3decf;
  color: #151513;
  & section {
    width: 22em;
  }
  & section > button {
    margin-left: 1em;
    position: relative;
    width: 13em;
    height: 13em;
    animation: vinylIn calc(0.55s / var(--fg-rate,1));
  }
  & i,
  & section > button div {
    position: absolute;
    inset: 0;
    box-shadow: 0 0.6em 1.1em #19151055;
  }
  & i {
    border-radius: 50%;
    background:
      radial-gradient(circle, #101012 3%, transparent 3.6% 21%, #101014 22% 24%, transparent 25%),
      conic-gradient(transparent 24%, #ffffff50, transparent 39% 72%, #ffffff38, transparent 95%);
    translate: 46%;
    transition: translate calc(0.66s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(0.17, 1.17, 0.33, 1));
  }
  & i:after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: repeating-radial-gradient(#161615 0 2px, #353534 2px 3px);
    mask-image: radial-gradient(transparent 23%, black 24%);
    z-index: -1;
  }
  & [aria-expanded="true"] i {
    translate: 70%;
    animation: vinylRoll calc(5s / var(--fg-rate,1)) linear infinite;
  }
  & section > button div {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    overflow: hidden;
    padding: 1em;
  }
  & strong {
    font-size: 3em;
    letter-spacing: -0.1em;
  }
  & span {
    line-height: 2;
  }
  & b {
    background: repeating-radial-gradient(ellipse at center, #171613 0 0.51em, transparent 0.55em 0.99em);
    width: 14em;
    height: 12em;
    position: absolute;
    top: 5.5em;
    left: 2em;
  }
  & nav {
    margin-top: 1.4em;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  & nav button {
    width: 3em;
    height: 2.55em;
    border: 1px solid;
    border-radius: 2em;
  }
  & small {
    letter-spacing: 0.12em;
  }
}
@keyframes vinylIn {
  from {
    translate: 2em;
    opacity: 0;
  }
}
@keyframes vinylRoll {
  to {
    rotate: 360deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-vinylcrate *,
  .fg-vinylcrate *::before,
  .fg-vinylcrate *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
