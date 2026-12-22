import { useState } from "react"
import { House, Gift, Heart, UserRound } from "lucide-react"
import { Snowfall } from "../fx/Snowfall"

export default function StockingDock({
  onNavigate,
}: { onNavigate?: (label: string) => void } = {}) {
  const items = [
    { label: "Home", Icon: House },
    { label: "Gifts", Icon: Gift },
    { label: "Saved", Icon: Heart },
    { label: "Me", Icon: UserRound },
  ]
  const [active, select] = useState(0)
  function go(i: number) {
    select(i)
    onNavigate?.(items[i].label)
  }
  return (
    <div className="fg-stockingdock">
      <Snowfall seed={1} />
      <nav aria-label="Holiday shop">
        <Snowfall trim="cap" />
        {items.map(({ label, Icon }, i) => (
          <button key={label} type="button" aria-pressed={active === i} onClick={() => go(i)}>
            <Icon size={22} />
            <span>{label}</span>
            <svg aria-hidden="true" viewBox="0 0 60 76" className="sock">
              <path d="M34 20Q28 1 36 2Q43 2 34 20" fill="none" stroke="#fbe69e" strokeWidth="3" />
              <path
                d="M21 17H50V55Q50 70 37 70H12Q-2 66 5 54Q8 50 21 47Z"
                fill={["#ec384c", "#267759", "#cf193e", "#28857a"][i]}
              />
              <path
                fill="#fff5db"
                d="M6 53Q20 52 20 70H12Q-2 66 6 53M50 52V57Q49 69 35 70Q33 55 50 52Z"
              />
              <path
                d="M35 29V49M26 34L44 44M26 44L44 34"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <rect x="16" y="12" width="39" height="14" rx="6" fill="#fff8ef" />
            </svg>
          </button>
        ))}
      </nav>
      <style>{`

.fg-stockingdock{position:relative;isolation:isolate;width:100%;height:100%;min-height:190px;overflow:hidden;container-type:size;display:grid;place-items:center;color:white;font:600 14px/1.3 "Inter Variable",system-ui,sans-serif}
.fg-stockingdock *{box-sizing:border-box}
.fg-stockingdock button{cursor:pointer;font:inherit;border:0;background:none;padding:0;color:inherit}
.fg-stockingdock button:focus-visible,.fg-stockingdock a:focus-visible{outline:3px solid #58e8ff;outline-offset:3px;box-shadow:0 0 0 4px #163057}
.fg-stockingdock .scenery{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}

.fg-stockingdock{background:radial-gradient(ellipse at 50% 60%,#297065,#082c2c 82%)}
.fg-stockingdock nav{position:relative;display:flex;width:min(87%,410px);padding:11px 6px 7px;border-radius:17px;margin-bottom:min(14cqw,58px);background:linear-gradient(#d83343,#a90c29);border:2px solid #ffb181;box-shadow:0 6px #6f1322,0 20px 35px #031c21a8,inset 0 4px 10px #fa524e}
.fg-stockingdock nav:after{content:"";position:absolute;bottom:-6px;left:4%;width:92%;height:6px;background:repeating-linear-gradient(-54deg,#fff2d5 0 6px,#ef283a 7px 14px);border-radius:5px}
.fg-stockingdock button{position:relative;flex:1;display:grid;gap:3px;justify-items:center;font-size:12px;padding:6px 0;border-radius:12px;transition:.35s}
.fg-stockingdock button[aria-pressed=true]{background:#fff6df;color:#ac152c;box-shadow:0 4px 12px #63162777}
.fg-stockingdock .sock{position:absolute;top:calc(100% + 12px);height:clamp(43px,16cqw,72px);transform-origin:60% top;filter:drop-shadow(0 6px 4px #001d2459);animation:fgSock calc(2.6s / var(--fg-rate,1)) ease-in-out infinite alternate}
.fg-stockingdock button:nth-child(odd) .sock{animation-delay:-1.7s}
.fg-stockingdock button[aria-pressed=true] .sock{animation:fgKick calc(.86s / var(--fg-rate,1)) ease-out both}
.fg-stockingdock button:hover .sock{scale:1.09}
@keyframes fgSock{from{rotate:-6deg}to{rotate:7deg}}
@keyframes fgKick{0%{rotate:0deg}28%{rotate:37deg}58%{rotate:-15deg}82%{rotate:15deg}100%{rotate:7deg;scale:1.1}}

@media(prefers-reduced-motion:reduce){.fg-stockingdock *,.fg-stockingdock *::before,.fg-stockingdock *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
