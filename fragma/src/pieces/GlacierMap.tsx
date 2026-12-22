import { useState, useRef, useEffect, useMemo } from "react"
import { Mountain, ZoomIn, ZoomOut, ArrowRightLeft } from "lucide-react"

export default function GlacierMap() {
  const [route, switchTo] = useState(0),
    [progress, scrub] = useState(63),
    [zoom, magnify] = useState(false)
  const line = useRef<SVGPathElement>(null),
    [spot, track] = useState([0, 0])
  useEffect(() => {
    const p = line.current!,
      d = p.getPointAtLength((p.getTotalLength() * progress) / 100)
    track([d.x, d.y])
  }, [progress, route])
  const distance = route ? 6.4 : 9.2
  const trails = [
    "M40 199 Q105 206 115 166 T173 123 Q237 102 271 126 T326 93 Q322 32 436 56",
    "M80 58 Q202 48 156 100 T200 180 Q264 192 253 152 T409 190",
  ]
  const ridges = useMemo(
    () =>
      Array.from(
        { length: 36 },
        (_, i) =>
          Array.from({ length: 97 }, (_, j) => {
            const a = (j * Math.PI) / 48,
              r = (i + 1) * (6.4 + 0.86 * Math.sin(a * 5 + i * 0.13) + 0.44 * Math.cos(a * 7))
            return (
              (j ? "L" : "M") +
              (178 + r * Math.cos(a) * 1.65).toFixed(1) +
              " " +
              (91 + r * Math.sin(a)).toFixed(1)
            )
          }).join("") + "Z",
      ),
    [],
  )

  return (
    <div className="fg-glaciermap">
      <section>
        <svg
          viewBox="0 0 480 270"
          aria-hidden="true"
          style={{
            transformOrigin: spot[0] / 4.8 + "% " + spot[1] / 2.7 + "%",
            scale: zoom ? 1.8 : 1,
          }}
        >
          {ridges.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="#d6f4e6"
              opacity={i % 5 ? 0.25 : 0.54}
              strokeWidth={i % 5 ? 0.7 : 1.3}
            />
          ))}
          <path
            ref={line}
            d={trails[route]}
            fill="none"
            stroke="#fff"
            strokeWidth="3"
            strokeDasharray="4 5"
          />
          <path
            d={trails[route]}
            pathLength="100"
            strokeDasharray={progress + " 101"}
            fill="none"
            stroke="var(--fg-accent,#ddff65)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <g transform={"translate(" + spot.join(" ") + ")"}>
            <circle r="17" fill="#ddff6555" />
            <circle r="7" stroke="#1b3930" strokeWidth="3" fill="white" />
          </g>
        </svg>
        <button
          type="button"
          className="route"
          aria-label="Change trail"
          onClick={() => {
            switchTo(1 - route)
            scrub(0)
          }}
        >
          <Mountain />
          {route ? "Alta Pass" : "Pine Ridge"}
          <ArrowRightLeft />
        </button>
        <button
          type="button"
          className="zoom"
          aria-label="Zoom trail"
          aria-pressed={zoom}
          onClick={() => magnify(!zoom)}
        >
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
        <div>
          <b>{((progress * distance) / 100).toFixed(1)} km</b>
          <input
            aria-label="Trail progress"
            type="range"
            value={progress}
            onChange={(e) => scrub(+e.target.value)}
          />
          {distance} km
        </div>
      </section>
      <style>{`
.fg-glaciermap {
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
  background: radial-gradient(at 40% 35%, #618270, #103b32 64%, #062b24);
  & section {
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  & section > svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    transition:
      scale calc(0.55s / var(--fg-rate,1)),
      transform-origin 0.22s;
  }
  & button,
  & section > div {
    position: absolute;
    background: #0927206b;
    padding: 0.73em 1em;
    backdrop-filter: blur(var(--fg-frost,16px));
    box-shadow:
      inset 0 1px 1px #fff8,
      0 0.8em 1em #001b1626;
    border-radius: 3em;
  }
  & button {
    top: 9%;
  }
  & .zoom {
    right: 7%;
    padding: 0.73em;
  }
  & .route {
    left: 7%;
  }
  & section > div {
    bottom: 8%;
    left: 7%;
    right: 13%;
    display: flex;
    align-items: center;
    gap: 1em;
    font-size: 0.93em;
    white-space: nowrap;
  }
  & input {
    accent-color: var(--fg-accent,#ddff65);
    flex: 1;
    cursor: pointer;
  }
  & b {
    color: var(--fg-accent,#ddff65);
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-glaciermap *,
  .fg-glaciermap *::before,
  .fg-glaciermap *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
