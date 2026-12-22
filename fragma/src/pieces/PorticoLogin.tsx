import { useState } from "react"
import { ArrowRight, KeyRound, LogOut } from "lucide-react"

export default function PorticoLogin({ startSignedIn = false }: { startSignedIn?: boolean } = {}) {
  const [name, pick] = useState("Mai")
  const [open, enter] = useState(startSignedIn)
  return (
    <div className="fg-porticologin">
      <div className="scene">
        <div className="hall" data-open={open}>
          <div className="arch" aria-hidden="true">
            <div className="sun" />
            <div className="ridge" />
            <div className="lake" />
            {[0, 1].map((i) => (
              <div className="door" key={i}>
                <svg
                  viewBox="0 0 100 300"
                  preserveAspectRatio="none"
                  fill="none"
                  stroke="currentColor"
                >
                  {Array.from({ length: 10 }, (_, j) => (
                    <path
                      key={j}
                      d={`M${10 + j * 9} 300 V${150 + j * 9} L100 140 M${10 + j * 9} 0 V${125 - j * 11} L100 132`}
                    />
                  ))}
                  <circle cx="100" cy="136" r="34" fill="#143e39" />
                  <circle cx="100" cy="136" r="28" />
                  <circle cx="89" cy="136" r="5" fill="currentColor" />
                </svg>
              </div>
            ))}
          </div>
          <section>
            <div className="tiny row">
              <KeyRound />
              Portico · Demo
            </div>
            <h2 aria-live="polite">
              {open ? (
                <>
                  Welcome,
                  <br />
                  {name}.
                </>
              ) : (
                <>
                  The guest
                  <br />
                  house.
                </>
              )}
            </h2>
            {!open ? (
              <>
                <p>Select a guest to sign in</p>
                <div className="row">
                  {["Mai", "Leo", "Sora"].map((n) => (
                    <button key={n} aria-pressed={n === name} onClick={() => pick(n)}>
                      {n}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <p>Suite {name === "Mai" ? "01" : name === "Leo" ? "02" : "03"} · Lake view</p>
            )}
            <button className="go" onClick={() => enter(!open)}>
              {open ? (
                <>
                  Sign out <LogOut />
                </>
              ) : (
                <>
                  Sign in <ArrowRight />
                </>
              )}
            </button>
          </section>
        </div>
      </div>
      <style>{`
.fg-porticologin {
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  & *, & *::before, & *::after{box-sizing:border-box}
  & .scene{position:absolute;inset:0;overflow:auto;scrollbar-width:thin;display:grid;place-items:center;font:500 min(3.15cqw,4.6cqh,28px)/1.32 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.02em}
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

background:#ede4cf;color:#113932;
& .hall{display:flex;align-items:center;gap:2em}
& .arch{position:relative;width:12.6em;height:18.2em;overflow:hidden;perspective:36em;border-radius:7em 7em .5em .5em;outline:.09em solid #ad793c;outline-offset:.24em;background:linear-gradient(#cb603d,#ffa568 36%,#ffdd98 60%,#0e7776);box-shadow:0 1em 2em #53360936}
& .sun{position:absolute;inset:4em 0 auto;margin:auto;width:5em;height:5em;background:#fff5bc;box-shadow:0 0 3em #ffec9b;border-radius:50%;transform:translateY(5em);transition:transform calc(1.5s / var(--fg-rate,1))}
& .ridge,& .lake{position:absolute;inset:0;background:linear-gradient(#aa7745,#154338);clip-path:polygon(0 33%,55% 62%,100% 39%,100% 100%,0 100%)}
& .lake{top:60%;clip-path:none;background:repeating-linear-gradient(#08423d50 0 .05em,transparent .05em .31em),linear-gradient(90deg,#125149,#efb663 50%,#125149)}
& .door{position:absolute;inset:0 50% 0 0;background:linear-gradient(80deg,#0a2e2a,#1c5446,#092e2b);color:#e1b76f;box-shadow:inset 0 0 0 .1em;transform-origin:left;transition:transform calc(1.1s / var(--fg-rate,1)) cubic-bezier(.55,0,.16,1)}
& .door svg{width:100%;height:100%}
& .door:last-child{inset:0 0 0 50%;transform-origin:right}
& .door:last-child svg{transform:scaleX(-1)}
& [data-open=true] .door{transform:rotateY(-81deg)}
& [data-open=true] .door:last-child{transform:rotateY(81deg)}
& [data-open=true] .sun{transform:none}
& section{width:12em}
& h2{font:normal 3em/.94 Georgia,serif;letter-spacing:-.06em;margin:.58em 0}
& p{font-size:.9em}
& button{flex:1;font-size:.88em;border-radius:2em;padding:.68em .1em;border:1px solid #a49d88}
& button[aria-pressed=true]{border-color:#194237;background:#ced8c6}
& .go{background:#103e34;color:#ffe9ad;margin-top:1.4em;width:100%;padding:1em 1.35em;justify-content:space-between;border:0}

}
@media(prefers-reduced-motion:reduce){.fg-porticologin *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
