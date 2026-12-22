import { useState, useRef } from "react"
import {
  PanelLeftClose,
  PanelLeftOpen,
  Layers,
  Inbox,
  Folder,
  ChartColumn,
  SlidersHorizontal,
} from "lucide-react"
export default function MorphRail({ onChange }: { onChange?: (section: string) => void } = {}) {
  const [tab, select] = useState(2),
    [compact, fold] = useState(false)
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([])
  const items = ["Overview", "Inbox", "Projects", "Insights", "Settings"]
  const icons = [Layers, Inbox, Folder, ChartColumn, SlidersHorizontal]
  const notes = ["All spaces", "4 unread", "8 active", "This week", "Workspace"]
  const colors = ["#baff60", "#ffab79", "#86ebfa", "#c3acff", "#fabeec"]
  function go(i: number) {
    select(i)
    onChange?.(items[i])
  }
  return (
    <div className="fg-morphrail">
      <section data-small={compact}>
        <nav aria-label="Project rail">
          <button
            type="button"
            aria-label="Fold workspace rail"
            aria-expanded={!compact}
            onClick={() => fold(!compact)}
          >
            {compact ? <PanelLeftOpen /> : <PanelLeftClose />}
            <b>Junction</b>
          </button>
          <div className="route">
            <i style={{ translate: "0 " + tab * 100 + "%", backgroundColor: colors[tab] }} />
            {items.map((name, i) => {
              const Icon = icons[i]
              return (
                <button
                  type="button"
                  key={name}
                  ref={(node) => {
                    rowRefs.current[i] = node
                  }}
                  title={name}
                  aria-label={name}
                  aria-pressed={i === tab}
                  onClick={() => go(i)}
                  onKeyDown={(e) => {
                    if (!["ArrowDown", "ArrowUp"].includes(e.key)) return
                    e.preventDefault()
                    const n = (i + (e.key === "ArrowDown" ? 1 : 4)) % 5
                    go(n)
                    rowRefs.current[n]?.focus()
                  }}
                >
                  <Icon />
                  <span>{name}</span>
                </button>
              )
            })}
          </div>
        </nav>
        <aside style={{ color: colors[tab] }}>
          <div key={tab}>
            <small>LINE / 0{tab + 1}</small>
            <svg viewBox="0 0 100 96" aria-hidden="true">
              {Array.from({ length: 6 }, (_, k) => (
                <path
                  key={k}
                  d={
                    "M" +
                    (5 + k * 8) +
                    " 0V" +
                    (10 + tab * 5) +
                    "q0 10 10 16l" +
                    (33 - tab * 5) +
                    " 24q8 6 8 16V96"
                  }
                  stroke="currentColor"
                  strokeWidth="5"
                  fill="none"
                />
              ))}
            </svg>
            <strong>{items[tab]}</strong>
            <span>{notes[tab]}</span>
          </div>
        </aside>
      </section>
      <style>{`
.fg-morphrail {
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  overflow: hidden;
  container-type: size;
  width: 100%;
  height: 100%;
  min-height: 180px;
  font:
    500 14px/1.3 "Inter Variable",
    system-ui,
    sans-serif;
  color: #fff;
  & * {
    box-sizing: border-box;
  }
  & button,
  & input {
    font: inherit;
    color: inherit;
    border: 0;
    background: none;
    padding: 0;
    min-width: 0;
  }
  & button {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.54em;
    transition:
      background-color 0.24s,
      color 0.24s;
  }
  & button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  & :focus-visible {
    outline: 2px solid #39a5ff;
    outline-offset: 2px;
  }
  & input[type="range"] {
    cursor: pointer;
    margin: 0;
  }
  & svg.lucide {
    width: 1.36em;
    height: 1.36em;
    flex: none;
  }
  & section {
    position: relative;
    font-size: clamp(9px, min(3.36cqw, 5cqh), 26px);
  }

  background: radial-gradient(ellipse at 24% 50%, #4164ff, #192f94 60%, #101553);
  & section {
    width: 25em;
    height: 17em;
    display: flex;
    align-items: stretch;
    gap: 0.8em;
  }
  & nav,
  & aside {
    border-radius: 1.45em;
    overflow: hidden;
    background: #0b1232bf;
    backdrop-filter: blur(var(--fg-frost,16px));
    box-shadow:
      inset 1px 1px 1px #fff4,
      0 0.7em 1.2em #07133b44;
  }
  & nav {
    flex: none;
    padding: 0.8em;
    width: 13em;
    transition: width calc(0.5s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(0.2, 0.9, 0.24, 1));
  }
  & button {
    height: 2.55em;
    position: relative;
    justify-content: start;
    gap: 1em;
    padding-left: 0.64em;
    width: 100%;
    border-radius: 0.8em;
    outline-offset: -2px;
  }
  & b {
    font-size: 1.12em;
    letter-spacing: -0.06em;
  }
  & .route {
    position: relative;
  }
  & .route:after {
    content: "";
    position: absolute;
    top: 8%;
    bottom: 8%;
    right: 0.9em;
    width: 0.13em;
    background: #fff3;
    pointer-events: none;
  }
  & .route button:after {
    content: "";
    position: absolute;
    width: 0.55em;
    height: 0.55em;
    border: 2px solid;
    border-radius: 50%;
    background: #19224d;
    right: 0.55em;
    z-index: 1;
  }
  & .route i {
    position: absolute;
    height: 2.55em;
    inset: 0;
    border-radius: 0.86em;
    transition:
      translate calc(0.5s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(0.26, 1.22, 0.31, 1)),
      background-color 0.4s;
  }
  & [aria-pressed="true"] {
    color: #081331;
  }
  & .route [aria-pressed="true"]:after {
    background: white;
  }
  & aside {
    flex: 1;
    padding: 1.4em;
    transition: color 0.3s;
  }
  & aside div {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    animation: junctionEnter calc(0.45s / var(--fg-rate,1));
  }
  & aside svg {
    width: 100%;
    height: 8.4em;
    filter: drop-shadow(0 0 0.5em currentColor);
  }
  & small {
    font: 600 0.88em monospace;
    letter-spacing: 0.12em;
  }
  & strong {
    font-size: 1.45em;
    letter-spacing: -0.055em;
  }
  & aside span {
    font-size: 0.85em;
    color: white;
  }
  & [data-small="true"] nav {
    width: 4.3em;
  }
  & [data-small="true"] nav :is(span, b),
  & [data-small="true"] .route:after,
  & [data-small="true"] .route button:after {
    display: none;
  }
}
@keyframes junctionEnter {
  from {
    opacity: 0.2;
    translate: 0 0.75em;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-morphrail *,
  .fg-morphrail *::before,
  .fg-morphrail *::after {
    animation: none !important;
    transition: none !important;
  }
}
`}</style>
    </div>
  )
}
