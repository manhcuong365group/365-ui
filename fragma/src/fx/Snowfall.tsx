import { memo, useId as useSnowId } from "react"

// Three seamless tiles move as layers. No timer, particle state or animation loop.
export const Snowfall = memo(function Snowfall({
  trim,
  seed = 0,
  wind = false,
}: {
  seed?: number
  trim?: "cap" | "lights"
  wind?: boolean
}) {
  const id = useSnowId()
  const base = { position: "absolute", pointerEvents: "none", width: "100%", left: 0 } as const
  if (trim === "cap")
    return (
      <svg
        aria-hidden="true"
        style={{
          ...base,
          top: -9,
          height: 23,
          overflow: "visible",
          filter: "drop-shadow(0 2px 0 #bfdeec)",
        }}
        viewBox="0 0 400 23"
        preserveAspectRatio="none"
      >
        <path
          fill="#fff"
          d="M0 17Q3 2 29 5Q51 -1 83 6Q102 10 117 6T160 6Q189 0 205 4T259 6Q288 -2 315 5Q323 8 358 5Q398 1 400 18Q392 12 383 13Q379 13 378 19Q374 26 370 17T351 13Q334 15 300 11T243 13Q239 13 238 18Q232 24 229 15Q226 11 202 13T139 12Q106 9 88 14Q66 18 50 12Q40 11 39 19Q34 27 29 16Q25 9 0 17Z"
        />
      </svg>
    )
  if (trim === "lights")
    return (
      <svg
        aria-hidden="true"
        style={{ ...base, top: "100%", height: 48, overflow: "visible" }}
        viewBox="0 0 400 48"
        preserveAspectRatio="none"
      >
        <path d="M0 0Q100 60 200 0Q300 60 400 0" fill="none" stroke="#152720" strokeWidth="2" />
        {Array.from({ length: 16 }, (_, i) => {
          const x = i * 25 + 12.5,
            t = (x % 200) / 200,
            c = ["#ff6056", "#ffdf69", "#61f9d7", "#ffa855"][i % 4]
          return (
            <g
              key={i}
              transform={
                "translate(" + x + " " + 120 * t * (1 - t) + ") rotate(" + (t * 52 - 26) + ")"
              }
            >
              <path stroke="#162925" strokeWidth="5" d="M0 0v6" />
              <ellipse
                cy="10"
                rx="4"
                ry="6"
                fill={c}
                style={{
                  filter: "drop-shadow(0 0 5px " + c + ")",
                  animation:
                    "fgSnowBulb calc(2s / var(--fg-rate,1)) ease-in-out " +
                    -i * 0.47 +
                    "s infinite alternate",
                }}
              />
              <ellipse cx="-1" cy="8" rx="1" ry="2" fill="white" />
            </g>
          )
        })}
        <style>{`@keyframes fgSnowBulb{0%,30%{opacity:.5}75%,100%{opacity:1}}`}</style>
      </svg>
    )
  return (
    <div
      aria-hidden="true"
      className="fg-snowfall"
      style={{
        ...base,
        inset: 0,
        overflow: "hidden",
        transition: "transform .6s",
        transform: wind ? "skewX(-24deg) scale(1.5)" : "none",
      }}
    >
      {(wind ? [184, 108, 60] : [108, 56, 18]).map((count, k) => (
        <svg
          key={k}
          style={{
            ...base,
            top: "-100%",
            width: "104%",
            left: "-2%",
            height: "200%",
            opacity: [0.54, 0.89, 0.74][k],
            animation:
              "fgSnowDrop calc(" +
              ([16, 10, 6][k] + (seed % 5) * 0.34) +
              "s / var(--fg-rate,1)) linear infinite",
          }}
          viewBox="0 0 600 800"
          preserveAspectRatio="none"
        >
          <g id={id + k} fill="white">
            {Array.from({ length: count }, (_, i) => {
              const x = (i * 233 + 19 * k + 97 * seed) % 600,
                y = (i * i * 7 + 97 * i + 53 * k + 39 * seed + ((i * seed) % 7) * 25) % 400
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r={(1 + k * 0.98) * (0.65 + (i % 7) / 13)}
                  opacity={0.55 + (i % 6) * 0.09}
                />
              )
            })}
          </g>
          <use href={"#" + id + k} y="400" />
        </svg>
      ))}
      <style>{`@keyframes fgSnowDrop{0%{transform:translateY(0)}25%{transform:translate(1.4%,12.5%)}75%{transform:translate(-1.4%,37.5%)}100%{transform:translateY(50%)}}
      @media(prefers-reduced-motion:reduce){.fg-snowfall,.fg-snowfall svg{animation:none!important;transition:none!important}}`}</style>
    </div>
  )
})
