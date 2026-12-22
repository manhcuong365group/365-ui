import { useState } from "react"
import { PenTool, Type, MousePointer2, Layers, PanelLeft, Shapes, Palette } from "lucide-react"

export default function StudioShell() {
  const [mode, pick] = useState(0),
    [hue, paint] = useState(0),
    [open, toggle] = useState(true)
  const colors = ["#f55834", "#8969ff", "#038560", "#1669e5"]
  return (
    <div className="fg-studioshell">
      <div className="scene">
        <div className="window">
          <div className="topline spread">
            <b className="row">
              <Shapes />
              Forma
            </b>
            <span>Poster　/　0{mode + 1}</span>
            <button aria-label="Tools" aria-pressed={open} onClick={() => toggle(!open)}>
              <PanelLeft />
            </button>
          </div>
          <div className="workspace">
            {open && (
              <div className="rail">
                {[MousePointer2, PenTool, Type].map((Icon, i) => (
                  <button
                    key={i}
                    aria-label={["Rosette", "Curves", "Type"][i]}
                    aria-pressed={mode === i}
                    onClick={() => pick(i)}
                  >
                    <Icon />
                  </button>
                ))}
              </div>
            )}
            <div className="paper">
              <div className="poster" style={{ color: colors[hue] }}>
                <div className="spread tiny">
                  VOL. 0{mode + 1}
                  <span>2026</span>
                </div>
                <svg viewBox="0 0 170 140" key={mode}>
                  {mode === 0 ? (
                    Array.from({ length: 18 }, (_, i) => (
                      <ellipse
                        key={i}
                        cx="85"
                        cy="70"
                        rx="64"
                        ry="27"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        transform={"rotate(" + i * 10 + " 85 70)"}
                      />
                    ))
                  ) : mode === 1 ? (
                    Array.from({ length: 16 }, (_, i) => (
                      <path
                        key={i}
                        transform={"translate(0," + i * 5 + ")"}
                        d="M-10 10 Q32 95 86 32 T180 46"
                        stroke="currentColor"
                        strokeWidth="3.6"
                        fill="none"
                      />
                    ))
                  ) : (
                    <text x="8" y="116" fill="currentColor" fontFamily="Georgia" fontSize="121">
                      Aa
                    </text>
                  )}
                </svg>
                <b>{["Radii", "Waves", "Letters"][mode]}®</b>
              </div>
            </div>
            <div className="inspector">
              <b className="row">
                <Layers />
                Artboards
              </b>
              {["Radii", "Waves", "Letters"].map((v, i) => (
                <button key={v} aria-pressed={mode === i} onClick={() => pick(i)}>
                  0{i + 1}　{v}
                </button>
              ))}
              <b className="row">
                <Palette />
                Colour
              </b>
              <div className="row">
                {colors.map((color, i) => (
                  <button
                    aria-label={"Ink " + (i + 1)}
                    style={{ background: color }}
                    key={color}
                    aria-pressed={hue === i}
                    onClick={() => paint(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
.fg-studioshell {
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

& .scene{background:#bfb8ff;--hot:var(--fg-accent,#26242b);--on:white;color:#292932}
& .window{background:#fff;border:1px solid #29293244;border-radius:.8em}
& .topline{border-bottom:1px solid #ddd}
& .paper{flex:1;display:grid;place-items:center;background:radial-gradient(#bdbecc 1px,transparent 1px) 0 0/.74em .74em,#eaeaef}
& .poster{width:10.25em;background:#fffbe0;padding:.75em;box-shadow:0 .3em 1em #03003030;transform:rotate(-6deg);transition:color .45s}
& .poster svg{width:100%;margin:.5em 0;animation:formaIn calc(.62s / var(--fg-rate,1)) both}
& .poster b{font:900 1.84em/1 system-ui;letter-spacing:-.1em}
& .inspector{width:9em;padding:.92em;display:grid;gap:.38em;font-size:.92em}
& .inspector>button{justify-content:start;padding:.4em;border-radius:.4em}
& .inspector>button[aria-pressed=true]{background:#e8e7ff}
& .inspector .row button{width:1.2em;height:1.2em;border-radius:50%}
& .inspector .row [aria-pressed=true]{outline:1px solid;outline-offset:.16em}
}
@media(prefers-reduced-motion:reduce){.fg-studioshell *{animation:none!important;transition:none!important}}
@keyframes formaIn{from{transform:scale(.74) rotate(-22deg);opacity:.21}}`}</style>
    </div>
  )
}
