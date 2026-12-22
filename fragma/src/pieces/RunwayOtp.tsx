import { useDemoCode } from "../fx/DemoCode"
import { Plane, ScanLine, Play, RefreshCw, RotateCcw, Check } from "lucide-react"

export default function RunwayOtp({ speed = 1 }: { speed?: number } = {}) {
  const { expected, cells, status, done, playing, state, reset, play } = useDemoCode(
    ["031748", "624901"],
    true,
    speed,
  )
  return (
    <div className="fg-runwayotp">
      <div className="scene">
        <div className="fg-code-entry" data-phase={state}>
          <div className="stripes" aria-hidden="true" />
          <div className="unit">
            <div className="spread">
              <b className="row">
                <Plane />
                Terminal 06
              </b>
              <span className="tiny">FG 407　·　Gate B</span>
            </div>
            <div className="boarding">
              <ScanLine />
              {done ? "Cleared for takeoff" : "Boarding code"}
            </div>
            <div className="stage11">
              {cells}
              <div className="reward" aria-hidden="true">
                {"LIFTED".split("").map((v, i) => (
                  <b
                    key={i}
                    style={{
                      animationDelay: "calc(" + (0.14 + i * 0.098) + "s / var(--fg-rate,1))",
                    }}
                  >
                    {v}
                  </b>
                ))}
              </div>
              <div className="runway">
                <Plane />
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
.fg-runwayotp {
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
& .scene{background:repeating-linear-gradient(118deg,#fcb031 0 1.05em,#febc42 1.05em 1.18em);color:#f9f6e7;--amber:var(--fg-accent,#ffba40);--focus:var(--amber)}
& .unit{width:27.4em;padding:1.12em 1.52em 1.08em;border-radius:.9em;background:#202225;box-shadow:0 .29em #0e1013,0 .95em 1.72em #532f0b55,inset 0 1px 1px #ffffff63}
& .unit>.spread:first-child{padding-bottom:.97em;border-bottom:1px dashed #ffffff42}
& .tiny,& .ticket11 b{color:var(--amber)}
& .row svg{transform:rotate(45deg);color:var(--amber)}
& .boarding{display:flex;align-items:center;gap:.5em;font-size:1.63em;font-weight:670;letter-spacing:-.045em;margin-top:.68em}
& .stage11{margin:.8em 0 1.42em}
& .cell,& .reward b{background:linear-gradient(#434548 0%,#303133 49%,#191b1c 51%,#303235);border-radius:.3em;box-shadow:0 .15em .14em #0009,inset 0 1px #ffffff30;perspective:22em}
& .cell:after,& .reward b:after{content:"";position:absolute;inset:50% 0 auto;height:1px;background:#101113;box-shadow:0 1px #ffffff16}
& .cell b{font:bold 2.7em/1 monospace;animation:fgTicket calc(.4s / var(--fg-rate,1)) ease-out}
& .cell i{width:1.23em;height:.2em;border-radius:0}
& .reward{grid-template-columns:repeat(6,1fr);gap:.5em;perspective:32em}
& .reward b{display:grid;place-items:center;position:relative;width:100%;height:100%;font:700 2.18em monospace;background:var(--amber);color:#151717;border-radius:.14em}
& [data-phase=success] .reward b{animation:fgTicket calc(.5s / var(--fg-rate,1)) ease-out both}
& [data-phase=success] .cell{animation:fgDepart calc(.3s / var(--fg-rate,1)) calc(var(--i)*.098s / var(--fg-rate,1)) ease-in both}
& .runway{position:absolute;top:calc(100% + .8em);height:1px;background:repeating-linear-gradient(90deg,#f9e8bb5e 0 .74em,transparent .74em 1.4em);width:100%}
& .runway svg{position:absolute;top:-.69em;color:var(--amber);transform:rotate(45deg);opacity:0}
& [data-phase=success] .runway svg{animation:fgFlyBy calc(1.13s / var(--fg-rate,1)) calc(.24s / var(--fg-rate,1)) ease-in both}
& .actions11 button{border-radius:.45em}
& .go11{background:var(--amber);color:#161818}
& .ticket11{font-family:monospace}

}
@media(prefers-reduced-motion:reduce){.fg-runwayotp *{animation:none!important;transition:none!important}}
@keyframes fgTicket{0%{transform:rotateX(-96deg);opacity:0}65%{transform:rotateX(16deg);opacity:1}100%{transform:rotateX(0);opacity:1}}
@keyframes fgDepart{from{transform:rotateX(0);opacity:1}to{transform:rotateX(94deg);opacity:0}}
@keyframes fgFlyBy{0%{left:0;opacity:0}15%,85%{opacity:1}68%{transform:translateY(0) rotate(45deg)}100%{left:100%;opacity:0;transform:translateY(-5em) rotate(13deg)}}
@container (max-aspect-ratio: 1/1){.fg-runwayotp .scene{font-size:min(3.54cqw,4.4cqh,26px)}}`}</style>
    </div>
  )
}
