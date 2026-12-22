import { useState } from "react"
import { Compass, CalendarDays, Music2, Camera } from "lucide-react"
import { Snowfall } from "../fx/Snowfall"

export default function BaubleBar({ onNavigate }: { onNavigate?: (label: string) => void } = {}) {
  const items = [
    { label: "Explore", Icon: Compass },
    { label: "Events", Icon: CalendarDays },
    { label: "Music", Icon: Music2 },
    { label: "Photos", Icon: Camera },
  ]
  const [active, select] = useState(0)
  function go(i: number) {
    select(i)
    onNavigate?.(items[i].label)
  }
  return (
    <div className="fg-baublebar">
      <Snowfall seed={7} />
      <nav aria-label="Festival guide">
        <Snowfall trim="cap" />
        <Snowfall trim="lights" />
        {items.map(({ label, Icon }, i) => (
          <button type="button" aria-pressed={i === active} key={label} onClick={() => go(i)}>
            <span style={{ backgroundColor: ["#c01f44", "#076957", "#3958bd", "#8a3587"][i] }}>
              <Icon size={23} />
            </span>
            {label}
          </button>
        ))}
      </nav>
      <style>{`

.fg-baublebar{position:relative;isolation:isolate;width:100%;height:100%;min-height:190px;overflow:hidden;container-type:size;display:grid;place-items:center;color:white;font:600 14px/1.3 "Inter Variable",system-ui,sans-serif}
.fg-baublebar *{box-sizing:border-box}
.fg-baublebar button{cursor:pointer;font:inherit;border:0;background:none;padding:0;color:inherit}
.fg-baublebar button:focus-visible,.fg-baublebar a:focus-visible{outline:3px solid #58e8ff;outline-offset:3px;box-shadow:0 0 0 4px #163057}
.fg-baublebar .scenery{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}

.fg-baublebar{background:radial-gradient(ellipse at 50% 0%,#513580,#231640 56%,#120e25)}
.fg-baublebar nav{position:relative;width:min(87%,490px);display:flex;border-radius:12px;background:linear-gradient(#fff8d3,#cd844d);height:12px;align-self:center;transform:translateY(-58px)}
.fg-baublebar nav>svg:nth-child(2){top:0}
.fg-baublebar button{position:relative;flex:1;align-items:center;display:flex;flex-direction:column;padding-top:60px;gap:10px;font-size:clamp(11px,3cqw,14px);height:fit-content;transition:translate .45s}
.fg-baublebar button:before{content:"";height:62px;top:0;position:absolute;width:1.5px;background:#dfb778}
.fg-baublebar button span{width:clamp(45px,16cqw,72px);aspect-ratio:1;display:grid;place-items:center;position:relative;border-radius:50%;background-image:radial-gradient(ellipse 22% 9% at 34% 14%,#fff9,transparent),radial-gradient(ellipse at 34% 25%,#fff4,transparent 52%,#12002188 77%,#ffdb98);box-shadow:inset 0 0 3px #fff,0 8px 12px #08011ba1;transition:.35s}
.fg-baublebar button span:before{position:absolute;content:"";width:24%;height:16%;top:-13%;border-radius:4px 4px 0 0;background:repeating-linear-gradient(90deg,#ca903b,#ffdb8b 3px)}
.fg-baublebar button:hover span{transform:scale(1.08)}
.fg-baublebar button[aria-pressed=true]{color:#ffe391;translate:0 9px}
.fg-baublebar button[aria-pressed=true] span{color:white;outline:2px solid #ffe391;box-shadow:0 0 24px #ffbe548f,inset 0 0 10px #ffcd64;animation:fgChime calc(.78s / var(--fg-rate,1)) ease-out;transform-origin:50% -40px}
@keyframes fgChime{0%{rotate:-18deg}35%{rotate:14deg}70%{rotate:-6deg}100%{rotate:0deg}}
@container (height < 235px){.fg-baublebar nav{transform:translateY(-56px)}.fg-baublebar button{padding-top:47px}}

@media(prefers-reduced-motion:reduce){.fg-baublebar *,.fg-baublebar *::before,.fg-baublebar *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
