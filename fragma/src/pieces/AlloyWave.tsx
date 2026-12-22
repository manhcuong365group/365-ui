import { useState } from "react"
import { Disc3 } from "lucide-react"

export default function AlloyWave() {
  const [warm, set] = useState(false)
  return (
    <div className="fg-alloywave">
      <div className="scene14">
        <div className="alloy14" data-warm={warm} aria-hidden="true">
          {Array.from({ length: 13 }, (_, i) => (
            <i
              key={i}
              style={{
                width: 40 - i * 3 + "em",
                rotate: i * 19 + "deg",
                animationDelay: -i * 0.5 + "s",
              }}
            />
          ))}
        </div>
        <button type="button" aria-pressed={warm} onClick={() => set(!warm)}>
          <Disc3 />
          {warm ? "Bronze" : "Silver"}
        </button>
      </div>
      <style>{`
.fg-alloywave{
position:relative;width:100%;height:100%;container-type:size;overflow:hidden;isolation:isolate;
& *,& *::before,& *::after{box-sizing:border-box}
& .scene14{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;font:520 min(3.15cqw,4.6cqh,30px)/1.28 "Inter Variable",system-ui,sans-serif;letter-spacing:-.025em;--rate:var(--fg-rate,1)}
& button,& input,& select{font:inherit;letter-spacing:inherit;color:inherit;border:0;background:none;padding:0;min-width:0}
& button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.52em;transition:transform calc(.22s / var(--rate)),background-color calc(.25s / var(--rate))}
& button:hover{filter:brightness(1.08)}
& button:active{transform:scale(.955)}
& :focus-visible{outline:.14em solid #5592ff;outline-offset:.18em}
& svg.lucide{width:1.35em;height:1.35em;flex:none}
& .row14,& .spread14{display:flex;align-items:center;gap:.64em}
& .spread14{justify-content:space-between}
& .tag14{font:650 .77em/1.3 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.09em}
& .headline14{font-size:2.22em;line-height:1.04;letter-spacing:-.06em}

background:#0e1425;
& .alloy14{position:absolute;inset:0;display:grid;place-items:center;transform:rotate(-30deg) scaleY(.68);transition:transform calc(1.1s / var(--rate)),filter calc(.6s / var(--rate))}
& [data-warm=true]{transform:rotate(26deg) scaleY(.87);filter:sepia(.96) saturate(2)}
& i{position:absolute;aspect-ratio:1;border-radius:50%;border:1px solid #dce5ff60;background:repeating-conic-gradient(#181d2d 0deg,#9daec8 38deg,#fcfdfc 56deg,#667088 77deg,#323a4f 91deg,#fff 100deg,#242835 130deg,#181d2d 180deg);box-shadow:0 0 .86em #000b;animation:fgAlloy14 calc(22s / var(--rate)) linear infinite}
& button{position:absolute;bottom:1.2em;right:1.2em;color:white;background:#0c1323dc;border:1px solid white;border-radius:2em;padding:.76em 1em}
}
@keyframes fgAlloy14{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.fg-alloywave *,.fg-alloywave *::before,.fg-alloywave *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
