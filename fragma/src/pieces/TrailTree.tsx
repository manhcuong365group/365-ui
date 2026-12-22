import { useState } from "react"
import { Folder, File, ChevronRight } from "lucide-react"

export default function TrailTree() {
  const [folder, set] = useState(0),
    [file, select] = useState("Cover.ai")
  const dirs = ["Brand", "Photos", "Archive"]
  return (
    <div className="fg-trailtree">
      <div className="scene14">
        <section>
          <nav className="row14" aria-label="Breadcrumb">
            <button
              type="button"
              onClick={() => {
                set(-1)
                select("")
              }}
            >
              Home
            </button>
            {folder >= 0 && (
              <>
                <ChevronRight />
                <button type="button" onClick={() => select("")}>
                  {dirs[folder]}
                </button>
              </>
            )}
            {file && (
              <>
                <ChevronRight />
                <b>{file}</b>
              </>
            )}
          </nav>
          <div className="tree14">
            {dirs.map((name, i) => (
              <div key={name}>
                <button
                  type="button"
                  aria-expanded={folder === i}
                  onClick={() => {
                    set(folder === i ? -1 : i)
                    select("")
                  }}
                >
                  <Folder />
                  {name}
                </button>
                {folder === i &&
                  [
                    ["Cover.ai", "Icon.svg"],
                    ["Pier.jpg", "Sky.jpg"],
                    ["Draft.txt", "Notes.md"],
                  ][i].map((f) => (
                    <button
                      className="file14"
                      type="button"
                      key={f}
                      aria-pressed={file === f}
                      onClick={() => select(f)}
                    >
                      <File />
                      {f}
                    </button>
                  ))}
              </div>
            ))}
          </div>
        </section>
      </div>
      <style>{`
.fg-trailtree{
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

background:#b7cef9;color:#202936;
& section{width:23em;background:#eff6ff;box-shadow:.45em .45em #19253c;border:2px solid;border-radius:1.13em;overflow:hidden}
& nav{padding:1.1em;background:#d5e0fd;border-bottom:1px solid}
& .tree14{padding:1em}
& .tree14 button{padding:.55em .85em;border-radius:.62em;width:100%;justify-content:flex-start}
& .tree14 button svg{fill:#ffc85a}
& .tree14 .file14{margin-left:2em;width:calc(100% - 2em)}
& .file14 svg{fill:white!important}
& button:hover,& button[aria-pressed=true]{background:#174eb4;color:white}
}

@media(prefers-reduced-motion:reduce){.fg-trailtree *,.fg-trailtree *::before,.fg-trailtree *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
