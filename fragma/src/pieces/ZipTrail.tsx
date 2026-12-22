import { useState, useId, type ReactNode } from "react"
import { ArrowLeft, ChevronsDown, Mountain } from "lucide-react"

export default function ZipTrail({
  children,
  onOpenChange,
}: { children?: ReactNode; onOpenChange?: (open: boolean) => void } = {}) {
  const [open, setOpen] = useState(false)
  const panel = useId()
  return (
    <div className="fg-ziptrail">
      <div className="scene" data-open={open}>
        <div className="art12" aria-hidden="true">
          <div className="fabric12" />
          <div className="fabric12" />
        </div>
        <div className="screen12" id={panel} inert={!open} aria-hidden={!open}>
          {open &&
            (children ?? (
              <div className="sample12">
                <Mountain />
                <span className="tiny12">Day 03 / 1,860 m</span>
                <strong>North ridge</strong>
                <div className="ridge12" />
                <div className="ridge12" />
              </div>
            ))}
        </div>
        <div className="face12" aria-hidden="true">
          <span>
            <ChevronsDown />
          </span>
          <b>Unzip trail</b>
        </div>
        <button
          type="button"
          className="tap12"
          aria-controls={panel}
          aria-expanded={open}
          aria-label={open ? "Back" : "Unzip trail"}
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
.fg-ziptrail{
position:relative;isolation:isolate;overflow:hidden;container-type:size;width:100%;height:100%;
& .scene{--w:6em;--h:6.7em;--r:var(--fg-rate,1);--ease:var(--fg-curve,cubic-bezier(.54,0,.16,1));position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;font:550 min(3.15cqw,4.6cqh,32px)/1.25 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.025em}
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
& [data-open=true] .tap12{bottom:1.25em;width:7em;height:2.8em;border-radius:2em;gap:.4em;font-size:.92em;background:#10101deb;color:white;border:1px solid #fff6;animation:ZipTrailBack calc(.32s / var(--r)) calc(1s / var(--r)) both}
& [data-open=true] .tap12:hover{background:#353549}
& [data-open=true] .tap12:focus-visible{animation:none}
& .sample12{align-content:center;gap:.8em;padding-bottom:2.6em;text-align:center}
& .face12 b{font-weight:710}
& .sample12 strong{font-weight:750;font-size:2.8em;line-height:1;letter-spacing:-.065em}
& .tiny12{font:650 .83em/1.2 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase}
background:#173e2f;color:#fff8d0;
& .scene{--shape:1.55em}
& .art12{z-index:1;display:flex}
& .fabric12{width:50%;height:100%;background:repeating-linear-gradient(37deg,#0001 0 .07em,#fff1 .07em .13em),linear-gradient(90deg,#14332e,#42705a 65%,#2e5f44 88%,#122a24 89%);position:relative;transform-origin:bottom right}
& .fabric12::after{content:"";position:absolute;inset:0 0 0 auto;width:.72em;background:repeating-linear-gradient(#8a937b 0 .1em,#efe6b8 .11em .31em,#292e23 .33em .59em);border-left:.19em solid #191e14}
& .fabric12::before{content:"";position:absolute;inset:0 1.4em 0 auto;border-left:2px dashed #fcde9c99}
& .fabric12:last-child{scale:-1 1;transform-origin:center}
& .face12{z-index:2;background:linear-gradient(#ffb449,#f56c1a);flex-direction:column;gap:.5em;color:#2f250c;box-shadow:inset 0 .22em .12em #ffdd87,0 .36em #9c3912,0 .9em 1.3em #0007}
& .face12 span{display:grid;place-items:center;width:3em;height:3em;background:#212d26;color:#ffeac6;border-radius:1.2em;box-shadow:inset 0 .2em .12em #141411,0 .1em #ffdd90}
& .face12 svg{width:2.35em;height:2.35em}
& .face12 b{font-size:.88em}
& [data-open=true] .face12{animation:fgZipDrop calc(.9s / var(--r)) both}
& [data-open=true] .fabric12{animation:fgZipOpen calc(1.07s / var(--r)) var(--ease) both}
& [data-open=true] .art12{visibility:hidden;animation:fgZipCover calc(1.08s / var(--r)) both}
& .sample12{background:radial-gradient(circle at 77% 35%,#ffe896 0 9%,transparent 9.2%),linear-gradient(#e46a40,#fac585 60%,#456754);padding-bottom:7em;color:#253932}
& .sample12 svg{width:2em;height:2em}
& .ridge12{position:absolute;inset:52% 0 0;background:#438071;clip-path:polygon(0 28%,26% 0,57% 55%,80% 12%,93% 23%,100% 7%,100% 100%,0 100%)}
& .ridge12:last-child{inset:55% 0 0;scale:-1 1;background:#173731}
}
@keyframes ZipTrailBack{from{opacity:0;transform:translateY(.75em)}}
@keyframes fgZipDrop{0%,34%{opacity:1}25%{transform:translateY(-1em)}100%{opacity:1;transform:translateY(17em)}}
@keyframes fgZipOpen{0%,21%{clip-path:polygon(0 0,100% 0,100% 100%,0 100%);transform:none}62%{clip-path:polygon(0 0,62% 0,100% 100%,0 100%);transform:translateX(-1em)}100%{clip-path:polygon(0 0,34% 0,100% 100%,0 100%);transform:translateX(-102%)}}
@keyframes fgZipCover{0%,99%{visibility:visible}100%{visibility:hidden}}
@media(prefers-reduced-motion:reduce){.fg-ziptrail *,.fg-ziptrail *::before,.fg-ziptrail *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
