import { useState, useRef, useEffect } from "react"
import { Play, Pause, RotateCcw } from "lucide-react"

export default function SilkTimer({ onFinish }: { onFinish?: () => void } = {}) {
  const [duration, setDuration] = useState(60),
    [ms, setMs] = useState(60000),
    [end, setEnd] = useState(0),
    [flip, spin] = useState(0)
  const done = useRef(onFinish)
  done.current = onFinish
  useEffect(() => {
    if (!end) return
    const handle = setInterval(() => {
      const left = Math.max(0, end - Date.now())
      setMs(left)
      if (!left) {
        clearInterval(handle)
        setEnd(0)
        done.current?.()
      }
    }, 100)
    return () => clearInterval(handle)
  }, [end])
  function reset(d: number) {
    setEnd(0)
    setMs(d * 1000)
    setDuration(d)
    spin((x) => x + 1)
  }
  const t = Math.ceil(ms / 1000),
    level = ms / (duration * 1000)

  return (
    <div className="fg-silktimer">
      <section>
        <div className="hour" style={{ rotate: flip * 180 + "deg" }}>
          <div style={{ rotate: (flip % 2) * 180 + "deg" }}>
            {[level, 1 - level].map((value, i) => (
              <div className="bowl" key={i}>
                <i style={{ height: Math.sqrt(value) * 86 + "%" }} />
              </div>
            ))}
            {end > 0 && <b />}
          </div>
        </div>
        <div className="read">
          <small>INTERVAL</small>
          <strong role="timer">
            {String(Math.floor(t / 60)).padStart(2, "0")}:{String(t % 60).padStart(2, "0")}
          </strong>
          <div>
            {[30, 60, 180].map((d) => (
              <button type="button" key={d} aria-pressed={d === duration} onClick={() => reset(d)}>
                {d < 60 ? "30s" : d / 60 + "m"}
              </button>
            ))}
          </div>
          <div>
            <button
              type="button"
              aria-label={end ? "Pause timer" : "Start timer"}
              onClick={() => {
                if (end) {
                  setMs(Math.max(0, end - Date.now()))
                  setEnd(0)
                } else setEnd(Date.now() + (ms || duration * 1000))
              }}
            >
              {end ? <Pause /> : <Play />}
              {end ? "Pause" : ms ? "Start" : "Again"}
            </button>
            <button type="button" aria-label="Reset timer" onClick={() => reset(duration)}>
              <RotateCcw />
            </button>
          </div>
        </div>
      </section>
      <style>{`
.fg-silktimer {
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
  background: radial-gradient(ellipse at 26% 60%, #824725, #321918 45%, #180f11);
  & section {
    display: flex;
    align-items: center;
    gap: 2em;
    color: #ffe2b5;
  }
  & .hour {
    width: 10.5em;
    height: 15em;
    transition: rotate calc(0.72s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(0.6, 0.04, 0.3, 1.2));
    filter: drop-shadow(0 1em 0.7em #0e02056b);
  }
  & .hour > div {
    height: 100%;
  }
  & .bowl {
    position: relative;
    height: 50%;
    overflow: hidden;
    border-radius: 16% 16% 54% 54% / 16% 16% 102% 102%;
    background: linear-gradient(115deg, #fff4, #fff1 40%, #fff0 70%, #fcd49255);
    box-shadow:
      inset 0 0 0.9em #fff7,
      inset 1px 1px 1px #fff,
      inset -1px -1px #ffeac9;
  }
  & .bowl + .bowl {
    rotate: 180deg;
  }
  & .bowl i {
    position: absolute;
    bottom: 0;
    width: 100%;
    background:
      radial-gradient(#fff8 16%, transparent 28%) 0 0/3px 4px,
      linear-gradient(30deg, #aa480a, #ffaf35, #ffe3a5);
    box-shadow:
      0 0 1.1em #ffc86a,
      inset 0 3px 4px #ffe8b6;
  }
  & .bowl + .bowl i {
    bottom: auto;
    top: 0;
  }
  & .bowl:after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(100deg, #fff0 12%, #fff8 17%, #fff0 21%, #fff0 76%, #fffc 83%, #fff0 86%);
  }
  & .hour b {
    position: absolute;
    inset: 48% 49% 7%;
    background: repeating-linear-gradient(#ffdb8e 0 3px, transparent 4px 6px);
    animation: siftDust calc(0.3s / var(--fg-rate,1)) infinite linear;
  }
  & small {
    letter-spacing: 0.28em;
  }
  & strong {
    display: block;
    font-size: 3.6em;
    letter-spacing: -0.07em;
    font-weight: 350;
    font-variant-numeric: tabular-nums;
  }
  & .read > div {
    display: flex;
    gap: 0.35em;
    margin-top: 0.75em;
  }
  & button {
    background: #ffd59919;
    border-radius: 5em;
    padding: 0.66em 0.9em;
  }
  & button[aria-pressed="true"] {
    box-shadow: inset 0 0 0 1px;
  }
  & .read > div:last-child button:first-child {
    background: #ffda99;
    color: #362114;
    flex: 1;
  }
}
@keyframes siftDust {
  to {
    background-position-y: 24px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-silktimer *,
  .fg-silktimer *::before,
  .fg-silktimer *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
