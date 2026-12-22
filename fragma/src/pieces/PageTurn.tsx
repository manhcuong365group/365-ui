import { useState } from "react"
import { BookOpen, PanelLeft, Sun, Moon, ArrowRight } from "lucide-react"

export default function PageTurn() {
  const [page, turn] = useState(0),
    [dark, shade] = useState(false),
    [menu, fold] = useState(true)
  const names = ["The reef", "Salt wind", "Tide pools"]
  const text = [
    "At dawn the sea was glass. Under the skiff, a city of coral woke to a narrow shaft of gold.",
    "A gust lifted the map from my lap. It drew a small white arc before it settled on the waves.",
    "On the last day we found a second sky in the rocks. Tiny shells moved among the clouds.",
  ]
  return (
    <div className="fg-pageturn">
      <div className="scene">
        <div className="window" data-night={dark}>
          <div className="spread topline">
            <button aria-label="Contents" aria-pressed={menu} onClick={() => fold(!menu)}>
              <PanelLeft />
            </button>
            <b className="row">
              <BookOpen /> Field notes
            </b>
            <button aria-label="Night reading" aria-pressed={dark} onClick={() => shade(!dark)}>
              {dark ? <Sun /> : <Moon />}
            </button>
          </div>
          <div className="workspace">
            {menu && (
              <div className="rail">
                {names.map((v, i) => (
                  <button key={v} aria-pressed={i === page} onClick={() => turn(i)}>
                    0{i + 1}　{v}
                  </button>
                ))}
              </div>
            )}
            <div className="surface" key={page}>
              <span className="tiny">CHAPTER 0{page + 1}</span>
              <div className="title9">{names[page]}</div>
              <div className="story">{text[page]}</div>
              <button aria-label="Next chapter" onClick={() => turn((page + 1) % 3)}>
                Next <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
      <style>{`
.fg-pageturn {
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

& .scene{background:repeating-linear-gradient(124deg,#356460 0 2.3em,#3c716c 2.3em 4.6em);--hot:var(--fg-accent,#16554f);--on:#fffcdf}
& .window{background:#fff8e6;color:#15372f;transition:background .5s}
& .window[data-night=true]{background:#132628;color:#e4e5cf}
& .topline{border-bottom:1px solid #7d92794d}
& .rail{border-right:1px solid #7d92794d;font-size:.88em;min-width:9.6em}
& .surface{animation:fgPage calc(.45s / var(--fg-rate,1))}
& .story{font:1.09em/1.42 Georgia;max-width:31em}
& .surface button{font-size:.87em;margin-top:.8em}
& .title9{font:italic 2em Georgia;margin:.12em 0}

}
@media(prefers-reduced-motion:reduce){.fg-pageturn *{animation:none!important;transition:none!important}}
@keyframes fgPage{from{opacity:.4;transform:translateX(1em)}}`}</style>
    </div>
  )
}
