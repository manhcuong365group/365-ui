import { useState } from "react"
import { Plus, ArrowUpRight } from "lucide-react"

export default function PaperIndex({ onChange }: { onChange?: (section: string) => void } = {}) {
  const [open, toggle] = useState(false),
    [active, select] = useState(0)
  const names = ["Index", "Journal", "Work", "About"]
  return (
    <div className="fg-paperindex">
      <footer data-open={open}>
        <button
          type="button"
          aria-label="Fold index"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          <b>
            ÉDITION &nbsp; 0{active + 1}
            <small>FRAGMA PRESS</small>
          </b>
          <strong>
            {names[active]}
            <Plus strokeWidth={1.2} />
          </strong>
        </button>
        <nav aria-label="Publication sections">
          {names.map((name, i) => (
            <button
              type="button"
              key={name}
              tabIndex={open ? 0 : -1}
              disabled={!open}
              onClick={() => {
                select(i)
                toggle(false)
                onChange?.(name)
              }}
            >
              {name}
              <ArrowUpRight size={12} />
            </button>
          ))}
        </nav>
      </footer>
      <style>{`
.fg-paperindex{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:repeating-linear-gradient(77deg,#16100608 0 1px,transparent 1px 4px),#e6e3d8;color:#151519;
& footer{width:min(78cqw,125cqh,450px);display:grid;perspective:500px;rotate:-5deg;filter:drop-shadow(0 16px 10px #352a242e);transform:translateY(10%);transition:transform .43s}
& footer>button{position:relative;z-index:1;order:-1;flex-direction:column;align-items:stretch;background:linear-gradient(165deg,#fff2,transparent),var(--fg-accent,#ff4427);padding:5% 6%;box-shadow:inset 0 -1px 1px #3d190844}
& b,& strong{display:flex;align-items:center;justify-content:space-between;line-height:1}
& b{font:700 clamp(8px,2.5cqw,14px) monospace;border-bottom:1px solid;padding-bottom:3%}
& strong{letter-spacing:-.09em;font-size:min(15cqw,26cqh,88px)}
& strong svg{width:.9em;height:.9em;transition:rotate .35s}
& nav{display:flex;justify-content:space-around;transform-origin:top;transform:rotateX(-163deg);background:linear-gradient(#cfcabe,#faf9ec 32%);transition:transform calc(.55s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.21,1.23,.41,1));backface-visibility:hidden}
& nav button{height:44px;font-size:clamp(10px,3cqw,15px);font-weight:600}
& nav button:hover{color:#e93d19}
& [data-open=true]{transform:none}
& [data-open=true] nav{transform:rotateX(0)}
& [data-open=true] strong svg{rotate:45deg}

}

@media(prefers-reduced-motion:reduce){.fg-paperindex *,.fg-paperindex *::before,.fg-paperindex *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
