import { useState } from "react"
import { ScanLine, AudioLines } from "lucide-react"
import { Optic } from "../fx/Optic"

export default function RipplePass({ bend }: { bend?: number } = {}) {
  const [flip, turn] = useState(false)
  return (
    <div className="fg-ripplepass">
      <button
        type="button"
        aria-label="Turn ticket"
        aria-pressed={flip}
        onClick={() => turn(!flip)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect(),
            x = (e.clientX - r.left) / r.width
          e.currentTarget.style.setProperty("--lit", x * 100 + "%")
          e.currentTarget.style.setProperty("--tilt", (x - 0.5) * 25 + "deg")
        }}
        onPointerLeave={(e) => e.currentTarget.style.removeProperty("--tilt")}
      >
        <Optic power={bend} tint="#ffffff30" blur={1} />
        <section>
          <b>
            <AudioLines size={21} /> STUDIO 09 <span>ADMIT 01</span>
          </b>
          <strong>{flip ? "A—24" : "Ripple"}</strong>
          <small>
            {flip ? "NORTH GATE  •  21:00" : "LIVE  /  08.24"} <ScanLine size={22} />
          </small>
        </section>
      </button>
      <style>{`
.fg-ripplepass{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:linear-gradient(130deg,#f5f7fb,#969da6);perspective:820px;color:#120e30;
&:before{content:"";position:absolute;width:30%;height:160%;background:linear-gradient(90deg,#eeff00,#fdabfc,#5f56ff 78%,#40deff);rotate:35deg;filter:blur(14px)}
& button{position:relative;isolation:isolate;border-radius:23px;width:min(71cqw,119cqh,405px);aspect-ratio:1.7;overflow:hidden;rotate:-8deg;transform:rotateY(var(--tilt,0deg));transition:transform .23s,rotate calc(.52s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.22,1.33,.35,1));box-shadow:0 21px 38px -11px #2a254d70}
& button:before{content:"";position:absolute;inset:1px;border-radius:inherit;background:repeating-linear-gradient(90deg,#fff6,#fff0 2px,#33174322 4px,#fff0 5px),linear-gradient(115deg,#bbffff66,#f0b9ff 18%,#ffecaa 30%,#8effef 44%,#c5c0ff 58%,#f5a7dc 70%,#b6ffeb 87%);background-size:100% 100%,230% 100%;background-position:center,var(--lit,54%) center;opacity:.83}
& section{position:absolute;inset:10% 8%;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between}
& strong{font:italic bold min(13cqw,21cqh,70px)/.93 Georgia;letter-spacing:-.08em}
& b,& small{width:100%;display:flex;align-items:center;gap:5px;font:700 clamp(9px,2.7cqw,15px) monospace;letter-spacing:.045em}
& span:not([aria-hidden]), & small svg{margin-left:auto}
& button[aria-pressed=true]{rotate:5deg}
& button[aria-pressed=true]:before{filter:hue-rotate(135deg);background-position:center,10% center}
@media(prefers-reduced-motion:reduce){& button{transform:none}}

}

@media(prefers-reduced-motion:reduce){.fg-ripplepass *,.fg-ripplepass *::before,.fg-ripplepass *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
