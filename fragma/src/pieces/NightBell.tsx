import { useState } from "react"
import { Bell, BellOff } from "lucide-react"

export default function NightBell({ onChange }: { onChange?: (on: boolean) => void } = {}) {
  const [on, toggle] = useState(false)
  return (
    <div className="fg-nightbell">
      <div className="scene14">
        <button
          type="button"
          aria-label="Notifications"
          aria-pressed={on}
          onClick={() => {
            toggle(!on)
            onChange?.(!on)
          }}
        >
          {on ? (
            <>
              <i />
              <i />
              <Bell fill="currentColor" />
            </>
          ) : (
            <BellOff />
          )}
          <b>{on ? "Subscribed" : "Notify me"}</b>
        </button>
      </div>
      <style>{`
.fg-nightbell{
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

background:radial-gradient(ellipse at 50% 30%,#2a376c,#0b1029 68%);color:#d7ebff;
& button{border:1px solid #738afd88;background:linear-gradient(#374882,#171b47);width:14.5em;height:4.75em;position:relative;border-radius:4em;box-shadow:inset 0 .15em .36em #ccdfff42,0 .8em 1.4em #0005}
& b{font-size:1.28em}
& button[aria-pressed=true]{background:#ffe397;color:#301b14}
& i{position:absolute;inset:0;border:2px solid #ffe397;border-radius:4em;opacity:0;animation:fgChime14 calc(.9s / var(--rate)) ease-out}
& i+i{animation-delay:calc(.15s / var(--rate))}
& [aria-pressed=true] svg{animation:fgRing14 calc(.6s / var(--rate)) ease}

}
@keyframes fgChime14{from{opacity:1}to{transform:scale(1.45,2.4);opacity:0}} @keyframes fgRing14{15%,55%{rotate:32deg}35%,75%{rotate:-30deg}}
@media(prefers-reduced-motion:reduce){.fg-nightbell *,.fg-nightbell *::before,.fg-nightbell *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
