import { useState } from "react"
import { Check, ArrowRight, Zap } from "lucide-react"

export default function PlanSwitch() {
  const [annual, change] = useState(true),
    [plan, pick] = useState(-1)
  return (
    <div className="fg-planswitch">
      <div className="scene">
        <div className="pricing">
          <div className="spread">
            <strong>Plans</strong>
            <button className="annual" aria-pressed={annual} onClick={() => change(!annual)}>
              Yearly −20% <i />
            </button>
          </div>
          <div className="plans">
            {["Solo", "Studio"].map((name, i) => (
              <div className="plan" key={name}>
                <b className="row">
                  {!!i && <Zap />}
                  {name}
                </b>
                <div>
                  <strong>${(i + 1) * (annual ? 12 : 15)}</strong> / mo
                </div>
                <small>{annual ? "$" + (i + 1) * 144 + " billed yearly" : "Billed monthly"}</small>
                <span className="row">
                  <Check />
                  {i ? "Shared projects" : "3 projects"}
                </span>
                <button aria-pressed={plan === i} onClick={() => pick(plan === i ? -1 : i)}>
                  {plan === i ? "Selected" : "Choose " + name}
                  {plan === i ? <Check /> : <ArrowRight />}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
.fg-planswitch {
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

& .scene{background:linear-gradient(127deg,#e4def7,#c9bffa);color:#261855}
& .pricing{width:28em}
& strong{font-size:2.46em;line-height:1.25;letter-spacing:-.07em}
& .plans{display:grid;grid-template-columns:1fr 1fr;gap:.8em;margin-top:1.1em}
& .plan{display:grid;gap:.9em;background:#fffeff;border-radius:1.2em;padding:1.2em}
& .plan:nth-child(2){background:var(--fg-accent,#432da3);color:white}
& .plan button{padding:.86em .35em;background:#e5e1ff;color:#302162;border-radius:.8em}
& .plan button[aria-pressed=true]{background:#ceff84}
& .annual i{display:block;width:3.2em;padding:.26em;background:#9383b8;border-radius:2em}
& .annual[aria-pressed=true] i{background:#3f299c}
& .annual i:before{content:"";display:block;background:white;border-radius:50%;width:1.34em;height:1.34em;transition:transform calc(.35s / var(--fg-rate,1))}
& .annual[aria-pressed=true] i:before{transform:translateX(100%)}
& small{font-size:.8em;opacity:.78}

}
@media(prefers-reduced-motion:reduce){.fg-planswitch *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
