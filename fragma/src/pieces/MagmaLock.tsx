import { useState, useEffect } from "react"
import { Lock, Check, RotateCcw, Zap } from "lucide-react"

export default function MagmaLock({ speed = 1 }: { speed?: number } = {}) {
  const [mode, set] = useState("ready")
  const done = mode === "done"
  useEffect(() => {
    if (mode !== "hold") return
    const id = setTimeout(() => set("done"), 1300 / speed)
    return () => clearTimeout(id)
  }, [mode, speed])
  const release = () => set((m) => (m === "hold" ? "ready" : m))
  return (
    <div className="fg-magmalock">
      <div className="scene14">
        <button
          type="button"
          data-mode={mode}
          style={{ "--duration": 1300 / speed + "ms" } as React.CSSProperties}
          onPointerDown={(e) => {
            if (e.button !== 0 || done) return
            e.currentTarget.setPointerCapture(e.pointerId)
            set("hold")
          }}
          onPointerUp={release}
          onLostPointerCapture={release}
          onPointerCancel={release}
          onBlur={release}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => {
            if (!done && (e.key === " " || e.key === "Enter")) {
              e.preventDefault()
              if (!e.repeat) set("hold")
            }
          }}
          onKeyUp={(e) => {
            if (e.key === " " || e.key === "Enter") release()
          }}
        >
          <svg viewBox="0 0 100 100" className="ring14" aria-hidden="true">
            <circle cx="50" cy="50" r="47" pathLength="1" />
          </svg>
          <b>
            {done ? <Check /> : <Lock />}
            <span role="status">
              {done ? "Locked" : mode === "hold" ? "Holding…" : "Hold to lock"}
            </span>
          </b>
        </button>
        {done && (
          <button className="undo14" type="button" onClick={() => set("ready")}>
            <RotateCcw />
            Again
          </button>
        )}
      </div>
      <style>{`
.fg-magmalock{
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
& [data-mode]{touch-action:none;user-select:none;overflow:hidden;position:relative}
& b{position:relative;display:flex;align-items:center;gap:.72em}
& .undo14{position:absolute;bottom:1em;color:white;background:#181922;border-radius:2em;padding:.54em 1em}
background:radial-gradient(#bc350d55,transparent 62%),repeating-conic-gradient(from 0deg,#ff57231a 0deg 1deg, transparent 1deg 8deg),#180f10;
& [data-mode]{width:12.4em;height:12.4em;border-radius:50%;border:.15em solid #ff6b2b;color:#ffab6e;background:radial-gradient(#48180e,#210807);box-shadow:inset 0 0 2em #ed40008a,0 0 3em #f94c1577}
& .ring14{position:absolute;width:100%;fill:none;stroke:#ffdd91;stroke-width:3;stroke-dasharray:1;stroke-dashoffset:1;rotate:-90deg;filter:drop-shadow(0 0 .3em #ff6827)}
& b{flex-direction:column}
& b svg.lucide{width:2.5em;height:2.5em}
& [data-mode=hold] .ring14{animation:fgLock14 var(--duration) linear forwards}
& [data-mode=done] .ring14{stroke-dashoffset:0}
& [data-mode=done]{background:#fa6424;color:#20150d}
}
@keyframes fgLock14{to{stroke-dashoffset:0}}
@media(prefers-reduced-motion:reduce){.fg-magmalock *,.fg-magmalock *::before,.fg-magmalock *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
