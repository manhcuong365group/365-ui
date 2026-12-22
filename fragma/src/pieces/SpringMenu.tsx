import { useState, useRef } from "react"
import { Plus, Camera, Music2, Image, Mic, PenLine, Check } from "lucide-react"
const items = [
  { Icon: Camera, name: "Camera", color: "#ff652b" },
  { Icon: Image, name: "Photo", color: "#864dff" },
  { Icon: PenLine, name: "Note", color: "#258cfb" },
  { Icon: Music2, name: "Music", color: "#f43887" },
  { Icon: Mic, name: "Voice", color: "#12aa83" },
]
export default function SpringMenu({ onSelect }: { onSelect?: (action: string) => void } = {}) {
  const [open, setOpen] = useState(true)
  const [picked, choose] = useState("")
  const trigger = useRef<HTMLButtonElement>(null)
  return (
    <div
      className="fg-springmenu"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault()
          setOpen(false)
          trigger.current?.focus()
        }
      }}
    >
      <div className="fan" data-open={open}>
        <button
          type="button"
          ref={trigger}
          aria-label="Create"
          aria-expanded={open}
          onClick={() => {
            setOpen(!open)
            choose("")
          }}
        >
          {picked ? <Check size={26} /> : <Plus size={31} />}
        </button>
        {items.map(({ Icon, name, color }, i) => {
          const angle = (i - 2) * 0.7
          const x = Math.sin(angle) * 109
          const y = -Math.cos(angle) * 106
          return (
            <button
              key={name}
              type="button"
              disabled={!open}
              aria-label={name}
              style={{
                backgroundColor: color,
                transitionDelay: "calc(" + (open ? i : 4 - i) * 0.046 + "s / var(--fg-rate,1))",
                transform: open
                  ? "translate(" + x + "px," + y + "px) scale(1)"
                  : "translate(0,0) rotate(-110deg) scale(.25)",
              }}
              onClick={() => {
                choose(name)
                setOpen(false)
                trigger.current?.focus()
                onSelect?.(name)
              }}
            >
              <Icon size={23} />
            </button>
          )
        })}
        <output aria-live="polite">{picked}</output>
      </div>
      <style>{`
.fg-springmenu {
  display:grid;place-items:center;position:relative;overflow:hidden;width:100%;height:100%;min-height:180px;container-type:size;
  background:radial-gradient(ellipse at 40% 10%,#fffaf2,#f8e2d4 85%);
  & .fan {display:grid;place-items:center;width:280px;height:200px;position:absolute;scale:min(1.36,tan(atan2(94cqw,280px)),tan(atan2(94cqh,200px)))}
  & button {display:grid;place-items:center;position:absolute;border:none;border-radius:50%;width:51px;height:51px;color:white;cursor:pointer;background-image:radial-gradient(ellipse at 32% 12%,#ffffff63,transparent 54%),linear-gradient(transparent 60%,#3b072629);box-shadow:inset 0 2px 3px #ffffff9c,inset 0 -3px 3px #460a1233,0 5px 7px #571e2a2b,0 14px 22px -9px #5a292d52;transition:transform calc(.52s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.22,1.65,.33,1)),opacity calc(.32s / var(--fg-rate,1)),scale calc(.2s / var(--fg-rate,1))}
  & button:first-child {z-index:1;background-color:var(--fg-accent,#29262b); width:65px;height:65px;transition:transform calc(.54s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.22,1.3,.4,1))}
  & button:disabled {pointer-events:none;opacity:0}
  & button svg {transition:transform calc(.3s / var(--fg-rate,1))}
  & button:hover svg {transform:scale(1.16) rotate(-9deg)}
  & button:active {scale:.9}
  & .fan[data-open=true] button:first-child {transform:rotate(135deg)}
  & .fan[data-open=true] button {top:calc(50% + 42px - 25.5px)}
  & .fan[data-open=true] button:first-child {top:calc(50% + 42px - 32.5px)}
  & .fan button {top:calc(50% - 25.5px);transition-property:transform,top,opacity,scale}
  & .fan button:first-child {top:calc(50% - 32.5px);transition:top calc(.5s / var(--fg-rate,1)),transform calc(.52s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.24,1.55,.4,1))}
  & output {position:absolute;top:73%;bottom:auto;padding:0;background:none;color:#3d302a;font:600 14px system-ui}
}
@media(prefers-reduced-motion:reduce){.fg-springmenu *{transition:none!important}}
    `}</style>
    </div>
  )
}
