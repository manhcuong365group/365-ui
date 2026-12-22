import { useState, useId, type ReactNode } from "react"
import { ArrowLeft, ArrowUpRight } from "lucide-react"

export default function GridShift({
  children,
  onOpenChange,
}: { children?: ReactNode; onOpenChange?: (open: boolean) => void } = {}) {
  const [open, setOpen] = useState(false)
  const panel = useId()
  return (
    <div className="fg-gridshift">
      <div className="scene" data-open={open}>
        <div className="art12" aria-hidden="true">
          <div className="net12" />
        </div>
        <div className="screen12" id={panel} inert={!open} aria-hidden={!open}>
          {open &&
            (children ?? (
              <div className="sample12">
                {["Builds", "Reviews", "Tasks", "Releases"].map((s, i) => (
                  <div className="tile12" key={s}>
                    <b>{s}</b>
                    <strong>{[124, 32, 68, 9][i]}</strong>
                    <svg viewBox="0 0 95 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path
                        d={
                          [
                            "M0 20L17 8 29 14 55 3 74 12 95 4",
                            "M0 17L25 21 39 10 58 15 66 12 95 2",
                            "M0 20Q20 0 50 14T95 4",
                            "M0 20H24V13H48V17H67V4H95",
                          ][i]
                        }
                      />
                    </svg>
                  </div>
                ))}
              </div>
            ))}
        </div>
        <div className="face12" aria-hidden="true">
          <span>
            {[0, 1, 2, 3].map((i) => (
              <i key={i} />
            ))}
          </span>
          <b>Workspace</b>
          <ArrowUpRight />
        </div>
        <button
          type="button"
          className="tap12"
          aria-controls={panel}
          aria-expanded={open}
          aria-label={open ? "Back" : "Workspace"}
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
.fg-gridshift{
position:relative;isolation:isolate;overflow:hidden;container-type:size;width:100%;height:100%;
& .scene{--w:14.8em;--h:5.15em;--r:var(--fg-rate,1);--ease:var(--fg-curve,cubic-bezier(.54,0,.16,1));position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;font:550 min(3.15cqw,4.6cqh,32px)/1.25 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.025em}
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
& [data-open=true] .tap12{bottom:1.25em;width:7em;height:2.8em;border-radius:2em;gap:.4em;font-size:.92em;background:#10101deb;color:white;border:1px solid #fff6;animation:GridShiftBack calc(.32s / var(--r)) calc(1s / var(--r)) both}
& [data-open=true] .tap12:hover{background:#353549}
& [data-open=true] .tap12:focus-visible{animation:none}
& .sample12{align-content:center;gap:.8em;padding-bottom:2.6em;text-align:center}
& .face12 b{font-weight:710}
& .sample12 strong{font-weight:750;font-size:2.8em;line-height:1;letter-spacing:-.065em}
& .tiny12{font:650 .83em/1.2 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase}
background:#111319;color:#f4f5ef;
& .scene{--shape:1.25em}
& .net12{width:100%;height:100%;background-image:linear-gradient(#878cac2b 1px,transparent 1px),linear-gradient(90deg,#878cac2b 1px,transparent 1px);background-size:2.6em 2.6em;background-position:center;mask-image:radial-gradient(ellipse,#000 20%,transparent 79%)}
& .face12{background:linear-gradient(150deg,#373945,#191c23);border:1px solid #ffffff46;box-shadow:inset 0 .09em .15em #fff4,0 .3em #070a11,0 1em 2em #0009}
& .face12 b{font-size:1.16em}
& .face12 span{display:grid;grid-template-columns:repeat(2,1em);gap:.17em;rotate:-9deg}
& .face12 i{height:1em;border-radius:.23em}
& .face12 i:first-child,& .tile12:first-child{background:#ba9afd;--x:-6em;--y:-3.5em}
& .face12 i:nth-child(2),& .tile12:nth-child(2){background:#84e8b2;--x:6em;--y:-3.5em}
& .face12 i:nth-child(3),& .tile12:nth-child(3){background:#ff996e;--x:-6em;--y:3.5em}
& .face12 i:last-child,& .tile12:last-child{background:#fded86;--x:6em;--y:3.5em}
& .sample12{grid-template-columns:repeat(2,11.4em);grid-template-rows:repeat(2,6.95em);justify-content:center}
& .tile12{width:100%;height:100%;display:grid;align-content:space-between;text-align:left;padding:1.1em;color:#181828;border-radius:1.1em;position:relative}
& .tile12 svg{position:absolute;bottom:1.4em;right:1em;width:4em}
& [data-open=true] .face12{animation:fgGridCollapse calc(.45s / var(--r)) both}
& [data-open=true] .tile12{animation:fgGridSplit calc(1.1s / var(--r)) var(--ease) both}
}
@keyframes GridShiftBack{from{opacity:0;transform:translateY(.75em)}}
@keyframes fgGridCollapse{0%{opacity:1}55%{opacity:1;transform:scale(.72)}100%{opacity:0;transform:scale(.1)}}
@keyframes fgGridSplit{0%,20%{opacity:0;transform:translate(calc(-1 * var(--x)),calc(-1 * var(--y))) scale(.08) rotate(-22deg)}30%{opacity:1}68%{transform:translate(calc(.1 * var(--x)),calc(.1 * var(--y))) scale(.23) rotate(9deg)}100%{transform:none}}
@media(prefers-reduced-motion:reduce){.fg-gridshift *,.fg-gridshift *::before,.fg-gridshift *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
