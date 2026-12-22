import { useState, useEffect } from "react"
import { Play, Pause, Scissors } from "lucide-react"

export default function RibbonTrim({
  onTrim,
}: { onTrim?: (start: number, end: number) => void } = {}) {
  const [a, left] = useState(4),
    [b, right] = useState(23),
    [head, seek] = useState(4),
    [running, play] = useState(false)
  useEffect(() => {
    if (!running) return
    const t = setInterval(() => seek((n) => (n >= b ? a : Math.min(b, n + 0.1))), 100)
    return () => clearInterval(t)
  }, [running, a, b])
  const photo = "/images/1470252649378-9c29740c9fa8.webp"

  return (
    <div className="fg-ribbontrim">
      <section>
        <div
          className="still"
          style={{
            backgroundImage: "url(" + photo + ")",
            backgroundPosition: (head / 30) * 100 + "% 48%",
          }}
        >
          <button
            type="button"
            aria-label="Play selection"
            aria-pressed={running}
            onClick={() => play(!running)}
          >
            {running ? <Pause /> : <Play />}
          </button>
          <b>{head.toFixed(1)} s</b>
        </div>
        <div className="strip" style={{ backgroundImage: "url(" + photo + ")" }}>
          <i style={{ left: (a / 30) * 100 + "%", right: ((30 - b) / 30) * 100 + "%" }} />
          <span style={{ left: (head / 30) * 100 + "%" }} />
        </div>
        <label>
          In {a}s
          <input
            aria-label="Trim start"
            type="range"
            max={b - 1}
            value={a}
            onChange={(e) => {
              left(+e.target.value)
              seek(+e.target.value)
              play(false)
              onTrim?.(+e.target.value, b)
            }}
          />
        </label>
        <Scissors />
        <label>
          Out {b}s
          <input
            aria-label="Trim end"
            type="range"
            min={a + 1}
            max={30}
            value={b}
            onChange={(e) => {
              right(+e.target.value)
              seek(+e.target.value)
              play(false)
              onTrim?.(a, +e.target.value)
            }}
          />
        </label>
      </section>
      <style>{`
.fg-ribbontrim {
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
  background: #19191d;
  & section {
    width: 24em;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 0.88em;
  }
  & .still,
  & .strip {
    grid-column: 1/-1;
    position: relative;
    border-radius: 0.7em;
    overflow: hidden;
  }
  & .still {
    height: 9em;
    background-size: 160% auto;
    display: grid;
    place-items: center;
  }
  & b {
    position: absolute;
    right: 0.8em;
    bottom: 0.7em;
    text-shadow: 0 1px 4px #111;
  }
  & button {
    width: 3.3em;
    height: 3.3em;
    background: #181819ad;
    border-radius: 50%;
  }
  & .strip {
    height: 3.4em;
    background-size: 16.66% 100%;
  }
  & i,
  & span {
    position: absolute;
    inset: 0;
    border: 0.24em solid #ffe363;
    border-radius: 0.6em;
    box-shadow: 0 0 0 50em #080808aa;
  }
  & span {
    width: 2px;
    background: white;
    border: 0;
    box-shadow: none;
  }
  & input {
    accent-color: #ffe363;
    display: block;
    width: 100%;
    margin: 0.4em 0;
    cursor: pointer;
  }
  & label {
    font-size: 0.87em;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-ribbontrim *,
  .fg-ribbontrim *::before,
  .fg-ribbontrim *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
