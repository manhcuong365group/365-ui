import { useState } from "react"
import { RotateCcw } from "lucide-react"

export default function PourMeasure({ onChange }: { onChange?: (ml: number[]) => void } = {}) {
  const [mix, set] = useState([85, 65, 70])
  const labels = ["Berry", "Citrus", "Mint"],
    colors = ["#ed456f", "#ffc243", "#65dbaf"]
  function pour(values: number[]) {
    set(values)
    onChange?.(values)
  }

  return (
    <div className="fg-pourmeasure">
      <section>
        <div className="cup">
          {mix.map((v, i) => (
            <i
              key={i}
              data-empty={v === 0}
              style={{ height: v / 3 + "%", backgroundColor: colors[i] }}
            />
          ))}
        </div>
        <div>
          <button type="button" aria-label="Empty glass" onClick={() => pour([0, 0, 0])}>
            <RotateCcw />
            {mix.reduce((a, b) => a + b)} ml
          </button>
          {mix.map((v, i) => (
            <label key={i}>
              {labels[i]}
              <b>{v} ml</b>
              <input
                type="range"
                style={{ accentColor: colors[i] }}
                value={v}
                onChange={(e) => pour(mix.map((n, k) => (i === k ? +e.target.value : n)))}
              />
            </label>
          ))}
        </div>
      </section>
      <style>{`
.fg-pourmeasure {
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
  background: radial-gradient(ellipse at 30% 30%, #433746, #13151b);
  & section {
    display: flex;
    gap: 2.8em;
    align-items: center;
  }
  & .cup {
    display: flex;
    flex-direction: column-reverse;
    position: relative;
    width: 9em;
    height: 14em;
    padding: 0.42em 0.45em 0.9em;
    overflow: hidden;
    border-radius: 1em 1em 2.1em 2.1em;
    box-shadow:
      inset 0 0 0 0.13em #fffa,
      inset 0 -0.6em 1em #fff7,
      0 1em 1.1em #0006;
  }
  & .cup i {
    position: relative;
    background: linear-gradient(70deg, #0003, transparent 60%, #fff5);
    transition: height calc(0.65s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(0.2, 1.27, 0.5, 1));
  }
  & .cup i[data-empty="false"]:before {
    content: "";
    position: absolute;
    top: -0.42em;
    left: 0;
    width: 100%;
    height: 0.9em;
    border-radius: 50%;
    background: inherit;
    box-shadow: inset 0 0.28em 0.4em #fff7;
    animation: pourWave calc(3s / var(--fg-rate,1)) infinite alternate ease-in-out;
  }
  & .cup:after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, #fff1, #fff7 11%, transparent 17%, transparent 73%, #fff7 90%, transparent);
    border-radius: inherit;
  }
  & button {
    font-size: 1.38em;
    font-weight: 650;
  }
  & label {
    display: block;
    margin-top: 1em;
    font-size: 0.94em;
  }
  & b {
    float: right;
  }
  & input {
    display: block;
    width: 12em;
    margin: 0.44em 0;
    cursor: pointer;
  }
}
@keyframes pourWave {
  from {
    rotate: 3deg;
  }
  to {
    rotate: -3deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-pourmeasure *,
  .fg-pourmeasure *::before,
  .fg-pourmeasure *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
