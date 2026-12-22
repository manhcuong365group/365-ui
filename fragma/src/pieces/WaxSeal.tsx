import { useState, useRef, useEffect } from "react"
import { Feather, Check } from "lucide-react"

export default function WaxSeal({ onChange }: { onChange?: (sealed: boolean) => void } = {}) {
  const [sealed, set] = useState(false),
    [active, press] = useState(false)
  const timer = useRef(0)
  function cancel() {
    window.clearTimeout(timer.current)
    timer.current = 0
    press(false)
  }
  useEffect(() => () => clearTimeout(timer.current), [])
  function start() {
    if (sealed || timer.current) return
    press(true)
    timer.current = window.setTimeout(() => {
      cancel()
      set(true)
      onChange?.(true)
    }, 750)
  }

  return (
    <div className="fg-waxseal">
      <section>
        <div />
        <button
          type="button"
          aria-label="Seal letter"
          aria-pressed={sealed}
          data-hold={active}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            if (sealed) {
              set(false)
              onChange?.(false)
            } else start()
          }}
          onPointerUp={cancel}
          onPointerCancel={cancel}
          onBlur={cancel}
          onKeyDown={(e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault()
              if (!e.repeat) {
                if (sealed) {
                  set(false)
                  onChange?.(false)
                } else start()
              }
            }
          }}
          onKeyUp={cancel}
          onClick={(e) => {
            if (!e.detail) {
              set(!sealed)
              onChange?.(!sealed)
            }
          }}
        >
          {sealed ? <Check /> : <Feather />}
        </button>
        <span aria-live="polite">
          {sealed ? "Sealed · Break seal" : active ? "Pressing…" : "Hold to seal"}
        </span>
      </section>
      <style>{`
.fg-waxseal {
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
  background: #b7a18a;
  & section {
    display: grid;
    place-items: center;
    width: 23em;
    height: 14.8em;
    border-radius: 0.4em;
    background: linear-gradient(160deg, #f2dfc5, #e9d6bc);
    box-shadow: 0 1em 2em #52250f55;
    color: #60321b;
  }
  & section > div {
    position: absolute;
    inset: 0;
    filter: drop-shadow(0 3px 2px #61331955);
  }
  & section > div:before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(45deg, #f2dec2, #fff6e3);
    clip-path: polygon(0 0, 100% 0, 100% 9%, 50% 66%, 0 9%);
  }
  & button {
    user-select: none;
    touch-action: none;
    position: relative;
    width: 6.4em;
    height: 6.4em;
    border-radius: 46% 54% 50% 43%;
    background: radial-gradient(ellipse at 56% 60%, #c94338, #8f0e14 58%, #ff6055 63%, #a81119 70%);
    box-shadow:
      inset 0 0.18em 0.3em #ffaea3,
      inset 0 -0.3em 0.4em #5e0809,
      0 0.5em 0.7em #68221366;
    color: #ffd8ae;
    transition: scale 0.4s;
  }
  & button svg.lucide {
    width: 2.4em;
    height: 2.4em;
    filter: drop-shadow(0 2px 1px #5e0000);
  }
  & button:after {
    position: absolute;
    content: "";
    inset: 0.6em;
    border-radius: 50%;
    border: 1px dashed #ffcf9e;
  }
  & button[data-hold="true"] {
    scale: 0.83;
    transition-duration: 0.75s;
  }
  & button[aria-pressed="true"] {
    scale: 1.1;
    animation: waxStamp calc(0.42s / var(--fg-rate,1));
  }
  & span {
    position: absolute;
    bottom: 1.7em;
    font: italic 1.12em Georgia;
  }
}
@keyframes waxStamp {
  50% {
    scale: 1.34;
    box-shadow: 0 0 0 1em #e3945144;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-waxseal *,
  .fg-waxseal *::before,
  .fg-waxseal *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
