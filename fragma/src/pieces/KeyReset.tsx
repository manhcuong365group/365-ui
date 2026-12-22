import { useState } from "react"
import { KeyRound, ShieldCheck } from "lucide-react"

export default function KeyReset() {
  const [a, first] = useState("demo123")
  const [b, second] = useState("")
  const [status, set] = useState("")
  const done = status === "Match confirmed"
  return (
    <div className="fg-keyreset">
      <div className="scene14">
        <section>
          <div className="row14 tag14">
            <KeyRound />
            Keyring　/　Local demo
          </div>
          <strong className="headline14">Reset password</strong>
          {done ? (
            <ShieldCheck />
          ) : (
            <>
              <input
                aria-label="Sample key"
                autoComplete="off"
                value={a}
                onChange={(e) => {
                  first(e.target.value)
                  set("")
                }}
              />
              <input
                aria-label="Repeat demo text"
                autoComplete="off"
                value={b}
                placeholder="Repeat the sample"
                onChange={(e) => {
                  second(e.target.value)
                  set("")
                }}
              />
            </>
          )}
          <p role="status">{status || "Sample text only · No real passwords"}</p>
          <button
            type="button"
            onClick={() => {
              if (done) {
                second("")
                set("")
              } else set(a.trim() && a === b ? "Match confirmed" : "Try matching both fields")
            }}
          >
            {done ? "Try again" : "Check match"}
          </button>
        </section>
      </div>
      <style>{`
.fg-keyreset{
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

background:radial-gradient(ellipse at bottom,#486cf2,#14204a 70%);color:#fff;
& section{background:#0b1230;border:1px solid #83abe155;gap:.72em}
& p{color:#accaff}
& button{background:#85cfff;color:#151f44}
& section>svg.lucide{width:4em;height:4em;color:#91ffc9}
}

@media(prefers-reduced-motion:reduce){.fg-keyreset *,.fg-keyreset *::before,.fg-keyreset *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
