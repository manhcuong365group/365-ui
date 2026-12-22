import { useState, type CSSProperties } from "react"
import { Minus, Plus } from "lucide-react"

export default function TideGauge({
  initial = 62,
  onChange,
}: {
  initial?: number
  onChange?: (percent: number) => void
} = {}) {
  const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)))
  const [value, set] = useState(clamp(initial))
  function update(n: number) {
    const next = clamp(n)
    set(next)
    onChange?.(next)
  }
  function drag(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    update((100 * (rect.bottom - e.clientY)) / rect.height)
  }
  return (
    <div className="fg-tidegauge" style={{ "--level": value + "%" } as CSSProperties}>
      <button
        type="button"
        aria-label="Decrease level"
        disabled={value === 0}
        onClick={() => update(value - 5)}
      >
        <Minus size={19} />
      </button>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Water level"
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-valuetext={value + "%"}
        onKeyDown={(e) => {
          const next = (
            {
              ArrowLeft: value - 1,
              ArrowDown: value - 1,
              ArrowRight: value + 1,
              ArrowUp: value + 1,
              PageUp: value + 10,
              PageDown: value - 10,
              Home: 0,
              End: 100,
            } as Record<string, number>
          )[e.key]
          if (next === undefined) return
          e.preventDefault()
          update(next)
        }}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          e.currentTarget.focus({ preventScroll: true })
          drag(e)
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) drag(e)
        }}
      >
        <div className="sea">
          {[0, 1].map((i) => (
            <svg key={i} viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M0 20 Q50 0 100 20 T200 20 T300 20 T400 20 V42 H0 Z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
          ))}
          {Array.from({ length: 12 }, (_, i) => (
            <i
              key={i}
              style={{
                left: 6 + ((i * 33.7) % 88) + "%",
                width: 1 + (i % 4) * 0.7 + "%",
                animationDelay: -i * 0.47 + "s",
              }}
            />
          ))}
        </div>
        <strong>
          {value}
          <small>%</small>
        </strong>
      </div>
      <button
        type="button"
        aria-label="Increase level"
        disabled={value === 100}
        onClick={() => update(value + 5)}
      >
        <Plus size={19} />
      </button>
      <style>{`
.fg-tidegauge{
  width:100%;height:100%;min-height:170px;container-type:size;display:flex;align-items:center;justify-content:center;gap:4cqw;color:white;overflow:hidden;
  background:radial-gradient(ellipse 42% 12% at 50% 89%,#005bac60,transparent),radial-gradient(ellipse 64% 160% at 50% 124%,#003e62 1%,#041931 44%,#020817 89%);
  & button{display:grid;place-items:center;width:clamp(34px,10cqw,48px);aspect-ratio:1;padding:0;border:1px solid #d7fcff55;background:#abdeff12;border-radius:50%;color:#faffff;cursor:pointer}
  & button:hover{background:#b7faff32}
  & button:disabled{opacity:.35;cursor:default}
  & :focus-visible{outline:2px solid #a6f8ff;outline-offset:4px}
  & [role=slider]{--water:var(--fg-accent,#14f8e2);position:relative;isolation:isolate;border-radius:50%;width:min(50cqw,76cqh,365px);aspect-ratio:1;cursor:ns-resize;touch-action:none;overflow:hidden;user-select:none;display:grid;place-items:center;container-type:inline-size;background:radial-gradient(circle at 50% 40%,#04243d 40%,#167c9859 65%,#bfdfffba 75%);box-shadow:0 24px 25px -17px #000c,0 20px 37px -20px #22e7ff,0 0 1px 1px #adf8ff}
  & [role=slider]:after{content:"";position:absolute;inset:0;border-radius:50%;box-shadow:inset 1px 2px 2px #fff,inset 0 -2px 3px #86e8ff,inset 3px -6px 9px #000c27ab,inset -5px -4px 15px #85fcff9c,inset 0 0 1px 7px #130f285e;
    background:radial-gradient(ellipse 23% 6% at 36% 9%,#fbffffd6,transparent),radial-gradient(ellipse 31% 12% at 45% 10%,#cceeff7a,transparent),radial-gradient(ellipse 38% 8% at 46% 94%,#86efff96,transparent)}
  & .sea{position:absolute;left:0;top:calc(100% - var(--level));height:110%;width:100%;background:linear-gradient(transparent 5%,#00ceda 5%,#0469e9 29%,#001751 80%);transition:top calc(.38s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.26,1.35,.45,1))}
  & .sea:before{content:"";position:absolute;inset:5% 0 0;background:radial-gradient(ellipse 63% 39% at 43% -2%,var(--water),transparent)}
  & .sea svg{position:absolute;top:-10cqw;left:0;width:200%;height:20cqw;mask-image:linear-gradient(black 64%,transparent 98%);color:#b6fffa;fill:var(--water);animation:tideFlow calc(3.3s / var(--fg-rate,1)) infinite linear}
  & [aria-valuenow="0"] .sea{top:110%}
  & [aria-valuenow="100"] .sea{top:-6%}
  & .sea svg:first-child{top:-12cqw;opacity:.55;animation-duration:calc(4.5s / var(--fg-rate,1));animation-direction:reverse}
  & .sea i{position:absolute;top:0;aspect-ratio:1;border-radius:50%;box-shadow:inset 1px 1px 1px #edffffad,inset -1px -1px 2px #57eeff77;animation:tideRise calc(5s / var(--fg-rate,1)) linear infinite}
  & strong{position:relative;display:flex;align-items:baseline;font:550 28cqw/1 system-ui,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.08em;text-shadow:0 2px 6px #00356e99,0 1px 14px #00335f}
  & small{font-size:11cqw;margin-left:.22em;letter-spacing:0}
}
@keyframes tideFlow{to{translate:-50%}}
@keyframes tideRise{0%{translate:0 100cqw}85%{opacity:1}100%{translate:3cqw 0;opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-tidegauge *{transition:none!important;animation:none!important}.fg-tidegauge i{display:none}}
`}</style>
    </div>
  )
}
