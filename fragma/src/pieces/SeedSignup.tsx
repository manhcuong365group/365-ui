import { useState } from "react"
import { Sprout, ArrowRight, Check, ArrowLeft, Users, UserRound } from "lucide-react"

export default function SeedSignup() {
  const [step, go] = useState(0),
    [name, setName] = useState("Avery"),
    [email, setEmail] = useState("avery@example.com"),
    [team, choose] = useState(false)
  return (
    <div className="fg-seedsignup">
      <div className="scene">
        <div className="box stack">
          <div className="spread">
            <b className="row">
              <Sprout /> grove
            </b>
            <div className="row">
              {[0, 1, 2].map((i) => (
                <i key={i} data-on={step >= i} />
              ))}
            </div>
          </div>
          {step === 0 ? (
            <form
              className="stack"
              onSubmit={(e) => {
                e.preventDefault()
                go(1)
              }}
            >
              <strong className="heading">Create account</strong>
              <label className="field">
                Name
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  pattern=".*\S.*"
                  maxLength={18}
                />
              </label>
              <label className="field">
                Email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <button className="primary">
                Next <ArrowRight />
              </button>
            </form>
          ) : step === 1 ? (
            <div className="stack">
              <strong className="heading">Who’s joining?</strong>
              <div className="choices">
                {["Just me", "My team"].map((v, i) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => choose(!!i)}
                    aria-pressed={team === !!i}
                  >
                    {i ? <Users /> : <UserRound />}
                    {v}
                  </button>
                ))}
              </div>
              <div className="row">
                <button aria-label="Previous step" onClick={() => go(0)}>
                  <ArrowLeft />
                </button>
                <button className="primary" onClick={() => go(2)}>
                  Create demo <Check />
                </button>
              </div>
            </div>
          ) : (
            <div className="stack">
              <strong className="heading">Hi, {name}!</strong>
              <span role="status">{team ? "Team" : "Personal"} workspace ready.</span>
              <button
                className="primary"
                onClick={() => {
                  go(0)
                  setName("")
                  setEmail("")
                  choose(false)
                }}
              >
                Start over
              </button>
            </div>
          )}
          <small>Demo only · Use sample details</small>
        </div>
      </div>
      <style>{`
.fg-seedsignup {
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

& .scene{background:repeating-radial-gradient(ellipse at -18% 90%,#388261 0 1.6em,#469c71 1.65em 3em,#86c974 3.1em 4em,#d6ef7d 4.1em 4.7em);color:#10392c;--ink:var(--fg-accent,#154638);--paper:white}
& .box{background:#fbfff3;width:21.5em;gap:1em;overflow-wrap:anywhere}
& .stack{gap:.74em}
& .heading{font:normal 2.05em/1.04 Georgia}
& i{width:1.22em;border-radius:1em;height:.32em;background:#cbdbd0}
& i[data-on=true]{background:#36a96c}
& .field{font-size:.89em;color:#5d7366;background:#f0f6e9}
& .field input{text-align:right;font-weight:600;color:#183a32}
& .choices{display:flex;gap:.5em}
& .choices button{flex:1;padding:1.4em .4em;border:1px solid #cadaac;border-radius:.8em;flex-direction:column}
& button[aria-pressed=true]{background:#dcf6a3;border-color:#477053}
& .primary{flex:1}
& small{text-align:center;color:#496c55}
}
@container (max-aspect-ratio:1/1){.fg-seedsignup .scene{font-size:min(4.2cqw,4.45cqh,24px)}}
@media(prefers-reduced-motion:reduce){.fg-seedsignup *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
