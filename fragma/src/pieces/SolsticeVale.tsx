import { useState, useId } from "react"
import { Sparkles } from "lucide-react"
import { Snowfall } from "../fx/Snowfall"

export default function SolsticeVale() {
  const uid = useId()
  const [rose, setRose] = useState(false)
  return (
    <div className="fg-solsticevale">
      <svg
        aria-hidden="true"
        className="scenery"
        viewBox="0 0 600 400"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={uid + "ice"} x2="0" y2="1">
            {["#040e2e", "#176b91", "#64e6e3", "#112946"].map((c, i) => (
              <stop key={i} offset={[0, 0.46, 0.67, 1][i]} stopColor={c} />
            ))}
          </linearGradient>
          <linearGradient id={uid + "beam"} x2="0" y2="1">
            <stop stopColor="#7165ee" stopOpacity="0" />
            <stop offset=".63" stopColor="#28ffe7" stopOpacity=".3" />
            <stop offset=".96" stopColor="#6effad" />
            <stop offset="1" stopColor="#57ffe4" stopOpacity="0" />
          </linearGradient>
          <g id={uid + "valley"}>
            <path
              fill="#316094"
              d="M0 263V155L74 182L180 113L241 190L262 176L330 225L427 172L495 125L600 191V263Z"
            />
            <path
              fill="#adf3f4"
              d="M74 182L180 113L241 190L183 140L154 175L166 143ZM330 225L427 172L495 125L600 191L500 150L491 184L479 149Z"
            />
            <path
              fill="#153765"
              d="M0 163L106 202L132 187L239 241L314 248L450 214L600 160V264H0Z"
            />
            {Array.from({ length: 100 }, (_, j) => (
              <path
                key={j}
                fill="#102747"
                d="M0 0L-7 31L-4 29L-11 49H11L4 29L7 31Z"
                transform={
                  "translate(" +
                  j * 6 +
                  " " +
                  (246 - Math.abs(j - 50) * 1.8 - (j % 5) * 5) +
                  ") scale(" +
                  (1 + Math.abs(j - 50) / 34) +
                  ")"
                }
              />
            ))}
            <path fill="#86d7f3" d="M0 237Q132 222 262 253Q311 264 422 240L600 204V268H0Z" />
            <g transform="translate(169 190)">
              <path fill="#642c40" d="M0 59V26L29 2H71L106 27V59Z" />
              <path fill="#173354" d="M27 3H79L113 30H57Z" />
              <path
                d="M-6 29L27 0H80L111 27H57L27 0"
                fill="none"
                stroke="#dcfaff"
                strokeWidth="7"
                strokeLinejoin="round"
              />
              {[10, 31, 66, 86].map((x, i) => (
                <rect
                  key={i}
                  x={x}
                  y="35"
                  rx="2"
                  width="11"
                  height="16"
                  fill="#ffdb74"
                  style={{ filter: "drop-shadow(0 0 6px #f58516)" }}
                />
              ))}
              {Array.from({ length: 15 }, (_, i) => (
                <circle
                  key={i}
                  cx={i * 8 - 3}
                  cy={i < 8 ? Math.abs(4 - i) * 7 + 5 : 31}
                  r="1.9"
                  fill={i % 2 ? "#ff6847" : "#ffea9b"}
                />
              ))}
            </g>
            <path d="M0 258Q145 236 274 255T600 226V269H0Z" fill="#a8e6ff" />
          </g>
        </defs>
        <rect width="600" height="400" fill={"url(#" + uid + "ice)"} />
        <g className="aurora" style={{ filter: rose ? "hue-rotate(153deg)" : "none" }}>
          {[0, 1].map((k) => (
            <g key={k} className={"veil v" + k}>
              {Array.from({ length: 200 }, (_, i) => {
                const y =
                  96 + Math.sin(i * 0.042 + k * 2) * 47 + Math.sin(i * 0.12 + k) * 11 + k * 25
                return (
                  <rect
                    key={i}
                    x={i * 4 - 100}
                    y={y - 175}
                    width="4.4"
                    height="175"
                    fill={"url(#" + uid + "beam)"}
                    opacity={0.45 + 0.45 * Math.sin(i * 2.3) ** 2}
                    transform={"skewX(-16)"}
                  />
                )
              })}
            </g>
          ))}
        </g>
        <use href={"#" + uid + "valley"} />
        <use href={"#" + uid + "valley"} transform="translate(0 533) scale(1 -1)" opacity=".58" />
        {Array.from({ length: 50 }, (_, i) => (
          <path
            key={i}
            stroke={i % 3 ? "#c6ffff77" : "#075684"}
            d={"M" + ((i * 137) % 600) + " " + (268 + ((i * 13) % 133)) + "h" + (25 + (i % 6) * 12)}
          />
        ))}
        {[0, 600].map((x) => (
          <g key={x} transform={"translate(" + x + " 396) scale(" + (x ? -1 : 1) + " 1)"}>
            {[0, 1, 2, 3, 4].map((i) => (
              <path
                key={i}
                fill="#091c3d"
                transform={
                  "translate(" + i * 25 + " " + i * 14 + ") scale(" + (1.3 - i * 0.13) + ")"
                }
                d="M0 -210L-29 -108L-14 -118L-44 -54L-22 -67L-61 11H61L23 -66L45 -54L16 -120L31 -109Z"
              />
            ))}
          </g>
        ))}
      </svg>
      <Snowfall seed={3} />
      <button type="button" aria-pressed={rose} onClick={() => setRose(!rose)}>
        <Sparkles size={16} />
        {rose ? "Jade sky" : "Rose sky"}
      </button>
      <style>{`

.fg-solsticevale{position:relative;isolation:isolate;width:100%;height:100%;min-height:190px;overflow:hidden;container-type:size;display:grid;place-items:center;color:white;font:600 14px/1.3 "Inter Variable",system-ui,sans-serif}
.fg-solsticevale *{box-sizing:border-box}
.fg-solsticevale button{cursor:pointer;font:inherit;border:0;background:none;padding:0;color:inherit}
.fg-solsticevale button:focus-visible,.fg-solsticevale a:focus-visible{outline:3px solid #58e8ff;outline-offset:3px;box-shadow:0 0 0 4px #163057}
.fg-solsticevale .scenery{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-solsticevale{background:#103354}
.fg-solsticevale .aurora{transition:filter 1.2s}
.fg-solsticevale .veil{filter:blur(2px);animation:fgVeil calc(7s / var(--fg-rate,1)) ease-in-out infinite alternate}
.fg-solsticevale .v1{opacity:.65;animation-direction:alternate-reverse}
@keyframes fgVeil{from{transform:translate(-35px,-18px) skewX(12deg)}to{transform:translate(45px,12px) skewX(-10deg)}}

.fg-solsticevale button{position:absolute;bottom:7%;right:6%;display:flex;align-items:center;gap:7px;font-size:12px;letter-spacing:.015em;background:#10132e99;border:1px solid #fff6;backdrop-filter:blur(10px);padding:9px 15px;border-radius:30px;transition:background .3s}
.fg-solsticevale button:hover{background:#151632}

@media(prefers-reduced-motion:reduce){.fg-solsticevale *,.fg-solsticevale *::before,.fg-solsticevale *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
