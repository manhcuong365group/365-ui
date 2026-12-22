import { useState } from "react"
import { Check, ArrowRight, RotateCcw } from "lucide-react"

export default function FocusRail() {
  const [step, go] = useState(1),
    [picks, choose] = useState([0, 1, 0])
  const stages = ["Canvas", "Theme", "Density"],
    items = [
      ["Web", "Phone"],
      ["Sand", "Forest"],
      ["Comfy", "Compact"],
    ]

  return (
    <div className="fg-focusrail">
      <section>
        <nav>
          {stages.map((s, i) => (
            <button
              type="button"
              key={s}
              aria-current={step === i ? "step" : undefined}
              onClick={() => go(i)}
            >
              <i>{i < step ? <Check /> : i + 1}</i>
              {s}
            </button>
          ))}
        </nav>
        <div key={step}>
          <strong>{stages[step] || "Review"}</strong>
          {step < 3
            ? items[step].map((v, i) => (
                <button
                  type="button"
                  aria-pressed={picks[step] === i}
                  key={v}
                  onClick={() => choose(picks.map((p, j) => (j === step ? i : p)))}
                >
                  {v}
                  {picks[step] === i && <Check />}
                </button>
              ))
            : picks.map((v, i) => <span key={i}>{items[i][v]}</span>)}
          <button type="button" onClick={() => go((step + 1) % 4)}>
            {step === 3 ? (
              <>
                <RotateCcw />
                Edit
              </>
            ) : (
              <>
                Continue
                <ArrowRight />
              </>
            )}
          </button>
        </div>
      </section>
      <style>{`
.fg-focusrail {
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
  background: #9fbaa0;
  color: #123427;
  & section {
    display: flex;
    gap: 1em;
    padding: 0.8em;
    border-radius: 1.7em;
    background: #faf8eb;
    width: 24em;
    box-shadow: 0 1em 1.5em #19251633;
  }
  & nav {
    background: #123427;
    border-radius: 1.2em;
    color: white;
    padding: 1em 0.6em;
    width: 44%;
    display: grid;
  }
  & nav button {
    justify-content: flex-start;
    opacity: 0.65;
  }
  & nav [aria-current] {
    opacity: 1;
  }
  & i {
    border: 1px solid;
    border-radius: 50%;
    display: grid;
    place-items: center;
    width: 2.05em;
    height: 2.05em;
    font-style: normal;
  }
  & [aria-current] i {
    background: #c3ef9c;
    color: #123427;
  }
  & section > div {
    display: grid;
    flex: 1;
    gap: 0.5em;
    padding: 0.66em;
    animation: setupMove calc(0.34s / var(--fg-rate,1));
  }
  & strong {
    font-size: 1.4em;
  }
  & section > div button {
    height: 3em;
    border-radius: 0.7em;
    box-shadow: inset 0 0 0 1px #12342735;
  }
  & button[aria-pressed="true"] {
    background: #d7eebc;
  }
  & section > div button:last-child {
    background: #123427;
    color: white;
  }
}
@keyframes setupMove {
  from {
    opacity: 0;
    translate: 1em;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-focusrail *,
  .fg-focusrail *::before,
  .fg-focusrail *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
