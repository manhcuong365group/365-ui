import { useState, useId, type ReactNode } from "react"
import { ArrowLeft, Citrus } from "lucide-react"

export default function LemonPress({
  children,
  onOpenChange,
}: { children?: ReactNode; onOpenChange?: (open: boolean) => void } = {}) {
  const [open, setOpen] = useState(false)
  const panel = useId()
  return (
    <div className="fg-lemonpress">
      <div className="scene" data-open={open}>
        <div className="art12" aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => (
            <i
              key={i}
              style={{
                rotate: i * 137 + "deg",
                animationDelay: "calc(" + ((i % 6) * 0.024 + 0.25) + "s / var(--r))",
              }}
            />
          ))}
        </div>
        <div className="screen12" id={panel} inert={!open} aria-hidden={!open}>
          {open &&
            (children ?? (
              <div className="sample12">
                <Citrus />
                <strong>Yuzu fizz</strong>
                <span className="tiny12">Yuzu　·　Mint　·　Soda</span>
              </div>
            ))}
        </div>
        <div className="face12" aria-hidden="true">
          <Citrus />
          <b>Squeeze</b>
        </div>
        <button
          type="button"
          className="tap12"
          aria-controls={panel}
          aria-expanded={open}
          aria-label={open ? "Back" : "Squeeze"}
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
.fg-lemonpress{
position:relative;isolation:isolate;overflow:hidden;container-type:size;width:100%;height:100%;
& .scene{--w:8.2em;--h:8.2em;--r:var(--fg-rate,1);position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;font:550 min(3.15cqw,4.6cqh,32px)/1.25 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.025em}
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
& [data-open=true] .tap12{bottom:1.25em;width:7em;height:2.8em;border-radius:2em;gap:.4em;font-size:.92em;background:#10101deb;color:white;border:1px solid #fff6;animation:LemonPressBack calc(.32s / var(--r)) calc(1s / var(--r)) both}
& [data-open=true] .tap12:hover{background:#353549}
& [data-open=true] .tap12:focus-visible{animation:none}
& .sample12{align-content:center;gap:.8em;padding-bottom:2.6em;text-align:center}
& .face12 b{font-weight:710}
& .sample12 strong{font-weight:750;font-size:2.8em;line-height:1;letter-spacing:-.065em}
& .tiny12{font:650 .83em/1.2 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase}
background:#214b33;color:#203824;
& .art12{background:repeating-radial-gradient(ellipse at 50% 50%,#426d4500 0 1.6em,#94c5632e 1.65em 1.73em),radial-gradient(#729646,#123a2e)}
& .art12 i{position:absolute;background:#fff959;width:.62em;height:1.48em;border-radius:80% 80% 80% 10%;opacity:0}
& .face12{background:radial-gradient(circle at 36% 18%,#fffa68,#ffd300 52%,#eb9106);box-shadow:inset .2em .16em .25em #fff9,0 .65em #cc6a00,0 1.4em 1.4em #10200099;flex-direction:column;gap:.2em}
& .face12::before{content:"";position:absolute;top:-1.9em;right:0;background:linear-gradient(152deg,#a4ea44 49%,#56b61c 50%);width:4em;height:2em;border-radius:100% 0;rotate:-12deg}
& .face12 svg{width:2.8em;height:2.8em}
& .face12 b{font-size:1.32em;letter-spacing:-.06em}
& [data-open=true] .face12{animation:fgJuice calc(.63s / var(--r)) both}
& [data-open=true] .art12 i{animation:fgSplash calc(.76s / var(--r)) ease-out both}
& .screen12{background:radial-gradient(#fff7 0 .19em,transparent .21em) center / 3.7em 4.2em,linear-gradient(#fff389,#ffad09)}
& [data-open=true] .screen12{animation:fgRise calc(1.2s / var(--r)) both}
& .sample12 svg{width:5em;height:5em}
& .sample12 strong{font-size:3.7em}
}
@keyframes LemonPressBack{from{opacity:0;transform:translateY(.75em)}}
@keyframes fgJuice{0%,42%{opacity:1}42%{transform:translateY(1em) scale(1.36,.5)}100%{opacity:0;transform:translateY(3em) scale(.1)}}
@keyframes fgSplash{0%{opacity:1;transform:translateY(-2em)}100%{transform:translateY(-13em) scale(.3);opacity:0}}
@keyframes fgRise{0%,38%{transform:translateY(110%) rotate(8deg)}77%{transform:translateY(15%) rotate(-5deg)}100%{transform:none}}
@media(prefers-reduced-motion:reduce){.fg-lemonpress *,.fg-lemonpress *::before,.fg-lemonpress *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
