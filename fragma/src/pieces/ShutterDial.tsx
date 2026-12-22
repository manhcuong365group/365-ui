import { useState } from "react"

export default function ShutterDial({ onChange }: { onChange?: (mm: number) => void } = {}) {
  const stops = [18, 24, 35, 50, 85, 135, 200]
  const [index, set] = useState(2)
  function select(n: number) {
    set(n)
    onChange?.(stops[n])
  }
  function dial(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    const a =
      (Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) * 180) /
      Math.PI
    select(Math.max(0, Math.min(6, Math.round(a / 42) + 3)))
  }
  return (
    <div className="fg-shutterdial">
      <section>
        <button
          type="button"
          aria-label="Cycle focal length"
          onClick={() => select((index + 1) % stops.length)}
        >
          <small>FOCAL LENGTH</small>
          <strong>{stops[index]}</strong>
          <span>mm &nbsp; ƒ/2.8</span>
        </button>
        <div
          role="slider"
          aria-label="Focal length"
          aria-valuetext={stops[index] + " mm"}
          aria-valuenow={index}
          aria-valuemin={0}
          aria-valuemax={6}
          tabIndex={0}
          onPointerDown={(e) => {
            if (e.button !== 0) return
            e.currentTarget.setPointerCapture(e.pointerId)
            dial(e)
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) dial(e)
          }}
          onKeyDown={(e) => {
            const offset = ["ArrowLeft", "ArrowDown"].includes(e.key)
              ? -1
              : ["ArrowRight", "ArrowUp"].includes(e.key)
                ? 1
                : 0
            if (offset || ["Home", "End"].includes(e.key)) {
              e.preventDefault()
              select(
                e.key === "Home"
                  ? 0
                  : e.key === "End"
                    ? 6
                    : Math.max(0, Math.min(6, index + offset)),
              )
            }
          }}
        >
          <i style={{ rotate: (index - 3) * 42 + "deg" }} />
          {stops.map((s, i) => (
            <b
              key={s}
              style={{
                transform:
                  "rotate(" +
                  (i - 3) * 42 +
                  "deg) translateY(-43cqw) rotate(" +
                  (3 - i) * 42 +
                  "deg)",
              }}
            >
              {s}
            </b>
          ))}
        </div>
      </section>
      <style>{`
.fg-shutterdial{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:radial-gradient(ellipse at top left,#4c4c50,#131416 70%);
& section{display:flex;align-items:center;justify-content:space-around;width:min(84cqw,140cqh,430px);aspect-ratio:2.05;background:linear-gradient(#343538,#1c1d20);border-radius:22px;box-shadow:inset 0 1px 1px #aaa,0 4px 0 #090909,0 16px 20px #0009;padding:2%}
& button{flex-direction:column;gap:2px;width:39%;height:84%;background:repeating-linear-gradient(0deg,#1c070510 0 1px,transparent 1px 3px),var(--fg-accent,#ff631b);color:#210c01;box-shadow:inset 1px 3px 7px #1e0608aa,0 1px 0 #fff5;border-radius:10px;font:700 min(2.65cqw,14px) monospace}
& strong{font:bold min(12cqw,65px)/1 system-ui;letter-spacing:-.08em}
& div{width:47%;aspect-ratio:1;position:relative;display:grid;place-items:center;touch-action:none;cursor:grab;container-type:inline-size;border-radius:50%}
& div:focus-visible{outline:2px solid orange}
& b{position:absolute;font:600 7cqw monospace;color:#ddd}
& i{position:relative;width:69%;aspect-ratio:1;background:repeating-conic-gradient(#444 0 1deg,#090909 2deg 4deg);border-radius:50%;box-shadow:0 3px 6px #000,0 7px 12px #0008;transition:rotate calc(.28s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,1.25,.44,1))}
& i:before{content:"";position:absolute;inset:6%;border-radius:inherit;background:repeating-radial-gradient(#ffffff0d 0 1px,transparent 1px 2px),linear-gradient(115deg,#17181b,#414147,#17171b);box-shadow:inset 1px 1px 1px #aaa,0 2px 3px #000}
& i:after{content:"";position:absolute;left:47%;top:5%;width:6%;height:22%;background:#ff5800;border-radius:4px}

}

@media(prefers-reduced-motion:reduce){.fg-shutterdial *,.fg-shutterdial *::before,.fg-shutterdial *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
