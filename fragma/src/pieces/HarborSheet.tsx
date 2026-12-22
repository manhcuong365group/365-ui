import { useState } from "react"
import { Ship, ChevronUp, X } from "lucide-react"

export default function HarborSheet() {
  const [open, show] = useState(false)
  const [sail, set] = useState("09:20")
  return (
    <div className="fg-harborsheet">
      <div className="scene14">
        <div className="harbor14">
          <Ship />
          <b>East Bay</b>
        </div>
        <section data-open={open}>
          <button
            type="button"
            className="spread14"
            aria-expanded={open}
            onClick={() => show(!open)}
          >
            Ferry · {sail}
            {open ? <X /> : <ChevronUp />}
          </button>
          {open && (
            <div className="row14">
              {["08:00", "09:20", "12:40"].map((time) => (
                <button
                  key={time}
                  type="button"
                  aria-pressed={time === sail}
                  onClick={() => {
                    set(time)
                    show(false)
                  }}
                >
                  {time}
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
      <style>{`
.fg-harborsheet{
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

color:#143850;background:radial-gradient(circle at 73% 31%,#fff0ae 0 12%,transparent 12.4%),linear-gradient(#ff9982,#fcddac 55%,#36989d 55%,#11515e);
& .harbor14{display:grid;justify-items:center;font-size:2.56em;letter-spacing:-.07em;transform:translateY(-1.04em)}
& section{position:absolute;bottom:0;width:25em;background:#fffceb;border-radius:1.5em 1.5em 0 0;padding:1.5em}
& section:before{content:"";position:absolute;inset:.5em 42% auto;background:#19332342;height:.24em;border-radius:1em}
& .spread14{width:100%;font-size:1.25em;font-weight:700}
& .row14{padding-top:1em;animation:fgHarbor14 calc(.38s / var(--rate))}
& .row14 button{padding:.85em;background:#dcf0e6;border-radius:.88em;flex:1}
& [aria-pressed=true]{color:white;background:#235d5d!important}
}
@keyframes fgHarbor14{from{transform:translateY(100%);opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-harborsheet *,.fg-harborsheet *::before,.fg-harborsheet *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
