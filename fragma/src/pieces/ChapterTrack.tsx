import { useState } from "react"
import { Clapperboard, SkipForward, SkipBack } from "lucide-react"

export default function ChapterTrack() {
  const [value, seek] = useState(32)
  const stops = [0, 21, 53, 81]
  const chapter = stops.filter((v) => v <= value).length - 1
  const names = ["Opening", "Night bus", "Coast", "Credits"]
  return (
    <div className="fg-chaptertrack">
      <div className="scene">
        <div className="cut">
          <div className="spread">
            <span className="row tiny">
              <Clapperboard /> Reels / 04
            </span>
            <b className="tiny">{String(value).padStart(3, "0")} / 100</b>
          </div>
          <div className="spread">
            <button aria-label="Previous chapter" onClick={() => seek(stops[(chapter + 3) % 4])}>
              <SkipBack />
            </button>
            <strong>{names[chapter]}</strong>
            <button aria-label="Next chapter" onClick={() => seek(stops[(chapter + 1) % 4])}>
              <SkipForward />
            </button>
          </div>
          <div className="track">
            {stops.map((v, i) => (
              <button
                key={v}
                style={{ width: (stops[i + 1] ?? 100) - v + "%" }}
                aria-pressed={chapter === i}
                onClick={() => seek(v)}
              >
                {names[i]}
              </button>
            ))}
          </div>
          <input
            aria-label="Scrub reel"
            type="range"
            min={0}
            max={100}
            value={value}
            onChange={(e) => seek(+e.target.value)}
          />
        </div>
      </div>
      <style>{`
.fg-chaptertrack {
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

& .scene{background:repeating-linear-gradient(90deg,#272729 0 2px,#2d2d32 2px 6px);color:#f6f4ec;--tone:var(--fg-accent,#ff784b)}
& .cut{width:29em;padding:1.55em;background:#171719;border-radius:1em;box-shadow:0 .7em 2em #1119}
& .cut>.spread:nth-child(2){padding:1.9em 0}
& strong{font:italic 2.55em Georgia;letter-spacing:-.066em}
& .spread button{width:3em;height:3em;border-radius:50%;background:#39393c}
& .track{display:flex;gap:.2em}
& .track button{padding:.9em .1em;background:#34343a;font-size:.85em;border-radius:.44em}
& .track [aria-pressed=true]{background:var(--tone);color:#1b160e}
& input{accent-color:var(--tone);display:block;width:100%;margin:.8em 0 0;cursor:ew-resize}

}
@media(prefers-reduced-motion:reduce){.fg-chaptertrack *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
