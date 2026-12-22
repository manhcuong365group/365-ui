import { useState } from "react"
import { Plus, Minus, Asterisk } from "lucide-react"

export default function PaperFaq() {
  const [open, set] = useState(0)
  const entries = [
    ["What’s in a kit?", "One bound notebook, a brass clip and three sheets of tracing paper."],
    ["Can I choose the cover?", "Choose ink, moss or natural linen when selecting a kit."],
    ["Which pages are available?", "Choose plain, dot grid or narrow ruled pages."],
  ]
  return (
    <div className="fg-paperfaq">
      <div className="scene">
        <div className="faq">
          <div className="spread">
            <strong>Questions</strong>
            <Asterisk />
          </div>
          {entries.map(([q, answer], i) => (
            <div key={q} className="question">
              <button aria-expanded={i === open} onClick={() => set(i === open ? -1 : i)}>
                <small>0{i + 1}</small>
                <b>{q}</b>
                {i === open ? <Minus /> : <Plus />}
              </button>
              <div className="answer" aria-hidden={open !== i}>
                <div>{answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
.fg-paperfaq {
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

& .scene{background:#fff7dc;color:#393419}
& .faq{width:27em}
& strong{font:italic 3.2em Georgia;letter-spacing:-.078em}
& .spread{margin-bottom:1.1em}
& .spread svg{color:var(--fg-accent,#d95023);width:4em;height:4em}
& .question{border-top:1px solid #938768}
& .question button{padding:1.1em 0;width:100%;gap:1em}
& b{margin-right:auto;font-size:1.08em;letter-spacing:-.027em}
& small{font:italic 1em Georgia}
& .answer{display:grid;grid-template-rows:0fr;transition:grid-template-rows calc(.38s / var(--fg-rate,1)),margin .35s;margin-left:1.9em}
& .answer>div{overflow:hidden;font-size:1em;line-height:1.5}
& .answer[aria-hidden=false]{grid-template-rows:1fr;margin-bottom:1.12em}

}
@media(prefers-reduced-motion:reduce){.fg-paperfaq *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
