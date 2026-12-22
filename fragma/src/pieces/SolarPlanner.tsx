import { useState } from "react"
import { Sun, Moon, ArrowRightLeft } from "lucide-react"

export default function SolarPlanner() {
  const [time, set] = useState(17),
    [home, change] = useState(0)
  const zones = [
    ["Hà Nội", 7],
    ["Tokyo", 9],
    ["Dubai", 4],
  ] as const
  const day = time >= 6 && time < 19
  const tint = Math.max(0, 1 - Math.abs(time - 12) / 7)

  return (
    <div className="fg-solarplanner">
      <section>
        <div className="sky" style={{ opacity: tint }} />
        <div
          className="sun"
          style={{
            left: 10 + (time / 23) * 80 + "%",
            top: 42 - Math.sin((time / 23) * Math.PI) * 29 + "%",
          }}
        >
          {day ? <Sun /> : <Moon />}
        </div>
        <div className="hills" />
        <button type="button" aria-label="Change home city" onClick={() => change((home + 1) % 3)}>
          {zones[home][0]} <ArrowRightLeft />
        </button>
        <div className="zone">
          {zones.map(([name, h], i) => {
            const v = time + h - zones[home][1]
            return (
              <span key={name} style={{ opacity: i === home ? 1 : 0.8 }}>
                {name}
                <b>
                  {String((24 + v) % 24).padStart(2, "0")}:00
                  <sup>{v < 0 ? "−1" : v >= 24 ? "+1" : ""}</sup>
                </b>
              </span>
            )
          })}
          <input
            type="range"
            aria-label="Local hour"
            max="23"
            value={time}
            onChange={(e) => set(+e.target.value)}
          />
        </div>
      </section>
      <style>{`
.fg-solarplanner {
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
  background: linear-gradient(#161f47, #735375 36%, #ff996e 59%, #ffdb87);
  & section {
    width: 100%;
    height: 100%;
  }
  & .sky,
  & .hills {
    position: absolute;
    inset: 0;
    background: linear-gradient(#518ad1, #abe4fe 52%, #fff5d5 76%);
  }
  & .hills {
    background: linear-gradient(147deg, #53435f, #18152a 85%);
    clip-path: polygon(0 35%, 18% 49%, 25% 45%, 53% 60%, 75% 51%, 87% 55%, 100% 40%, 100% 100%, 0 100%);
  }
  & .sun {
    display: grid;
    place-items: center;
    position: absolute;
    translate: -50% -50%;
    border-radius: 50%;
    width: 3.15em;
    height: 3.15em;
    box-shadow:
      0 0 2em #ffdaa0,
      0 0 6em #ffd08a;
    background: #fff5cf;
    color: #e88245;
    transition: all calc(0.24s / var(--fg-rate,1));
  }
  & button {
    position: absolute;
    left: 6%;
    top: 9%;
    background: #12172a66;
    padding: 0.7em 1em;
    border-radius: 2em;
  }
  & .zone {
    position: absolute;
    bottom: 8%;
    left: 8%;
    right: 8%;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    background: #ffffff16;
    backdrop-filter: blur(var(--fg-frost,16px));
    border-radius: 1.8em;
    box-shadow: inset 0 1px 1px #fff9;
    padding: 1em;
    text-align: center;
  }
  & b {
    display: block;
    font-size: 1.65em;
    font-weight: 500;
    letter-spacing: -0.06em;
  }
  & input {
    grid-column: 1/-1;
    accent-color: white;
    margin: 0.72em 1em 0;
    cursor: pointer;
  }
  & sup {
    font-size: 0.48em;
    position: absolute;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-solarplanner *,
  .fg-solarplanner *::before,
  .fg-solarplanner *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
