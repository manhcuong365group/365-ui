import { useState } from "react"
import { Eye, EyeOff, ArrowRight, AtSign, KeyRound, Orbit, Check } from "lucide-react"

export default function NightLogin({ startSignedIn = false }: { startSignedIn?: boolean } = {}) {
  const [show, reveal] = useState(false),
    [done, enter] = useState(startSignedIn)
  return (
    <div className="fg-nightlogin">
      <div className="scene">
        <div className="box">
          <div className="sky">
            <Orbit />
            <b>Umbra</b>
            <i />
            <small>01　/　Access</small>
          </div>
          {done ? (
            <div className="stack">
              <Check />
              <strong className="heading">Welcome in.</strong>
              <span role="status">Local demo session</span>
              <button type="button" className="primary" onClick={() => enter(false)}>
                Sign out
              </button>
            </div>
          ) : (
            <form
              autoComplete="off"
              className="stack"
              onSubmit={(e) => {
                e.preventDefault()
                enter(true)
              }}
            >
              <small className="tiny">Local demo</small>
              <strong className="heading">Sign in</strong>
              <label className="field">
                <AtSign />
                <input
                  aria-label="Login email"
                  type="email"
                  required
                  defaultValue="ana@example.com"
                />
              </label>
              <div className="field">
                <KeyRound />
                <input
                  aria-label="Login password"
                  type={show ? "text" : "password"}
                  autoComplete="off"
                  required
                  minLength={6}
                  defaultValue="sample01"
                />
                <button
                  aria-label="Show password"
                  aria-pressed={show}
                  type="button"
                  onClick={() => reveal(!show)}
                >
                  {show ? <EyeOff /> : <Eye />}
                </button>
              </div>
              <button className="primary">
                Continue <ArrowRight />
              </button>
            </form>
          )}
        </div>
      </div>
      <style>{`
.fg-nightlogin {
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  & *, & *::before, & *::after{box-sizing:border-box}
  & .scene{position:absolute;inset:0;overflow:auto;scrollbar-width:thin;display:grid;place-items:center;font:500 min(3.1cqw,4.45cqh,24px)/1.32 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.02em}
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
& .box{position:relative;width:27.5em;padding:1.45em;border-radius:1.4em;box-shadow:0 1.2em 3em #12153022}
& .stack{display:grid;gap:.8em}
& .heading{font-size:1.85em;letter-spacing:-.06em;font-weight:650;line-height:1.1}
& .field{white-space:nowrap;display:flex;align-items:center;gap:.6em;border-radius:.7em;border:1px solid #88889b55;padding:.65em .85em}
& .field:focus-within{box-shadow:0 0 0 2px #8096ff}
& .field input{flex:1;width:0;outline:none}
& .field button{flex:none}
& textarea{width:100%;outline:none}
& input::placeholder,& textarea::placeholder{color:inherit;opacity:.65}
& .primary{padding:.75em 1em;border-radius:.75em;background:var(--ink);color:var(--paper);font-weight:650}
& small{font-size:.81em}
& [role=status]{font-size:.86em}

& .scene{background:radial-gradient(ellipse at 35% 80%,#454282,#140f24 80%);color:#fbfaff;--ink:var(--fg-accent,#d8ccff);--paper:#2b175f}
& .box{display:grid;grid-template-columns:38% 1fr;align-items:center;width:29em;background:#171624e8;border:1px solid #ffffff26;padding:.5em;gap:1.25em}
& .sky{position:relative;overflow:hidden;border-radius:1em;height:17.5em;background:radial-gradient(ellipse at 50% 62%,#ceeaff,#a16aff 38%,#130e44 77%);padding:1em}
& .sky b{margin-left:.4em;vertical-align:top}
& .sky small{position:absolute;bottom:1em;left:1.3em}
& .sky i{position:absolute;top:32%;left:4%;height:10em;width:10em;border-radius:50%;background:radial-gradient(at 45% 110%,#06071a 53%,#251767 72%,#ffa9fc);box-shadow:0 -.3em 1em white,0 0 3em #facbfe}
& .sky i:after{content:"";position:absolute;inset:38% -42%;border-radius:50%;border-bottom:2px solid white;transform:rotate(-28deg);box-shadow:0 3px 9px #b471ff}
& .stack{padding-right:.9em;gap:.85em}
& .field{background:#ffffff09;font-size:.94em}
& .tiny{color:#bcabf5}
& .primary:hover{background:#eee8ff}

}
@media(prefers-reduced-motion:reduce){.fg-nightlogin *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
