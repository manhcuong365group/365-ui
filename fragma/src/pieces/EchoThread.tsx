import { useState, useRef } from "react"
import { Plus, ArrowUp, X } from "lucide-react"
import { Optic } from "../fx/Optic"

export default function EchoThread({
  bend,
  onSend,
}: { bend?: number; onSend?: (text: string) => void } = {}) {
  const [value, edit] = useState("Meet at six?")
  const [open, show] = useState(false)
  const [messages, send] = useState(["See you at the beach!"])
  const input = useRef<HTMLInputElement>(null)

  return (
    <div className="fg-echothread">
      <section>
        <div aria-live="polite">
          {messages.slice(-2).map((m, i) => (
            <p key={messages.length + "-" + i}>{m}</p>
          ))}
        </div>
        {open && (
          <aside>
            <Optic power={bend} tint="#ffffffa0" />
            {["🌊", "🤍", "🍊", "☀️", "✨"].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  edit(value + s)
                  show(false)
                  input.current?.focus()
                }}
              >
                {s}
              </button>
            ))}
          </aside>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (!value.trim()) return
            send([...messages.slice(-1), value.trim()])
            onSend?.(value.trim())
            edit("")
            show(false)
          }}
        >
          <button
            type="button"
            aria-label="Show reactions"
            aria-expanded={open}
            onClick={() => show(!open)}
          >
            <Optic power={bend} tint="#ffffff8c" />
            {open ? <X size={23} /> : <Plus size={25} />}
          </button>
          <label>
            <Optic power={bend} tint="#ffffffb0" blur={6} />
            <input
              ref={input}
              aria-label="Chat message"
              value={value}
              placeholder="Message"
              onChange={(e) => edit(e.target.value)}
            />
            <button type="submit" disabled={!value.trim()} aria-label="Send locally">
              <ArrowUp size={21} strokeWidth={2.8} />
            </button>
          </label>
        </form>
      </section>
      <style>{`
.fg-echothread{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

color:#181c29;background:radial-gradient(ellipse 65% 100% at 0% 0%,#ffcbb2 22%,transparent 80%),radial-gradient(ellipse at 89% 65%,#bc96ff,transparent 70%),linear-gradient(32deg,#7fb2ff,#f6c1d0 67%,#fffadb);
& section{width:min(84cqw,465px);display:grid;gap:16px}
& form{display:flex;gap:8px}
& label,& form>button,& aside{position:relative;isolation:isolate;display:flex;align-items:center;height:50px;border-radius:32px}
& form>button{flex:none;width:50px}
& label{flex:1;padding:0 7px 0 16px;gap:6px}
& input{flex:1;width:0;font-size:15px}
& label button{background:var(--fg-accent,#0077fb);width:36px;height:36px;border-radius:24px;color:white}
& button:disabled{opacity:.25}
& p{color:white;font:inherit;margin:4px 0;max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;width:fit-content;background:#2027389c;padding:9px 15px;border-radius:19px 19px 19px 5px;animation:echoSend calc(.32s / var(--fg-rate,1)) ease-out}
& p+p{margin-left:auto;background:#0077fb;border-radius:19px 19px 5px 19px}
& aside{margin-bottom:-5px;width:fit-content;padding:0 6px;animation:echoSend .3s ease-out}
& aside button{font-size:22px;width:41px;height:42px}
& section:has(aside) div{display:none}

}
@keyframes echoSend{from{scale:.8;translate:0 8px;opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-echothread *,.fg-echothread *::before,.fg-echothread *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
