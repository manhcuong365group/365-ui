import { useState, useId, type ReactNode } from "react"
import { ArrowLeft, Printer, Check } from "lucide-react"

export default function CarbonPrint({
  children,
  onOpenChange,
}: { children?: ReactNode; onOpenChange?: (open: boolean) => void } = {}) {
  const [open, setOpen] = useState(false)
  const panel = useId()
  return (
    <div className="fg-carbonprint">
      <div className="scene" data-open={open}>
        <div className="art12" aria-hidden="true">
          <div className="slot12" />
        </div>
        <div className="screen12" id={panel} inert={!open} aria-hidden={!open}>
          {open &&
            (children ?? (
              <div className="sample12">
                <div className="paper12">
                  <b>North Café</b>
                  <span>Espresso　　 $3.00</span>
                  <span>Apricot tart　$6.00</span>
                  <b>Total　 $9.00</b>
                  <i />
                  <small>
                    <Check /> PAID　#105
                  </small>
                </div>
              </div>
            ))}
        </div>
        <div className="face12" aria-hidden="true">
          <Printer />
          <b>Print receipt</b>
          <i />
        </div>
        <button
          type="button"
          className="tap12"
          aria-controls={panel}
          aria-expanded={open}
          aria-label={open ? "Back" : "Print receipt"}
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
.fg-carbonprint{
position:relative;isolation:isolate;overflow:hidden;container-type:size;width:100%;height:100%;
& .scene{--w:15em;--h:4.4em;--r:var(--fg-rate,1);position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;font:550 min(3.15cqw,4.6cqh,32px)/1.25 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.025em}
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
& [data-open=true] .tap12{bottom:1.25em;width:7em;height:2.8em;border-radius:2em;gap:.4em;font-size:.92em;background:#10101deb;color:white;border:1px solid #fff6;animation:CarbonPrintBack calc(.32s / var(--r)) calc(1s / var(--r)) both}
& [data-open=true] .tap12:hover{background:#353549}
& [data-open=true] .tap12:focus-visible{animation:none}
& .sample12{align-content:center;gap:.8em;padding-bottom:2.6em;text-align:center}
& .face12 b{font-weight:710}
& .sample12 strong{font-weight:750;font-size:2.8em;line-height:1;letter-spacing:-.065em}
& .tiny12{font:650 .83em/1.2 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase}
color:#27251d;background:repeating-linear-gradient(90deg,#ffffff0a 0 .1em,#0001 .1em .2em),linear-gradient(145deg,#dad8cd,#aaa69b);
& .scene{--shape:.9em}
& .slot12{width:17em;height:1em;border-radius:1em;background:#131512;box-shadow:0 .12em white,inset 0 .17em .18em #0008}
& .face12{background:linear-gradient(#fefdf3,#d5d2bf);box-shadow:inset 0 .13em #fff,0 .39em #868277,0 .55em #34332f,0 1.25em 1.2em #0004;border:.09em solid #807c6e}
& .face12 b{font-size:1.18em}
& .face12 i{width:.66em;height:.66em;border-radius:50%;background:#19bf56;box-shadow:0 0 .36em #50ff8a,inset 0 .15em .22em #05672a}
& [data-open=true] .face12{animation:fgKeyPrint calc(.54s / var(--r)) both}
& [data-open=true] .slot12{transform:translateY(-8em);transition:transform calc(.44s / var(--r)) calc(.24s / var(--r))}
& .sample12{inset:calc(50% - 8em) 0 auto;padding:0;height:14.1em}
& .paper12{display:grid;place-items:center;gap:.7em;background:#fffef5;font:1em ui-monospace,monospace;width:14em;padding:1em 0 1.45em;clip-path:polygon(0 0,100% 0,100% 100%,100% 100%,97.5% 98%,95% 100%,92.5% 98%,90% 100%,87.5% 98%,85% 100%,82.5% 98%,80% 100%,77.5% 98%,75% 100%,72.5% 98%,70% 100%,67.5% 98%,65% 100%,62.5% 98%,60% 100%,57.5% 98%,55% 100%,52.5% 98%,50% 100%,47.5% 98%,45% 100%,42.5% 98%,40% 100%,37.5% 98%,35% 100%,32.5% 98%,30% 100%,27.5% 98%,25% 100%,22.5% 98%,20% 100%,17.5% 98%,15% 100%,12.5% 98%,10% 100%,7.5% 98%,5% 100%,2.5% 98%,0% 100%);animation:fgReceipt calc(1.43s / var(--r)) steps(19) both}
& .paper12 b{font-size:1.35em}
& .paper12 i{width:9em;height:1.4em;background:repeating-linear-gradient(90deg,#1c1c1c 0 .14em,transparent .14em .23em,#222 .24em .32em,transparent .32em .56em)}
& .paper12 svg{width:1em;height:1em}
}
@keyframes CarbonPrintBack{from{opacity:0;transform:translateY(.75em)}}
@keyframes fgKeyPrint{0%,45%{opacity:1}32%{transform:translateY(.34em)}100%{opacity:0;transform:scaleY(0)}}
@keyframes fgReceipt{0%,41%{transform:translateY(-105%)}100%{transform:none}}
@media(prefers-reduced-motion:reduce){.fg-carbonprint *,.fg-carbonprint *::before,.fg-carbonprint *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
