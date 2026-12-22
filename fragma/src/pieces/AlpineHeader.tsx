import { useState, useId } from "react"
import { MountainSnow, Menu, X, Snowflake } from "lucide-react"
import { Snowfall } from "../fx/Snowfall"

export default function AlpineHeader({
  onNavigate,
}: { onNavigate?: (label: string) => void } = {}) {
  const uid = useId()
  const [open, show] = useState(false)
  const [title, choose] = useState("Alpine Club")
  return (
    <div className="fg-alpineheader">
      <svg
        className="scenery"
        aria-hidden="true"
        viewBox="0 0 600 400"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={uid} x2="0" y2="1">
            <stop stopColor="#244583" />
            <stop offset=".58" stopColor="#97d1f3" />
            <stop offset="1" stopColor="#efb0b7" />
          </linearGradient>
        </defs>
        <rect width="600" height="400" fill={"url(#" + uid + ")"} />
        <circle
          cx="414"
          cy="115"
          r="57"
          fill="#fff8e7"
          style={{ filter: "drop-shadow(0 0 20px white)" }}
        />
        {[0, 1, 2].map((k) => (
          <g key={k} transform={"translate(0 " + k * 48 + ")"}>
            <path
              fill={["#779cce", "#5778ae", "#314e82"][k]}
              d={
                "M-100 450V240" +
                Array.from(
                  { length: 9 },
                  (_, i) => "L" + (i * 94 - 75) + " " + (151 + 67 * Math.sin(i * 4 + k * 2.1)),
                ).join("") +
                "V450Z"
              }
            />
            {Array.from({ length: 9 }, (_, i) => {
              const y = 151 + 67 * Math.sin(i * 4 + k * 2.1)
              return y < 146 ? (
                <path
                  key={i}
                  transform={"translate(" + (i * 94 - 75) + " " + y + ")"}
                  fill="#f3fbff"
                  d="M-49 57L0 0L47 59L13 33L19 53L-4 24L-24 51L-18 33Z"
                />
              ) : null
            })}
          </g>
        ))}
        <path fill="#edf9ff" d="M0 289Q178 362 327 318T600 283V400H0Z" />
        {Array.from({ length: 44 }, (_, i) => (
          <path
            key={i}
            fill={i % 2 ? "#0f315d" : "#1e4374"}
            transform={
              "translate(" +
              i * 14 +
              " " +
              (346 + Math.sin(i * 0.22) * 14 + Math.sin(i * 57) * 9) +
              ") scale(" +
              (Math.abs(Math.sin(i * 13.2)) * 0.64 + 0.19) +
              ")"
            }
            d="M0 -93L-17 -50L-10 -53L-25 -27L-14 -32L-34 0H-3V16H3V0H34L15 -32L25 -27L9 -52L17 -50Z"
          />
        ))}
        <path fill="#b7dcff" d="M0 332Q230 397 600 319V400H0Z" />
        <path stroke="#223965" strokeWidth="2" d="M-20 12L620 153" />
        <g className="cable">
          <path d="M0 0V21" stroke="#182e52" strokeWidth="4" />
          <rect x="-24" width="48" height="33" y="19" rx="10" fill="#ca2f44" />
          <rect x="-20" width="40" height="14" y="23" rx="4" fill="#152343" />
          <path stroke="#fff" strokeWidth="4" d="M-21 20H21" />
        </g>
      </svg>
      <Snowfall seed={8} />
      <header
        data-open={open}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            show(false)
            e.currentTarget.querySelector("button")?.focus()
          }
        }}
      >
        <Snowfall trim="cap" />
        <MountainSnow size={27} />
        <strong>{title}</strong>
        <Snowflake className="ice" size={19} />
        <button
          type="button"
          aria-label="Cabin menu"
          aria-expanded={open}
          onClick={() => show(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        {open && (
          <nav aria-label="Cabin menu">
            {["Alpine Club", "Trails", "Lodging"].map((label) => (
              <button
                type="button"
                key={label}
                aria-pressed={title === label}
                onClick={(e) => {
                  choose(label)
                  show(false)
                  onNavigate?.(label)
                  e.currentTarget.closest("header")?.querySelector("button")?.focus()
                }}
              >
                {label}
              </button>
            ))}
          </nav>
        )}
      </header>
      <style>{`

.fg-alpineheader{position:relative;isolation:isolate;width:100%;height:100%;min-height:190px;overflow:hidden;container-type:size;display:grid;place-items:center;color:white;font:600 14px/1.3 "Inter Variable",system-ui,sans-serif}
.fg-alpineheader *{box-sizing:border-box}
.fg-alpineheader button{cursor:pointer;font:inherit;border:0;background:none;padding:0;color:inherit}
.fg-alpineheader button:focus-visible,.fg-alpineheader a:focus-visible{outline:3px solid #58e8ff;outline-offset:3px;box-shadow:0 0 0 4px #163057}
.fg-alpineheader .scenery{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-alpineheader{background:#6c9ac1}
.fg-alpineheader .cable{transform:translate(138px,47px);animation:fgCable calc(17s / var(--fg-rate,1)) linear infinite;animation-delay:calc(-5s / var(--fg-rate,1))}
.fg-alpineheader header{display:flex;align-items:center;position:relative;width:min(86%,550px);gap:10px;padding:12px 4% 9px;border-radius:16px;background:#102a51b8;backdrop-filter:blur(var(--fg-frost,16px));border:1px solid #e4f6ffc4;box-shadow:0 8px 24px #1429554f;transition:transform .3s}
.fg-alpineheader strong{font-size:clamp(16px,4.6cqw,24px);letter-spacing:-.03em}
.fg-alpineheader .ice{margin-left:auto;animation:fgIce calc(12s / var(--fg-rate,1)) linear infinite}
.fg-alpineheader header[data-open=true]{transform:translateY(-28px)}
.fg-alpineheader button{display:grid;place-items:center;min-height:38px;min-width:36px;border-radius:9px}
.fg-alpineheader button:hover,.fg-alpineheader button[aria-pressed=true]{background:#fff3}
.fg-alpineheader nav{position:absolute;top:calc(100% + 6px);left:0;width:100%;display:flex;padding:5px;border-radius:15px;background:#132d52f5;animation:fgCabins .28s ease-out}
.fg-alpineheader nav button{flex:1;font-size:clamp(11px,3.2cqw,14px)}
@keyframes fgCable{from{transform:translate(-35px,9px)}to{transform:translate(635px,157px)}}
@keyframes fgIce{to{transform:rotate(360deg)}}
@keyframes fgCabins{from{transform:translateY(-8px);opacity:0}}

@media(prefers-reduced-motion:reduce){.fg-alpineheader *,.fg-alpineheader *::before,.fg-alpineheader *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
