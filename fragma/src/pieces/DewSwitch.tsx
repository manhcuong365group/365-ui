import { useState, useRef, type CSSProperties } from "react"
import { Power } from "lucide-react"

export default function DewSwitch({
  defaultChecked = true,
  onChange,
}: {
  defaultChecked?: boolean
  onChange?: (value: boolean) => void
} = {}) {
  const [on, set] = useState(defaultChecked)
  const start = useRef(0)
  const [drag, move] = useState<number | null>(null)
  const dragged = useRef(false)
  function commit(value: boolean) {
    if (value !== on) {
      set(value)
      onChange?.(value)
    }
  }
  function ratio(e: React.PointerEvent<HTMLButtonElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    return Math.max(0, Math.min(1, (e.clientX - r.left - r.width * 0.23) / (r.width * 0.54)))
  }
  return (
    <div className="fg-dewswitch">
      <button
        type="button"
        role="switch"
        aria-label="Power"
        aria-checked={on}
        style={{ "--pos": drag ?? Number(on) } as CSSProperties}
        data-drag={drag !== null}
        onPointerDown={(e) => {
          if (e.button !== 0 || !e.isPrimary) return
          start.current = e.clientX
          dragged.current = false
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
          if (Math.abs(e.clientX - start.current) > 4) dragged.current = true
          if (dragged.current) move(ratio(e))
        }}
        onPointerUp={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId) && dragged.current)
            commit(ratio(e) > 0.5)
          move(null)
        }}
        onLostPointerCapture={() => move(null)}
        onClick={(e) => {
          if (!e.detail || !dragged.current) commit(!on)
        }}
      >
        <Power strokeWidth={2.3} />
        <span aria-hidden="true">
          <i />
        </span>
      </button>
      <style>{`
.fg-dewswitch{
  display:grid;place-items:center;width:100%;height:100%;min-height:155px;container-type:size;
  background:radial-gradient(ellipse at 16% 8%,#fff 0%,#eeeff2 49%,#c2c6cf 105%);
  & button{
    --tint:var(--fg-accent,#fd580a);--bed:linear-gradient(180deg,#43150060,transparent 43%,#fff4 89%,#fff7),
    repeating-linear-gradient(90deg,#0001 0 .55cqw,transparent .55cqw 1.2cqw,#fff3 1.2cqw 1.42cqw,transparent 1.42cqw 1.78cqw);
    padding:0;display:flex;align-items:center;position:relative;width:min(53cqw,90cqh,285px);aspect-ratio:2.25;touch-action:pan-y;cursor:pointer;
    border:0;border-radius:100px;background:var(--bed),#bac3ca;box-shadow:inset 1px 4px 8px #3b2a278c,inset 0 -1px 2px #fff8,0 -2px 1px #6b6d794d,0 2px 1px #fff,0 0 0 8px #e5e6ea,0 2px 1px 8px #fff,0 10px 16px 5px #46455252,-4px -7px 16px 5px #fff;
    transition:background-color .32s}
  & button[aria-checked=true]{background-color:var(--tint)}
  & button:focus-visible{outline:3px solid #0e539a;outline-offset:10px}
  & svg{position:absolute;left:16%;color:white;width:14%;height:auto;opacity:0;transition:opacity .24s;filter:drop-shadow(0 1px 3px #50220f86)}
  & [aria-checked=true] svg{opacity:1}
  & span{pointer-events:none;position:absolute;left:calc(-2% + var(--pos)*55.5%);width:48.5%;aspect-ratio:1;border-radius:50%;
    background:radial-gradient(ellipse at 34% 6%,white 1%,#ffffff87 10%,transparent 39%),linear-gradient(163deg,#fff8,transparent 60%,#fff9);
    box-shadow:0 9px 12px #2b1b1280,4px 16px 25px -7px #451d0a6b,inset 0 2px 2px white,inset 0 -2px 2px #fffc,inset 4px -5px 5px #fff7,inset 0 0 0 1px #fff8;
    transition:left calc(.49s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.28,1.4,.34,1)),scale .22s}
  & i{position:absolute;inset:6%;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 45%,#fff2,#fffb 94%);
    box-shadow:inset 0 -3px 6px #fff9,inset 1px 3px 5px #502c2159,0 0 2px #fff9}
  & i:before{content:"";position:absolute;inset:-10%;background:var(--bed);background-size:146% 100%;background-position:calc(var(--pos)*100%) center;transform:perspective(100px) rotateX(30deg);border-radius:50%;opacity:.95;transition:background-position calc(.49s / var(--fg-rate,1))}
  & i:after{content:"";position:absolute;inset:1%;border-radius:inherit;box-shadow:inset 0 0 6px 2px #fff7;background:linear-gradient(140deg,#fff9,transparent 40%),radial-gradient(ellipse 44% 16% at 54% 94%,#fffe,transparent),radial-gradient(ellipse 22% 8% at 36% 13%,#ffffffe0,transparent)}
  & [data-drag=true] span{transition:scale .22s;scale:1.09 1.05}
  & [data-drag=true] i:before{transition:none}
}
@media(prefers-reduced-motion:reduce){.fg-dewswitch *,.fg-dewswitch i:before{transition:none!important}}
`}</style>
    </div>
  )
}
