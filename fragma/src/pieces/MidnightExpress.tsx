import { useState, useId } from "react"
import { Wind, Snowflake } from "lucide-react"
import { Snowfall } from "../fx/Snowfall"

export default function MidnightExpress() {
  const uid = useId()
  const [gust, setGust] = useState(false)
  return (
    <div className="fg-midnightexpress">
      <svg
        aria-hidden="true"
        className="scenery"
        viewBox="0 0 600 400"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={uid + "sky"} cx=".68" cy=".37" r=".72">
            {["#ffd8ac", "#f9a79b", "#9462a0", "#393471", "#141840"].map((c, i) => (
              <stop key={i} stopColor={c} offset={i * 0.25} />
            ))}
          </radialGradient>
          <path
            id={uid + "fir"}
            d="M0 -105L-13 -64L-7 -66L-20 -39L-12 -42L-28 -13L-4 -18V0H4V-18L28 -13L13 -42L20 -39L8 -66L14 -64Z"
          />
          <g id={uid + "coach"}>
            <rect width="86" height="27" rx="4" fill="#9e2345" />
            <path d="M0 22H86" stroke="#efb563" strokeWidth="2" />
            <path d="M0 2H86" stroke="#ffeff5" strokeWidth="5" strokeLinecap="round" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect
                key={i}
                x={6 + i * 13}
                y="7"
                width="9"
                height="10"
                rx="2"
                fill="#ffe088"
                style={{ filter: "drop-shadow(0 0 3px orange)" }}
              />
            ))}
            <path d="M4 27v4h78v-4" stroke="#1d153a" strokeWidth="5" />
          </g>
        </defs>
        <rect width="600" height="400" fill={"url(#" + uid + "sky)"} />
        <circle
          cx="405"
          cy="132"
          r="74"
          fill="#ffefcc"
          style={{ filter: "drop-shadow(0 0 19px #ffdb9f)" }}
        />
        {[0, 1, 2].map((i) => (
          <g key={i} fill={["#8c5a9b", "#56447f", "#282658"][i]}>
            <path
              d={
                "M0 400 " +
                Array.from(
                  { length: 41 },
                  (_, j) =>
                    "L" +
                    15 * j +
                    " " +
                    (196 + i * 41 + Math.sin(i * 8 + j * 0.25) * 44 + Math.sin(j * 0.79 + i) * 12),
                ).join(" ") +
                "V400Z"
              }
            />
            {Array.from({ length: 75 }, (_, j) => (
              <use
                key={j}
                href={"#" + uid + "fir"}
                transform={
                  "translate(" +
                  j * 8 +
                  " " +
                  (217 + i * 41 + Math.sin(i * 8 + j * 0.134) * 44 + Math.sin(j * 0.42 + i) * 12) +
                  ") scale(" +
                  (0.19 + (j % 7) * 0.034) +
                  ")"
                }
              />
            ))}
          </g>
        ))}
        <g fill="#1c1941">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              transform={"translate(" + i * 100 + " 257)"}
              d="M0 145V0H101V145H90V78C90 6 10 6 10 78V145Z"
            />
          ))}
        </g>
        <path stroke="#e3c6ee" strokeWidth="5" d="M0 255H600" />
        <g className="train">
          {[0, 1, 2, 3].map((i) => (
            <use key={i} href={"#" + uid + "coach"} x={i * 90} y="220" />
          ))}
          <path
            fill="#331b39"
            d="M357 250V209H390V221H422V206H418V201H438V206H434V224H441V241L451 252H357Z"
          />
          <path d="M354 209H392" strokeWidth="5" stroke="#fff3df" strokeLinecap="round" />
          <rect x="362" y="215" width="20" height="13" fill="#ffd994" />
          <path d="M358 237H440" stroke="#e34f48" strokeWidth="5" />
          {[373, 397, 421].map((x) => (
            <circle key={x} cx={x} cy="244" r="9" fill="#251834" stroke="#ed9761" strokeWidth="3" />
          ))}
          <path d="M441 230L537 245V216Z" fill="#ffdb8466" />
          <circle
            cx="442"
            cy="230"
            r="5"
            fill="#fff"
            style={{ filter: "drop-shadow(0 0 6px #ffba44)" }}
          />
          {Array.from({ length: 12 }, (_, j) => (
            <circle
              key={j}
              className="steam"
              cx="427"
              cy="199"
              r={6 + (j % 4)}
              style={{ animationDelay: "calc(-" + j * 0.25 + "s / var(--fg-rate,1))" }}
            />
          ))}
        </g>
        {Array.from({ length: 30 }, (_, i) => (
          <use
            key={i}
            fill="#101336"
            href={"#" + uid + "fir"}
            transform={
              "translate(" +
              i * 21 +
              " 445) scale(" +
              (1.1 + Math.cos(i * 0.225) * 0.9 + (i % 4) * 0.24) +
              ")"
            }
          />
        ))}
      </svg>
      <Snowfall wind={gust} />
      <button type="button" aria-pressed={gust} onClick={() => setGust(!gust)}>
        {gust ? <Snowflake size={16} /> : <Wind size={16} />}
        {gust ? "Calm snow" : "Blizzard"}
      </button>
      <style>{`

.fg-midnightexpress{position:relative;isolation:isolate;width:100%;height:100%;min-height:190px;overflow:hidden;container-type:size;display:grid;place-items:center;color:white;font:600 14px/1.3 "Inter Variable",system-ui,sans-serif}
.fg-midnightexpress *{box-sizing:border-box}
.fg-midnightexpress button{cursor:pointer;font:inherit;border:0;background:none;padding:0;color:inherit}
.fg-midnightexpress button:focus-visible,.fg-midnightexpress a:focus-visible{outline:3px solid #58e8ff;outline-offset:3px;box-shadow:0 0 0 4px #163057}
.fg-midnightexpress .scenery{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-midnightexpress{background:#191337}
.fg-midnightexpress .train{animation:fgExpress calc(22s / var(--fg-rate,1)) linear infinite;animation-delay:calc(-5.5s / var(--fg-rate,1))}
.fg-midnightexpress .steam{fill:#fff8ee;transform-box:fill-box;transform-origin:center;opacity:.55;animation:fgExSteam calc(3s / var(--fg-rate,1)) ease-out infinite}
@keyframes fgExpress{from{transform:translateX(-460px)}to{transform:translateX(650px)}}
@keyframes fgExSteam{0%{opacity:.9}100%{opacity:0;transform:translate(-160px,-58px) scale(3)}}

.fg-midnightexpress button{position:absolute;bottom:7%;right:6%;display:flex;align-items:center;gap:7px;font-size:12px;letter-spacing:.015em;background:#10132e99;border:1px solid #fff6;backdrop-filter:blur(10px);padding:9px 15px;border-radius:30px;transition:background .3s}
.fg-midnightexpress button:hover{background:#151632}

@media(prefers-reduced-motion:reduce){.fg-midnightexpress *,.fg-midnightexpress *::before,.fg-midnightexpress *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
