import { useState, useEffect } from "react"
import { Play, Pause, RotateCcw, Timer, ChevronsUpDown } from "lucide-react"

export default function LoopStatus() {
  const [left, tick] = useState(60),
    [running, run] = useState(false),
    [full, expand] = useState(true)
  useEffect(() => {
    if (!running) return
    const until = Date.now() + left * 1000
    const timer = window.setInterval(() => {
      const n = Math.max(0, Math.ceil((until - Date.now()) / 1000))
      tick(n)
      if (!n) run(false)
    }, 200)
    return () => clearInterval(timer)
  }, [running])
  const time = left === 60 ? "1:00" : "0:" + String(left).padStart(2, "0")
  return (
    <div className="fg-loopstatus">
      <div className="scene">
        <div className="timer" data-full={full}>
          <div className="spread">
            <button aria-expanded={full} aria-label="Timer details" onClick={() => expand(!full)}>
              <Timer />
              {full ? "Focus" : time}
              <ChevronsUpDown />
            </button>
            <button
              className="play"
              aria-label={running ? "Pause timer" : "Start timer"}
              onClick={() => {
                if (left === 0) tick(60)
                run(!running)
              }}
            >
              {running ? <Pause /> : <Play />}
            </button>
          </div>
          {full && (
            <>
              <div className="spread">
                <strong>{time}</strong>
                <button
                  aria-label="Restart timer"
                  onClick={() => {
                    tick(60)
                    run(false)
                  }}
                >
                  <RotateCcw />
                </button>
              </div>
              <div className="bars">
                {Array.from({ length: 60 }, (_, i) => (
                  <i
                    key={i}
                    style={{ opacity: i < left ? 1 : 0.23, height: i % 5 === 0 ? "100%" : "57%" }}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
      <style>{`
.fg-loopstatus {
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  & *, & *::before, & *::after{box-sizing:border-box}
  & .scene{position:absolute;inset:0;overflow:auto;scrollbar-width:thin;display:grid;place-items:center;font:500 min(3.1cqw,4.6cqh,24px)/1.32 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.02em}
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

& .scene{background:radial-gradient(ellipse at bottom right,#7082c8,transparent 52%),linear-gradient(118deg,#e1ede8,#b2d0d3);color:white}
& .timer{width:15em;background:#101314;padding:.72em 1.1em;border-radius:2.9em;box-shadow:0 1em 2em #22314144,inset 0 1px 2px #ffffff52;transition:width calc(.5s / var(--fg-rate,1)) cubic-bezier(.28,1.4,.42,1)}
& .timer[data-full=true]{width:21em;padding:1.55em 1.7em}
& .timer button{font-variant-numeric:tabular-nums;font-size:1.08em}
& .play{width:2.8em;height:2.8em;border-radius:50%;background:var(--fg-accent,#b1ffc9);color:#10241d}
& strong{font-size:4.8em;letter-spacing:-.085em;font-weight:520;font-variant-numeric:tabular-nums}
& .bars{height:2.2em;display:flex;align-items:end;gap:.15em}
& i{width:100%;background:var(--fg-accent,#b1ffc9);border-radius:.25em}

}
@media(prefers-reduced-motion:reduce){.fg-loopstatus *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
