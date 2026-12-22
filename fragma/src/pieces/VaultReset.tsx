import { useState } from "react"
import { LockKeyhole, Check, RotateCcw } from "lucide-react"

export default function VaultReset() {
  const [text, set] = useState(""),
    [again, repeat] = useState(""),
    [checked, check] = useState(false),
    [done, finish] = useState(false)
  const valid = text.length >= 8 && text === again
  return (
    <div className="fg-vaultreset">
      <div className="scene">
        <div className="box stack">
          <div className="row tiny">
            <LockKeyhole /> Vault / Local demo
          </div>
          {done ? (
            <>
              <strong className="heading" role="status">
                Match confirmed
              </strong>
              <button
                className="primary"
                onClick={() => {
                  finish(false)
                  check(false)
                }}
              >
                <RotateCcw />
                Restart
              </button>
            </>
          ) : (
            <form
              className="stack"
              autoComplete="off"
              onSubmit={(e) => {
                e.preventDefault()
                check(true)
                if (valid) {
                  set("")
                  repeat("")
                  finish(true)
                }
              }}
            >
              <strong className="heading">Reset password</strong>
              <small>Demo only · Use 8+ fictional characters</small>
              <label className="field">
                <input
                  placeholder="Sample password"
                  aria-label="New sample password"
                  type="password"
                  autoComplete="off"
                  value={text}
                  onChange={(e) => set(e.target.value)}
                />
              </label>
              <div className="bars">
                {Array.from({ length: 8 }, (_, i) => (
                  <i key={i} data-lit={i < text.length} />
                ))}
              </div>
              <label className="field">
                <input
                  placeholder="Repeat sample"
                  aria-label="Repeat sample password"
                  type="password"
                  autoComplete="off"
                  value={again}
                  onChange={(e) => repeat(e.target.value)}
                />
                {valid && <Check />}
              </label>
              <span role="status">
                {valid
                  ? "Passwords match"
                  : checked
                    ? text.length < 8
                      ? "Enter at least 8 characters"
                      : "Samples differ"
                    : "No changes will be saved"}
              </span>
              <button className="primary">Test reset</button>
            </form>
          )}
        </div>
      </div>
      <style>{`
.fg-vaultreset {
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  & *, & *::before, & *::after{box-sizing:border-box}
  & .scene{position:absolute;inset:0;overflow:auto;scrollbar-width:thin;display:grid;place-items:center;font:500 min(3.1cqw,4.2cqh,24px)/1.32 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.02em}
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

& .scene{background:repeating-conic-gradient(from 15deg at 10% 50%,#171914 0deg 2deg,#303529 2deg 4deg);color:#f4f9ea;--ink:var(--fg-accent,#c1fb65);--paper:#152015}
& .box{background:#1c201b;border:1px solid #485243;width:22em;border-radius:1.1em}
& .bars{display:flex;gap:.3em}
& i{background:#474d3f;flex:1;height:.32em;transition:background .3s}
& .tiny,& [role=status]{color:var(--ink)}
& i[data-lit=true]{background:var(--ink);box-shadow:0 0 .8em #b3ff4a88}
& input,& small{color:#c5cfbd}
& .field{background:#141713}

}
@container (max-aspect-ratio:1/1){.fg-vaultreset .scene{font-size:min(4.2cqw,4.45cqh,24px)}}
@media(prefers-reduced-motion:reduce){.fg-vaultreset *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
