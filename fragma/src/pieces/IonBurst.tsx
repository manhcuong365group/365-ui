import { useState, useId, type ReactNode } from "react"
import { ArrowLeft, Zap } from "lucide-react"

export default function IonBurst({
  children,
  onOpenChange,
}: { children?: ReactNode; onOpenChange?: (open: boolean) => void } = {}) {
  const [open, setOpen] = useState(false)
  const panel = useId()
  return (
    <div className="fg-ionburst">
      <div className="scene" data-open={open}>
        <div className="art12" aria-hidden="true">
          {Array.from({ length: 44 }, (_, i) => (
            <i
              key={i}
              style={{
                rotate: i * 137.5 + "deg",
                width: 3 + (i % 12) + "em",
                opacity: 0.16 + (i % 6) * 0.105,
              }}
            />
          ))}
          <span />
        </div>
        <div className="screen12" id={panel} inert={!open} aria-hidden={!open}>
          {open &&
            (children ?? (
              <div className="sample12">
                <div className="eclipse12" />
                <span className="tiny12">Sol　/　Observatory 01</span>
                <strong>First light</strong>
              </div>
            ))}
        </div>
        <div className="face12" aria-hidden="true">
          <Zap fill="currentColor" />
          <b>Ignite</b>
        </div>
        <button
          type="button"
          className="tap12"
          aria-controls={panel}
          aria-expanded={open}
          aria-label={open ? "Back" : "Ignite"}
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
.fg-ionburst{
position:relative;isolation:isolate;overflow:hidden;container-type:size;width:100%;height:100%;
& .scene{--w:12.6em;--h:4.65em;--r:var(--fg-rate,1);position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;font:550 min(3.15cqw,4.6cqh,32px)/1.25 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.025em}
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
& [data-open=true] .tap12{bottom:1.25em;width:7em;height:2.8em;border-radius:2em;gap:.4em;font-size:.92em;background:#10101deb;color:white;border:1px solid #fff6;animation:IonBurstBack calc(.32s / var(--r)) calc(1s / var(--r)) both}
& [data-open=true] .tap12:hover{background:#353549}
& [data-open=true] .tap12:focus-visible{animation:none}
& .sample12{align-content:center;gap:.8em;padding-bottom:2.6em;text-align:center}
& .face12 b{font-weight:710}
& .sample12 strong{font-weight:750;font-size:2.8em;line-height:1;letter-spacing:-.065em}
& .tiny12{font:650 .83em/1.2 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase}
background:#050315;color:#fff;
& .art12{background:radial-gradient(ellipse,#8541ee66,transparent 55%),radial-gradient(#be9aff60 .04em, transparent .06em) 0 0 / 1.78em 2.1em}
& .art12 i{position:absolute;height:.08em;transform-origin:left;left:50%;background:linear-gradient(90deg,transparent 38%,#ad8bff,white 99%);border-radius:100%;transform:translateX(1.8em)}
& .art12 span{position:absolute;width:8.6em;height:8.6em;border-radius:50%;border:.08em solid #a793ffa8;box-shadow:0 0 2em #621dff, inset 0 0 1.3em #711bff}
& .face12{color:white;background:radial-gradient(ellipse at 52% 130%,#fff,#8d48ff 40%,transparent 64%),linear-gradient(#4a2785,#190937 55%,#682dba);border:.1em solid #d3b7ff;box-shadow:inset 0 .16em .48em #fff8,inset 0 -.22em .69em #934eff,0 0 1em #a046f8,0 0 3.4em #842bff}
& .face12 b{font-size:1.56em;letter-spacing:-.06em}
& .face12 svg{width:1.62em;height:1.62em;filter:drop-shadow(0 0 .5em #fff)}
& [data-open=true] .face12{animation:fgCoreFire calc(.78s / var(--r)) both}
& [data-open=true] .art12 i{animation:fgIonMove calc(.88s / var(--r)) ease-in both}
& [data-open=true] .art12 span{animation:fgBang calc(1.07s / var(--r)) both}
& .screen12{background:radial-gradient(ellipse at 50% 37%,#ffab54,#982771 25%,#270d56 56%,#0c0a28 90%)}
& [data-open=true] .screen12{animation:fgIonReveal calc(1.32s / var(--r)) both}
& .eclipse12{width:9em;height:9em;border-radius:50%;background:radial-gradient(circle at 60% 34%,#190d36 45%,#2a0e53 70%,#ff7848);box-shadow:0 -.15em .25em #ffeba5,0 .14em .3em #fff,0 .18em 1.6em #ff8e00;position:relative;margin-bottom:.55em}
& .eclipse12::after{content:"";position:absolute;inset:97% -50% auto;height:.1em;background:linear-gradient(90deg,transparent,white,transparent)}
}
@keyframes IonBurstBack{from{opacity:0;transform:translateY(.75em)}}
@keyframes fgCoreFire{0%,52%{opacity:1}52%{transform:scale(.8);filter:brightness(1.6)}72%{transform:scale(.1);opacity:1;filter:brightness(2)}100%{opacity:0;transform:scale(1.9)}}
@keyframes fgIonMove{60%{transform:translateX(-62%) scaleX(.22)}100%{transform:translateX(19em) scaleX(2)}}
@keyframes fgBang{48%{transform:scale(.05)}100%{transform:scale(6);opacity:0}}
@keyframes fgIonReveal{0%,43%{clip-path:circle(0%)}54%{clip-path:circle(7%);filter:brightness(1.8)}100%{clip-path:circle(77%);filter:none}}
@media(prefers-reduced-motion:reduce){.fg-ionburst *,.fg-ionburst *::before,.fg-ionburst *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
