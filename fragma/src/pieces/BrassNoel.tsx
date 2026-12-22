import { useState, useId } from "react"
import { Sun, Moon } from "lucide-react"
import { Snowfall } from "../fx/Snowfall"

export default function BrassNoel() {
  const uid = useId()
  const [lit, setLit] = useState(true)
  return (
    <div className="fg-brassnoel">
      <svg
        aria-hidden="true"
        className="scenery"
        viewBox="0 0 600 400"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {[
            ["#fff9ca", "#efbc63", "#814312", "#ffdb8a"],
            ["#ffc5a3", "#f04239", "#740f21", "#e64239"],
            ["#d4ebbb", "#349a80", "#01302e", "#3eac8c"],
          ].map((stops, i) => (
            <radialGradient id={uid + i} key={i} cx=".33" cy=".23" r=".81">
              {stops.map((c, j) => (
                <stop key={j} offset={[0, 0.38, 0.85, 1][j]} stopColor={c} />
              ))}
            </radialGradient>
          ))}
        </defs>
        <g style={{ opacity: lit ? 1 : 0, transition: "opacity .6s" }}>
          {Array.from({ length: 42 }, (_, i) => (
            <circle
              key={i}
              className="halo"
              style={{ animationDelay: -i * 0.68 + "s" }}
              cx={(i * 139) % 600}
              cy={(i * 71) % 400}
              r={(i % 6) * 4 + 2}
              fill="#ffd88b"
              filter="blur(5px)"
            />
          ))}
        </g>
        {[
          [54, 128, 36, 0],
          [149, 241, 63, 1],
          [293, 153, 84, 0],
          [444, 223, 61, 2],
          [543, 93, 44, 1],
        ].map(([x, y, r, k], i) => (
          <g key={i} transform={"translate(" + x + " 0)"}>
            <g
              className="pendant"
              style={{
                animationDelay: -i * 1.5 + "s",
                animationDuration: "calc(" + (3 + i * 0.39) + "s / var(--fg-rate,1))",
              }}
            >
              <path d={"M0 -18V" + (y - r)} stroke="#ffde84" strokeWidth="1.6" />
              <g transform={"translate(0 " + y + ") scale(" + r / 80 + ")"}>
                <rect x="-16" width="32" height="21" rx="5" y="-97" fill={"url(#" + uid + "0)"} />
                <circle r="80" fill={"url(#" + uid + k + ")"} />
                {Array.from({ length: 15 }, (_, j) => (
                  <path
                    key={j}
                    d={"M0 -80C" + (j - 7) * 15 + " -66 " + (j - 7) * 15 + " 66 0 80"}
                    fill="none"
                    stroke="#fff5be55"
                    strokeWidth="2"
                  />
                ))}
                <path
                  d="M-79 -15Q0 22 79 -15M-79 7Q0 44 79 7"
                  fill="none"
                  stroke="#ffe5a5"
                  strokeWidth="2"
                />
                {Array.from({ length: 11 }, (_, j) => (
                  <path
                    key={j}
                    transform={"translate(" + (j - 5) * 14 + " " + (13 - (j - 5) ** 2 * 0.53) + ")"}
                    d="M0 -7L4 0L0 7L-4 0Z"
                    fill="#fff3bf"
                  />
                ))}
                <ellipse
                  cx="-21"
                  cy="-48"
                  rx="22"
                  ry="9"
                  fill="#fff8"
                  transform="rotate(-35 -21 -48)"
                />
              </g>
            </g>
          </g>
        ))}
        {[0, 600].map((x) => (
          <g key={x} transform={"translate(" + x + " -24) scale(" + (x ? -1 : 1) + " 1)"}>
            {Array.from({ length: 9 }, (_, i) => (
              <g key={i} transform={"rotate(" + i * 11 + ") scale(" + (1.2 - (i % 3) * 0.25) + ")"}>
                {Array.from({ length: 26 }, (_, j) => (
                  <path
                    key={j}
                    d={
                      "M" +
                      j * 6 +
                      " 0l39 " +
                      (11 + Math.sin(j) * 9) +
                      "m-39 " +
                      (-11 - Math.sin(j) * 9) +
                      "l33 -18"
                    }
                    stroke={["#1c573f", "#308368", "#0a4438"][j % 3]}
                    strokeWidth="3"
                  />
                ))}
              </g>
            ))}
          </g>
        ))}
      </svg>
      <Snowfall seed={6} />
      <button type="button" aria-pressed={lit} onClick={() => setLit(!lit)}>
        {lit ? <Moon size={16} /> : <Sun size={16} />}
        {lit ? "Dim lights" : "Light up"}
      </button>
      <style>{`

.fg-brassnoel{position:relative;isolation:isolate;width:100%;height:100%;min-height:190px;overflow:hidden;container-type:size;display:grid;place-items:center;color:white;font:600 14px/1.3 "Inter Variable",system-ui,sans-serif}
.fg-brassnoel *{box-sizing:border-box}
.fg-brassnoel button{cursor:pointer;font:inherit;border:0;background:none;padding:0;color:inherit}
.fg-brassnoel button:focus-visible,.fg-brassnoel a:focus-visible{outline:3px solid #58e8ff;outline-offset:3px;box-shadow:0 0 0 4px #163057}
.fg-brassnoel .scenery{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-brassnoel{background:radial-gradient(ellipse at 42% 5%,#47705b,#043936 48%,#021815)}
.fg-brassnoel .halo{opacity:.25;animation:fgNoelGlow calc(3s / var(--fg-rate,1)) ease-in-out infinite alternate}
.fg-brassnoel .pendant{animation:fgNoelSwing ease-in-out infinite alternate}
@keyframes fgNoelGlow{from{opacity:.04}to{opacity:.46}}
@keyframes fgNoelSwing{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}

.fg-brassnoel button{position:absolute;bottom:7%;right:6%;display:flex;align-items:center;gap:7px;font-size:12px;letter-spacing:.015em;background:#10132e99;border:1px solid #fff6;backdrop-filter:blur(10px);padding:9px 15px;border-radius:30px;transition:background .3s}
.fg-brassnoel button:hover{background:#151632}

@media(prefers-reduced-motion:reduce){.fg-brassnoel *,.fg-brassnoel *::before,.fg-brassnoel *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
