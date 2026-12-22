import { useDemoCode } from "../fx/DemoCode"
import { ShieldCheck, Play, RefreshCw, RotateCcw, Check } from "lucide-react"

export default function CipherOtp({ speed = 1 }: { speed?: number } = {}) {
  const { expected, cells, status, done, playing, state, reset, play, check } = useDemoCode(
    ["482615", "731209"],
    false,
    speed,
  )
  return (
    <div className="fg-cipherotp">
      <div className="scene">
        <div className="fg-code-entry" data-phase={state}>
          <div className="unit">
            <div className="spread">
              <b className="row">
                <ShieldCheck />
                Relay ID
              </b>
              <span className="tiny">Local demo</span>
            </div>
            <div className="cipherHead">{done ? "You’re verified" : "Verify it’s you"}</div>
            <div className="stage11">
              {cells}
              <div className="reward" aria-hidden="true">
                <Check />
                Verified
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
                  <button className="verify11" type="button" disabled={playing} onClick={check}>
                    Verify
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
.fg-cipherotp {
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
& .scene{background:radial-gradient(#739fff55 1px,transparent 1px) 0 0/.9em .9em,#081634;color:#182951;--ink:var(--fg-accent,#2353ff);--focus:var(--ink)}
& .unit{padding:1.66em;border-radius:1.23em;border-top:.32em solid #7794ff;background:#f4f7ff;box-shadow:0 .6em 1.16em #0003}
& .cipherHead{font-size:2.14em;font-weight:650;letter-spacing:-.058em;margin-top:.5em}
& .tiny,.ticket11 b{color:var(--ink)}
& .stage11{margin:1em 0}
& .stage11 .codeRow{height:3.75em}
& .cell{border:1px solid #b6c8db;background:white;border-radius:.7em}
& .cell b{animation:fgCipherDigit calc(.42s / var(--fg-rate,1))}
& .cell[data-filled=true]{border-color:var(--ink);color:var(--ink)}
& .actions11 button{font-size:.87em;padding:.8em;border-radius:.75em}
& .verify11{background:var(--ink);color:white}
& .go11{background:#dae6ff;color:#2142b4}
& [data-phase=success] .cell{animation:fgCodeSweep calc(.52s / var(--fg-rate,1)) calc(var(--i) * .073s / var(--fg-rate,1)) both}
& .reward{display:flex;align-items:center;justify-content:center;gap:.65em;font-size:1.2em;font-weight:640;background:var(--ink);color:white;border-radius:.65em}
& [data-phase=success] .reward{animation:fgCompleteCode calc(.82s / var(--fg-rate,1)) both}

}
@media(prefers-reduced-motion:reduce){.fg-cipherotp *{animation:none!important;transition:none!important}}
@keyframes fgCipherDigit{from{opacity:.2;transform:translateY(.36em)}62%{transform:translateY(-.14em)}}
@keyframes fgCodeSweep{0%{opacity:1}45%{background:#9bb3ff;transform:translateY(-.5em);opacity:1}100%{transform:scale(.5);opacity:0}}
@keyframes fgCompleteCode{0%,48%{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
@container (max-aspect-ratio: 1/1){.fg-cipherotp .scene{font-size:min(3.54cqw,4.4cqh,26px)}}`}</style>
    </div>
  )
}
