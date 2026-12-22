import { useState, useRef } from "react"
import { Menu, X, ArrowUpRight } from "lucide-react"

export default function IndexHeader({ onNavigate }: { onNavigate?: (page: string) => void } = {}) {
  const [open, toggle] = useState(false),
    [i, go] = useState(0)
  const pages = ["Stories", "Culture", "Spaces", "About"]
  const trigger = useRef<HTMLButtonElement>(null)
  function close() {
    toggle(false)
    trigger.current?.focus()
  }

  return (
    <div className="fg-indexheader">
      <section
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            e.stopPropagation()
            e.preventDefault()
            close()
          }
        }}
        style={{ background: ["#fc5934", "#f0cf53", "#bc9bed", "#aacabc"][i] }}
      >
        <header>
          <b>FORM / 26</b>
          <button
            type="button"
            ref={trigger}
            aria-expanded={open}
            aria-label="Chapter menu"
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </header>
        {open ? (
          <nav>
            {pages.map((name, j) => (
              <button
                type="button"
                key={name}
                style={{ animationDelay: j * 0.045 + "s" }}
                onClick={() => {
                  go(j)
                  close()
                  onNavigate?.(name)
                }}
              >
                <small>0{j + 1}</small>
                {name}
                <ArrowUpRight />
              </button>
            ))}
          </nav>
        ) : (
          <div key={i}>
            <i>0{i + 1}</i>
            <strong>{pages[i]}</strong>
          </div>
        )}
      </section>
      <style>{`
.fg-indexheader {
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
  color: #151312;
  & section {
    width: 100%;
    height: 100%;
    padding: 1.4em 2em;
    transition: background 0.43s;
  }
  & header,
  & nav button {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 0.6em;
    border-bottom: 1px solid;
  }
  & header button {
    width: 2.6em;
    height: 2.6em;
    background: #161414;
    color: white;
    border-radius: 50%;
  }
  & b {
    font-weight: 900;
    letter-spacing: -0.06em;
    font-size: 1.37em;
  }
  & section > div {
    position: absolute;
    inset: 29% 7% 9%;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
  }
  & i {
    position: absolute;
    right: 0;
    top: 0;
    font: italic 5em/0.9 Georgia;
    color: #ffffff94;
  }
  & strong {
    font-size: 6em;
    line-height: 0.95;
    letter-spacing: -0.1em;
    font-weight: 650;
    position: relative;
  }
  & nav button,
  & section > div {
    animation: chapterOpen calc(0.48s / var(--fg-rate,1)) both;
  }
  & nav button {
    width: 100%;
    font-size: 1.7em;
    font-weight: 600;
    letter-spacing: -0.06em;
    height: 1.78em;
    padding: 0;
  }
  & nav button:hover {
    padding-left: 0.45em;
  }
  & small {
    font-size: 0.5em;
  }
  & nav svg.lucide {
    margin-left: auto;
    width: 0.86em;
  }
}
@keyframes chapterOpen {
  from {
    opacity: 0;
    translate: 0 1em;
    filter: blur(4px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-indexheader *,
  .fg-indexheader *::before,
  .fg-indexheader *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
