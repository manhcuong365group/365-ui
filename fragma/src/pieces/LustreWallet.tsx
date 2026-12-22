import { useState } from "react"
import { Layers3, ChevronLeft, ChevronRight, ScanLine, Rotate3D } from "lucide-react"

export default function LustreWallet({ onSelect }: { onSelect?: (name: string) => void } = {}) {
  const [index, choose] = useState(0),
    [back, turn] = useState(false)
  const passes = [
    ["Opal", "Studio access", "A · 024", "135deg,#aec2ff,#ffc1c9 42%,#feeecc 58%,#78dace"],
    ["Ember", "Gallery entry", "B · 109", "35deg,#f6614c,#ffb352,#fff5d8"],
    ["Lagoon", "Cinema club", "C · 043", "130deg,#9fe5ff,#95f5b6,#1378fc"],
  ]
  function shift(step: number) {
    const i = (index + step + 3) % 3
    choose(i)
    turn(false)
    onSelect?.(passes[i][0])
  }

  return (
    <div className="fg-lustrewallet">
      <section>
        <div
          className="stack"
          onPointerMove={(e) => {
            const el = e.currentTarget,
              r = el.getBoundingClientRect()
            if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
            el.style.setProperty("--foil", (100 * (e.clientX - r.left)) / r.width + "%")
            el.style.setProperty(
              "--tilt",
              ((e.clientX - r.left - r.width / 2) / r.width) * 24 + "deg",
            )
          }}
          onPointerLeave={(e) => e.currentTarget.style.setProperty("--tilt", "0deg")}
        >
          {passes.map(([name, , , color], i) => {
            const z = (i - index + 3) % 3
            return (
              <div
                key={name}
                className="pass"
                style={{
                  zIndex: 3 - z,
                  translate: "0 " + -z * 10 + "%",
                  scale: 1 - z * 0.065,
                  background: "linear-gradient(" + color + ")",
                }}
              />
            )
          })}
          <button
            type="button"
            aria-label="Flip membership pass"
            aria-pressed={back}
            onClick={() => turn(!back)}
            key={index}
          >
            <div className="front">
              <span>
                <Layers3 /> {passes[index][1]}
              </span>
              <strong>{passes[index][0]}</strong>
              <span>
                {passes[index][2]} <Rotate3D />
              </span>
              <i />
            </div>
            <div className="back">
              <ScanLine />
              <strong>{passes[index][2]}</strong>
              <small>{passes[index][1]} · Sample pass</small>
            </div>
          </button>
        </div>
        <nav aria-label="Wallet passes">
          <button type="button" aria-label="Previous pass" onClick={() => shift(-1)}>
            <ChevronLeft />
          </button>
          {passes.map(([name], i) => (
            <button
              type="button"
              key={name}
              aria-label={name}
              aria-pressed={i === index}
              onClick={() => shift(i - index)}
            >
              <i />
            </button>
          ))}
          <button type="button" aria-label="Next pass" onClick={() => shift(1)}>
            <ChevronRight />
          </button>
        </nav>
      </section>
      <style>{`
.fg-lustrewallet {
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
  background: radial-gradient(ellipse at 45% 30%, #3c3454, #0e0f17 80%);
  & section {
    margin-top: 1.8em;
    perspective: 40em;
  }
  & .stack {
    width: 20.5em;
    height: 12em;
    transform: rotateY(var(--tilt, -6deg)) rotateX(5deg);
    transition: transform 0.22s;
  }
  & .pass,
  & .stack button,
  & .front,
  & .back {
    position: absolute;
    inset: 0;
    border-radius: 1.45em;
    box-shadow:
      inset 1px 1px 2px white,
      inset -1px -1px 2px #ffffffcc,
      0 0.5em 1em #120b242a;
  }
  & .pass {
    transition:
      translate calc(0.48s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(0.2, 1.4, 0.35, 1)),
      scale 0.46s;
  }
  & .stack button {
    z-index: 4;
    width: 100%;
    height: 100%;
    color: #1c142d;
    transform-style: preserve-3d;
    transition: transform calc(0.6s / var(--fg-rate,1));
  }
  & .stack button[aria-pressed="true"] {
    transform: rotateY(180deg);
  }
  & .front,
  & .back {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    padding: 1.45em;
    overflow: hidden;
    backface-visibility: hidden;
    background: linear-gradient(110deg, transparent 10%, #fff9 35%, transparent 50%, #dcfff674 75%, transparent)
      var(--foil, 30%) 0 / 240% 100%;
    backdrop-filter: blur(3px);
  }
  & .back {
    transform: rotateY(180deg);
    align-items: center;
    background: #f7f4ff77;
  }
  & .front i {
    position: absolute;
    right: -1em;
    top: 0.8em;
    width: 10em;
    height: 10em;
    background: repeating-radial-gradient(ellipse at 50% 50%, #493d8c 0 0.06em, transparent 0.09em 0.23em);
    border-radius: 50%;
    mask-image: radial-gradient(ellipse, #0000 17%, #000 24%, #000 61%, #0000 72%);
    transform: skew(-12deg);
    animation: foilSpin calc(14s / var(--fg-rate,1)) infinite alternate ease-in-out;
  }
  & strong {
    font: italic 3.5em/1 Georgia;
    letter-spacing: -0.06em;
  }
  & span {
    display: flex;
    align-items: center;
    gap: 0.6em;
    font-size: 0.88em;
    letter-spacing: 0.03em;
  }
  & nav {
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 1.2em auto 0;
    width: max-content;
    padding: 0.22em 0.4em;
    background: #fff1;
    border-radius: 5em;
    box-shadow: inset 0 1px 1px #fff6;
    backdrop-filter: blur(var(--fg-frost,16px));
  }
  & nav button {
    width: 2.8em;
    height: 2.45em;
  }
  & nav button:has(i) {
    width: 1.7em;
  }
  & nav i {
    width: 0.55em;
    height: 0.55em;
    border-radius: 3em;
    background: #fff6;
    transition: 0.32s;
  }
  & nav [aria-pressed="true"] i {
    width: 1.35em;
    background: white;
  }
}
@keyframes foilSpin {
  to {
    transform: skew(20deg) rotate(130deg) scale(0.88, 1.18);
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-lustrewallet *,
  .fg-lustrewallet *::before,
  .fg-lustrewallet *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
