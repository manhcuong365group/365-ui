import { useState, useId, type ReactNode } from "react"
import { ArrowLeft, Play, AudioLines } from "lucide-react"

export default function ReelRoll({
  children,
  onOpenChange,
}: { children?: ReactNode; onOpenChange?: (open: boolean) => void } = {}) {
  const [open, setOpen] = useState(false)
  const panel = useId()
  return (
    <div className="fg-reelroll">
      <div className="scene" data-open={open}>
        <div className="art12" aria-hidden="true">
          <div className="lines12">
            {Array.from({ length: 9 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        </div>
        <div className="screen12" id={panel} inert={!open} aria-hidden={!open}>
          {open &&
            (children ?? (
              <div className="sample12">
                <div className="cover12">
                  <div className="disc12" />
                </div>
                <span className="tiny12">Side A　•　03:48</span>
                <strong>Velvet Radio</strong>
                <div className="sound12">
                  <AudioLines />
                  <AudioLines />
                  <AudioLines />
                </div>
              </div>
            ))}
        </div>
        <div className="face12" aria-hidden="true">
          <span className="disc12">
            <Play fill="currentColor" />
          </span>
          <b>Drop the needle</b>
        </div>
        <button
          type="button"
          className="tap12"
          aria-controls={panel}
          aria-expanded={open}
          aria-label={open ? "Back" : "Drop the needle"}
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
.fg-reelroll{
position:relative;isolation:isolate;overflow:hidden;container-type:size;width:100%;height:100%;
& .scene{--w:15.6em;--h:5em;--r:var(--fg-rate,1);position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;font:550 min(3.15cqw,4.6cqh,32px)/1.25 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.025em}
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
& [data-open=true] .tap12{bottom:1.25em;width:7em;height:2.8em;border-radius:2em;gap:.4em;font-size:.92em;background:#10101deb;color:white;border:1px solid #fff6;animation:ReelRollBack calc(.32s / var(--r)) calc(1s / var(--r)) both}
& [data-open=true] .tap12:hover{background:#353549}
& [data-open=true] .tap12:focus-visible{animation:none}
& .sample12{align-content:center;gap:.8em;padding-bottom:2.6em;text-align:center}
& .face12 b{font-weight:710}
& .sample12 strong{font-weight:750;font-size:2.8em;line-height:1;letter-spacing:-.065em}
& .tiny12{font:650 .83em/1.2 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase}
background:#ffd463;color:#16130f;
& .art12{background:radial-gradient(#a8572236 .05em,transparent .07em) center/ .44em .44em;mask-image:linear-gradient(115deg,black,transparent 56%,#0006)}
& .lines12{width:150%;transform:rotate(-21deg);display:grid;gap:.28em}
& .lines12 i{height:.31em;background:#f36430}
& .lines12 i:nth-child(n+4){background:#d93b2b}
& .lines12 i:nth-child(n+7){background:#83363a}
& .face12{box-shadow:0 .38em #291818,0 .75em 1.3em #77330044;background:#fffae8;border:.13em solid;overflow:hidden;justify-content:flex-start;padding:.22em;gap:.72em}
& .disc12{width:4.26em;aspect-ratio:1;flex:none;display:grid;place-items:center;border-radius:50%;background:conic-gradient(#0000,#fff5 12%,#0000 24% 51%,#fff4 64%,#0000 78%),repeating-radial-gradient(#111 0 .11em,#35302c .11em .15em);color:white;position:relative}
& .disc12::before{content:"";position:absolute;inset:24%;background:#f04a20;border-radius:50%}
& .disc12 svg{z-index:1;width:1em;margin-left:.14em}
& .face12 b{white-space:nowrap;font-size:1.15em;letter-spacing:-.04em}
& [data-open=true] .face12{animation:fgRollNow calc(1.34s / var(--r)) both}
& .screen12{background:#ff683e}
& [data-open=true] .screen12{animation:fgRollIn calc(1.24s / var(--r)) both}
& .cover12{font-size:1.85em}
& .cover12 .disc12{box-shadow:.18em .26em .45em #81261199;animation:fgDiskPlay calc(3.8s / var(--r)) linear 1}
& .cover12 .disc12::before{background:radial-gradient(#111 7%,#ffe4ad 8% 58%,#f6942f 59%)}
& .sound12{display:flex;gap:.18em}
& .sound12 svg{width:1.32em;height:1.32em}
}
@keyframes ReelRollBack{from{opacity:0;transform:translateY(.75em)}}
@keyframes fgRollNow{0%{opacity:1}29%,40%{width:5em;opacity:1;transform:translateX(-3.2em) rotate(-32deg)}50%{width:5em;opacity:1;transform:translateX(-3.6em) rotate(-44deg)}98%{opacity:1}100%{width:5em;opacity:0;transform:translateX(27em) rotate(658deg)}}
@keyframes fgRollIn{0%,50%{clip-path:circle(0% at 36% 50%)}100%{clip-path:circle(100% at 36% 50%)}}
@keyframes fgDiskPlay{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.fg-reelroll *,.fg-reelroll *::before,.fg-reelroll *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
