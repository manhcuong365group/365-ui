import { useState } from "react"
import { Plus, X, Globe, Lock, PanelTop, ChevronLeft, ChevronRight } from "lucide-react"

export default function BrowserShelf() {
  const [tabs, update] = useState(["Museum", "Journal", "Index"]),
    [tab, pick] = useState(0),
    [serial, next] = useState(1)
  return (
    <div className="fg-browsershelf">
      <div className="scene">
        <div className="browser">
          <div className="tabs">
            {tabs.map((v, i) => (
              <button key={v} aria-pressed={tab === i} onClick={() => pick(i)}>
                <Globe />
                {v}
              </button>
            ))}
            <button
              aria-label="New tab"
              disabled={tabs.length >= 4}
              onClick={() => {
                update([...tabs, "Tab " + serial])
                next(serial + 1)
                pick(tabs.length)
              }}
            >
              <Plus />
            </button>
          </div>
          <div className="bar9 row">
            <button
              aria-label="Previous tab"
              onClick={() => pick((tab + tabs.length - 1) % tabs.length)}
            >
              <ChevronLeft />
            </button>
            <button aria-label="Next tab" onClick={() => pick((tab + 1) % tabs.length)}>
              <ChevronRight />
            </button>
            <span className="row">
              <Lock />
              {tabs[tab].toLowerCase().replace(" ", "-")}.example
            </span>
            <button
              aria-label="Close active tab"
              disabled={tabs.length === 1}
              onClick={() => {
                update(tabs.filter((_, i) => i !== tab))
                pick(Math.max(0, tab - 1))
              }}
            >
              <X />
            </button>
          </div>
          <div className="cover" key={tabs[tab]}>
            {tab < 3 && !tabs[tab].startsWith("Tab") ? (
              <>
                <i />
                <b>{tabs[tab]}</b>
              </>
            ) : (
              <PanelTop />
            )}
          </div>
        </div>
      </div>
      <style>{`
.fg-browsershelf {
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

& .scene{background:#c1c5ab;color:#21312b}
& .browser{width:29.8em;border-radius:1.15em;overflow:hidden;box-shadow:0 1em 2em #20292240;background:#dee0ce}
& .tabs{display:flex;padding:.6em .6em 0;gap:.2em}
& .tabs button{font-size:.86em;padding:.8em;border-radius:.78em .78em 0 0}
& .tabs button[aria-pressed=true],& .bar9{background:#fffef2}
& .bar9{padding:.81em 1em}
& .bar9 span{background:#eaecdf;flex:1;padding:.6em 1em;border-radius:1.6em;font-size:.9em}
& .cover{height:10.5em;display:grid;place-items:center;isolation:isolate;position:relative;overflow:hidden;background:var(--fg-accent,#104f41);color:#fffccf;animation:fgShelf calc(.47s / var(--fg-rate,1))}
& .cover i{position:absolute;inset:-80%;background:repeating-radial-gradient(ellipse at 44% 60%,transparent 0 1em,#e9ff961f 1.06em 1.5em);transform:rotate(20deg);z-index:-1}
& .cover b{font:italic 3.45em Georgia;letter-spacing:-.085em}

}
@media(prefers-reduced-motion:reduce){.fg-browsershelf *{animation:none!important;transition:none!important}}
@keyframes fgShelf{from{opacity:.33;transform:translateY(.55em)}}`}</style>
    </div>
  )
}
