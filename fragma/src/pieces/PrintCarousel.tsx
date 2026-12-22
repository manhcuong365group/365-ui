import { useState } from "react"
import { Heart, ArrowRight, ArrowLeft } from "lucide-react"

export default function PrintCarousel() {
  const [index, pick] = useState(0),
    [saved, save] = useState<number[]>([])
  const liked = saved.includes(index)
  const titles = ["High noon", "Estuary", "Sandstone"]
  return (
    <div className="fg-printcarousel">
      <div className="scene">
        <div className="gallery9">
          <div className="print" key={index}>
            <svg viewBox="0 0 200 260" role="img" aria-label={titles[index]}>
              <rect width="200" height="260" fill={["#ffd77b", "#91c1cd", "#ffc8bc"][index]} />
              <circle cx={128 - index * 27} cy="75" r="48" fill="#fff1d4" />
              {Array.from({ length: 12 }, (_, i) => (
                <path
                  key={i}
                  d={
                    "M0 " +
                    (112 + i * 12) +
                    " Q40 " +
                    (60 + i * 12 + Math.sin(i * 0.46 + index) * 50) +
                    " 100 " +
                    (102 + i * 12) +
                    " T200 " +
                    (84 + i * 17) +
                    " V268H0Z"
                  }
                  fill={["#b5240d", "#063c60", "#6e254d"][index]}
                  fillOpacity={0.15 + i * 0.05}
                />
              ))}
            </svg>
          </div>
          <div className="desc">
            <span className="tiny">PRINT　0{index + 1} / 03</span>
            <strong>{titles[index]}</strong>
            <span>
              Giclée on cotton
              <br />
              30 × 40 cm
            </span>
            <button
              className="save"
              aria-pressed={liked}
              onClick={() => save(liked ? saved.filter((i) => i !== index) : [...saved, index])}
            >
              <Heart fill={liked ? "currentColor" : "none"} />
              {liked ? "Saved" : "Save print"}
            </button>
            <div className="row">
              <button aria-label="Previous artwork" onClick={() => pick((index + 2) % 3)}>
                <ArrowLeft />
              </button>
              <button aria-label="Next artwork" onClick={() => pick((index + 1) % 3)}>
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
      <style>{`
.fg-printcarousel {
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

& .scene{background:#eeebe5;color:#342a22}
& .gallery9{display:flex;align-items:center;gap:2.5em}
& .print{padding:.94em;background:white;width:13.4em;box-shadow:.2em .5em 1em #391a0833;transform:rotate(-5deg);animation:fgPrint calc(.55s / var(--fg-rate,1))}
& .print svg{display:block;width:100%}
& .desc{display:grid;gap:1em;width:11em;justify-items:start}
& strong{font:italic 2.18em/1 Georgia;letter-spacing:-.065em}
& .save{border-radius:2em;padding:.7em 1.12em;border:1px solid currentColor}
& .save[aria-pressed=true]{color:var(--fg-accent,#b8402e)}
& .row button{width:2.8em;height:2.8em;border-radius:50%;background:white}

}
@media(prefers-reduced-motion:reduce){.fg-printcarousel *{animation:none!important;transition:none!important}}
@keyframes fgPrint{from{transform:translateX(-2em) rotate(-16deg);opacity:.2}}`}</style>
    </div>
  )
}
