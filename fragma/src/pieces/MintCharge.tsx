import { useState, useEffect } from "react"
import { Lock, Check, RotateCcw, Zap } from "lucide-react"

export default function MintCharge({ speed = 1 }: { speed?: number } = {}) {
  const [mode, set] = useState("ready")
  const done = mode === "done"
  useEffect(() => {
    if (mode !== "hold") return
    const id = setTimeout(() => set("done"), 1300 / speed)
    return () => clearTimeout(id)
  }, [mode, speed])
  const release = () => set((m) => (m === "hold" ? "ready" : m))
  return (
    <div className="fg-mintcharge">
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
          <i />
          <b>
            {done ? <Check /> : <Zap />}
            <span role="status">
              {done ? "Charged" : mode === "hold" ? "Holding…" : "Hold to charge"}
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
.fg-mintcharge{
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
background:radial-gradient(#abc9ff18 .06em,transparent .07em) center/1em 1em,#092422;
& [data-mode]{width:16em;height:5.1em;color:#dffff3;border-radius:1.25em;border:1px solid #83eeda;background:#173d37;box-shadow:inset 0 .16em #ffffff30,0 0 3em #60ffbe33}
& b{font-size:1.23em;mix-blend-mode:difference}
& i{position:absolute;inset:0;transform-origin:left;transform:scaleX(.08);background:repeating-linear-gradient(90deg,#8affca 0 .8em,#62ddb8 .81em .95em);box-shadow:0 0 1.6em #84ffd0}
& [data-mode=hold] i{animation:fgCharge14 var(--duration) linear forwards}
& [data-mode=done] i{transform:none}
}
@keyframes fgCharge14{to{transform:scaleX(1)}}
@media(prefers-reduced-motion:reduce){.fg-mintcharge *,.fg-mintcharge *::before,.fg-mintcharge *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
