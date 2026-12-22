import { useState } from "react"
import { Truck } from "lucide-react"

export default function RouteChart() {
  const [step, show] = useState(3)
  const km = [4, 21, 46, 71, 97]
  return (
    <div className="fg-routechart">
      <div className="scene14">
        <section>
          <div className="spread14">
            <b className="row14">
              <Truck />
              Parcel 405
            </b>
            <span className="tag14">Day 02</span>
          </div>
          <div role="status" className="spread14">
            <strong className="headline14">{km[step]} km</strong>
            {["Picked up", "Depot", "In transit", "City hub", "Delivered"][step]}
          </div>
          <div className="row14">
            {km.map((n, i) => (
              <button type="button" key={n} aria-pressed={i === step} onClick={() => show(i)}>
                <i style={{ height: n * 0.068 + 1 + "em" }} />
                {i * 2 + 8}:00
              </button>
            ))}
          </div>
        </section>
      </div>
      <style>{`
.fg-routechart{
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

background:#08151f;color:#ecfff9;
& section{width:26em;border-radius:1.45em;padding:1.65em;background:linear-gradient(#1d3941,#102731);border:1px solid #65999766;display:grid;gap:1.6em}
& button{flex-direction:column;justify-content:end;flex:1;height:10.1em;font-size:.86em}
& i{width:100%;background:linear-gradient(#44898d,#245361);border-radius:.48em}
& [aria-pressed=true] i{background:linear-gradient(#c0ff6c,#2cecb1);box-shadow:0 0 1.8em #a9ff7844}
& [role=status]{color:#9effd5}
}

@media(prefers-reduced-motion:reduce){.fg-routechart *,.fg-routechart *::before,.fg-routechart *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
