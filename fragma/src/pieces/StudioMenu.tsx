import { useState, useRef } from "react"
import { Shapes, ChevronDown, ArrowUpRight, Layers, Type, Palette } from "lucide-react"

export default function StudioMenu({ onSelect }: { onSelect?: (name: string) => void } = {}) {
  const [open, toggle] = useState(false)
  const [current, set] = useState("Design tools")
  const trigger = useRef<HTMLButtonElement>(null)
  return (
    <div className="fg-studiomenu">
      <header
        onKeyDown={(e) => {
          if (open && e.key === "Escape") {
            e.preventDefault()
            toggle(false)
            trigger.current?.focus()
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) toggle(false)
        }}
      >
        <Shapes size={21} />
        Studio
        <button ref={trigger} aria-expanded={open} onClick={() => toggle(!open)}>
          Resources
          <ChevronDown size={15} />
        </button>
        {open && (
          <nav>
            {[Layers, Type, Palette].map((Icon, i) => {
              const title = ["Templates", "Typefaces", "Palettes"][i]
              return (
                <button
                  key={title}
                  onClick={() => {
                    set(title)
                    toggle(false)
                    trigger.current?.focus()
                    onSelect?.(title)
                  }}
                >
                  <Icon size={18} />
                  {title}
                  <ArrowUpRight size={15} />
                </button>
              )
            })}
          </nav>
        )}
      </header>
      <strong>{current}</strong>
      <style>{`
.fg-studiomenu {
  position:relative; width:100%; height:100%; min-height:180px; overflow:hidden; container-type:inline-size;
  font:500 14px/1.45 Inter,system-ui,sans-serif;
  &, & * {box-sizing:border-box}
  & button, & input {color:inherit; font:inherit; border:none; background:none; padding:0}
  & button {cursor:pointer; display:flex; align-items:center; justify-content:center; gap:7px}
  & button:focus-visible {outline:2px solid currentColor;outline-offset:-3px}
  & svg {flex:none}
  display:grid;place-items:center;background:radial-gradient(circle at 20% 80%,#ffb771,transparent 42%),linear-gradient(130deg,#ffc4d2,#d8bcff);color:#2e1c40;
  & header{position:absolute;top:11%;left:8%;width:84%;background:#fff9f5;padding:9px 12px;display:flex;align-items:center;gap:6px;z-index:1;border-radius:14px;box-shadow:0 10px 28px #44255a16;font-weight:700}
  & header>button {margin-left:auto;background:#ede6ff;color:var(--fg-accent,#56259b);border-radius:9px;padding:8px;font-size:12px}
  & nav {position:absolute;display:grid;left:0;right:0;top:calc(100% + 4px);padding:6px;background:#fff9f5;box-shadow:0 15px 25px #54206522;border-radius:14px;animation:studioOpen calc(.3s / var(--fg-rate,1)) ease-out}
  & nav button {justify-content:start;padding:8px 12px;border-radius:9px;font-weight:500;font-size:13px}
  & nav button:hover {background:#efe8ff}
  & nav svg:last-child{margin-left:auto}
  & strong{font-size:clamp(23px,11cqw,70px);letter-spacing:-.075em;margin-top:42px}
  @container(min-width:500px){& nav{grid-template-columns:repeat(3,1fr)} & nav button{flex-direction:column;min-height:110px} & nav svg:last-child{margin:0}}
  @container(max-width:320px){& nav button {padding:6px 10px}}
  @keyframes studioOpen {from{opacity:0;transform:translateY(-10px)}}
}
@media(prefers-reduced-motion:reduce){.fg-studiomenu *{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
