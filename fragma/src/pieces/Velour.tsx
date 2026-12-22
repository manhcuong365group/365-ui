import { useState } from "react"
import { Waves } from "lucide-react"

export default function Velour() {
  const [fold, set] = useState(false)
  return (
    <div className="fg-velour">
      <div className="scene14">
        <div className="cloth14" data-fold={fold} aria-hidden="true">
          {Array.from({ length: 13 }, (_, i) => (
            <i
              key={i}
              style={{ flex: 1.2 + 0.6 * Math.sin(i * 4.9), animationDelay: -i * 0.45 + "s" }}
            />
          ))}
        </div>
        <button type="button" aria-pressed={fold} onClick={() => set(!fold)}>
          <Waves />
          {fold ? "Release folds" : "Gather folds"}
        </button>
      </div>
      <style>{`
.fg-velour{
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

background:#380716;
& .cloth14{display:flex;position:absolute;inset:-60%;transform:rotate(-35deg) scaleX(1.3);transition:transform calc(1.22s / var(--rate)) cubic-bezier(.38,0,.15,1);filter:blur(.2em)}
& .cloth14[data-fold=true]{transform:rotate(-8deg) scaleX(.65)}
& i{background:linear-gradient(90deg,#400718,#982033 23%,#e1596b 39%,#a62446 52%,#3e0414 91%);border-radius:45%;margin-inline:-.25em;animation:fgVelour14 calc(5s / var(--rate)) ease-in-out infinite alternate}
& button{z-index:1;color:white;border-radius:3em;background:#380617ab;border:1px solid #ffd4dd88;padding:.9em 1.5em}
}
@keyframes fgVelour14{to{transform:skewX(7deg) scaleX(1.33)}}
@media(prefers-reduced-motion:reduce){.fg-velour *,.fg-velour *::before,.fg-velour *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
