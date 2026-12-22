import { useState } from "react"
import { Star } from "lucide-react"

export default function StarVault({ onChange }: { onChange?: (liked: boolean) => void } = {}) {
  const [on, like] = useState(false)
  return (
    <div className="fg-starvault">
      <div className="scene14">
        <button
          type="button"
          aria-label="Favorite"
          aria-pressed={on}
          onClick={() => {
            like(!on)
            onChange?.(!on)
          }}
        >
          <Star fill={on ? "currentColor" : "none"} />
          <b>{92 + Number(on)}</b>
          {on &&
            Array.from({ length: 18 }, (_, i) => (
              <i
                key={i}
                style={{
                  rotate: i * 20 + "deg",
                  background: ["#ffdc70", "#a993ff", "#fff"][i % 3],
                  animationDelay: (i % 3) * 0.04 + "s",
                }}
              />
            ))}
        </button>
      </div>
      <style>{`
.fg-starvault{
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

background:radial-gradient(#fff7 .043em,transparent .08em) center/ 2em 2em,radial-gradient(#492b85,#0b0622 73%);
& button{position:relative;height:4.6em;padding:0 2.1em;gap:1em;border-radius:1.25em;background:linear-gradient(#503587,#27185a);color:#ffde74;border:1px solid #dabdff99;box-shadow:inset 0 .12em .3em #e7afff55,0 0 2em #b06dff88}
& button b{font-size:1.65em;letter-spacing:-.055em}
& button svg.lucide{width:2.2em;height:2.2em}
& button[aria-pressed=true]{border-color:#ffc34c;box-shadow:0 0 3em #ffc44478}
& button[aria-pressed=true] svg{animation:fgVaultUp calc(.6s / var(--rate))}
& button i{position:absolute;width:.44em;height:1.7em;border-radius:1em;opacity:0;pointer-events:none;animation:fgVaultBurst calc(.76s / var(--rate)) ease-out}

}
@keyframes fgVaultUp{42%{transform:scale(1.6) rotate(146deg)}78%{transform:scale(.82)}}
@keyframes fgVaultBurst{0%{transform:translateY(-2em);opacity:1}100%{transform:translateY(-9em) scale(.12);opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-starvault *,.fg-starvault *::before,.fg-starvault *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
