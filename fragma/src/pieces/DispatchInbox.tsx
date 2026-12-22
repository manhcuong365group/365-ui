import { useState } from "react"
import { Inbox, Mail, MailOpen, Check, Dot } from "lucide-react"

export default function DispatchInbox() {
  const letters = [
    [
      "Ira Chen",
      "New proofs",
      "Two new covers are ready for your review. Which title do you prefer?",
    ],
    ["Owen Li", "Location", "Meet at the east entrance of the gallery tomorrow at 10."],
    ["Rue Park", "Exhibition", "The opening moved to Friday. See you in the print room!"],
  ]
  const [index, select] = useState(0),
    [newOnly, filter] = useState(false),
    [read, mark] = useState([true, false, false])
  const shown = letters.map((_, i) => i).filter((i) => !newOnly || !read[i]),
    current = shown.includes(index) ? index : shown[0]
  return (
    <div className="fg-dispatchinbox">
      <div className="scene">
        <div className="box">
          <div className="spread">
            <b className="row">
              <Inbox />
              Mailroom
            </b>
            <button aria-pressed={newOnly} onClick={() => filter(!newOnly)}>
              Unread　{read.filter((v) => !v).length}
            </button>
          </div>
          <div className="split">
            <div>
              {shown.map((i) => (
                <button
                  className="item"
                  key={i}
                  onClick={() => select(i)}
                  aria-pressed={current === i}
                >
                  <b>
                    {letters[i][0]} {!read[i] && " •"}
                  </b>
                  <small>{letters[i][1]}</small>
                </button>
              ))}
            </div>
            {current !== undefined ? (
              <div className="mail">
                <small>From　{letters[current][0]}</small>
                <strong className="heading">{letters[current][1]}</strong>
                <span>{letters[current][2]}</span>
                <button
                  className="primary"
                  onClick={() => mark(read.map((v, i) => (current === i ? !v : v)))}
                >
                  {read[current] ? <Mail /> : <MailOpen />}
                  {read[current] ? "Mark unread" : "Mark read"}
                </button>
              </div>
            ) : (
              <button onClick={() => filter(false)}>
                <Check />
                All caught up · Show all
              </button>
            )}
          </div>
        </div>
      </div>
      <style>{`
.fg-dispatchinbox {
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  & *, & *::before, & *::after{box-sizing:border-box}
  & .scene{position:absolute;inset:0;overflow:auto;scrollbar-width:thin;display:grid;place-items:center;font:500 min(3.1cqw,4.45cqh,24px)/1.32 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.02em}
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
& .box{position:relative;width:27.5em;padding:1.45em;border-radius:1.4em;box-shadow:0 1.2em 3em #12153022}
& .stack{display:grid;gap:.8em}
& .heading{font-size:1.85em;letter-spacing:-.06em;font-weight:650;line-height:1.1}
& .field{white-space:nowrap;display:flex;align-items:center;gap:.6em;border-radius:.7em;border:1px solid #88889b55;padding:.65em .85em}
& .field:focus-within{box-shadow:0 0 0 2px #8096ff}
& .field input{flex:1;width:0;outline:none}
& .field button{flex:none}
& textarea{width:100%;outline:none}
& input::placeholder,& textarea::placeholder{color:inherit;opacity:.65}
& .primary{padding:.75em 1em;border-radius:.75em;background:var(--ink);color:var(--paper);font-weight:650}
& small{font-size:.81em}
& [role=status]{font-size:.86em}

& .scene{background:#e7b870;--ink:var(--fg-accent,#a0321c);--paper:#fff3da;color:#311c16}
& .box{width:29.5em;padding:0;background:#fff9eb;border:1.5px solid #34251e;box-shadow:.45em .45em #34251e;border-radius:.5em}
& .spread{border-bottom:1px solid;padding:.85em 1.1em}
& .spread button{padding:.44em .75em;border:1px solid;border-radius:2em;font-size:.84em}
& .split{display:grid;grid-template-columns:37% 1fr;min-height:13.8em}
& .split>div:first-child{border-right:1px solid}
& .item{display:grid;text-align:left;justify-content:start;padding:.85em;width:100%;border-bottom:1px solid #311c1644}
& .item[aria-pressed=true],& .spread [aria-pressed=true]{background:#ffbc83}
& .mail{padding:1.1em;display:grid;gap:.64em;justify-items:start}
& .heading{font:italic 1.72em Georgia}
& .mail>span{font-size:.93em}
& .primary{font-size:.85em}

}
@media(prefers-reduced-motion:reduce){.fg-dispatchinbox *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
