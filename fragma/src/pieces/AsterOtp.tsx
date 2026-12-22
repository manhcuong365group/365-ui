import { useDemoCode } from "../fx/DemoCode"
import { Sparkles, Play, RefreshCw, RotateCcw, Check } from "lucide-react"

export default function AsterOtp({ speed = 1 }: { speed?: number } = {}) {
  const { expected, value, cells, status, done, playing, state, reset, play } = useDemoCode(
    ["950362", "218074"],
    true,
    speed,
  )
  return (
    <div className="fg-asterotp">
      <div className="scene">
        <div className="fg-code-entry" data-phase={state}>
          <div className="stars" aria-hidden="true">
            {Array.from({ length: 82 }, (_, i) => (
              <i
                key={i}
                style={{
                  top: ((i * 47.32) % 100) + "%",
                  left: ((i * i * 1.17 + i * 6.25) % 100) + "%",
                  opacity: ((i % 6) + 2) / 9,
                }}
              />
            ))}
          </div>
          <div className="unit">
            <div className="orbit11" aria-hidden="true">
              <svg viewBox="0 0 300 84">
                <ellipse cx="150" cy="73" rx="148" ry="68" fill="none" stroke="#c6d6ff33" />
                <path
                  d="M2 73Q150 -17 298 73"
                  fill="none"
                  stroke="#8683d355"
                  strokeDasharray="3 5"
                />
                <polyline
                  points="29,64 79,35 121,54 166,17 212,52 270,33"
                  fill="none"
                  stroke="currentColor"
                  pathLength="6"
                  strokeDasharray="6"
                  strokeDashoffset={6 - Math.max(0, (value.length - 1) * 1.2)}
                />
                {[
                  [29, 64],
                  [79, 35],
                  [121, 54],
                  [166, 17],
                  [212, 52],
                  [270, 33],
                ].map(([cx, cy], i) => (
                  <g
                    key={i}
                    transform={"translate(" + cx + " " + cy + ")"}
                    opacity={value.length > i ? 1 : 0.46}
                  >
                    <circle r={value.length > i ? 5 : 2} fill="white" />
                    <path d="M-8 0H8 M0 -8V8" stroke="white" />
                  </g>
                ))}
              </svg>
            </div>
            <div className="tiny skyTitle">
              <Sparkles /> ASTER　/　LOCAL ID
            </div>
            <div className="skyHead">{done ? "Aligned" : "Link the stars"}</div>
            <div className="stage11">
              {cells}
              <div className="reward" aria-hidden="true">
                <svg viewBox="0 0 260 80">
                  <path
                    pathLength="1"
                    d="M130 6 L160 24 L160 56 L130 74 L100 56 L100 24 Z M100 24 L160 56 M100 56 L160 24 M130 6 V74"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth=".9"
                  />
                  {[
                    [130, 6],
                    [160, 24],
                    [160, 56],
                    [130, 74],
                    [100, 56],
                    [100, 24],
                  ].map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="3.8" fill="white" />
                  ))}
                </svg>
                <Check />
              </div>
            </div>
            <div className="spread info11">
              <span className="ticket11">
                Demo <b>{expected}</b>
              </span>
              {status}
            </div>
            <div className="actions11">
              {done ? (
                <button type="button" className="go11" onClick={() => reset()}>
                  <RotateCcw />
                  Restart
                </button>
              ) : (
                <>
                  <button type="button" className="go11" onClick={playing ? () => reset() : play}>
                    {playing ? (
                      <>
                        <RotateCcw />
                        Cancel
                      </>
                    ) : (
                      <>
                        <Play fill="currentColor" />
                        Play demo
                      </>
                    )}
                  </button>

                  <button
                    className="resend11"
                    type="button"
                    onClick={() => reset(true)}
                    aria-label="Resend code"
                  >
                    <RefreshCw />
                    Resend
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <style>{`
.fg-asterotp {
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

& .fg-code-entry{position:absolute;inset:0;isolation:isolate;display:grid;place-items:center;overflow:hidden}
& .unit{position:relative;width:26em;z-index:1}
& .stage11{position:relative;isolation:isolate;margin:1.45em 0 1em}
& .info11{font-size:.91em;gap:.2em}
& .ticket11 b{letter-spacing:.13em;font:700 1.08em monospace;margin-left:.4em}
& .actions11{display:flex;gap:.64em;margin-top:1.36em;align-items:center}
& .actions11 button{border-radius:2em;min-height:3.1em;font-size:.93em;font-weight:630;padding:0 1.18em}
& .actions11 .go11{flex:1}
& .actions11 svg.lucide{width:1.12em;height:1.12em}
& .actions11 .resend11{border:1px solid #8888a15c}
& .stage11 .cell b{font-size:2.12em;font-weight:590}
& [data-phase=error] [role=status]{font-weight:720;text-decoration:underline;text-decoration-color:#ed5a6f;text-underline-offset:.3em}
& [data-phase=success] .cell{opacity:0}
& .reward{position:absolute;inset:0;display:grid;place-items:center;opacity:0;pointer-events:none}
& [data-phase=success] .reward{opacity:1}
& .scene{background:radial-gradient(ellipse at 48% 135%,#7551cb 0%,#28245e 45%,#100e29 72%,#050715);color:#fbfaff;--lit:var(--fg-accent,#bbadff);--focus:#efcfff}
& .stars{position:absolute;inset:0}
& .stars i{position:absolute;width:.11em;height:.11em;border-radius:50%;background:white;box-shadow:0 0 .42em #e7defc}
& .stars i:nth-child(8n){height:.21em;width:.21em;box-shadow:0 0 .65em #fff}
& .unit{width:25.6em;text-align:center}
& .orbit11{height:4.1em;margin-top:-1.2em;overflow:hidden}
& .orbit11 svg{height:5.9em;width:100%;color:var(--lit);filter:drop-shadow(0 0 .35em #ada2ff)}
& polyline,& .orbit11 circle{transition:all calc(.38s / var(--fg-rate,1))}
& .skyTitle{display:flex;justify-content:center;align-items:center;gap:.5em;color:#d1c5ff;margin-top:.5em}
& .skyHead{font:italic 2.87em/1.07 Georgia;letter-spacing:-.068em;margin-top:.12em}
& .stage11{margin:1em 0 1.1em}
& .stage11 .codeRow{height:3.85em}
& .cell{border-radius:50%;color:#eae3ff;box-shadow:inset 0 0 1em #b8adff38;border:.09em solid #cbbeff66}
& .cell[data-filled=true]{background:#7462ec55;box-shadow:0 0 1.25em #9f73ff77,inset 0 0 1em #cabaff91;border-color:#dfdaff}
& .cell b{font-family:Georgia;animation:fgStarIn calc(.55s / var(--fg-rate,1)) ease-out}
& .reward>svg:first-child{position:absolute;width:18.5em;height:6em;color:var(--lit);filter:drop-shadow(0 0 .4em #a299ff)}
& .reward svg.lucide{width:2.6em;height:2.6em;padding:.41em;color:#292450;background:white;box-shadow:0 0 1.6em #fff;border-radius:50%}
& [data-phase=success] .reward{animation:fgFormStar calc(.97s / var(--fg-rate,1)) ease-out both}
& [data-phase=success] .reward path{animation:fgStarPath calc(1.4s / var(--fg-rate,1)) ease both}
& [data-phase=success] .cell{animation:fgGatherStars calc(.62s / var(--fg-rate,1)) both}
& .go11{background:#f4eeff;color:#332269}
& .resend11{background:#5e50a24a}
& .actions11{margin-top:1em}

}
@media(prefers-reduced-motion:reduce){.fg-asterotp *{animation:none!important;transition:none!important}}
@keyframes fgStarIn{from{transform:translateY(-.5em) scale(1.45);opacity:0;text-shadow:0 0 .6em white}}
@keyframes fgStarPath{from{stroke-dasharray:1;stroke-dashoffset:1}to{stroke-dasharray:1;stroke-dashoffset:0}}
@keyframes fgFormStar{0%,38%{opacity:0;transform:scale(.16) rotate(-48deg)}82%{opacity:1;transform:scale(1.1)}}
@keyframes fgGatherStars{from{opacity:1}to{opacity:0;transform:translateX(calc(var(--offset) * (100% + .5em))) rotate(100deg) scale(.12)}}
@container (max-aspect-ratio: 1/1){.fg-asterotp .scene{font-size:min(3.54cqw,4.4cqh,26px)}}`}</style>
    </div>
  )
}
