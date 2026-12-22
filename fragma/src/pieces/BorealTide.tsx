import { useState } from "react"
import { Sparkles } from "lucide-react"

export default function BorealTide() {
  const [violet, set] = useState(false)
  return (
    <div className="fg-borealtide">
      <div className="scene14">
        <div className="sky14" data-v={violet} aria-hidden="true">
          {Array.from({ length: 130 }, (_, i) => (
            <i
              key={i}
              style={{
                left: i * 0.8 + "%",
                height: 9 + 5 * Math.sin(i * 0.06) + 3 * Math.sin(i * 0.121) + "em",
                animationDelay: -i * 0.045 + "s",
                opacity: 0.55 + 0.3 * Math.sin(i * 2),
              }}
            />
          ))}
        </div>
        <svg className="ridge14" viewBox="0 0 400 96" preserveAspectRatio="none" aria-hidden="true">
          {[0, 1, 2].map((j) => (
            <path
              key={j}
              fill={["#254f61", "#14283e", "#070f22"][j]}
              d={
                "M0 96 " +
                Array.from(
                  { length: 201 },
                  (_, i) =>
                    "L" +
                    i * 2 +
                    " " +
                    (30 +
                      j * 22 +
                      15 * Math.sin(i * 0.06 + j * 2) +
                      7 * Math.cos(i * 0.173 + j * 4) +
                      4 * Math.sin(i * 7)),
                ).join(" ") +
                " L400 96Z"
              }
            />
          ))}
        </svg>
        <button type="button" aria-pressed={violet} onClick={() => set(!violet)}>
          <Sparkles />
          {violet ? "Violet" : "Mint"}
        </button>
      </div>
      <style>{`
.fg-borealtide{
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

background:radial-gradient(#ffffff77 .045em,transparent .052em) center/2.25em 2.45em,linear-gradient(#03091e,#124567);
& .sky14{position:absolute;inset:0;filter:blur(.22em);transition:filter calc(.88s / var(--rate))}
& [data-v=true]{filter:blur(.22em) hue-rotate(112deg)}
& i{position:absolute;bottom:20%;width:.5%;background:linear-gradient(transparent,#41e9f050 36%,#35ffb4 74%,#a4ffde 76%,#34f9be55 81%,transparent);animation:fgVeil14 calc(6s / var(--rate)) ease-in-out infinite alternate}
& .ridge14{position:absolute;bottom:0;width:100%;height:37%}
& button{position:absolute;bottom:1.3em;right:1.4em;border-radius:2em;padding:.74em 1.2em;background:#071625bd;color:white;border:1px solid #fff6}
}
@keyframes fgVeil14{to{transform:translateY(-3em) skewX(-13deg) scaleY(1.3)}}
@media(prefers-reduced-motion:reduce){.fg-borealtide *,.fg-borealtide *::before,.fg-borealtide *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
