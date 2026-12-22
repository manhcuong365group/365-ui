import { useState } from "react"

export default function FirLights() {
  const [tone, choose] = useState(0)
  const palettes = [
    ["#ffe7a2", "#ff9956", "#fffddd"],
    ["#fd325a", "#69ffe8", "#ffcc44", "#bd81ff"],
    ["#99deff", "#bfd8ff", "#eefaff"],
  ]
  return (
    <div className="fg-firlights">
      <div className="art">
        <div className="fir" aria-hidden="true">
          <svg viewBox="0 0 600 400">
            <path d="M290 240H310V313H290" fill="#89614e" />
            {Array.from({ length: 23 }, (_, j) => {
              const y = 292 - j * 10,
                r = 140 - j * 5.65
              return (
                <g key={j} transform={"translate(300 " + y + ")"}>
                  {Array.from({ length: 21 }, (_, k) => {
                    const x = ((k - 10) * r) / 10
                    return (
                      <path
                        key={k}
                        d={
                          "M0 -42 Q" +
                          x * 0.72 +
                          " -18 " +
                          x +
                          " " +
                          (3 + Math.sin(84 * j + k) * 12) +
                          " l" +
                          (-x * 0.22 - 5) +
                          " -19Z"
                        }
                        fill={
                          ["#0e624c", "#15845b", "#094932", "#267952", "#0b503e"][
                            (j * 5 + k * 7 + j) % 5
                          ]
                        }
                      />
                    )
                  })}
                </g>
              )
            })}
            {[0, 1, 2, 3, 4].map((j) => (
              <path
                key={j}
                d={
                  "M" +
                  (270 - j * 22) +
                  " " +
                  (93 + j * 41) +
                  " q" +
                  (30 + j * 22) +
                  " 34 " +
                  (60 + 44 * j) +
                  " 0"
                }
                stroke="#deac4c"
                strokeWidth="1.6"
                fill="none"
              />
            ))}
            {Array.from({ length: 95 }, (_, i) => {
              const j = i % 5,
                t = (i % 19) / 18
              return (
                <circle
                  key={i}
                  r={2.55 + (i % 3) * 0.6}
                  cx={300 + (2 * t - 1) * (30 + j * 22)}
                  cy={93 + j * 41 + 68 * t * (1 - t)}
                  style={{
                    color: palettes[tone][(i + j * 2) % palettes[tone].length],
                    animationDelay: -i * 0.136 + "s",
                  }}
                />
              )
            })}
            {Array.from({ length: 21 }, (_, i) => (
              <circle
                key={i}
                cx={300 + Math.sin(i * 23) * (26 + i * 4.4)}
                cy={92 + i * 9.8}
                r="6"
                style={{ color: i % 2 ? "#ffd47a" : "#ff4854", animationDelay: -i * 0.3 + "s" }}
              />
            ))}
            <path
              fill="#ffed9e"
              style={{ filter: "drop-shadow(0 0 12px orange)" }}
              d="M300 21 308 44 332 44 312 58 319 80 300 66 281 80 288 58 268 44 292 44Z"
            />
          </svg>
        </div>
        <div role="group" aria-label="Tree lights">
          {["Gold", "Carnival", "Frost"].map((name, i) => (
            <button key={name} aria-pressed={tone === i} onClick={() => choose(i)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <style>{`
.fg-firlights{
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  display:grid;place-items:center;--rate:var(--fg-rate,1);
  font:500 16px/1.35 "Inter Variable",system-ui,sans-serif;
  & *{box-sizing:border-box}
  & button{color:inherit;font:inherit;border:none;padding:0;background:none;cursor:pointer}
  & button:focus-visible{outline:3px solid currentColor;outline-offset:4px}
  & .art{position:absolute;width:min(100cqw,150cqh);height:min(66.6667cqw,100cqh);font-size:min(3cqw,4.5cqh)}

background:radial-gradient(ellipse at 50% 58%,#11664f,#052e26 50%,#021610);color:#ffedb1;
& .art{background:radial-gradient(#fdd9958c .07em,transparent .09em) 0 0/2.91em 3.3em,radial-gradient(#ffffff68 .06em,transparent .09em) 1em 1em/4.83em 4.15em}
& .fir svg{display:block;width:100%}
& circle{fill:currentColor;filter:drop-shadow(0 0 5px currentColor);animation:firTwinkle calc(1.35s / var(--rate)) infinite alternate}
& [role=group]{position:absolute;bottom:5%;left:50%;translate:-50%;display:flex;padding: .28em;background:#06211cdc;border:1px solid #eab66655;border-radius:3em}
& button{padding:.53em 1.2em;font-weight:600;border-radius:2em}
& button[aria-pressed=true]{background:#ffebb3;color:#153f31}
& button:hover{box-shadow:inset 0 0 0 1px #ffeba9}
}
@keyframes firTwinkle{0%{opacity:.54}85%,100%{opacity:1}}
@media(prefers-reduced-motion:reduce){.fg-firlights *,.fg-firlights *::before,.fg-firlights *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
