import { useState, useId, type ReactNode } from "react"
import { ArrowLeft, Drama } from "lucide-react"

export default function VelvetCue({
  children,
  onOpenChange,
}: { children?: ReactNode; onOpenChange?: (open: boolean) => void } = {}) {
  const [open, setOpen] = useState(false)
  const panel = useId()
  return (
    <div className="fg-velvetcue">
      <div className="scene" data-open={open}>
        <div className="art12" aria-hidden="true">
          <i />
          <i />
        </div>
        <div className="screen12" id={panel} inert={!open} aria-hidden={!open}>
          {open &&
            (children ?? (
              <div className="sample12">
                <div className="tiny12">The Grand　·　Act I</div>
                <strong>Arabesque</strong>
                <em>Tonight at eight</em>
              </div>
            ))}
        </div>
        <div className="face12" aria-hidden="true">
          <Drama />
          <b>Raise curtain</b>
        </div>
        <button
          type="button"
          className="tap12"
          aria-controls={panel}
          aria-expanded={open}
          aria-label={open ? "Back" : "Raise curtain"}
          onClick={() => {
            setOpen(!open)
            onOpenChange?.(!open)
          }}
        >
          {open && (
            <>
              <ArrowLeft />
              Back
            </>
          )}
        </button>
      </div>
      <style>{`
.fg-velvetcue{
position:relative;isolation:isolate;overflow:hidden;container-type:size;width:100%;height:100%;
& .scene{--w:8.8em;--h:8.8em;--r:var(--fg-rate,1);--ease:var(--fg-curve,cubic-bezier(.54,0,.16,1));position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;font:550 min(3.15cqw,4.6cqh,32px)/1.25 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.025em}
& .art12,& .screen12,& .sample12{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center}
& .scene *,& .scene *::before,& .scene *::after{box-sizing:border-box}
& .art12,& .face12{pointer-events:none}
& .face12,& .tap12{position:absolute;display:flex;justify-content:center;align-items:center;width:var(--w);height:var(--h);border-radius:var(--shape,9em);gap:.8em}
& .tap12{z-index:4;font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;border:0;background:transparent;padding:0;-webkit-tap-highlight-color:transparent}
& .tap12:focus-visible{outline:.16em solid white;outline-offset:.23em;box-shadow:0 0 0 .45em #224eff}
& .face12{transition:scale calc(.2s / var(--r));font-weight:700}
& .face12 svg,& .tap12 svg{width:1.3em;height:1.3em}
& [data-open=false]:has(.tap12:hover) .face12{scale:1.045}
& [data-open=false]:has(.tap12:active) .face12{scale:.93}
& .screen12{opacity:0;pointer-events:none}
& [data-open=true] .screen12{opacity:1;pointer-events:auto}
& [data-open=true] .face12{opacity:0}
& [data-open=true] .tap12{bottom:1.25em;width:7em;height:2.8em;border-radius:2em;gap:.4em;font-size:.92em;background:#10101deb;color:white;border:1px solid #fff6;animation:VelvetCueBack calc(.32s / var(--r)) calc(1s / var(--r)) both}
& [data-open=true] .tap12:hover{background:#353549}
& [data-open=true] .tap12:focus-visible{animation:none}
& .sample12{align-content:center;gap:.8em;padding-bottom:2.6em;text-align:center}
& .face12 b{font-weight:710}
& .sample12 strong{font-weight:750;font-size:2.8em;line-height:1;letter-spacing:-.065em}
& .tiny12{font:650 .83em/1.2 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase}
background:#1f0c16;color:#ffd490;
& .art12{z-index:1;display:flex}
& .art12 i{width:50%;height:100%;background:linear-gradient(#38011577,transparent,#14010ccc),repeating-linear-gradient(92deg,#270210,#7e0d2a .8em,#b82d42 1.43em,#6e091e 2em,#250310 2.7em);border-right:.1em solid #e6a358;box-shadow:0 0 2em black}
& .art12 i:last-child{scale:-1 1}
& .face12{z-index:2;flex-direction:column;font-family:Georgia,serif;color:#53250b;background:linear-gradient(145deg,#a06027,#ffe39a 33%,#d39842 66%,#ffe6b0);outline:.1em solid #fccb80;outline-offset:.3em;box-shadow:0 1em 2em #0009,inset 0 0 0 .28em #ad6a32,inset 0 0 0 .36em #ffe7a2}
& .face12 svg{width:3em;height:3em}
& [data-open=true] .face12{animation:fgCue calc(.72s / var(--r)) both}
& [data-open=true] .art12 i{animation:fgDrape calc(1.35s / var(--r)) var(--ease) both;transform:translateX(-104%)}
& .sample12{background:conic-gradient(from -30deg at 50% -10%,transparent,#ffc17b66 30deg,transparent 60deg),radial-gradient(ellipse at bottom,#8e2222,transparent 58%);color:#ffddab}
& .sample12 strong{font:italic 4.05em/1.2 Georgia,serif}
& .sample12 em{border-top:1px solid;padding:.9em 2em;font:1.04em Georgia,serif}
}
@keyframes VelvetCueBack{from{opacity:0;transform:translateY(.75em)}}
@keyframes fgCue{0%{opacity:1}45%{opacity:1;transform:rotate(30deg) scale(1.1)}100%{opacity:0;transform:rotate(-55deg) scale(.05)}}
@keyframes fgDrape{0%,27%{transform:none}80%{transform:translateX(-89%) skewX(-7deg)}100%{transform:translateX(-104%)}}
@media(prefers-reduced-motion:reduce){.fg-velvetcue *,.fg-velvetcue *::before,.fg-velvetcue *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
