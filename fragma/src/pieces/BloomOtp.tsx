import { useDemoCode } from "../fx/DemoCode"
import { Sprout, Play, RefreshCw, RotateCcw, Check } from "lucide-react"

export default function BloomOtp({ speed = 1 }: { speed?: number } = {}) {
  const { expected, cells, status, done, playing, state, reset, play } = useDemoCode(
    ["609142", "380264"],
    true,
    speed,
  )
  return (
    <div className="fg-bloomotp">
      <div className="scene">
        <div className="fg-code-entry" data-phase={state}>
          <div className="meadow" aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => (
              <i key={i} style={{ rotate: i * 40 + "deg" }} />
            ))}
          </div>
          <div className="unit">
            <div className="row">
              <Sprout /> Botanica
            </div>
            <div className="bloomHead">{done ? "In bloom" : "A little code"}</div>
            <div className="stage11">
              {cells}
              <div className="reward" aria-hidden="true">
                {Array.from({ length: 6 }, (_, i) => (
                  <i key={i} style={{ rotate: i * 60 + "deg" }} />
                ))}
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
.fg-bloomotp {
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
& .scene{background:radial-gradient(circle at 65% 40%,#fcf3c6,#e7efa2 73%,#bfd577);color:#24402c;--leaf:var(--fg-accent,#25533e);--focus:#233e2b}
& .meadow{position:absolute;inset:0;display:grid;place-items:center;transform:rotate(-8deg);transition:transform calc(1.1s / var(--fg-rate,1))}
& .meadow i{position:absolute;transform-origin:0% 50%;left:50%;width:23em;height:9em;border-radius:0 100% 0 100%;background:repeating-radial-gradient(at 2% 100%,#326146 0 1em,#579252 1.1em 1.3em)}
& .meadow i:nth-child(odd){background:#81b052}
& [data-phase=success] .meadow{transform:rotate(32deg)}
& .unit{text-align:center;border-radius:1.6em 4.5em 1.6em 4.5em;padding:1.5em 1.8em 1.75em;background:#fffbee;box-shadow:0 .9em 2.6em #24421e59}
& .row{justify-content:center;font-weight:700}
& .bloomHead{font:italic 2.6em/1 Georgia;letter-spacing:-.064em;margin-top:.26em}
& .stage11{margin:1.35em 0}
& .stage11 .codeRow{height:3.8em}
& .cell{border-radius:1.45em 1.45em .62em .62em;border:1px solid #b2be93;background:#eff1d6;transform-origin:center bottom;transition:background .26s,border-radius .4s}
& .cell[data-filled=true]{background:#ffb795;border-radius:1.7em 1.7em .4em 1.7em;border-color:#e99475}
& .cell:nth-child(even)[data-filled=true]{background:#ffda75;border-radius:1.7em 1.7em 1.7em .4em;border-color:#f4bf59}
& .cell b{animation:fgSproutDigit calc(.44s / var(--fg-rate,1)) ease-out}
& [data-phase=success] .cell{animation:fgSeedDrop calc(.6s / var(--fg-rate,1)) both}
& .reward i{position:absolute;background:#ff9873;width:2.65em;height:3.13em;border-radius:55% 55% 48% 48%;bottom:50%;transform-origin:50% 100%}
& .reward i:nth-child(even){background:#ffbc59}
& .reward svg.lucide{position:relative;width:2.65em;height:2.65em;background:var(--leaf);color:white;padding:.42em;border-radius:50%}
& [data-phase=success] .reward{animation:fgBloomOpen calc(1s / var(--fg-rate,1)) both}
& .go11{background:var(--leaf);color:white}
& .actions11{margin-top:.97em}

}
@media(prefers-reduced-motion:reduce){.fg-bloomotp *{animation:none!important;transition:none!important}}
@keyframes fgSproutDigit{0%{transform:translateY(.45em) scale(.5);opacity:0}60%{transform:translateY(-.18em) rotate(-9deg) scale(1.15)}}
@keyframes fgSeedDrop{0%,20%{opacity:1}100%{opacity:0;transform:translateX(calc(var(--offset) * (100% + .5em))) scale(.05) rotate(65deg)}}
@keyframes fgBloomOpen{0%,42%{opacity:0;transform:scale(0) rotate(-140deg)}83%{transform:scale(1.12) rotate(9deg);opacity:1}}
@container (max-aspect-ratio: 1/1){.fg-bloomotp .scene{font-size:min(3.54cqw,4.4cqh,26px)}}`}</style>
    </div>
  )
}
