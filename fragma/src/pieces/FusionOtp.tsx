import { useDemoCode } from "../fx/DemoCode"
import { Layers, Play, RefreshCw, RotateCcw, Check } from "lucide-react"

export default function FusionOtp({ speed = 1 }: { speed?: number } = {}) {
  const { expected, value, cells, status, done, playing, state, reset, play } = useDemoCode(
    ["482615", "731209"],
    true,
    speed,
  )
  return (
    <div className="fg-fusionotp">
      <div className="scene">
        <div className="fg-code-entry" data-phase={state}>
          <div className="halo11" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="unit">
            <div className="spread">
              <b className="row">
                <Layers />
                Forma ID
              </b>
              <span className="tiny">0{value.length}　/　06</span>
            </div>
            <div className="headline">{done ? "You’re in." : "Enter your code"}</div>
            <div className="stage11">
              {cells}
              <div className="reward" aria-hidden="true">
                <div className="wave" />
                <Check />
                {Array.from({ length: 16 }, (_, i) => (
                  <i key={i} style={{ rotate: i * 22.5 + "deg" }} />
                ))}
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
.fg-fusionotp {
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
& .scene{background:radial-gradient(ellipse at 80% 20%,#074257,#091327 60%,#130e38);color:#edffff;--gem:var(--fg-accent,#86ffe2);--focus:var(--gem)}
& .halo11{position:absolute;inset:0;filter:blur(.56em);transform:rotate(-29deg) scale(1.6)}
& .halo11 i{position:absolute;inset:15% 0;border-radius:50%;box-shadow:0 -1.2em 2em #29ede0,inset 0 .45em .8em #ebffff,inset 0 2.5em 3.5em #098bc6;transition:transform 1s}
& .halo11 i:nth-child(2){transform:rotate(50deg);box-shadow:0 1em 2em #7381ff,inset 0 -.9em 1em #3935bc}
& .halo11 i:last-child{transform:translateY(51%)}
& [data-phase=success] .halo11 i{transform:rotate(35deg) scale(.84)}
& .unit{width:27em;background:linear-gradient(132deg,#1b6575a8,#0e1428bc 62%,#162350ae);backdrop-filter:blur(var(--fg-frost,16px));border:1px solid #c7faff63;border-radius:2em;padding:1.64em 1.72em;box-shadow:inset 0 1px 2px #efffff7d,0 1em 3em #0810338f}
& .headline{font-weight:580;letter-spacing:-.064em;font-size:2.2em;line-height:1.14;margin-top:.61em}
& .tiny,& .ticket11 b{color:var(--gem)}
& .cell{background:linear-gradient(156deg,#ffffff23,#bbfffd09 44%,#759eff25);border-radius:1.07em;border:1px solid #c9faff55;box-shadow:inset 0 2px 3px #e5ffff47,inset 0 -3px 4px #788fff44,0 .4em .9em #02133c4a;transition:box-shadow .24s}
& .cell[data-filled=true]{box-shadow:inset 0 2px 3px #d1fffd87,inset 0 -3px 12px #0ff8,0 0 1em #59fbee4f;color:white;text-shadow:0 0 .48em var(--gem)}
& .cell b{animation:fgFloatDigit calc(.5s / var(--fg-rate,1)) cubic-bezier(.23,1.67,.43,1)}
& .go11{background:var(--gem);color:#002733}
& [data-phase=success] .cell{animation:fgFuse calc(.79s / var(--fg-rate,1)) cubic-bezier(.6,.01,.18,1) both}
& .reward svg.lucide{width:4.25em;height:4.25em;border-radius:50%;background:var(--gem);color:#043642;padding:.72em;box-shadow:0 0 2em #3cfee6cc}
& .reward i,& .wave{position:absolute}
& .wave{width:4em;height:4em;border:1px solid var(--gem);border-radius:50%;opacity:0}
& .reward i{width:.18em;height:.87em;border-radius:1em;background:#b2fff7;opacity:0}
& [data-phase=success] .reward svg{animation:fgPopSeal calc(.63s / var(--fg-rate,1)) calc(.46s / var(--fg-rate,1)) cubic-bezier(.16,1.52,.36,1) both}
& [data-phase=success] .reward i{animation:fgSpark calc(.75s / var(--fg-rate,1)) calc(.53s / var(--fg-rate,1)) ease-out}
& [data-phase=success] .wave{animation:fgRing calc(.83s / var(--fg-rate,1)) calc(.5s / var(--fg-rate,1)) ease-out}

}
@media(prefers-reduced-motion:reduce){.fg-fusionotp *{animation:none!important;transition:none!important}}
@keyframes fgFloatDigit{from{transform:translateY(.53em) scale(.56);opacity:0;filter:blur(5px)}}
@keyframes fgFuse{0%,18%{transform:none;opacity:1}65%{transform:translateX(calc(var(--offset) * (100% + .5em))) scale(1.03);opacity:1;border-radius:50%;background:#77ffdf;color:transparent}100%{transform:translateX(calc(var(--offset) * (100% + .5em))) scale(.5);opacity:0}}
@keyframes fgPopSeal{from{transform:scale(.04) rotate(-35deg);opacity:0}}
@keyframes fgRing{from{transform:scale(.62);opacity:1}to{transform:scale(2.6);opacity:0}}
@keyframes fgSpark{from{transform:translateY(-2em);opacity:1}to{transform:translateY(-5.7em) scale(.1);opacity:0}}
@container (max-aspect-ratio: 1/1){.fg-fusionotp .scene{font-size:min(3.54cqw,4.4cqh,26px)}}`}</style>
    </div>
  )
}
