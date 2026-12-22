import { useState, useId, type ReactNode } from "react"
import { ArrowLeft, Waves, Anchor } from "lucide-react"

export default function TideLens({
  children,
  onOpenChange,
}: { children?: ReactNode; onOpenChange?: (open: boolean) => void } = {}) {
  const [open, setOpen] = useState(false)
  const panel = useId()
  return (
    <div className="fg-tidelens">
      <div className="scene" data-open={open}>
        <div className="art12" aria-hidden="true">
          <div className="foam12" />
          {[0, 1, 2].map((i) => (
            <i key={i} style={{ animationDelay: "calc(" + i * 0.14 + "s / var(--r))" }} />
          ))}
        </div>
        <div className="screen12" id={panel} inert={!open} aria-hidden={!open}>
          {open &&
            (children ?? (
              <div className="sample12">
                <Anchor />
                <span className="tiny12">Dive 07　/　Blue Cove</span>
                <strong>−24.8 m</strong>
                <span>18 °C　·　32 min</span>
              </div>
            ))}
        </div>
        <div className="face12" aria-hidden="true">
          <Waves />
          <b>Dive in</b>
        </div>
        <button
          type="button"
          className="tap12"
          aria-controls={panel}
          aria-expanded={open}
          aria-label={open ? "Back" : "Dive in"}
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
.fg-tidelens{
position:relative;isolation:isolate;overflow:hidden;container-type:size;width:100%;height:100%;
& .scene{--w:13em;--h:4.9em;--r:var(--fg-rate,1);position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;font:550 min(3.15cqw,4.6cqh,32px)/1.25 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.025em}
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
& [data-open=true] .tap12{bottom:1.25em;width:7em;height:2.8em;border-radius:2em;gap:.4em;font-size:.92em;background:#10101deb;color:white;border:1px solid #fff6;animation:TideLensBack calc(.32s / var(--r)) calc(1s / var(--r)) both}
& [data-open=true] .tap12:hover{background:#353549}
& [data-open=true] .tap12:focus-visible{animation:none}
& .sample12{align-content:center;gap:.8em;padding-bottom:2.6em;text-align:center}
& .face12 b{font-weight:710}
& .sample12 strong{font-weight:750;font-size:2.8em;line-height:1;letter-spacing:-.065em}
& .tiny12{font:650 .83em/1.2 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase}
color:#fff;background:linear-gradient(128deg,#003854,#12c5d6 46%,#00416c 79%,#080d3e);
& .foam12{position:absolute;inset:-50%;background:repeating-radial-gradient(ellipse at bottom,#bcffff66 0 .2em,#007aa52b .75em,transparent 1.6em 3em);transform:skew(-45deg) rotate(27deg);filter:blur(.17em)}
& .art12 i{position:absolute;border:.14em solid #d6ffff;width:5em;height:5em;border-radius:50%;opacity:0}
& .face12{border:.08em solid #d5ffff;background:linear-gradient(150deg,#f0ffff77,#0956735e,#cfffff55);backdrop-filter:blur(.36em);box-shadow:inset 0 .2em .36em #fff9,inset 0 -.3em .55em #ccffffae,0 .65em 1.38em #0045699e;text-shadow:0 .12em .28em #003b56}
& .face12 svg{width:2.1em;height:2.1em}
& .face12 b{font-size:1.52em}
& [data-open=true] .face12{animation:fgSubmerge calc(.6s / var(--r)) both}
& [data-open=true] .art12 i{animation:fgTideWide calc(1.15s / var(--r)) both}
& .screen12{background:repeating-conic-gradient(from 145deg at 55% -30%,#c0ffff16 0deg,transparent 5deg 12deg),linear-gradient(#2ed5e1,#004271 52%,#001f42)}
& [data-open=true] .screen12{animation:fgDeep calc(1.36s / var(--r)) both}
& .sample12 strong{font-size:4em}
& .sample12 svg{width:2.6em;height:2.6em}
}
@keyframes TideLensBack{from{opacity:0;transform:translateY(.75em)}}
@keyframes fgSubmerge{0%,45%{opacity:1}45%{width:5em;color:transparent}100%{opacity:0;width:5em;transform:scale(.65);color:transparent}}
@keyframes fgTideWide{10%,51%{opacity:.9}100%{opacity:0;transform:scale(9)}}
@keyframes fgDeep{0%,24%{clip-path:circle(0%)}100%{clip-path:circle(75%)}}
@media(prefers-reduced-motion:reduce){.fg-tidelens *,.fg-tidelens *::before,.fg-tidelens *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
