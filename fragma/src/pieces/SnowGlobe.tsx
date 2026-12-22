import { useState, useId } from "react"
import { Snowflake } from "lucide-react"

export default function SnowGlobe() {
  const id = useId()
  const [shake, setShake] = useState(0)
  const paint = (key: string) => "url(#" + id + key + ")"
  return (
    <div className="fg-snowglobe">
      <div className="art">
        <svg viewBox="0 0 600 400" aria-hidden="true">
          <defs>
            <clipPath id={id + "bowl"}>
              <circle cx="300" cy="164" r="133" />
            </clipPath>
            <linearGradient id={id + "night"} x2="0" y2="1">
              <stop stopColor="#102640" />
              <stop offset=".55" stopColor="#4679aa" />
              <stop offset="1" stopColor="#f9bea9" />
            </linearGradient>
            <radialGradient id={id + "edge"} cx=".47" cy=".46" r=".55">
              <stop offset=".64" stopColor="#b1e8ff" stopOpacity="0" />
              <stop offset=".9" stopColor="#1f4469" stopOpacity=".32" />
              <stop offset="1" stopColor="#deffff" stopOpacity=".86" />
            </radialGradient>
            <linearGradient id={id + "gold"}>
              <stop stopColor="#532b14" />
              <stop offset=".16" stopColor="#cf8140" />
              <stop offset=".39" stopColor="#ffde92" />
              <stop offset=".69" stopColor="#aa5b2b" />
              <stop offset=".89" stopColor="#f5bb68" />
              <stop offset="1" stopColor="#582814" />
            </linearGradient>
          </defs>
          <ellipse cx="300" cy="315" rx="135" ry="13" fill="#02101e" opacity=".8" />
          <g key={shake} className={shake ? "toss" : ""}>
            <g clipPath={paint("bowl")}>
              <circle cx="300" cy="164" r="133" fill={paint("night")} />
              <circle
                cx="346"
                cy="99"
                r="26"
                fill="#fffbd6"
                style={{ filter: "drop-shadow(0 0 15px #fff7bf)" }}
              />
              <path d="M148 196 232 99 318 196 392 135 458 213V312H142" fill="#92b9d8" />
              <path d="m184 155 48-56 46 52-31-16-6 8-11-24-16 25-5-7z" fill="#f1f9ff" />
              <path d="M140 220 Q245 144 341 194 T460 186 V300H140" fill="#24507a" />
              <path d="M150 215 Q300 170 445 230V320H150" fill="#fbf8fe" />
              {[
                [201, 225, 0.75],
                [222, 216, 1.1],
                [249, 208, 0.54],
                [360, 207, 0.77],
                [398, 216, 1.36],
                [379, 227, 0.9],
              ].map(([x, y, s]) => (
                <g key={x} transform={"translate(" + x + " " + y + ") scale(" + s + ")"}>
                  <path d="M0-96 -14-61H-8L-22-32H-14L-32 0H32L14-32H22L8-61H14Z" fill="#0c3350" />
                  <path
                    d="M0-96 -14-61 -1-70 12-62ZM-8-60 -22-32 -1-42 19-34 -2-48ZM-13-30 -32 0 -3-13 23-3 -5-21Z"
                    fill="#deeffc"
                  />
                </g>
              ))}
              <path d="M257 183 290 146 320 184 357 184V223H257Z" fill="#a93827" />
              <path d="M317 142V125H330V161" fill="#802d2e" />
              <path d="M291 143H337L365 186H318Z" fill="#633334" />
              <path d="M249 186 290 139H337L361 175H315L290 151L256 190Z" fill="white" />
              <g
                fill="#ffdf86"
                stroke="#ff9a39"
                strokeWidth="3"
                style={{ filter: "drop-shadow(0 0 7px #ff9f40)" }}
              >
                <path d="M282 221V195Q291 184 300 195V221Z" />
                <circle cx="290" cy="173" r="6" />
                <rect x="326" y="194" width="17" height="14" />
              </g>
              <path d="M140 223 Q226 206 307 228T463 207V321H140" fill="#c9dff8" />
              <path d="M158 251 Q221 272 315 240T447 242V330H150" fill="#f8fcff" />
              <g className="drift">
                {Array.from({ length: 96 }, (_, i) => (
                  <circle
                    className="flake"
                    key={i}
                    cx={166 + ((i * 109) % 271)}
                    cy={32 + ((i * i * 31) % 267)}
                    r={0.8 + (i % 5) * 0.48}
                    fill="white"
                    style={{
                      animationDelay: "calc(" + -i * 0.173 + "s / var(--rate))",
                      animationDuration: "calc(" + (5 + (i % 4)) + "s / var(--rate))",
                    }}
                  />
                ))}
              </g>
              <circle
                cx="300"
                cy="164"
                r="133"
                fill={paint("edge")}
                stroke="#d5faff"
                strokeWidth="4"
              />
              <path
                d="M184 147A121 121 0 0 1 254 55"
                stroke="#fff"
                strokeWidth="9"
                opacity=".6"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M370 67 Q408 91 416 140"
                fill="none"
                stroke="#fff"
                strokeWidth="3"
                opacity=".63"
                strokeLinecap="round"
              />
            </g>
            <path d="M220 279H380L402 305 Q300 337 198 305Z" fill={paint("gold")} />
            <ellipse cx="300" cy="279" rx="85" ry="10" fill={paint("gold")} />
            <path d="M206 297Q300 321 394 297" stroke="#48251b" strokeWidth="4" fill="none" />
          </g>
        </svg>
        <button onClick={() => setShake((n) => n + 1)}>
          <Snowflake />
          {shake ? "Shake again" : "Shake snow"}
        </button>
      </div>
      <style>{`
.fg-snowglobe{
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  display:grid;place-items:center;--rate:var(--fg-rate,1);
  font:500 16px/1.35 "Inter Variable",system-ui,sans-serif;
  & *{box-sizing:border-box}
  & button{color:inherit;font:inherit;border:none;padding:0;background:none;cursor:pointer}
  & button:focus-visible{outline:3px solid currentColor;outline-offset:4px}
  & .art{position:absolute;width:min(100cqw,150cqh);height:min(66.6667cqw,100cqh);font-size:min(3cqw,4.5cqh)}

background:radial-gradient(ellipse at 50% 40%,#346786,#102c49 46%,#071528 82%);color:white;
& .art>svg{display:block;width:100%;height:100%}
& .toss{transform-origin:300px 312px;animation:fgShake calc(.64s / var(--rate)) ease}
& .flake{animation:fgFlurry 5s linear infinite}
& .toss .flake{animation-name:fgStorm}
& .toss .drift{transform-origin:300px 164px;animation:fgSwirl calc(2.2s / var(--rate)) cubic-bezier(.25,1,.4,1)}
& button{position:absolute;left:50%;bottom:5%;translate:-50% 0;display:flex;align-items:center;gap:.55em;font-weight:600;padding:.58em 1.2em;background:#bbdfff18;border:1px solid #c3e5ff68;border-radius:3em}
& button:hover{background:#bbdfff32}
& button svg{width:1.2em;height:1.2em}
}

@keyframes fgShake{20%,60%{rotate:7deg}40%,80%{rotate:-6deg}}
@keyframes fgFlurry{0%{transform:translate(-6px,-67px);opacity:0}28%,78%{opacity:.9}100%{transform:translate(12px,68px);opacity:0}}
@keyframes fgSwirl{0%{rotate:-200deg;scale:.83}100%{rotate:0deg;scale:1}}
@keyframes fgStorm{0%{transform:translate(27px,-106px);opacity:0}40%{transform:translate(-21px,-29px);opacity:1}100%{transform:translate(27px,122px);opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-snowglobe *,.fg-snowglobe *::before,.fg-snowglobe *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
