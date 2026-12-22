import { useState } from "react"
import { Search, Menu, ArrowUpRight } from "lucide-react"

export default function QuickAtlas() {
  const [open, toggle] = useState(false),
    [current, go] = useState("Library"),
    [q, type] = useState("")
  const items = ["Collections", "Bookmarks", "Discover", "Library", "Authors", "Settings"].filter(
    (item) => item.toLowerCase().includes(q.toLowerCase()),
  )
  function pick(s: string) {
    go(s)
    toggle(false)
    type("")
  }
  return (
    <div className="fg-quickatlas">
      <div className="scene14">
        <section>
          <button
            type="button"
            aria-expanded={open}
            className="spread14"
            onClick={() => toggle(!open)}
          >
            <Menu />
            {current}
            <span className="tag14">Browse</span>
          </button>
          {open ? (
            <div className="list14">
              <label className="row14">
                <Search />
                <input
                  aria-label="Filter pages"
                  value={q}
                  onChange={(e) => type(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && items[0]) pick(items[0])
                    if (e.key === "Escape") {
                      e.preventDefault()
                      toggle(false)
                    }
                  }}
                  placeholder="Filter pages…"
                />
              </label>
              {items.map((i) => (
                <button type="button" key={i} onClick={() => pick(i)}>
                  {i}
                  <ArrowUpRight />
                </button>
              ))}
              {!items.length && <span>No matches</span>}
            </div>
          ) : (
            <strong>{current}</strong>
          )}
        </section>
      </div>
      <style>{`
.fg-quickatlas{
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

background:#d5b5ed;color:#331643;
& section{width:26em}
& .spread14{width:100%;border-radius:1em;padding:1.08em;background:#351945;color:white;font-weight:700}
& strong{display:block;text-align:center;font:italic 3.7em Georgia;letter-spacing:-.07em;margin:1em 0}
& .list14{margin-top:.55em;background:#fff8ff;display:grid;grid-template-columns:1fr 1fr;gap:.35em;padding:.8em;border-radius:1em}
& label{grid-column:span 2;padding:.63em}
& .list14 button{background:#f3e4fa;padding:.82em;border-radius:.64em;justify-content:space-between}
& .list14 button:hover{background:#dbc3ec}
}

@media(prefers-reduced-motion:reduce){.fg-quickatlas *,.fg-quickatlas *::before,.fg-quickatlas *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
