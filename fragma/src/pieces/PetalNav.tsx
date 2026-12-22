import { useState } from "react"
import { Plus, Mic, Camera, Pencil, Music, MapPin } from "lucide-react"

export default function PetalNav() {
  const [open, expand] = useState(true),
    [tool, pick] = useState(1)
  const tools = ["Audio", "Camera", "Note", "Music", "Location"]
  return (
    <div className="fg-petalnav">
      <div className="scene">
        <div
          className="fan"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              expand(false)
              e.currentTarget.querySelector("button")?.focus()
            }
          }}
        >
          <div className="readout">
            <small className="tiny">Create</small>
            <br />
            <strong>{tools[tool]}</strong>
          </div>
          <button
            className="hub"
            aria-label="Creation tools"
            aria-expanded={open}
            onClick={() => expand(!open)}
          >
            <Plus />
          </button>
          {[Mic, Camera, Pencil, Music, MapPin].map((Icon, i) => {
            const a = 0.34 + i * 0.616
            return (
              <button
                type="button"
                key={i}
                className="petal"
                aria-label={tools[i]}
                aria-pressed={tool === i}
                disabled={!open}
                style={{
                  transform: open
                    ? "translate(" + -Math.cos(a) * 10 + "em," + -Math.sin(a) * 10 + "em)"
                    : "scale(.32)",
                  opacity: Number(open),
                  transitionDelay: (open ? i : 4 - i) * 34 + "ms",
                }}
                onClick={() => {
                  pick(i)
                  expand(false)
                }}
              >
                <Icon />
              </button>
            )
          })}
        </div>
      </div>
      <style>{`
.fg-petalnav {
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

& .scene{background:radial-gradient(at 0 90%,#ff9757,transparent 50%),radial-gradient(at top right,#fe77ca,transparent 64%),#4b2086;color:white}
& .fan{width:27em;height:19em;position:relative}
& .fan button{position:absolute;bottom:1em;left:calc(50% - 2.15em);border-radius:50%;height:4.3em;width:4.3em}
& .fan svg{width:1.9em;height:1.9em}
& .hub{background:#251235;z-index:2;box-shadow:0 .7em 2em #37104769}
& .hub svg{transition:transform .45s}
& .hub[aria-expanded=true] svg{transform:rotate(135deg)}
& .petal{background:#ffffff25;backdrop-filter:blur(14px);border:1px solid #ffffff7a;box-shadow:inset 0 .16em .36em #fff5,0 .53em 1em #50114a30;transition:transform calc(.55s / var(--fg-rate,1)) cubic-bezier(.24,1.4,.23,1),opacity .4s}
& .petal[aria-pressed=true]{background:var(--fg-accent,#fff2c3);color:#51234a}
& .readout{position:absolute;inset:49% 0 auto;text-align:center}
& strong{font-size:1.7em;letter-spacing:-.05em}
& .fan:has(.hub[aria-expanded=false]) .readout{transform:translateY(-3em)}
& .readout{transition:.48s}

}
@media(prefers-reduced-motion:reduce){.fg-petalnav *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
