import { useState, useMemo } from "react"
import { Undo2, Sparkles } from "lucide-react"

export default function StarThread() {
  const [sky, change] = useState(0),
    [path, draw] = useState([0, 1, 2, 3])
  const nodes = [
    [
      [12, 41],
      [28, 21],
      [42, 44],
      [58, 22],
      [72, 53],
      [89, 37],
      [55, 71],
    ],
    [
      [17, 51],
      [36, 18],
      [54, 49],
      [72, 15],
      [84, 56],
      [65, 74],
      [34, 64],
    ],
  ][sky]
  const dots = useMemo(
    () => Array.from({ length: 145 }, (_, i) => [(i * 31.418) % 100, (i * i * 17.14) % 100]),
    [],
  )

  return (
    <div className="fg-starthread">
      <section>
        <svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
          {dots.map(([x, y], i) => (
            <circle
              key={i}
              cx={3 * x}
              cy={y * 2}
              fill="white"
              opacity={(i % 7) / 8}
              r={i % 3 ? 0.58 : 1}
            />
          ))}
          {path.slice(1).map((n, i) => (
            <line
              key={i + "-" + n}
              x1={nodes[path[i]][0] * 3}
              y1={nodes[path[i]][1] * 2}
              x2={nodes[n][0] * 3}
              y2={nodes[n][1] * 2}
              pathLength="1"
              stroke="#b8e7ff"
              strokeWidth="1.2"
            />
          ))}
        </svg>
        {nodes.map(([x, y], i) => (
          <button
            type="button"
            className="star"
            key={i}
            style={{ left: x + "%", top: y + "%" }}
            aria-label={"Star " + (i + 1)}
            aria-pressed={path.includes(i)}
            onClick={() =>
              draw(path.includes(i) ? path.slice(0, path.indexOf(i) + 1) : [...path, i])
            }
          >
            <i />
          </button>
        ))}
        <nav>
          <button
            type="button"
            aria-label="Change star field"
            onClick={() => {
              change(1 - sky)
              draw([])
            }}
          >
            <Sparkles />
            {sky ? "Vela" : "Lyra"}
          </button>
          <b aria-live="polite">
            {path.length === nodes.length ? "Complete" : path.length + " / " + nodes.length}
          </b>
          <button
            type="button"
            disabled={!path.length}
            aria-label="Undo star"
            onClick={() => draw(path.slice(0, -1))}
          >
            <Undo2 />
          </button>
        </nav>
      </section>
      <style>{`
.fg-starthread {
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
    radial-gradient(ellipse at 50% 65%, #5a4b9685, transparent 52%),
    linear-gradient(27deg, #101e43, #16284c 33%, #090827 65%);
  & section,
  & section > svg {
    width: 100%;
    height: 100%;
  }
  & line {
    stroke-dasharray: 1;
    animation: threadJoin calc(0.55s / var(--fg-rate,1)) both;
    filter: drop-shadow(0 0 3px #99eeff);
  }
  & .star {
    position: absolute;
    translate: -50% -50%;
    width: 3em;
    height: 3em;
    border-radius: 50%;
  }
  & i {
    position: relative;
    width: 0.62em;
    height: 0.62em;
    border-radius: 50%;
    background: white;
    box-shadow:
      0 0 0.4em white,
      0 0 1.3em #b2e6ff;
  }
  & [aria-pressed="true"] i {
    scale: 1.5;
    box-shadow:
      0 0 0.4em white,
      0 0 1em 0.4em #94deffcc,
      0 0 3em 1.3em #3d73ff9e;
  }
  & i:before,
  & i:after {
    content: "";
    position: absolute;
    width: 1px;
    left: 50%;
    height: 2.6em;
    top: 50%;
    translate: -50% -50%;
    background: linear-gradient(transparent, white, transparent);
  }
  & i:after {
    rotate: 90deg;
  }
  & nav {
    position: absolute;
    bottom: 6%;
    left: 8%;
    right: 12%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  & nav button {
    padding: 0.64em 1em;
    background: #ffffff18;
    border-radius: 3em;
  }
  & b {
    font-size: 0.85em;
    letter-spacing: 0.2em;
  }
}
@keyframes threadJoin {
  from {
    stroke-dashoffset: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-starthread *,
  .fg-starthread *::before,
  .fg-starthread *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
