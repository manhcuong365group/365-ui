import { useState, useEffect } from "react"
import { Send, Undo2, MailCheck, PenLine } from "lucide-react"

export default function AirfoldMail({ speed = 1 }: { speed?: number } = {}) {
  const [text, edit] = useState("The sea is a different blue today.")
  const [phase, go] = useState("write")
  const ready = phase === "write"
  const sent = phase === "sent"
  useEffect(() => {
    if (phase !== "flight") return
    const timer = setTimeout(() => go("sent"), 2400 / speed)
    return () => clearTimeout(timer)
  }, [phase, speed])
  return (
    <div className="fg-airfoldmail">
      <div className="scene">
        <div className="airfield11" data-phase={phase}>
          <div className="spread">
            <b className="row">
              <Send /> Airfold
            </b>
            <span className="tiny">Local preview</span>
          </div>
          <div className="post">
            <div className="sheet">
              <div className="spread">
                <b>To · mai@example.com</b>
                <div className="stamp">✹</div>
              </div>
              <textarea
                aria-label="Postcard message"
                placeholder="Write a note…"
                maxLength={76}
                disabled={!ready}
                value={text}
                onChange={(e) => edit(e.target.value)}
              />
            </div>
            <svg viewBox="0 0 200 110" aria-hidden="true">
              <path d="M2 36L196 2 69 70Z" fill="white" />
              <path d="M69 70L196 2 74 108Z" fill="#3066b0" />
              <path d="M74 108L95 75 196 2Z" fill="#9db5df" />
              <path d="M86 69L196 2 148 102Z" fill="#fff6dc" />
            </svg>
          </div>
          <div className="delivery" role="status">
            {sent ? (
              <>
                <MailCheck />
                Postcard delivered
              </>
            ) : ready ? (
              ""
            ) : (
              "In flight…"
            )}
          </div>
          <button disabled={ready && !text.trim()} onClick={() => go(ready ? "flight" : "write")}>
            {ready ? (
              <>
                <Send />
                Send preview
              </>
            ) : sent ? (
              <>
                <PenLine />
                Edit again
              </>
            ) : (
              <>
                <Undo2 />
                Undo
              </>
            )}
          </button>
        </div>
      </div>
      <style>{`
.fg-airfoldmail {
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

background:linear-gradient(#3985d1,#8ecdfa 68%,#ffe0b9);color:white;
& .scene{overflow:hidden}
& .scene::before,& .scene::after{content:"";position:absolute;width:11em;height:8em;border-radius:50%;background:#ffffff80;left:-6em;bottom:-2em;box-shadow:5em 3em 0 #fff9,10em 6em white}
& .scene::after{left:auto;right:-7em;bottom:1em;transform:scaleX(-1)}
& .airfield11{width:22em;position:relative;z-index:1;text-align:center}
& .post{height:11em;margin:1.3em auto;display:grid;place-items:center;perspective:30em}
& .sheet{width:100%;height:100%;border-radius:.6em;padding:1em 1.4em;position:relative;color:#254268;text-align:left;background:linear-gradient(#fffaf0 0 0) padding-box,repeating-linear-gradient(-45deg,#ff6652 0 .8em,#fff .8em 1.6em,#4677d8 1.6em 2.4em,#fff 2.4em 3.2em) border-box;border:.36em solid transparent;box-shadow:0 .6em 1em #12519c3d;transform:rotate(-3deg)}
& .sheet b{font-size:.9em}
& .stamp{background:#ff644a;color:white;display:grid;place-items:center;font-size:1.75em;width:1.35em;height:1.35em;outline:1px dashed #e86142;outline-offset:.1em;transform:rotate(9deg)}
& textarea{width:100%;height:4.6em;font:italic 1.18em/1.5 Georgia,serif;margin-top:.46em;resize:none;background:repeating-linear-gradient(transparent 0 calc(1.5em - 1px),#22478536 calc(1.5em - 1px) 1.5em)}
& button{background:#123263;padding:.87em 1.7em;border-radius:5em}
& .post svg{position:absolute;width:12em;opacity:0;filter:drop-shadow(0 1em .7em #0c428a66)}
& [data-phase=flight] .sheet{animation:fgAirFold calc(.65s / var(--fg-rate,1)) forwards}
& [data-phase=flight] svg:not(.lucide){animation:fgAirSend calc(1.65s / var(--fg-rate,1)) calc(.43s / var(--fg-rate,1)) both}
& [data-phase=sent] .sheet{visibility:hidden}
& .delivery{position:absolute;inset:22% 0 30%;display:grid;align-content:center;justify-items:center;gap:.5em;pointer-events:none;color:#123263;font-weight:700;font-size:1.3em}
& .delivery svg{width:3em;height:3em}
& [data-phase=flight] .delivery{opacity:0}
@media(prefers-reduced-motion:reduce){& [data-phase=flight] .sheet{visibility:hidden}& [data-phase=flight] .delivery{opacity:1}}

}
@media(prefers-reduced-motion:reduce){.fg-airfoldmail *{animation:none!important;transition:none!important}}
@keyframes fgAirFold{0%{clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}70%{opacity:1}100%{opacity:0;clip-path:polygon(15% 40%,100% 0,70% 100%,38% 65%);transform:rotateX(59deg) scale(.55)}}
@keyframes fgAirSend{0%{transform:scale(.6) rotate(28deg);opacity:0}20%{transform:translate(-2em,1em) rotate(18deg);opacity:1}52%{transform:translate(-3em,1.6em) rotate(5deg);opacity:1}95%,100%{transform:translate(25em,-13em) rotate(-20deg);opacity:1}}`}</style>
    </div>
  )
}
