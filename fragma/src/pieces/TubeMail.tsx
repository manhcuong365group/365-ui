import { useState, useEffect } from "react"
import { Mail, ArrowRight, Undo2, KeyRound, LogOut } from "lucide-react"

export default function TubeMail({
  speed = 1,
  startSignedIn = false,
}: { speed?: number; startSignedIn?: boolean } = {}) {
  const [step, go] = useState(startSignedIn ? 3 : 0)
  const path =
    "M38 104V49A25 25 0 0 1 63 24H240A24 24 0 0 1 240 72H129A24 24 0 1 0 129 120H321A24 24 0 0 0 345 96V38"
  useEffect(() => {
    if (step !== 1) return
    const id = setTimeout(() => go(2), 2250 / speed)
    return () => clearTimeout(id)
  }, [step, speed])
  return (
    <div className="fg-tubemail">
      <div className="scene">
        <section
          data-step={step}
          style={{ "--duration": 2250 / speed + "ms" } as React.CSSProperties}
        >
          <div className="spread">
            <b>
              Parcel<span> / 08</span>
            </b>
            <div className="tiny">Demo · Mail link</div>
          </div>
          <svg
            className="track"
            viewBox="0 0 384 148"
            fill="none"
            aria-hidden="true"
            strokeLinecap="round"
          >
            {[29, 25, 19, 12].map((w, i) => (
              <path
                key={i}
                d={path}
                strokeWidth={w}
                stroke={["#815643", "#251515", "#55291c", "#291713"][i]}
              />
            ))}
            <path d={path} strokeWidth="2" stroke="#fa9060" strokeDasharray="1 9" />
            <path className="line" d={path} strokeWidth="3" stroke="#ff903e" pathLength="100" />
            <path className="capsule" d={path} strokeWidth="14" stroke="#fff0bc" pathLength="100" />
            {[
              [38, 104],
              [345, 38],
            ].map(([x, y], i) => (
              <g key={x} transform={`translate(${x} ${y})`}>
                <circle r="25" fill="#201412" stroke="#d88360" strokeWidth="2" />
                <circle
                  r="20"
                  fill={(step === 0 ? 0 : step > 1 ? 1 : -1) === i ? "#ff7536" : "#714532"}
                />
                {i ? (
                  <KeyRound x={-12} y={-12} color="white" />
                ) : (
                  <Mail x={-12} y={-12} color="white" />
                )}
              </g>
            ))}
          </svg>
          <div className="spread">
            <div>
              <div className="tiny" role="status">
                {["Sign in by mail", "In transit…", "Link delivered", "Signed in"][step]}
              </div>
              <strong>lou@example.com</strong>
            </div>
            <button onClick={() => go([1, 0, 3, 0][step])}>
              {
                [
                  <>
                    Send link <ArrowRight />
                  </>,
                  <>
                    Recall <Undo2 />
                  </>,
                  <>
                    Open link <KeyRound />
                  </>,
                  <>
                    Sign out <LogOut />
                  </>,
                ][step]
              }
            </button>
          </div>
        </section>
      </div>
      <style>{`
.fg-tubemail {
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  & *, & *::before, & *::after{box-sizing:border-box}
  & .scene{position:absolute;inset:0;overflow:auto;scrollbar-width:thin;display:grid;place-items:center;font:500 min(3.15cqw,4.6cqh,28px)/1.32 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.02em}
  & button,& input,& textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;padding:0;background:none;min-width:0}
  & button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.48em;transition:background calc(.22s / var(--fg-rate,1)),transform calc(.22s / var(--fg-rate,1))}
  & button:hover{filter:brightness(1.1)}
  & button:active{transform:scale(.96)}
  & button:disabled{opacity:.55;cursor:default}
  & :focus-visible{outline:2px solid #669dff;outline-offset:2px}
  & svg.lucide{width:1.28em;height:1.28em;flex:none}
  & .row{display:flex;align-items:center;gap:.6em}
  & .spread{display:flex;align-items:center;justify-content:space-between;gap:.6em}
  & .tiny{font:600 .74em/1.25 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}

background:repeating-linear-gradient(105deg,#ffffff04 0 1px,transparent 1px 4px),radial-gradient(ellipse at 50% 0,#9f4126,#271513 64%);color:#fff3de;
& section{width:26em;border-radius:1.8em;background:linear-gradient(145deg,#412821,#190f0d);border:.09em solid #ab785a;padding:1.25em 1.55em 1.55em;box-shadow:0 1em 2.4em #0a040460,inset 0 .16em .18em #ffc28c45}
& b{font-size:1.3em;letter-spacing:-.06em}
& b span,& .tiny{color:#ffac75}
& strong{display:block;font-weight:500;margin-top:.3em}
& .track{width:100%;display:block;margin:1.45em auto 1.8em;overflow:visible}
& .track .lucide{width:24px;height:24px}
& button{background:#ff7739;color:#27100b;border-radius:.85em;font-weight:650;padding:1em 1.2em;font-size:.92em;box-shadow:inset 0 .12em .14em #ffce8d,0 .22em #942f0c}
& .line{stroke-dasharray:100;stroke-dashoffset:100}
& .capsule{stroke-dasharray:2.4 110;filter:drop-shadow(0 0 6px #ff7429)}
& [data-step="1"] .line{animation:fgTubeLine var(--duration) ease-in-out forwards}
& [data-step="1"] .capsule{animation:fgTubeDash var(--duration) ease-in-out forwards}
& :is([data-step="2"],[data-step="3"]) .line{stroke-dashoffset:0}

}
@media(prefers-reduced-motion:reduce){.fg-tubemail *{animation:none!important;transition:none!important}}
@keyframes fgTubeDash{to{stroke-dashoffset:-99}}
@keyframes fgTubeLine{to{stroke-dashoffset:0}}`}</style>
    </div>
  )
}
