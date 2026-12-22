import { useState } from "react"
import { ArrowLeft, ArrowRight, Check, CalendarDays } from "lucide-react"

export default function DaybookShell() {
  const [day, pick] = useState(2),
    [done, mark] = useState<number[]>([])
  const week = Math.floor(day / 7)
  const names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
  const items = [
    "Print check",
    "Sprint sync",
    "Lunch",
    "Studio walk",
    "Sketches",
    "Film edit",
    "Reading",
  ]
  return (
    <div className="fg-daybookshell">
      <div className="scene">
        <div className="window">
          <div className="spread topline">
            <b className="row">
              <CalendarDays />
              Daybook
            </b>
            <div className="row">
              <button
                aria-label="Previous week"
                onClick={() => pick(week === 0 ? Math.min(29, day + 28) : day - 7)}
              >
                <ArrowLeft />
              </button>
              <span>June 2026</span>
              <button
                aria-label="Next week"
                onClick={() => pick(week === 4 ? day % 7 : Math.min(29, day + 7))}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
          <div className="workspace">
            <div className="month">
              {names.map((n) => (
                <small key={n}>{n[0]}</small>
              ))}
              {Array.from({ length: 30 }, (_, i) => (
                <button key={i} aria-pressed={day === i} onClick={() => pick(i)}>
                  {i + 1}
                </button>
              ))}
            </div>
            <div className="surface">
              <span className="tiny">WEEK 0{week + 1}</span>
              <div className="title9">{names[day % 7]}</div>
              {[9, 12, 15].map((h, i) => {
                const key = day * 3 + i
                return (
                  <button
                    key={key}
                    aria-pressed={done.includes(key)}
                    onClick={() =>
                      mark(done.includes(key) ? done.filter((k) => k !== key) : [...done, key])
                    }
                  >
                    <small>{h}:00</small>
                    <b>{items[(day + i) % 7]}</b>
                    {done.includes(key) && <Check />}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
      <style>{`
.fg-daybookshell {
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

& .scene{background:linear-gradient(38deg,#ffc1ba,#ffe7ce);color:#4c2024;--hot:var(--fg-accent,#d64631)}
& .window{background:#fff7f1}
& .topline{border-bottom:1px solid #f1cfc4}
& .month{padding:1em .75em;display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:2.05em;align-content:center;width:54%;text-align:center}
& .month button{border-radius:50%}
& .month button[aria-pressed=true]{background:var(--hot);color:white}
& .month button:hover{box-shadow:0 0 0 1px #dd7869}
& .surface{background:#ffebe1}
& .title9{font:italic 1.72em Georgia;margin:.31em 0}
& .surface button{display:flex;background:#fff8f3;width:100%;margin-top:.6em;padding:.86em .44em;border-radius:.6em;justify-content:start;font-size:.88em;border-left:.35em solid var(--hot)}
& .surface button[aria-pressed=true]{text-decoration:line-through;opacity:.68}

}
@media(prefers-reduced-motion:reduce){.fg-daybookshell *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
