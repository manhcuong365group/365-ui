import { useState } from "react"
import { FolderOpen, ChevronRight, ChevronDown, File, Check, Boxes } from "lucide-react"

export default function BranchPath() {
  const paths = [
    ["Design", "Print", "Maps"],
    ["Assets", "Drafts", "Final"],
    ["Cover", "Poster", "Icons"],
  ]
  const [path, go] = useState([0, 0, 0]),
    [menu, open] = useState<number | null>(1)
  return (
    <div className="fg-branchpath">
      <div className="scene">
        <div
          className="crumbs"
          onKeyDown={(e) => {
            if (e.key === "Escape") open(null)
          }}
        >
          <div className="tiny row">
            <Boxes />
            Studio archive
          </div>
          <nav aria-label="Project path">
            {paths.map((list, i) => (
              <div key={i} className="row">
                {i > 0 && <ChevronRight />}
                <button aria-expanded={menu === i} onClick={() => open(menu === i ? null : i)}>
                  {i === 2 ? <File /> : <FolderOpen />}
                  {list[path[i]]}
                  <ChevronDown />
                </button>
                {menu === i && (
                  <div className="drop">
                    {list.map((v, j) => (
                      <button
                        key={v}
                        aria-pressed={path[i] === j}
                        onClick={() => {
                          go(path.map((n, k) => (k === i ? j : k > i ? 0 : n)))
                          open(null)
                        }}
                      >
                        {v}
                        {path[i] === j && <Check />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="file">
            <File />
            {paths[2][path[2]]}.svg
          </div>
        </div>
      </div>
      <style>{`
.fg-branchpath {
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

& .scene{background:linear-gradient(147deg,#cdd9eb,#f2eff5 44%,#abbdd6);color:#232c3d}
& .crumbs{height:15em;width:29.7em}
& .tiny{margin-bottom:1em;color:#455879}
& nav{background:white;border-radius:1em;padding:.56em;display:flex;align-items:center;box-shadow:0 .6em 2em #25396120;justify-content:space-between}
& nav .row{position:relative;gap:.25em}
& nav button{padding:.72em .54em;font-size:.95em;border-radius:.72em}
& [aria-expanded=true],& .drop [aria-pressed=true]{color:var(--fg-accent,#254fe1);background:#ebefff}
& .drop{position:absolute;right:0;top:calc(100% + .86em);box-shadow:0 .6em 2em #25396136;min-width:9em;background:white;padding:.35em;border-radius:1em;animation:fgDrop calc(.3s / var(--fg-rate,1));z-index:1}
& nav .row:first-child .drop{right:auto;left:0}
& .drop button{width:100%;justify-content:space-between}
& .file{display:grid;justify-items:center;gap:.6em;margin:2em auto;color:#435676}
& .file svg{width:3em;height:3em}
}
@media(prefers-reduced-motion:reduce){.fg-branchpath *{animation:none!important;transition:none!important}}
@keyframes fgDrop{from{opacity:.2;transform:translateY(-.6em)}}`}</style>
    </div>
  )
}
