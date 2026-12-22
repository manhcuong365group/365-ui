import { useState } from "react"
import { Columns3, ArrowRight, RotateCcw, Check } from "lucide-react"

export default function ColumnDesk() {
  const tasks = ["Site map", "Photo shoot", "Copy edit", "Wireframes", "Brief"]
  const start = [0, 0, 1, 1, 2]
  const [lanes, move] = useState(start),
    [mine, filter] = useState(false)
  return (
    <div className="fg-columndesk">
      <div className="scene">
        <div className="window">
          <div className="spread topline">
            <b className="row">
              <Columns3 />
              Launch plan
            </b>
            <div className="row">
              <button aria-pressed={mine} onClick={() => filter(!mine)}>
                Mine
              </button>
              <button aria-label="Reset board" onClick={() => move(start)}>
                <RotateCcw />
              </button>
            </div>
          </div>
          <div className="board">
            {["Next", "Active", "Done"].map((name, j) => (
              <div className="lane" key={name}>
                <div className="spread">
                  <b>{name}</b>
                  <small>{lanes.filter((l, i) => l === j && (!mine || i % 2 === 0)).length}</small>
                </div>
                {tasks.map(
                  (v, i) =>
                    lanes[i] === j &&
                    (!mine || i % 2 === 0) && (
                      <button
                        key={v}
                        aria-label={"Move " + v}
                        onClick={() => move(lanes.map((l, k) => (k === i ? (l + 1) % 3 : l)))}
                      >
                        <b>{v}</b>
                        <span className="spread">
                          <i>{i % 2 ? "K" : "M"}</i>
                          {j === 2 ? <Check /> : <ArrowRight />}
                        </span>
                      </button>
                    ),
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
.fg-columndesk {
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

& .scene{background:#2e3735;color:#252e2e;--hot:var(--fg-accent,#faff9f)}
& .window{background:#f8f8f2}
& .topline{height:3.9em}
& .topline button{padding:.48em .77em;border:1px solid #ccc;border-radius:2em;font-size:.88em}
& [aria-pressed=true]{background:var(--hot)}
& .board{flex:1;min-height:0;display:grid;grid-template-columns:repeat(3,1fr);gap:.55em;padding:0 .75em .8em}
& .lane{background:#ecece4;padding:.56em;overflow:auto;scrollbar-width:thin;border-radius:.75em}
& .lane>div{padding:.34em}
& .lane button{display:grid;grid-template-columns:1fr;text-align:left;width:100%;background:#ffd9cb;border-radius:.6em;padding:.6em;margin-top:.5em;font-size:.92em;animation:deskup calc(.35s / var(--fg-rate,1))}
& .lane:nth-child(2) button{background:#d6ccff}
& .lane:last-child button{background:var(--hot)}
& i{font:700 .87em/1.9 monospace;width:1.9em;border-radius:50%;background:white;text-align:center}

}
@media(prefers-reduced-motion:reduce){.fg-columndesk *{animation:none!important;transition:none!important}}
@keyframes deskup{from{opacity:0;transform:translateY(.65em)}}`}</style>
    </div>
  )
}
