import { useState, useRef } from "react"
import { Send, Smile } from "lucide-react"

export default function NoteComposer() {
  const [text, type] = useState("See you at six")
  const [msg, send] = useState("On my way!")
  const field = useRef<HTMLInputElement>(null)
  return (
    <div className="fg-notecomposer">
      <div className="scene14">
        <section>
          <div className="tag14">Notes　/　Local demo</div>
          <p key={msg} role="status">
            {msg}
          </p>
          <form
            className="row14"
            onSubmit={(e) => {
              e.preventDefault()
              if (text.trim()) {
                send(text.trim())
                type("")
                field.current?.focus()
              }
            }}
          >
            <button
              type="button"
              aria-label="Add smile"
              onClick={() => {
                type((text + " ☺").slice(0, 56))
                field.current?.focus()
              }}
            >
              <Smile />
            </button>
            <input
              ref={field}
              maxLength={56}
              aria-label="Write a note"
              value={text}
              onChange={(e) => type(e.target.value)}
              placeholder="Write a note"
            />
            <button type="submit" aria-label="Post note" disabled={!text.trim()}>
              <Send />
            </button>
          </form>
        </section>
      </div>
      <style>{`
.fg-notecomposer{
position:relative;width:100%;height:100%;container-type:size;overflow:hidden;isolation:isolate;
& *,& *::before,& *::after{box-sizing:border-box}
& .scene14{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;font:520 min(3.15cqw,4.6cqh,30px)/1.28 "Inter Variable",system-ui,sans-serif;letter-spacing:-.025em;--rate:var(--fg-rate,1)}
& button,& input,& select{font:inherit;letter-spacing:inherit;color:inherit;border:0;background:none;padding:0;min-width:0}
& button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.52em;transition:transform calc(.22s / var(--rate)),background-color calc(.25s / var(--rate))}
& button:hover{filter:brightness(1.08)}
& button:active{transform:scale(.955)}
& :focus-visible{outline:.14em solid #5592ff;outline-offset:.18em}
& svg.lucide{width:1.35em;height:1.35em;flex:none}
& .row14,& .spread14{display:flex;align-items:center;gap:.64em}
& .spread14{justify-content:space-between}
& .tag14{font:650 .77em/1.3 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.09em}
& .headline14{font-size:2.22em;line-height:1.04;letter-spacing:-.06em}

background:linear-gradient(145deg,#bdeae7,#65bdb8);color:#093b3a;
& section{width:26em}
& p{background:#134442;color:white;padding:1em 1.24em;border-radius:1.55em 1.55em .28em 1.55em;margin:2em 0 1.4em auto;width:fit-content;max-width:18em;overflow-wrap:anywhere;animation:fgSend14 calc(.35s / var(--rate))}
& form{padding:.58em;background:#f5fffe;border-radius:4em;box-shadow:0 .7em 1.6em #04444022}
& input{flex:1}
& button{width:3.15em;height:3.15em;border-radius:50%}
& [type=submit]{background:#066862;color:white}
& button:disabled{opacity:.4}
}
@keyframes fgSend14{from{opacity:0;transform:translateY(1em) scale(.8)}}
@media(prefers-reduced-motion:reduce){.fg-notecomposer *,.fg-notecomposer *::before,.fg-notecomposer *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
