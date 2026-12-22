import { useState } from "react"
import { Mail, ArrowUpRight, ArrowLeft, Stamp } from "lucide-react"

export default function PostmarkLink() {
  const [stage, set] = useState(0),
    [to, address] = useState("hi@example.com")
  return (
    <div className="fg-postmarklink">
      <div className="scene">
        <div className="box stack">
          <div className="spread">
            <b className="tiny">POSTMARK　/　DEMO</b>
            <Stamp />
          </div>
          <div className="letter" data-open={stage > 0}>
            <i>✦</i>
          </div>
          {stage === 0 ? (
            <form
              className="stack"
              onSubmit={(e) => {
                e.preventDefault()
                set(1)
              }}
            >
              <strong className="heading">Email me a link</strong>
              <label className="field">
                <Mail />
                <input
                  aria-label="Magic link email"
                  type="email"
                  required
                  value={to}
                  onChange={(e) => address(e.target.value)}
                />
              </label>
              <button className="primary">
                Preview link <ArrowUpRight />
              </button>
            </form>
          ) : (
            <div className="stack">
              <strong className="heading" role="status">
                {stage === 1 ? "Letter ready" : "Demo signed in"}
              </strong>
              <small>{to}</small>
              {stage === 1 && (
                <button className="primary" onClick={() => set(2)}>
                  Open demo link
                </button>
              )}
              <button onClick={() => set(0)}>
                <ArrowLeft />
                Edit email
              </button>
            </div>
          )}
        </div>
      </div>
      <style>{`
.fg-postmarklink {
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

& .scene{background:repeating-linear-gradient(-42deg,#eaddca 0 .82em,#e5d4bb .82em .92em);color:#582718;--ink:var(--fg-accent,#b63c22);--paper:#fff9e9}
& .box{background:#fffaf1;width:21em;text-align:center;border-radius:.48em;transform:rotate(-2deg);border:1px solid #ad8c6044;overflow-wrap:anywhere}
& .heading{font:italic 2em Georgia}
& .letter{width:5.6em;height:3.1em;background:#c34120;position:relative;justify-self:center;transform:rotate(8deg);box-shadow:0 .38em .5em #873d1326}
& .letter i{position:absolute;inset:.2em;background:#ffecc9;transition:transform calc(.6s / var(--fg-rate,1));color:#c34120;font:1.3em Georgia}
& .letter[data-open=true] i{transform:translateY(-1.2em)}
& .letter:after{content:"";position:absolute;inset:0;clip-path:polygon(0 0,50% 56%,100% 0,100% 100%,0 100%);background:linear-gradient(31deg,#ed5126 49%,#ff7238 50%)}
& .primary{border-radius:2em}
}
@container (max-aspect-ratio:1/1){.fg-postmarklink .scene{font-size:min(4.2cqw,4.45cqh,24px)}}
@media(prefers-reduced-motion:reduce){.fg-postmarklink *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
