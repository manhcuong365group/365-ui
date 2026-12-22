import { useState } from "react"
import { Pencil, Eraser, PaintBucket, Pipette, Type, Scissors, Plus } from "lucide-react"

export default function PolarMenu({ onSelect }: { onSelect?: (name: string) => void } = {}) {
  const [n, set] = useState(1),
    [open, show] = useState(true)
  const labels = ["Draw", "Erase", "Fill", "Sample", "Type", "Cut"],
    icons = [Pencil, Eraser, PaintBucket, Pipette, Type, Scissors],
    Icon = icons[n]
  function select(i: number) {
    set(i)
    onSelect?.(labels[i])
  }

  return (
    <div className="fg-polarmenu">
      <section>
        <nav
          aria-label="Drawing tools"
          data-open={open}
          onKeyDown={(e) => {
            if (!open || !["ArrowLeft", "ArrowRight"].includes(e.key)) return
            e.preventDefault()
            const next = (n + (e.key === "ArrowRight" ? 1 : 5)) % 6
            select(next)
            e.currentTarget.querySelectorAll("button")[next + 1].focus()
          }}
        >
          <i style={{ rotate: n * 60 + "deg" }} />
          <button
            type="button"
            aria-label="Toggle tools"
            aria-expanded={open}
            onClick={() => show(!open)}
          >
            {open ? (
              <>
                <Icon />
                {labels[n]}
              </>
            ) : (
              <Plus />
            )}
          </button>
          {icons.map((Glyph, i) => (
            <button
              type="button"
              key={i}
              tabIndex={open ? 0 : -1}
              aria-hidden={!open}
              aria-label={labels[i]}
              aria-pressed={i === n}
              onClick={() => select(i)}
              style={{
                translate: open
                  ? 6.4 * Math.sin((i * Math.PI) / 3) +
                    "em " +
                    -6.4 * Math.cos((i * Math.PI) / 3) +
                    "em"
                  : "0",
                transitionDelay: i * 0.022 + "s",
              }}
            >
              <Glyph />
            </button>
          ))}
        </nav>
      </section>
      <style>{`
.fg-polarmenu {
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
    radial-gradient(#20212333 0.7px, transparent 1px) 0 0 /10px 10px,
    #ebece9;
  color: #1a1916;
  & nav {
    display: grid;
    place-items: center;
    width: 17.5em;
    height: 17.5em;
    border-radius: 50%;
    background: #242528;
    box-shadow:
      0 0.7em 1em #0003,
      inset 0 0 0 0.3em #333438;
    transition: 0.46s;
  }
  & button,
  & i {
    position: absolute;
    border-radius: 50%;
    transition: all calc(0.45s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(0.35, 1.3, 0.4, 1));
  }
  & button {
    color: white;
    width: 3.6em;
    height: 3.6em;
  }
  & button:first-of-type {
    flex-direction: column;
    z-index: 1;
    width: 7em;
    height: 7em;
    background: #353639;
    box-shadow:
      inset 0 0.1em #fff4,
      0 0.3em 0.9em #0009;
  }
  & i {
    inset: 0;
  }
  & i:after {
    content: "";
    display: block;
    margin: 0.55em auto;
    width: 3.6em;
    height: 3.6em;
    border-radius: 50%;
    background: var(--fg-accent,#ff6732);
  }
  & [data-open="false"] {
    background: transparent;
    box-shadow: none;
  }
  & [data-open="false"] :is(i, button:not(:first-of-type)) {
    opacity: 0;
    pointer-events: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-polarmenu *,
  .fg-polarmenu *::before,
  .fg-polarmenu *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
