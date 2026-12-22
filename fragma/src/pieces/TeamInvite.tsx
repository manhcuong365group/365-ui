import { useState } from "react"
import { UserPlus, Check, ArrowLeft, ArrowUpRight } from "lucide-react"

export default function TeamInvite() {
  const [role, choose] = useState("Editor"),
    [email, edit] = useState("maya@example.com"),
    [sent, set] = useState(false)
  return (
    <div className="fg-teaminvite">
      <div className="scene">
        <div className="box stack">
          <div className="spread">
            <div className="row">
              <UserPlus />
              Studio Alto
            </div>
            <div className="faces">
              {["A", "R", "K"].map((v) => (
                <i key={v}>{v}</i>
              ))}
            </div>
          </div>
          <strong className="heading">{sent ? "Invite preview" : "Invite a teammate"}</strong>
          {sent ? (
            <>
              <span role="status">
                {email} · {role}
              </span>
              <button className="primary" onClick={() => set(false)}>
                <ArrowLeft />
                Revise
              </button>
            </>
          ) : (
            <form
              className="stack"
              onSubmit={(e) => {
                e.preventDefault()
                set(true)
              }}
            >
              <label className="field">
                <input
                  type="email"
                  required
                  aria-label="Invite email"
                  value={email}
                  onChange={(e) => edit(e.target.value)}
                />
              </label>
              <div className="choices">
                {["Viewer", "Editor", "Admin"].map((v) => (
                  <button type="button" key={v} aria-pressed={role === v} onClick={() => choose(v)}>
                    {role === v && <Check />}
                    {v}
                  </button>
                ))}
              </div>
              <small>
                {role === "Viewer"
                  ? "Can view files"
                  : role === "Editor"
                    ? "Can create and edit files"
                    : "Can manage all members"}{" "}
                · Demo only
              </small>
              <button className="primary">
                Preview invitation <ArrowUpRight />
              </button>
            </form>
          )}
        </div>
      </div>
      <style>{`
.fg-teaminvite {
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

& .scene{color:#3c173f;background:radial-gradient(at 90% 90%,#ff964e,transparent 60%),linear-gradient(35deg,#ffbdee,#ae99ff);--ink:var(--fg-accent,#532064);--paper:#fff}
& .box{width:23em;background:#fff6fb;border-radius:1.9em;overflow-wrap:anywhere}
& .faces{display:flex}
& i{display:grid;place-items:center;width:2.3em;height:2.3em;border-radius:50%;border:2px solid #fff;background:#ffad9f;margin-left:-.48em;font-weight:700}
& i:nth-child(2){background:#c6adff}
& i:nth-child(3){background:#ffe680}
& .choices{display:flex;background:#ebdfef;border-radius:.8em;padding:.25em}
& .choices button{flex:1;padding:.65em .25em;font-size:.9em;border-radius:.62em}
& [aria-pressed=true]{background:white;box-shadow:0 .22em .5em #43245620}

}
@container (max-aspect-ratio:1/1){.fg-teaminvite .scene{font-size:min(4.04cqw,4.45cqh,24px)}}
@media(prefers-reduced-motion:reduce){.fg-teaminvite *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
