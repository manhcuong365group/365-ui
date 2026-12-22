import { useState } from "react"
import { Power, Lightbulb } from "lucide-react"

export default function RelayToggle() {
  const [a, A] = useState(true),
    [b, B] = useState(false),
    [mode, set] = useState(1)
  const value = [a && b, a || b, a !== b][mode]

  return (
    <div className="fg-relaytoggle">
      <section>
        <svg viewBox="0 0 260 140" aria-hidden="true">
          {[
            "M30 30H69 Q82 30 82 43V58 Q82 70 95 70H130",
            "M30 110H69 Q82 110 82 97V82 Q82 70 95 70H130",
            "M130 70H234",
          ].map((d, i) => (
            <path d={d} key={i} data-on={[a, b, value][i]} strokeWidth="3" fill="none" />
          ))}
        </svg>
        {[a, b].map((v, i) => (
          <button
            type="button"
            aria-label={"Signal " + (i ? "B" : "A")}
            key={i}
            aria-pressed={v}
            style={{ top: i ? "79%" : "21%" }}
            onClick={() => (i ? B(!b) : A(!a))}
          >
            <Power />
            {i ? "B" : "A"}
          </button>
        ))}
        <button type="button" className="gate" onClick={() => set((mode + 1) % 3)}>
          {["AND", "OR", "XOR"][mode]}
        </button>
        <span aria-live="polite" data-on={value}>
          <Lightbulb />
          {value ? "ON" : "OFF"}
        </span>
      </section>
      <style>{`
.fg-relaytoggle {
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
    radial-gradient(#fff2 1px, transparent 1.2px) 0 0/14px 14px,
    #101716;
  & section {
    width: 25em;
    aspect-ratio: 260/140;
    --wire: var(--fg-accent,#96ffbb);
  }
  & button,
  & span {
    position: absolute;
    translate: -50% -50%;
    left: 11%;
    top: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.46em;
    flex-direction: column;
    width: 5em;
    height: 5em;
    background: #1f2724;
    border-radius: 1.35em;
    box-shadow:
      inset 0 1px 2px #fff4,
      0 0.34em #070c0b;
  }
  & .gate {
    left: 50%;
    font-weight: 750;
    border-radius: 50%;
    background: #3b4743;
  }
  & span {
    left: 89%;
  }
  & section > svg path {
    stroke: #4a5551;
  }
  & section > svg path[data-on="true"] {
    stroke: var(--wire);
    stroke-dasharray: 8 5;
    animation: relayFlow calc(0.75s / var(--fg-rate,1)) infinite linear;
  }
  & [aria-pressed="true"],
  & span[data-on="true"] {
    color: var(--wire);
    box-shadow:
      inset 0 0 0.75em #8effbd4a,
      0 0 1.5em #8effbd29;
  }
}
@keyframes relayFlow {
  to {
    stroke-dashoffset: -39;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-relaytoggle *,
  .fg-relaytoggle *::before,
  .fg-relaytoggle *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
