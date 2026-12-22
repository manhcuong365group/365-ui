import { useState, useId, type ReactNode } from "react"
import { ArrowLeft, Rocket, Cloud } from "lucide-react"

export default function AirSpring({
  children,
  onOpenChange,
}: { children?: ReactNode; onOpenChange?: (open: boolean) => void } = {}) {
  const [open, setOpen] = useState(false)
  const panel = useId()
  return (
    <div className="fg-airspring">
      <div className="scene" data-open={open}>
        <div className="art12" aria-hidden="true">
          <div className="spring12" />
          <Cloud />
          <Cloud />
        </div>
        <div className="screen12" id={panel} inert={!open} aria-hidden={!open}>
          {open &&
            (children ?? (
              <div className="sample12">
                <Rocket />
                <strong>In flight</strong>
                <span className="tiny12">Altitude　/　12,400 m</span>
              </div>
            ))}
        </div>
        <div className="face12" aria-hidden="true">
          <Rocket />
          <b>Lift off</b>
        </div>
        <button
          type="button"
          className="tap12"
          aria-controls={panel}
          aria-expanded={open}
          aria-label={open ? "Back" : "Lift off"}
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
.fg-airspring{
position:relative;isolation:isolate;overflow:hidden;container-type:size;width:100%;height:100%;
& .scene{--w:12.5em;--h:4.8em;--r:var(--fg-rate,1);position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;font:550 min(3.15cqw,4.6cqh,32px)/1.25 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.025em}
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
& [data-open=true] .tap12{bottom:1.25em;width:7em;height:2.8em;border-radius:2em;gap:.4em;font-size:.92em;background:#10101deb;color:white;border:1px solid #fff6;animation:AirSpringBack calc(.32s / var(--r)) calc(1s / var(--r)) both}
& [data-open=true] .tap12:hover{background:#353549}
& [data-open=true] .tap12:focus-visible{animation:none}
& .sample12{align-content:center;gap:.8em;padding-bottom:2.6em;text-align:center}
& .face12 b{font-weight:710}
& .sample12 strong{font-weight:750;font-size:2.8em;line-height:1;letter-spacing:-.065em}
& .tiny12{font:650 .83em/1.2 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase}
background:linear-gradient(#83bfff,#edf7ff);color:#152656;
& .spring12{position:absolute;top:52%;width:3.4em;height:52%;background:repeating-linear-gradient(13deg,transparent 0 .7em,#224587 .71em .84em,#416caa .86em 1.07em,transparent 1.1em 1.25em);border-radius:1em;transform-origin:bottom}
& .art12 svg{position:absolute;fill:white;stroke:none;width:11em;height:11em;left:-4em;top:0}
& .art12 svg:last-child{left:auto;right:-3em;top:46%}
& .face12{background:linear-gradient(#fff,#e4f2ff);box-shadow:0 .46em #305daa,0 .95em 1.4em #05377555;border:.15em solid #18295e}
& .face12 svg{width:2.1em;height:2.1em;rotate:-45deg;color:#ca4c2f}
& .face12 b{font-size:1.48em}
& [data-open=true] .face12{animation:fgLift12 calc(.82s / var(--r)) both}
& [data-open=true] .spring12{animation:fgCoil12 calc(.98s / var(--r)) both}
& .screen12{background:radial-gradient(ellipse at top,#224799,#64c0ff);color:white}
& [data-open=true] .screen12{animation:fgCloud12 calc(1.27s / var(--r)) both}
& .sample12{gap:1.22em}
& .sample12 svg{width:5.5em;height:5.5em;stroke-width:1.25}
}
@keyframes AirSpringBack{from{opacity:0;transform:translateY(.75em)}}
@keyframes fgLift12{0%,50%{opacity:1}44%{transform:translateY(3em) scale(1.12,.85)}95%{opacity:1}100%{transform:translateY(-17em) scale(.7);opacity:0}}
@keyframes fgCoil12{38%{transform:scaleY(.7)}65%{transform:scaleY(1.4)}100%{transform:scaleY(.5)}}
@keyframes fgCloud12{0%,50%{transform:translateY(-100%);border-radius:0 0 50% 50%}100%{transform:none;border-radius:0}}
@media(prefers-reduced-motion:reduce){.fg-airspring *,.fg-airspring *::before,.fg-airspring *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
