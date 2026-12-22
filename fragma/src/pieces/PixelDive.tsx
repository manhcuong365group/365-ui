import { useState, useId, type ReactNode } from "react"
import { ArrowLeft, Gamepad2 } from "lucide-react"

export default function PixelDive({
  children,
  onOpenChange,
}: { children?: ReactNode; onOpenChange?: (open: boolean) => void } = {}) {
  const [open, setOpen] = useState(false)
  const panel = useId()
  return (
    <div className="fg-pixeldive">
      <div className="scene" data-open={open}>
        <div className="art12" aria-hidden="true">
          <div className="skyline12">
            {Array.from({ length: 23 }, (_, i) => (
              <i key={i} style={{ height: 1 + ((i * 71) % 5) + "em" }} />
            ))}
          </div>
        </div>
        <div className="screen12" id={panel} inert={!open} aria-hidden={!open}>
          {open &&
            (children ?? (
              <div className="sample12">
                <span className="tiny12">LEVEL 01</span>
                <strong>NEON CITY</strong>
                <div className="pixel12">
                  {Array.from({ length: 16 }, (_, i) => (
                    <i
                      key={i}
                      style={{ animationDelay: "calc(" + ((i * 5) % 16) * 0.029 + "s / var(--r))" }}
                    />
                  ))}
                </div>
              </div>
            ))}
        </div>
        <div className="face12" aria-hidden="true">
          <Gamepad2 />
          <b>PRESS START</b>
        </div>
        <button
          type="button"
          className="tap12"
          aria-controls={panel}
          aria-expanded={open}
          aria-label={open ? "Back" : "Press start"}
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
.fg-pixeldive{
position:relative;isolation:isolate;overflow:hidden;container-type:size;width:100%;height:100%;
& .scene{--w:16em;--h:4.7em;--r:var(--fg-rate,1);position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;font:550 min(3.15cqw,4.6cqh,32px)/1.25 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.025em}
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
& [data-open=true] .tap12{bottom:1.25em;width:7em;height:2.8em;border-radius:2em;gap:.4em;font-size:.92em;background:#10101deb;color:white;border:1px solid #fff6;animation:PixelDiveBack calc(.32s / var(--r)) calc(1s / var(--r)) both}
& [data-open=true] .tap12:hover{background:#353549}
& [data-open=true] .tap12:focus-visible{animation:none}
& .sample12{align-content:center;gap:.8em;padding-bottom:2.6em;text-align:center}
& .face12 b{font-weight:710}
& .sample12 strong{font-weight:750;font-size:2.8em;line-height:1;letter-spacing:-.065em}
& .tiny12{font:650 .83em/1.2 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase}
color:#ffd2ec;background:radial-gradient(circle at 50% 115%,#ff3b8e,#481679 49%,#12113b 85%);
& .scene{--shape:.28em;font-family:ui-monospace,monospace}
& .art12{background:repeating-linear-gradient(#07071222 0 .09em,transparent .1em .28em),radial-gradient(#fff8 .06em,transparent .08em) 0 0/3.3em 2.9em}
& .skyline12{position:absolute;bottom:0;display:flex;align-items:end;width:100%}
& .skyline12 i{flex:1;background:linear-gradient(#1a1138 50%,transparent 50%) 0 0/.65em .7em,linear-gradient(90deg,#ff91c0 36%,#191238 36%) 0 0/.64em .7em;border:.16em solid #191238}
& .face12{background:#92ffe2;color:#1e1443;box-shadow:inset 0 .32em white,0 .5em #379d9e,0 .82em #151332,0 0 0 .27em #16132b}
& .face12 svg{width:2.6em;height:2.6em}
& .face12 b{font:bold 1.48em monospace}
& [data-open=true] .face12{animation:fgPress8 calc(.47s / var(--r)) steps(5) both}
& .pixel12{position:absolute;inset:0;display:flex}
& .pixel12 i{flex:1;transform:translateY(105%);background:linear-gradient(#a8f7f1,#5a43db 45%,#ff5799);animation:fgWipe8 calc(.7s / var(--r)) steps(11) both}
& .sample12{padding-bottom:3.8em}
& .sample12 strong{font:900 3.75em/1 monospace;text-shadow:.07em .07em #ff488e,.13em .13em #26165f}
& .sample12 .tiny12{font-size:1.2em;color:#93ffc9}
& .sample12>*:not(.pixel12){animation:fgText8 calc(1.1s / var(--r)) steps(8) both}
}
@keyframes PixelDiveBack{from{opacity:0;transform:translateY(.75em)}}
@keyframes fgPress8{0%{opacity:1}70%{opacity:1;transform:translateY(.48em)}100%{opacity:0}}
@keyframes fgWipe8{from{transform:translateY(-105%)}to{transform:translateY(105%)}}
@keyframes fgText8{0%,61%{opacity:0;transform:translateY(1em)}100%{opacity:1}}
@media(prefers-reduced-motion:reduce){.fg-pixeldive *,.fg-pixeldive *::before,.fg-pixeldive *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
