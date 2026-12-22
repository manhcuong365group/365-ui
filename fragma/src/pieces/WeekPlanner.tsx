import { useState } from "react"
import { Check, CalendarDays } from "lucide-react"

export default function WeekPlanner() {
  const [day, select] = useState(2)
  const [done, mark] = useState<number[]>([6])
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
  const tasks = ["Prototype", "Review", "Sketch", "Team call", "Write notes"]
  return (
    <div className="fg-weekplanner">
      <div className="scene14">
        <section>
          <div className="spread14">
            <b className="row14">
              <CalendarDays />
              May 2026
            </b>
            <span className="tag14">Week 20</span>
          </div>
          <div className="row14">
            {days.map((d, i) => (
              <button type="button" key={d} aria-pressed={day === i} onClick={() => select(i)}>
                {d}
                <b>{11 + i}</b>
              </button>
            ))}
          </div>
          {[0, 1, 2].map((i) => {
            const key = day * 3 + i
            return (
              <button
                type="button"
                key={key}
                className="task14"
                aria-pressed={done.includes(key)}
                onClick={() =>
                  mark((a) => (a.includes(key) ? a.filter((n) => n !== key) : [...a, key]))
                }
              >
                <i>{done.includes(key) && <Check />}</i>
                {10 + i * 2}:00　{tasks[(i + day) % 5]}
              </button>
            )
          })}
        </section>
      </div>
      <style>{`
.fg-weekplanner{
position:relative;width:100%;height:100%;container-type:size;overflow:hidden;isolation:isolate;
& *,& *::before,& *::after{box-sizing:border-box}
& .scene14{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;font:520 min(3.15cqw,4.6cqh,30px)/1.28 "Inter Variable",system-ui,sans-serif;letter-spacing:-.025em;--rate:var(--fg-rate,1)}
& button,& input,& select{font:inherit;letter-spacing:inherit;color:inherit;border:0;background:none;padding:0;min-width:0}
& button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.52em;transition:transform calc(.22s / var(--rate)),background-color calc(.25s / var(--rate))}
& button:hover{filter:brightness(1.08)}
& button:active{transform:scale(.955)}
& :focus-visible{outline:.14em solid #5592ff;outline-offset:.18em}
& svg.lucide{width:1.35em;height:1.35em;flex:none}
& .row14,& .spread14{display:flex;align-items:center;gap:.64em}
& .spread14{justify-content:space-between}
& .tag14{font:650 .77em/1.3 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.09em}
& .headline14{font-size:2.22em;line-height:1.04;letter-spacing:-.06em}
& section{width:23.2em;padding:1.58em;border-radius:1.5em;display:grid;gap:1.05em;box-shadow:0 .8em 2em #0002}
& input{width:100%;padding:.85em 1em;background:#81839c18;border-radius:.68em;font-size:1em}
& button{font-weight:660;padding:.89em;border-radius:.85em;flex:1}
& p{margin:0;font-size:.9em}

background:#abc8aa;color:#23362c;
& section{background:#f6f7ec;gap:.69em}
& .row14 button{flex-direction:column;background:#e3e9d8;padding:.58em;font-size:.93em}
& .row14 button b{font-size:1.35em}
& .row14 [aria-pressed=true]{background:#205842;color:white}
& .task14{justify-content:flex-start;padding:.47em .66em;background:#fff}
& i{width:1.48em;height:1.48em;border-radius:50%;border:1px solid #759a75}
& .task14[aria-pressed=true]{color:#437b50;text-decoration:line-through}
}

@media(prefers-reduced-motion:reduce){.fg-weekplanner *,.fg-weekplanner *::before,.fg-weekplanner *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
