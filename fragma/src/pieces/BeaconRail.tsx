import { useState, useRef } from "react"
import { Shapes, PenTool, Layers3, Star, Plus, Check } from "lucide-react"
import { Optic } from "../fx/Optic"

export default function BeaconRail({ bend = 32 }: { bend?: number } = {}) {
  const [tab, set] = useState(0),
    [pins, pin] = useState(["Blur"])
  const labels = ["Shapes", "Brushes", "Effects", "Favorites"],
    items = [
      ["Ellipse", "Polygon", "Path"],
      ["Pen", "Chalk", "Wash"],
      ["Blur", "Shadow", "Noise"],
      pins,
    ]
  const buttons = useRef<HTMLButtonElement[]>([])

  return (
    <div className="fg-beaconrail">
      <section
        onKeyDown={(e) => {
          if (e.key === "Escape" && tab >= 0) {
            e.preventDefault()
            e.stopPropagation()
            buttons.current[tab].focus()
            set(-1)
          }
        }}
      >
        <nav>
          <Optic power={bend} tint="#1e142963" />
          {[Shapes, PenTool, Layers3, Star].map((Icon, i) => (
            <button
              type="button"
              ref={(el) => {
                if (el) buttons.current[i] = el
              }}
              key={i}
              aria-expanded={tab === i}
              aria-label={labels[i]}
              onClick={() => set(tab === i ? -1 : i)}
            >
              <Icon />
            </button>
          ))}
        </nav>
        {tab >= 0 && (
          <aside key={tab}>
            <b>{labels[tab]}</b>
            {items[tab].length === 0 && <small>Pin a shortcut first</small>}
            {items[tab].map((v) => (
              <button
                type="button"
                key={v}
                aria-pressed={pins.includes(v)}
                onClick={() => pin(pins.includes(v) ? pins.filter((a) => a !== v) : [...pins, v])}
              >
                {v}
                {pins.includes(v) ? <Check /> : <Plus />}
              </button>
            ))}
          </aside>
        )}
      </section>
      <style>{`
.fg-beaconrail {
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
  background:
    radial-gradient(ellipse at 75% 25%, #fe9067 0%, #fb4781 19%, transparent 48%),
    radial-gradient(ellipse at 34% 67%, #8a6aff, #321559 58%);
  & section {
    display: flex;
    align-items: center;
    gap: 1em;
  }
  & nav {
    position: relative;
    isolation: isolate;
    border-radius: 42px;
    padding: 0.5em;
    display: grid;
    gap: 0.35em;
  }
  & button {
    border-radius: 3em;
    padding: 0.9em;
  }
  & [aria-expanded="true"] {
    background: white;
    color: #4e267f;
    box-shadow: 0 0.5em 0.8em #28133133;
  }
  & aside {
    border-radius: 1.8em;
    background: #28163177;
    box-shadow:
      inset 0 1px 1px #fff9,
      0 0.6em 1em #21103744;
    backdrop-filter: blur(var(--fg-frost,16px));
    padding: 1.25em;
    width: 14em;
    max-height: 15em;
    overflow: auto;
    animation: beamFly calc(0.42s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(0.25, 1.18, 0.32, 1));
  }
  & aside button {
    width: 100%;
    justify-content: space-between;
    padding: 0.72em;
  }
  & aside button:hover {
    background: #fff2;
  }
  & b {
    display: block;
    margin-bottom: 0.42em;
    font-size: 1.3em;
    letter-spacing: -0.05em;
  }
}
@keyframes beamFly {
  from {
    opacity: 0;
    translate: -1.3em;
    scale: 0.64;
    transform-origin: left;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-beaconrail *,
  .fg-beaconrail *::before,
  .fg-beaconrail *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
