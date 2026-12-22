import { useState } from "react"
import { Heart } from "lucide-react"

export default function CherryPop({ onChange }: { onChange?: (liked: boolean) => void } = {}) {
  const [on, like] = useState(false)
  return (
    <div className="fg-cherrypop">
      <div className="scene14">
        <button
          type="button"
          aria-label="Like post"
          aria-pressed={on}
          onClick={() => {
            like(!on)
            onChange?.(!on)
          }}
        >
          <Heart fill={on ? "currentColor" : "none"} />
          <b>{384 + Number(on)}</b>
          {on &&
            Array.from({ length: 18 }, (_, i) => (
              <i
                key={i}
                style={{
                  rotate: i * 20 + "deg",
                  background: ["#ec2454", "#fff", "#ffd329"][i % 3],
                  animationDelay: (i % 3) * 0.04 + "s",
                }}
              />
            ))}
        </button>
      </div>
      <style>{`
.fg-cherrypop{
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

background:radial-gradient(#ed436441 .08em, transparent .09em) center/1.34em 1.34em,#ffb3b3;
& button{position:relative;height:4.6em;padding:0 2.1em;gap:1em;border-radius:3em;background:#fff4e9;color:#e4264c;box-shadow:inset 0 .16em #fff,0 .42em #c72845,0 1em 1.7em #bc244c55}
& button b{font-size:1.65em;letter-spacing:-.055em}
& button svg.lucide{width:2.2em;height:2.2em}
& button[aria-pressed=true]{background:#e4264c;color:white}
& button[aria-pressed=true] svg{animation:fgCherryUp calc(.6s / var(--rate))}
& button i{position:absolute;width:.44em;height:.84em;border-radius:1em;opacity:0;pointer-events:none;animation:fgCherryBurst calc(.76s / var(--rate)) ease-out}

}
@keyframes fgCherryUp{42%{transform:scale(1.6) rotate(-22deg)}78%{transform:scale(.82)}}
@keyframes fgCherryBurst{0%{transform:translateY(-2em);opacity:1}100%{transform:translateY(-9em) scale(.12);opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-cherrypop *,.fg-cherrypop *::before,.fg-cherrypop *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
