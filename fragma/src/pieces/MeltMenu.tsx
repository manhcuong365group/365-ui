import { useState, useId } from "react"
import { Plus, ImagePlus, PenLine, Mic } from "lucide-react"
import { Optic } from "../fx/Optic"

export default function MeltMenu({
  bend,
  onPick,
}: { bend?: number; onPick?: (tool: string) => void } = {}) {
  const [open, expand] = useState(false),
    [active, choose] = useState(-1)
  const id = "glue" + useId().replace(/[^a-z0-9]/gi, "")
  const actions = ["Photo", "Note", "Audio"]
  const Icon = active < 0 ? Plus : [ImagePlus, PenLine, Mic][active]
  return (
    <div className="fg-meltmenu">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id={id} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="8" />
          <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 26 -11" />
        </filter>
      </svg>
      <section data-open={open}>
        <div style={{ filter: "url(#" + id + ")" }}>
          {[0, 1, 2, 3].map((i) => (
            <i key={i} />
          ))}
        </div>
        <button
          className="hub"
          type="button"
          aria-label="Creation menu"
          aria-expanded={open}
          onClick={() => expand(!open)}
        >
          <Optic power={bend} blur={2} />
          {open ? <Plus size={31} /> : <Icon size={30} />}
        </button>
        {[ImagePlus, PenLine, Mic].map((Tool, i) => (
          <button
            className="drop"
            type="button"
            key={i}
            disabled={!open}
            aria-label={actions[i]}
            onClick={() => {
              expand(false)
              choose(i)
              onPick?.(actions[i])
            }}
          >
            <Optic power={bend} />
            <Tool size={24} />
          </button>
        ))}
      </section>
      <small aria-live="polite">
        {open ? "Choose a tool" : active === -1 ? "Create" : actions[active]}
      </small>
      <style>{`
.fg-meltmenu{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:radial-gradient(ellipse 46% 96% at 100% 12%,#f79dfc,#6437ed 49%,transparent 81%),radial-gradient(ellipse 65% 87% at 15% 109%,#32e9ff,#1756e3 56%,transparent 80%),#0b0a42;
& section{--s:min(18cqw,31cqh,86px);position:relative;width:var(--s);aspect-ratio:1;translate:0 -10px}
& div{position:absolute;inset:0;opacity:.62}
& i,& button{position:absolute;isolation:isolate;width:100%;height:100%;inset:0;border-radius:100px;transition:translate calc(.53s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.24,1.41,.45,1)),scale .3s,opacity .19s}
& i{background:linear-gradient(#d7ecff,#71a7fc 39%,#2832ca 75%,#15e9ff)}
& .hub{z-index:2}
& .hub>svg{transition:rotate .38s}
& [data-open=true] .hub>svg{rotate:45deg}
& .drop:disabled{scale:.6;opacity:0;pointer-events:none}
& [data-open=true] :is(i:nth-child(2),button:nth-of-type(2)){translate:-128% 0}
& [data-open=true] :is(i:nth-child(3),button:nth-of-type(3)){translate:0 -118%}
& [data-open=true] :is(i:nth-child(4),button:nth-of-type(4)){translate:128% 0}
& [data-open=true]{translate:0 12cqh}
& section{transition:translate .36s}
& small{position:absolute;top:73%;font-size:13px;font-weight:600;transition:top .32s}
& [data-open=true]+small{top:84%}

}

@media(prefers-reduced-motion:reduce){.fg-meltmenu *,.fg-meltmenu *::before,.fg-meltmenu *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
