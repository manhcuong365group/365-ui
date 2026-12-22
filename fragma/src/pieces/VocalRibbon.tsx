import { useState } from "react"
import { Play, Pause } from "lucide-react"

export default function VocalRibbon() {
  const [run, toggle] = useState(false)
  const [pitch, set] = useState(1)
  return (
    <div className="fg-vocalribbon">
      <div className="scene14">
        <section>
          <span className="tag14">Voice study　/　0{pitch}</span>
          <svg viewBox="0 0 360 124" fill="none" aria-hidden="true" data-play={run}>
            {Array.from({ length: 30 }, (_, i) => (
              <path
                key={i}
                stroke={i < 12 ? "#88f7ff" : i < 22 ? "#b18aff" : "#ff73bf"}
                strokeOpacity=".76"
                strokeWidth="1.1"
                style={{ animationDelay: -i * 0.052 + "s" }}
                d={Array.from(
                  { length: 121 },
                  (_, j) =>
                    (j ? "L" : "M") +
                    j * 3 +
                    " " +
                    (62 +
                      Math.sin(j * 0.081 * pitch + i * 0.16) * Math.sin((j * Math.PI) / 120) * 53),
                ).join("")}
              />
            ))}
          </svg>
          <div className="spread14">
            <button type="button" onClick={() => toggle(!run)}>
              {run ? <Pause /> : <Play />}
              {run ? "Pause" : "Play wave"}
            </button>
            <button type="button" onClick={() => set((pitch % 3) + 1)}>
              Pitch {pitch}
            </button>
          </div>
        </section>
      </div>
      <style>{`
.fg-vocalribbon{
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

background:radial-gradient(ellipse,#312062,#0c0921 72%);color:#e7eeff;
& section{width:27em;text-align:center}
& section>svg{display:block;width:100%;margin:1.25em auto;overflow:visible}
& [data-play=true] path{transform-origin:center;animation:fgSpeech14 calc(1.4s / var(--rate)) ease-in-out infinite alternate}
& button{background:#ffffff17;border:1px solid #fff3;padding:.72em 1.24em;border-radius:2em}

}
@keyframes fgSpeech14{0%{transform:scaleY(.19)}50%{transform:scaleY(1.19)}100%{transform:scaleY(-.7)}}
@media(prefers-reduced-motion:reduce){.fg-vocalribbon *,.fg-vocalribbon *::before,.fg-vocalribbon *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
