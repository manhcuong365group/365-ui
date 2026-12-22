import { useState } from "react"
import { Send, Undo2, MailCheck, Feather } from "lucide-react"

export default function AirMail() {
  const [sent, send] = useState(false),
    [cc, copy] = useState(false),
    [body, write] = useState("Hi Jo,\nHere are the notes for Monday’s review."),
    [to, address] = useState("jo@example.com"),
    [subject, title] = useState("Studio review"),
    [carbon, also] = useState("")
  return (
    <div className="fg-airmail">
      <div className="scene">
        <div className="box">
          {sent ? (
            <div className="stack">
              <MailCheck />
              <strong className="heading" role="status">
                Send simulated
              </strong>
              <small>
                {subject} · {to}
              </small>
              <button className="primary" onClick={() => send(false)}>
                <Undo2 />
                Undo send
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                send(true)
              }}
            >
              <div className="spread">
                <b className="row">
                  <Feather />
                  New message
                </b>
                <small>Local preview</small>
              </div>
              <div className="field">
                To
                <input
                  aria-label="To"
                  required
                  type="email"
                  value={to}
                  onChange={(e) => address(e.target.value)}
                />
                <button type="button" aria-pressed={cc} onClick={() => copy(!cc)}>
                  Cc
                </button>
              </div>
              {cc && (
                <label className="field">
                  Cc
                  <input
                    type="email"
                    required
                    value={carbon}
                    onChange={(e) => also(e.target.value)}
                  />
                </label>
              )}
              <label className="field">
                Subject
                <input required value={subject} onChange={(e) => title(e.target.value)} />
              </label>
              <textarea
                aria-label="Message body"
                required
                rows={2}
                value={body}
                onChange={(e) => write(e.target.value)}
              />
              <div className="spread">
                <button className="primary">
                  Send demo <Send />
                </button>
                <small>{body.length} characters</small>
              </div>
            </form>
          )}
        </div>
      </div>
      <style>{`
.fg-airmail {
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  & *, & *::before, & *::after{box-sizing:border-box}
  & .scene{position:absolute;inset:0;overflow:auto;scrollbar-width:thin;display:grid;place-items:center;font:500 min(3.1cqw,4.05cqh,24px)/1.32 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.02em}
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

& .scene{background:radial-gradient(ellipse at bottom left,#cdfef3,transparent 65%),linear-gradient(145deg,#e1eaff,#7192f6);color:#172d53;--ink:var(--fg-accent,#2459db);--paper:#fff}
& .box{background:white;overflow-wrap:anywhere}
& .field{padding:.6em 0;border:0;border-bottom:1px solid #dfe6ef;border-radius:0;color:#738099}
& .field input{color:#223253}
& .field button{color:var(--ink)}
& form>.spread:first-child{padding-bottom:.64em}
& form>.spread:last-child{border-top:1px solid #dfe6ef;padding-top:.8em}
& textarea{resize:none;margin:.52em 0;line-height:1.5}
& textarea:focus-visible{outline:2px solid #669dff}
& small{color:#637798}
& .primary{border-radius:2em;padding:.7em 1.2em}

}
@media(prefers-reduced-motion:reduce){.fg-airmail *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
