import { useState } from "react"
import { Croissant, CakeSlice, Coffee } from "lucide-react"
import { Snowfall } from "../fx/Snowfall"

export default function GingerTabs({ onNavigate }: { onNavigate?: (label: string) => void } = {}) {
  const items = [
    { label: "Bakes", Icon: Croissant },
    { label: "Cakes", Icon: CakeSlice },
    { label: "Drinks", Icon: Coffee },
  ]
  const [active, select] = useState(0)
  function go(i: number) {
    select(i)
    onNavigate?.(items[i].label)
  }
  return (
    <div className="fg-gingertabs">
      <Snowfall seed={4} />
      <nav aria-label="Bakery categories">
        <Snowfall trim="cap" />
        <div
          aria-hidden="true"
          className="glaze"
          style={{ transform: "translateX(" + active * 100 + "%)" }}
        />
        {items.map(({ label, Icon }, i) => (
          <button type="button" key={label} aria-pressed={active === i} onClick={() => go(i)}>
            <Icon size={24} />
            {label}
          </button>
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <i
            aria-hidden="true"
            key={i}
            style={{
              left: 10 + i * 20 + "%",
              backgroundColor: ["#e83a54", "#35bfaa", "#ffbf48", "#e83a54", "#35bfaa"][i],
            }}
          />
        ))}
      </nav>
      <style>{`

.fg-gingertabs{position:relative;isolation:isolate;width:100%;height:100%;min-height:190px;overflow:hidden;container-type:size;display:grid;place-items:center;color:white;font:600 14px/1.3 "Inter Variable",system-ui,sans-serif}
.fg-gingertabs *{box-sizing:border-box}
.fg-gingertabs button{cursor:pointer;font:inherit;border:0;background:none;padding:0;color:inherit}
.fg-gingertabs button:focus-visible,.fg-gingertabs a:focus-visible{outline:3px solid #58e8ff;outline-offset:3px;box-shadow:0 0 0 4px #163057}
.fg-gingertabs .scenery{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}

.fg-gingertabs{background:repeating-linear-gradient(45deg,transparent 0 19px,#fff1 20px 38px),radial-gradient(#f8cebb,#ca696e)}
.fg-gingertabs nav{width:min(85%,390px);display:flex;position:relative;padding:14px 12px 16px;border:3px solid #a74a26;border-radius:27px;background:radial-gradient(#8e411c66 .65px,transparent 1px) 0 0/6px 6px,#cc7436;box-shadow:inset 0 3px 7px #ffbc6b,inset 0 -4px 9px #943b19,0 7px #803719,0 19px 23px #82223c61}
.fg-gingertabs nav:before{content:"";position:absolute;inset:5px;border:2px dashed #fff2ce;border-radius:20px}
.fg-gingertabs button{flex:1;position:relative;display:grid;justify-items:center;gap:5px;padding:8px 0;color:#fff;font-weight:760;font-size:clamp(12px,3.6cqw,15px);text-shadow:0 1px 4px #7e230a;transition:color .25s;border-radius:15px}
.fg-gingertabs button[aria-pressed=true]{color:#913921;text-shadow:none}
.fg-gingertabs button[aria-pressed=true] svg{animation:fgGingerHop calc(.55s / var(--fg-rate,1))}
.fg-gingertabs .glaze{position:absolute;inset:14px auto 16px 12px;width:calc((100% - 24px) / 3);border-radius:15px;background:#fff8e6;box-shadow:0 4px #eed3ad,0 7px 10px #9a4429;transition:transform calc(.48s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.3,1.4,.4,1))}
.fg-gingertabs i{position:absolute;bottom:-9px;width:17px;height:17px;transform:translateX(-50%);border-radius:50%;border:2px solid #fff6d6;background-image:radial-gradient(circle at 34% 23%,white,transparent 32%);box-shadow:0 2px 3px #55200d77}
@keyframes fgGingerHop{40%{transform:translateY(-10px) rotate(-20deg)}75%{transform:rotate(16deg)}}

@media(prefers-reduced-motion:reduce){.fg-gingertabs *,.fg-gingertabs *::before,.fg-gingertabs *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
