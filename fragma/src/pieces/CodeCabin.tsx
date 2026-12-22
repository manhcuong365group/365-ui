import { useState } from "react"
import { PanelLeft, FileCode2, Terminal, ChevronDown, Braces } from "lucide-react"

export default function CodeCabin() {
  const [file, pick] = useState(0),
    [tree, show] = useState(true),
    [log, inspect] = useState(true)
  const [docs, edit] = useState([
    "const sky = {\n  hue: 'plum',\n  stars: 2400,\n  depth: 0.62\n}",
    "body {\n  background: #151423;\n  color: #ece0ff;\n}",
    "# Sky study\n\nNotes for the first scene.",
  ])
  const names = ["sky.ts", "night.css", "read.md"]
  return (
    <div className="fg-codecabin">
      <div className="scene">
        <div className="window">
          <div className="spread topline">
            <button aria-label="File explorer" aria-pressed={tree} onClick={() => show(!tree)}>
              <PanelLeft /> Cabin
            </button>
            <span className="tiny">scratch / {names[file]}</span>
            <button aria-label="Toggle console" aria-pressed={log} onClick={() => inspect(!log)}>
              <Terminal />
            </button>
          </div>
          <div className="workspace">
            {tree && (
              <div className="rail">
                <b className="row">
                  <ChevronDown /> source
                </b>
                {names.map((v, i) => (
                  <button key={v} aria-pressed={file === i} onClick={() => pick(i)}>
                    <FileCode2 />
                    {v}
                  </button>
                ))}
              </div>
            )}
            <div className="editor">
              <div className="pad">
                <pre aria-hidden="true">
                  {docs[file]
                    .split("\n")
                    .map((_, i) => i + 1)
                    .join("\n")}
                </pre>
                <textarea
                  aria-label="Scratch editor"
                  spellCheck={false}
                  wrap="off"
                  value={docs[file]}
                  onScroll={(e) => {
                    e.currentTarget.previousElementSibling!.scrollTop = e.currentTarget.scrollTop
                  }}
                  onChange={(e) => edit(docs.map((v, i) => (i === file ? e.target.value : v)))}
                />
              </div>
              {log && (
                <div className="log">
                  <b>› Buffer</b>　{docs[file].length} chars
                </div>
              )}
            </div>
          </div>
          <div className="row status">
            <Braces /> UTF-8　 /　 Local only
          </div>
        </div>
      </div>
      <style>{`
.fg-codecabin {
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
& .window{width:29.7em;height:18.8em;overflow:hidden;display:flex;flex-direction:column;border-radius:1em;box-shadow:0 1em 2.5em #0002}
& .topline{height:3.35em;flex:none;padding:0 1.05em}
& .workspace{display:flex;min-height:0;flex:1}
& .rail{display:flex;flex-direction:column;gap:.4em;padding:.72em}
& .rail button{padding:.6em;justify-content:start;border-radius:.55em}
& .rail button[aria-pressed=true]{background:var(--hot);color:var(--on)}
& .surface{flex:1;padding:1.1em;min-width:0;overflow:auto;scrollbar-width:thin}
& .title9{font-weight:620;font-size:1.46em;letter-spacing:-.055em}
& .chip{background:var(--hot);color:var(--on);border-radius:.58em;font-weight:650;font-size:.88em;padding:.65em .85em}

& .scene{background:linear-gradient(135deg,#5b536a,#ad9fc3);color:#eee8ff;--hot:var(--fg-accent,#403457);--on:#ffdd9f}
& .window{background:#151420;border:1px solid #c9acd877}
& .topline{background:#272535;color:#cfc6ed}
& .rail{font-size:.93em;border-right:1px solid #343144;background:#1e1e2b}
& .editor{flex:1;display:flex;flex-direction:column;min-width:0}
& .pad{display:flex;min-height:0;flex:1;padding:1em}
& .pad pre,& textarea{padding:0;margin:0;font:500 1.03em/1.65 monospace;background:none;color:#b8f2dc;border:none;overflow:auto;resize:none}
& .pad pre{color:#9389ad;width:2em;overflow:hidden;max-height:100%;flex:none}
& textarea{flex:1}
& .log{padding:.82em 1em;border-top:1px solid #343144;color:#d3bee7}
& .status{background:#ccb3ff;color:#231733;padding:.38em 1.15em;font-size:.8em}

}
@media(prefers-reduced-motion:reduce){.fg-codecabin *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
