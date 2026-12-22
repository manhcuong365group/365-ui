import { useState } from "react"
import { Plane, ArrowLeftRight, ChevronDown } from "lucide-react"
import { Optic } from "../fx/Optic"

export default function AeroIsland({ bend }: { bend?: number } = {}) {
  const [open, expand] = useState(true),
    [arrival, flip] = useState(false)
  return (
    <div className="fg-aeroisland">
      <section data-open={open}>
        <Optic power={bend} tint="#0a152ec4" blur={12} />
        <button
          type="button"
          aria-expanded={open}
          aria-label="Flight details"
          onClick={() => expand(!open)}
        >
          <Plane size={20} fill="currentColor" />
          <b>VN 218</b>
          <span>On time</span>
          <ChevronDown size={16} />
        </button>
        <div>
          <div>
            <strong>
              SGN{" "}
              <i>
                <Plane size={18} fill="currentColor" />
              </i>{" "}
              HAN
            </strong>
            <button
              type="button"
              aria-label="Switch flight information"
              onClick={() => flip(!arrival)}
            >
              {arrival ? "Arrival 11:40 · Belt 04" : "Gate 12 · Seat 8A"}
              <ArrowLeftRight size={16} />
            </button>
          </div>
        </div>
      </section>
      <style>{`
.fg-aeroisland{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:radial-gradient(ellipse 40% 80% at -6% 110%,white 25%,transparent 100%),radial-gradient(ellipse 70% 50% at 65% 104%,#fff,transparent),linear-gradient(#236ddb,#72c6fb 58%,#ffe6c7);
&:before,&:after{content:"";position:absolute;width:63%;aspect-ratio:2.6;bottom:-1%;left:-12%;border-radius:50%;background:#f7fdff;box-shadow:64px 30px 4px #e0eeff,-34px -33px 2px #fff,70px -4px 22px #fff;filter:blur(9px)}
&:after{left:76%;bottom:22%;transform:scale(-1);opacity:.7}
& section{position:relative;z-index:1;isolation:isolate;overflow:hidden;width:min(74cqw,318px);border-radius:31px;padding:4px 18px;transition:width calc(.47s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.3,1.15,.4,1))}
& section[data-open=false]{width:211px}
& button{width:100%;height:42px;gap:7px;font-size:13px}
& button>svg:first-child{color:#68dcff;rotate:35deg}
& span{margin-left:auto;color:#92ffd1;font-weight:600;font-size:12px}
& [data-open=true] button>svg:last-child{rotate:180deg}
& section>div{display:grid;grid-template-rows:1fr;transition:grid-template-rows calc(.46s / var(--fg-rate,1))}
& [data-open=false]>div{grid-template-rows:0fr;visibility:hidden}
& section>div>div{overflow:hidden}
& strong{display:flex;align-items:center;gap:12px;font-size:clamp(25px,8cqw,38px);letter-spacing:-.05em}
& i{flex:1;position:relative;border-top:1px dashed #fff7}
& i svg{position:absolute;left:50%;top:0;translate:-50% -50%;rotate:45deg;color:#93ddff;animation:aeroFly calc(4s / var(--fg-rate,1)) ease-in-out infinite}
& div button{justify-content:space-between;font-size:12px;color:#d5e4ff}

}
@keyframes aeroFly{0%,100%{left:20%}50%{left:80%}}
@media(prefers-reduced-motion:reduce){.fg-aeroisland *,.fg-aeroisland *::before,.fg-aeroisland *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
