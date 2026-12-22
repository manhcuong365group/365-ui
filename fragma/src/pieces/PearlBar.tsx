import { useState } from "react"
import { House, Heart, Compass, Plus, Camera, NotebookPen, Link2 } from "lucide-react"
import { Optic } from "../fx/Optic"

export default function PearlBar({
  bend = 32,
  onSelect,
}: { bend?: number; onSelect?: (name: string) => void } = {}) {
  const [active, pick] = useState(1),
    [open, toggle] = useState(false),
    [item, show] = useState("")
  const tabs = ["Home", "Discover", "Likes"],
    tools = ["Photo", "Note", "Link"]

  return (
    <div className="fg-pearlbar">
      <section>
        <strong style={{ visibility: open ? "hidden" : "visible" }} key={item || active}>
          {item || tabs[active]}
        </strong>
        <nav>
          <div>
            <Optic power={bend} blur={4} tint="#1125423b" />
            <i style={{ translate: active * 100 + "% 0" }}>
              <Optic power={bend} blur={1} tint="#f4fcff5c" />
            </i>
            {[House, Compass, Heart].map((Icon, i) => (
              <button
                type="button"
                aria-label={tabs[i]}
                key={i}
                aria-pressed={active === i}
                onClick={() => {
                  pick(i)
                  show("")
                  toggle(false)
                  onSelect?.(tabs[i])
                }}
              >
                <Icon />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-label="New item"
            onClick={() => toggle(!open)}
          >
            <Optic power={bend} tint="#19274b80" />
            <Plus />
          </button>
          {open && (
            <aside>
              {[Camera, NotebookPen, Link2].map((Icon, i) => (
                <button
                  type="button"
                  aria-label={tools[i]}
                  key={i}
                  style={{ animationDelay: i * 0.044 + "s" }}
                  onClick={() => {
                    show(tools[i])
                    toggle(false)
                    onSelect?.(tools[i])
                  }}
                >
                  <Icon />
                </button>
              ))}
            </aside>
          )}
        </nav>
      </section>
      <style>{`
.fg-pearlbar {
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
    linear-gradient(#18292e11, #161d3066),
    url("/images/1464822759023-fed622ff2c3b.webp") center/cover;
  & section {
    text-align: center;
  }
  & strong {
    display: block;
    font: italic 4em Georgia;
    letter-spacing: -0.055em;
    text-shadow: 0 0.14em 0.3em #13162477;
    animation: pearlPop calc(0.45s / var(--fg-rate,1));
  }
  & nav,
  & nav > div,
  & aside {
    display: flex;
    position: relative;
    isolation: isolate;
    border-radius: 80px;
  }
  & nav {
    margin-top: 3em;
    gap: 0.9em;
  }
  & nav > div {
    padding: 0.42em;
  }
  & button,
  & i {
    width: 5em;
    height: 4em;
    position: relative;
    isolation: isolate;
    border-radius: 64px;
  }
  & nav > button {
    width: 4.84em;
    height: 4.84em;
  }
  & button svg.lucide {
    width: 1.86em;
    height: 1.86em;
    transition: rotate 0.3s;
  }
  & button[aria-expanded="true"] svg.lucide {
    rotate: 135deg;
  }
  & button[aria-pressed="true"] {
    color: #092c52;
  }
  & i {
    position: absolute;
    transition: translate calc(0.55s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(0.21, 1.25, 0.31, 1));
  }
  & aside {
    position: absolute;
    bottom: 115%;
    right: 0;
    gap: 0.52em;
  }
  & aside button {
    background: #fafbffed;
    color: #0b293d;
    box-shadow: 0 0.4em 0.7em #0003;
    width: 4em;
    animation: pearlPop calc(0.36s / var(--fg-rate,1)) both;
  }
}
@keyframes pearlPop {
  from {
    opacity: 0;
    scale: 0.54;
    translate: 0 1em;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-pearlbar *,
  .fg-pearlbar *::before,
  .fg-pearlbar *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
