import { useState, useEffect } from "react"
import { Sparkle, Check, RotateCcw, Play } from "lucide-react"

export default function PulseLogin({
  speed = 1,
  startSignedIn = false,
}: { speed?: number; startSignedIn?: boolean } = {}) {
  const [mode, set] = useState<"idle" | "hold" | "play" | "done">(startSignedIn ? "done" : "idle")
  const active = mode === "hold" || mode === "play"
  const done = mode === "done"
  useEffect(() => {
    if (!active) return
    const id = setTimeout(() => set("done"), 1450 / speed)
    return () => clearTimeout(id)
  }, [active, speed])
  function release() {
    set((m) => (m === "hold" ? "idle" : m))
  }

  return (
    <div className="fg-pulselogin">
      <div className="scene">
        <div
          className="console"
          data-mode={mode}
          data-active={active}
          style={{ "--duration": 1450 / speed + "ms" } as React.CSSProperties}
        >
          <div className="tiny row">
            <Sparkle />
            Pulse ID · Simulation
          </div>
          <button
            type="button"
            className="reader"
            aria-label="Hold to sign in"
            aria-disabled={done || mode === "play"}
            onPointerDown={(e) => {
              if (mode !== "idle" || e.button !== 0) return
              e.currentTarget.setPointerCapture(e.pointerId)
              set("hold")
            }}
            onPointerUp={release}
            onLostPointerCapture={release}
            onPointerCancel={release}
            onContextMenu={(e) => e.preventDefault()}
            onBlur={release}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "Enter") {
                e.preventDefault()
                if (!e.repeat && mode === "idle") set("hold")
              }
            }}
            onKeyUp={(e) => {
              if (e.key === " " || e.key === "Enter") release()
            }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            >
              <circle cx="100" cy="100" r="95" strokeWidth="1" opacity=".36" />
              <circle
                cx="100"
                cy="100"
                r="89"
                pathLength="120"
                strokeDasharray=".11 1.89"
                strokeWidth="2.5"
                opacity=".54"
              />
              <circle
                className="meter"
                cx="100"
                cy="100"
                r="95"
                pathLength="1"
                transform="rotate(-90 100 100)"
              />
              <g className="drift">
                <g className="iris">
                  {Array.from({ length: 28 }, (_, i) => (
                    <ellipse
                      key={i}
                      cx="100"
                      cy="100"
                      rx={66 + i * 0.26}
                      ry={30 + i * 0.23}
                      transform={"rotate(" + i * 6.43 + " 100 100)"}
                      stroke={i % 3 === 0 ? "#acfff7" : i % 3 === 1 ? "#72edff" : "#8c9cff"}
                      strokeWidth={i % 7 === 0 ? 1.55 : 1.02}
                      opacity={i % 7 === 0 ? 0.95 : 0.69}
                    />
                  ))}
                </g>
              </g>
            </svg>
            <span className="seed" aria-hidden="true">
              {done ? <Check /> : <Sparkle fill="currentColor" />}
            </span>
          </button>
          <b role="status">
            {done ? "Signed in" : active ? "Gathering light…" : "Hold to sign in"}
          </b>
          <button
            type="button"
            className="replay"
            onClick={() => set(mode === "idle" ? "play" : "idle")}
          >
            {done ? (
              <>
                <RotateCcw />
                Sign out
              </>
            ) : active ? (
              "Cancel"
            ) : (
              <>
                <Play />
                Play demo
              </>
            )}
          </button>
        </div>
      </div>
      <style>{`
.fg-pulselogin {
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


color:#ace7ff;background:radial-gradient(ellipse at 50% 40%,#212f68,transparent 62%),linear-gradient(145deg,#0c152c,#060918 58%,#0d1634);
& .scene{overflow:hidden;background:radial-gradient(#aecfff23 .044em,transparent .06em) center/1.55em 1.55em}
& .console{display:grid;justify-items:center;gap:.68em}
& .reader{position:relative;touch-action:none;user-select:none;-webkit-touch-callout:none;width:13.1em;height:13.1em;border-radius:50%;background:radial-gradient(circle,#24318b 2%,#09112b 40%,#243d6a70 65%,#090c29 70%);box-shadow:inset 0 .06em .13em #d5f4ff77,0 0 3em #438aff26,0 .6em 1.5em #0108228a}
& .reader>svg{width:100%;height:100%;filter:drop-shadow(0 0 .24em #42aeff)}
& .meter{stroke-dasharray:1;stroke-dashoffset:1;stroke:#b7ffff;opacity:0}
& [data-active=true] .meter{opacity:1;animation:fgPulseRead var(--duration) linear forwards}
& .iris{transform-origin:center;transition:scale calc(.42s / var(--fg-rate,1)),opacity calc(.3s / var(--fg-rate,1))}
& .drift{transform-origin:center;animation:fgPulseDrift calc(18s / var(--fg-rate,1)) linear infinite}
& [data-active=true] .iris{animation:fgPulseFold var(--duration) ease-in-out forwards}
& .seed{position:absolute;display:grid;place-items:center;width:3.35em;aspect-ratio:1;border-radius:50%;color:#edffff;background:radial-gradient(circle at 38% 22%,#c4fdff,#528cff 34%,#4e36ba 68%,#987bff);box-shadow:inset 0 0 .35em #bfefff,0 0 1.5em #5a9dff;transition:transform calc(.45s / var(--fg-rate,1)) cubic-bezier(.2,1.6,.4,1)}
& .seed .lucide{width:1.6em;height:1.6em}
& [data-active=true] .seed{animation:fgPulseCharge var(--duration) ease-in-out forwards}
& [data-mode=done] .iris{scale:.45;opacity:0;animation:none}
& [data-mode=done] .meter{stroke-dashoffset:0;stroke:#66f7e8;opacity:1}
& [data-mode=done] .seed{transform:scale(1.92);background:#85fbe7;color:#07192a;box-shadow:0 0 2em #31e6ea85}
& b{font-size:1.35em;letter-spacing:-.04em;color:white}
& .replay{font-size:.85em;padding:.7em 1.3em;border:1px solid #8abaff54;border-radius:2em;background:#1d2754}
}
@media(prefers-reduced-motion:reduce){.fg-pulselogin *{animation:none!important;transition:none!important}}
@keyframes fgPulseRead{to{stroke-dashoffset:0}}
@keyframes fgPulseDrift{to{transform:rotate(360deg)}}
@keyframes fgPulseFold{38%{transform:scale(1.12) rotate(42deg)}88%,100%{transform:scale(.36) rotate(218deg);opacity:.15}}
@keyframes fgPulseCharge{40%{transform:scale(.72)}85%,100%{transform:scale(1.62);filter:brightness(1.25)}}
`}</style>
    </div>
  )
}
