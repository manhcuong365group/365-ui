import { useState } from "react"
import { Undo2, Trash2, Check } from "lucide-react"
import { Optic } from "../fx/Optic"

export default function SatinPalette({ bend }: { bend?: number } = {}) {
  const ink = ["#252b39", "#fe423c", "#364bfe"]
  const [color, pick] = useState(1)
  const [paths, set] = useState([
    { color: 2, d: "M50 89 Q149 -20 184 25 T280 88 Q327 50 315 35" },
    { color: 1, d: "M44 92 C111 142 199 24 131 31 S55 149 225 82 S257 42 201 102 Q199 120 331 66" },
    { color: 0, d: "M239 30 l14 -14 m-1 25 l18 -6" },
  ])
  function point(e: React.PointerEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    return (
      Math.round((360 * (e.clientX - r.left)) / r.width) +
      " " +
      Math.round((160 * (e.clientY - r.top)) / r.height)
    )
  }
  return (
    <div className="fg-satinpalette">
      <svg
        aria-label="Drawing canvas"
        viewBox="0 0 360 160"
        preserveAspectRatio="none"
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          set([...paths, { color, d: "M" + point(e) + "l.1 0" }])
        }}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
          const p = point(e)
          set((list) =>
            list.map((line, i) =>
              i === list.length - 1 ? { ...line, d: line.d + "L" + p } : line,
            ),
          )
        }}
      >
        {paths.map(({ d, color }, i) => (
          <path
            d={d}
            key={i}
            stroke={ink[color]}
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </svg>
      <nav aria-label="Ink tools">
        <Optic power={bend} tint="#fff9" blur={4} />
        {ink.map((c, i) => (
          <button
            type="button"
            key={c}
            aria-label={["Carbon ink", "Coral ink", "Blue ink"][i]}
            aria-pressed={i === color}
            onClick={() => pick(i)}
          >
            <i style={{ background: c }}>{i === color && <Check size={16} strokeWidth={3} />}</i>
          </button>
        ))}
        <button
          type="button"
          aria-label="Undo stroke"
          disabled={!paths.length}
          onClick={() => set(paths.slice(0, -1))}
        >
          <Undo2 size={21} />
        </button>
        <button
          type="button"
          aria-label="Clear sketch"
          disabled={!paths.length}
          onClick={() => set([])}
        >
          <Trash2 size={19} />
        </button>
      </nav>
      <style>{`
.fg-satinpalette{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:radial-gradient(#593c4938 .75px,transparent 1px) 0 0/13px 13px,linear-gradient(135deg,#fff9f4,#f4e6e8);color:#252b39;
&>svg{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
& nav{display:flex;position:absolute;isolation:isolate;bottom:10%;padding:5px;border-radius:50px}
& button{width:clamp(41px,12cqw,54px);height:45px;border-radius:24px}
& i{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;color:white;box-shadow:inset 0 -2px 3px #0003,inset 0 1px 1px white;transition:scale calc(.32s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.3,1.6,.4,1))}
& [aria-pressed=true] i{scale:1.26}
& button:disabled{opacity:.36}
& button:hover{background:#fff5}
}

@media(prefers-reduced-motion:reduce){.fg-satinpalette *,.fg-satinpalette *::before,.fg-satinpalette *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
