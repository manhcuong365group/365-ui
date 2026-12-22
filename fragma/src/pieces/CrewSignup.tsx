import { useState } from "react"
import { Users, ArrowRight } from "lucide-react"

export default function CrewSignup() {
  const [name, edit] = useState("Mai")
  const [step, go] = useState(0)
  return (
    <div className="fg-crewsignup">
      <div className="scene14">
        <section>
          <b className="row14 tag14">
            <Users /> Tandem　/　Demo
          </b>
          <strong className="headline14">
            {["Join the crew", "Hi, " + name, "Invite ready"][step]}
          </strong>
          {step === 0 ? (
            <input
              aria-label="Demo name"
              maxLength={14}
              value={name}
              onChange={(e) => edit(e.target.value)}
            />
          ) : (
            <p role="status">
              {step === 1
                ? "Account created. Invite Linh as an editor?"
                : "To linh@example.com · Editor"}
            </p>
          )}
          <button type="button" disabled={!name.trim()} onClick={() => go((step + 1) % 3)}>
            {["Create profile", "Preview invite", "Start again"][step]}
            <ArrowRight />
          </button>
        </section>
      </div>
      <style>{`
.fg-crewsignup{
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

background:repeating-linear-gradient(120deg,#6642dc 0 3em,#794feb 3em 6em);color:#291453;
& section{background:#f8f5ff;rotate:-2deg}
& strong{overflow-wrap:anywhere}
& button{background:#cefa66}
& button:disabled{opacity:.6}
}

@media(prefers-reduced-motion:reduce){.fg-crewsignup *,.fg-crewsignup *::before,.fg-crewsignup *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
