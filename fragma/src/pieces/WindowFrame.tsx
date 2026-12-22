import { useState } from "react"
import { Minus, Square, X, Copy, PanelBottom, RefreshCw } from "lucide-react"

export default function WindowFrame({
  onWindowAction,
}: { onWindowAction?: (mode: string) => void } = {}) {
  const [mode, set] = useState("normal")
  const [mac, change] = useState(true)
  const [status, show] = useState(true)
  function action(next: string) {
    set(next)
    onWindowAction?.(next)
  }
  return (
    <div className="fg-windowframe">
      {mode === "closed" || mode === "min" ? (
        <button className="restore" onClick={() => action("normal")}>
          <RefreshCw size={15} />
          {mode === "min" ? "Restore" : "Reopen"}
        </button>
      ) : (
        <section data-full={mode === "full"} data-mac={mac}>
          <header>
            <span>
              <button aria-label="Close window" onClick={() => action("closed")}>
                <X />
              </button>
              <button aria-label="Minimize" onClick={() => action("min")}>
                <Minus />
              </button>
              <button
                aria-label="Maximize or restore"
                onClick={() => action(mode === "full" ? "normal" : "full")}
              >
                {mode === "full" ? <Copy /> : <Square />}
              </button>
            </span>
            Canvas
          </header>
          <div>
            <strong>Studio</strong>
            <button onClick={() => change(!mac)}>Switch to {mac ? "Windows" : "macOS"}</button>
          </div>
          <footer>
            <button aria-label="Toggle status" aria-pressed={status} onClick={() => show(!status)}>
              <PanelBottom size={13} />
            </button>
            {status && "Ready · 100%"}
          </footer>
        </section>
      )}
      <style>{`
.fg-windowframe {
  position:relative; width:100%; height:100%; min-height:180px; overflow:hidden; container-type:inline-size;
  font:500 14px/1.45 Inter,system-ui,sans-serif;
  &, & * {box-sizing:border-box}
  & button, & input {color:inherit; font:inherit; border:none; background:none; padding:0}
  & button {cursor:pointer; display:flex; align-items:center; justify-content:center; gap:7px}
  & button:focus-visible {outline:2px solid currentColor;outline-offset:-3px}
  & svg {flex:none}
  display:grid;place-items:center;background:linear-gradient(150deg,#361348,#f07868 58%,#ffca8e);color:white;
  & section {width:81%;height:77%;border-radius:12px;display:grid;grid-template-rows:32px 1fr 24px;background:#20192add;border:1px solid #ffffff4d;overflow:hidden;box-shadow:0 18px 34px #27091d66;transition:width calc(.3s / var(--fg-rate,1)),height calc(.3s / var(--fg-rate,1))}
  & [data-full=true]{width:100%;height:100%;border-radius:0}
  & header,& footer {display:flex;align-items:center;justify-content:center;font-size:11px;background:#191421ae;position:relative}
  & header span{position:absolute;left:10px;display:flex;gap:6px}
  & header button{background:var(--fg-accent,#ff635d);width:13px;height:13px;border-radius:50%}
  & header svg{width:10px;height:10px;opacity:0}
  & header span:hover svg, & header button:focus-visible svg {opacity:1}
  & header button:nth-child(2){background:#fcbc40}
  & header button:nth-child(3){background:#39cc65}
  & [data-mac=false] span {left:auto;right:0;flex-direction:row-reverse;gap:0}
  & [data-mac=false] header button {background:none;width:26px;height:30px;border-radius:0}
  & [data-mac=false] header button:hover {background:#fff3}
  & [data-mac=false] header svg{opacity:1}
  & section>div{display:grid;place-items:center;align-content:center;gap:6px}
  & strong{font:italic clamp(26px,11cqw,62px) Georgia;letter-spacing:-.05em}
  & section>div button,& .restore {background:#25192e8a;border:1px solid #ffffff42;border-radius:100px;padding:6px 11px;font-size:11px}
  & footer {justify-content:flex-start;gap:5px;font-size:10px}
  & footer button{width:30px;height:23px}
}
@media(prefers-reduced-motion:reduce){.fg-windowframe *{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
