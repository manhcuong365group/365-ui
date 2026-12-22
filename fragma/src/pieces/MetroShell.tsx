import { useState } from "react"
import { TrainFront, ArrowLeftRight, MapPin } from "lucide-react"

export default function MetroShell() {
  const [line, pick] = useState(0),
    [reverse, flip] = useState(false)
  const lines = [
    ["Delta", "Garden", "Port", "Docks"],
    ["Luna", "Museum", "Plaza", "Park"],
    ["Pier", "Studio", "Opera", "East"],
  ]
  const stops = reverse ? [...lines[line]].reverse() : lines[line]
  const colors = ["#fa5228", "#2851cb", "#048568"]
  const routes = [
    [
      [0, 126],
      [62, 126],
      [123, 65],
      [252, 65],
    ],
    [
      [57, 0],
      [57, 72],
      [148, 163],
      [148, 210],
    ],
    [
      [0, 37],
      [119, 37],
      [194, 112],
      [254, 112],
    ],
  ]
  return (
    <div className="fg-metroshell">
      <div className="scene">
        <div className="window">
          <div className="spread topline">
            <b className="row">
              <TrainFront />
              Cityline
            </b>
            <span className="tiny">Route finder</span>
          </div>
          <div className="workspace">
            <div className="map">
              <svg viewBox="0 0 254 210" preserveAspectRatio="xMidYMid slice">
                <path
                  d="M-15 180 Q120 100 175 165 T270 153"
                  stroke="#a7ddec"
                  strokeWidth="36"
                  fill="none"
                />
                {routes.map((route, i) => (
                  <g key={i} opacity={line === i ? 1 : 0.37}>
                    <polyline
                      fill="none"
                      stroke={colors[i]}
                      strokeWidth="8"
                      points={route.map((p) => p.join(",")).join(" ")}
                    />
                    {route.map(([x, y], j) => (
                      <circle
                        key={j}
                        cx={x}
                        cy={y}
                        r="6"
                        fill="white"
                        stroke={colors[i]}
                        strokeWidth="4"
                      />
                    ))}
                  </g>
                ))}
              </svg>
              <div className="row">
                {colors.map((v, i) => (
                  <button
                    key={v}
                    style={{ background: v }}
                    aria-pressed={line === i}
                    onClick={() => pick(i)}
                  >
                    M{i + 1}
                  </button>
                ))}
              </div>
            </div>
            <div className="surface">
              <div className="spread">
                <span className="tiny">LINE 0{line + 1}</span>
                <button aria-label="Reverse route" onClick={() => flip(!reverse)}>
                  <ArrowLeftRight />
                </button>
              </div>
              <strong className="title9">To {stops[3]}</strong>
              <div key={stops[0]} className="stations" style={{ borderColor: colors[line] }}>
                {stops.map((v) => (
                  <span key={v}>{v}</span>
                ))}
              </div>
              <b className="row">
                <MapPin />
                {[4, 7, 12][line] + Number(reverse) * 2} min
              </b>
            </div>
          </div>
        </div>
      </div>
      <style>{`
.fg-metroshell {
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  & *, & *::before, & *::after{box-sizing:border-box}
  & .scene{position:absolute;inset:0;overflow:auto;scrollbar-width:thin;display:grid;place-items:center;font:500 min(3.1cqw,4.6cqh,24px)/1.32 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.02em}
  & button,& input,& textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;padding:0;background:none;min-width:0}
  & button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.48em;transition:background calc(.22s / var(--fg-rate,1)),transform calc(.22s / var(--fg-rate,1))}
  & button:hover{filter:brightness(1.1)}
  & button:active{transform:scale(.96)}
  & button:disabled{opacity:.55;cursor:default}
  & :focus-visible{outline:2px solid #669dff;outline-offset:2px}
  & svg.lucide{width:1.28em;height:1.28em;flex:none}
  & .row{display:flex;align-items:center;gap:.6em}
  & .spread{display:flex;align-items:center;justify-content:space-between;gap:.6em}
  & .tiny{font:600 .74em/1.25 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
& .window{width:29.7em;height:18.8em;overflow:hidden;display:flex;flex-direction:column;border-radius:1em;box-shadow:0 1em 2.5em #0002}
& .topline{height:3.35em;flex:none;padding:0 1.05em}
& .workspace{display:flex;min-height:0;flex:1}
& .rail{display:flex;flex-direction:column;gap:.4em;padding:.72em}
& .rail button{padding:.6em;justify-content:start;border-radius:.55em}
& .rail button[aria-pressed=true]{background:var(--hot);color:var(--on)}
& .surface{flex:1;padding:1.1em;min-width:0;overflow:auto;scrollbar-width:thin}
& .title9{font-weight:620;font-size:1.46em;letter-spacing:-.055em}
& .chip{background:var(--hot);color:var(--on);border-radius:.58em;font-weight:650;font-size:.88em;padding:.65em .85em}

& .scene{background:#dbe4ce;color:#172829}
& .window{background:#fffdf4}
& .topline{background:var(--fg-accent,#172b2c);color:#faffda}
& .map{position:relative;width:56%;background:repeating-linear-gradient(60deg,transparent 0 1em,#ffffffa6 1em 1.2em),#e2e5d6}
& .map svg{height:100%;width:100%}
& g{transition:opacity calc(.48s / var(--fg-rate,1))}
& .map .row{position:absolute;bottom:.8em;left:1em}
& .map button{background:#fff;color:white;padding:.65em;border-radius:50%;font-weight:700;border:2px solid white}
& .map button[aria-pressed=true]{outline:2px solid #183234}
& .stations{display:grid;gap:.44em;margin:.8em 0;border-left:.22em solid;font-size:.93em;animation:metroslide .4s both}
& .stations span:before{content:"";display:inline-block;width:.72em;height:.72em;background:#fff;border:2px solid;border-radius:50%;margin-left:-.44em;margin-right:.85em}

}
@media(prefers-reduced-motion:reduce){.fg-metroshell *{animation:none!important;transition:none!important}}
@keyframes metroslide{from{transform:translateX(.7em);opacity:.3}}`}</style>
    </div>
  )
}
