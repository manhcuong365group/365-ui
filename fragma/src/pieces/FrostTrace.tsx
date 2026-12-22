import { useState, useEffect, useRef } from "react"
import { ArrowDown, ArrowUp } from "lucide-react"

const temps = [-5, -5, -6, -7, -8, -8, -7, -5, -3, 0, 3, 5, 7, 9, 10, 9, 7, 5, 3, 2, 0, -1, -3, -4]
export default function FrostTrace() {
  const [hour, set] = useState(7),
    [imperial, toggle] = useState(false)
  const ref = useRef<HTMLCanvasElement>(null)
  const temp = temps[hour],
    ice = Math.min(1, Math.max(0, (3 - temp) / 10))

  useEffect(() => {
    const c = ref.current!.getContext("2d")!
    c.setTransform(1, 0, 0, 1, 280, 280)
    c.clearRect(-280, -280, 560, 560)
    // Draw matching crystal faces in six directions from a common center.
    for (let i = 0; i < 6; i++) {
      c.rotate(Math.PI / 3)
      for (const sign of [-1, 1]) {
        c.save()
        c.scale(sign, 1)
        c.strokeStyle = "#f0ffff"
        c.lineJoin = "round"
        function face(points: number[][], fill: string, width = 1.7) {
          c.fillStyle = fill
          c.lineWidth = width
          c.beginPath()
          for (const [x, y] of points) c.lineTo(x, -y)
          c.closePath()
          c.fill()
          c.stroke()
        }
        face(
          [
            [0, 0],
            [28, 46],
            [0, 252],
          ],
          sign < 0 ? "#d6fbff8f" : "#92faff40",
        )
        face(
          [
            [0, 0],
            [54, 94],
            [0, 73],
          ],
          "#a1ecff7a",
        )
        for (let n = 0; n < 6; n++) {
          const d = 55 + n * 27,
            l = 119 - n * 16
          face(
            [
              [0, d],
              [l, d + l * 0.64],
              [l * 0.74, d + l * 0.61],
              [0, d + 15],
            ],
            sign < 0 ? "#fff9" : "#c1f6ff44",
            2.5,
          )
          if (n < 4)
            for (let j = 1; j < 5; j++) {
              const x = l * j * 0.18,
                y = d + x * 0.64
              face(
                [
                  [x, y],
                  [x + 1, y + 32 - j * 3],
                  [x + 6, y + 3],
                ],
                "#dafcffa0",
                1,
              )
            }
        }
        face(
          [
            [0, 239],
            [11, 217],
            [0, 190],
          ],
          "#efffffbb",
        )
        c.restore()
      }
    }
  }, [])
  const degrees = (n: number) => (imperial ? Math.round(n * 1.8 + 32) : n) + "°"
  return (
    <div className="fg-frosttrace">
      <section
        style={{
          background:
            "radial-gradient(circle at 73% 45%, " +
            (ice > 0 ? "#269cb9,#0c547c 38%,#062949" : "#f7ae4b,#be5936 40%,#582037") +
            ")",
        }}
      >
        <div className="plate" aria-hidden="true">
          <div style={{ opacity: 1 - ice, scale: 1 - ice * 0.7 }} />
          <canvas
            width="560"
            height="560"
            ref={ref}
            style={{
              opacity: ice ? 0.45 + ice * 0.55 : 0,
              scale: 0.38 + ice * 0.7,
              rotate: (hour - 7) * 6 + "deg",
            }}
          />
        </div>
        <div className="data">
          <small>POLAR LAB / 07</small>
          <button
            type="button"
            aria-label="Change temperature unit"
            onClick={() => toggle(!imperial)}
          >
            {degrees(temp)}
            <sup>{imperial ? "F" : "C"}</sup>
          </button>
          <b>{temp < 0 ? "Ice bloom" : temp < 3 ? "Thaw" : "Clear"}</b>
          <div>
            <ArrowDown />
            {degrees(-8)} <ArrowUp />
            {degrees(10)}
          </div>
        </div>
        <label>
          <span>{String(hour).padStart(2, "0")}:00</span>
          <div>
            {temps.map((v, i) => (
              <i
                key={i}
                style={{
                  height: (v + 12) * 4 + "%",
                  background: i === hour ? "#fff" : v < 0 ? "#7ddffc" : "#ffd19a",
                  opacity: i === hour ? 1 : 0.58,
                }}
              />
            ))}
            <input
              type="range"
              min={0}
              max={23}
              value={hour}
              aria-label="Forecast hour"
              aria-valuetext={hour + " hours, " + degrees(temp) + (imperial ? " F" : " C")}
              onChange={(e) => set(+e.target.value)}
            />
          </div>
        </label>
      </section>
      <style>{`
.fg-frosttrace {
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  overflow: hidden;
  container-type: size;
  width: 100%;
  height: 100%;
  min-height: 180px;
  font:
    500 14px/1.3 "Inter Variable",
    system-ui,
    sans-serif;
  color: #fff;
  & * {
    box-sizing: border-box;
  }
  & button,
  & input {
    font: inherit;
    color: inherit;
    border: 0;
    background: none;
    padding: 0;
    min-width: 0;
  }
  & button {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.54em;
    transition:
      background-color 0.24s,
      color 0.24s;
  }
  & button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  & :focus-visible {
    outline: 2px solid #39a5ff;
    outline-offset: 2px;
  }
  & input[type="range"] {
    cursor: pointer;
    margin: 0;
  }
  & svg.lucide {
    width: 1.36em;
    height: 1.36em;
    flex: none;
  }
  & section {
    position: relative;
    font-size: clamp(9px, min(3.36cqw, 5cqh), 26px);
  }

  background: #062949;
  & section {
    width: 100%;
    height: 100%;
    display: grid;
    place-content: center;
    grid-template-columns: 11em 15em;
    grid-template-rows: 13em 3.55em;
    gap: 0.4em 0;
  }
  & .data {
    grid-area: 1/1;
    align-self: center;
    display: grid;
    justify-items: start;
    gap: 0.7em;
    z-index: 1;
  }
  & small {
    font: 600 0.8em monospace;
    letter-spacing: 0.16em;
  }
  & button {
    font-size: 4.6em;
    line-height: 1.08;
    font-weight: 370;
    letter-spacing: -0.09em;
    gap: 0.1em;
  }
  & sup {
    font-size: 0.32em;
    letter-spacing: -0.04em;
  }
  & b {
    font: italic 1.55em Georgia;
  }
  & .data div {
    display: flex;
    font-size: 0.84em;
    gap: 0.43em;
  }
  & .plate {
    grid-area: 1/2;
    width: 14.4em;
    height: 14.4em;
    align-self: center;
    position: relative;
    border-radius: 50%;
    background: repeating-conic-gradient(#fff7 0 0.5deg, transparent 0.5deg 6deg);
    box-shadow: 0 0 0 1px #fff3;
  }
  & .plate:before {
    content: "";
    position: absolute;
    inset: 4%;
    border-radius: 50%;
    background: radial-gradient(#91d9e150, #00203a73);
    backdrop-filter: blur(10px);
    box-shadow: inset 0.11em 0.13em 0.2em #fff8;
  }
  & canvas,
  & .plate div {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    transition: all calc(0.8s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(0.21, 0.98, 0.4, 1));
  }
  & canvas {
    filter: drop-shadow(0 0 0.45em #e9ffff88);
  }
  & .plate div {
    inset: 26%;
    width: 48%;
    height: 48%;
    background: #fff6c6;
    border-radius: 50%;
    box-shadow:
      0 0 2em 1em #ffb76a,
      0 0 0 1.4em #ffeecc22;
  }
  & label {
    grid-area: 2/1/3/3;
    display: flex;
    align-items: center;
    gap: 1.2em;
    background: #06172b4f;
    border-radius: 1em;
    padding: 0.46em 0.9em;
    backdrop-filter: blur(var(--fg-frost,16px));
    box-shadow: inset 0 1px 1px #fff5;
  }
  & span {
    font: 600 1.15em monospace;
  }
  & label div {
    flex: 1;
    height: 100%;
    display: flex;
    gap: 0.24em;
    position: relative;
    align-items: end;
  }
  & i {
    border-radius: 0.15em;
    flex: 1;
  }
  & input {
    position: absolute;
    inset: 0;
    opacity: 0;
    width: 100%;
    height: 100%;
  }
  & label:focus-within {
    outline: 2px solid #fff;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-frosttrace *,
  .fg-frosttrace *::before,
  .fg-frosttrace *::after {
    animation: none !important;
    transition: none !important;
  }
}
`}</style>
    </div>
  )
}
