import { useState } from "react"
import { Scan } from "lucide-react"

export default function ArchiveLens() {
  const [point, move] = useState([56, 50]),
    [font, set] = useState(0)
  const print = (
    <div className="sheet">
      <small>FORM No. 0{font + 1}</small>
      <strong style={{ fontFamily: ["Georgia", "system-ui", "monospace"][font] }}>Rêve</strong>
      <span>PARIS • ÉDITION 26</span>
    </div>
  )
  function place(x: number, y: number) {
    move([x, y].map((a) => Math.max(0, Math.min(100, a))))
  }

  return (
    <div className="fg-archivelens">
      <section>
        <button
          type="button"
          aria-label="Change type proof"
          onClick={() => set((font + 1) % 3)}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            place((100 * (e.clientX - r.left)) / r.width, (100 * (e.clientY - r.top)) / r.height)
          }}
          onKeyDown={(e) => {
            if (e.key.startsWith("Arrow")) {
              e.preventDefault()
              place(
                point[0] + (e.key === "ArrowRight" ? 5 : e.key === "ArrowLeft" ? -5 : 0),
                point[1] + (e.key === "ArrowDown" ? 5 : e.key === "ArrowUp" ? -5 : 0),
              )
            }
          }}
        >
          {print}
          <div className="lens" style={{ left: point[0] + "%", top: point[1] + "%" }}>
            <div
              style={{
                position: "absolute",
                left: 50 - (point[0] * 26) / 9 + "%",
                top: 50 - (point[1] * 17) / 9 + "%",
                transformOrigin: point.join("% ") + "%",
                scale: 1.85,
              }}
            >
              {print}
            </div>
          </div>
          <Scan />
        </button>
      </section>
      <style>{`
.fg-archivelens {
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
  background: #ebe9e2;
  color: #211e20;
  & button {
    position: relative;
    cursor: crosshair;
    touch-action: none;
  }
  & .sheet {
    display: grid;
    place-items: center;
    width: 26em;
    height: 17em;
    background: repeating-linear-gradient(transparent 0 calc(2em - 1px), #cc614055 2em), #ebe9e2;
  }
  & strong {
    font-size: 9.4em;
    line-height: 1;
    letter-spacing: -0.085em;
    font-weight: 500;
  }
  & small,
  & span {
    font-size: 0.76em;
    letter-spacing: 0.31em;
  }
  & .lens {
    position: absolute;
    width: 9em;
    height: 9em;
    border-radius: 50%;
    overflow: hidden;
    translate: -50% -50%;
    box-shadow: 0.4em 0.9em 1em #1d1d2a55;
    pointer-events: none;
    transition: scale calc(0.36s / var(--fg-rate,1));
  }
  & .lens:after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    box-shadow:
      inset 0 0 0 0.12em #fff,
      inset 0.2em 0.15em 0.32em 0.12em #0009,
      inset -0.4em -0.5em 0.5em #fdfdffcf;
    background: linear-gradient(125deg, #fff9 9%, transparent 37%, #76aeee1a 68%, #fff7);
  }
  & .lens strong {
    color: var(--fg-accent,#1535c3);
  }
  & button:active .lens {
    scale: 1.13;
  }
  & svg {
    position: absolute;
    top: 0.45em;
    left: 0.4em;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-archivelens *,
  .fg-archivelens *::before,
  .fg-archivelens *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
