import { useState } from "react"
import { ShoppingBag, Plus, Minus, Gift } from "lucide-react"
import { Snowfall } from "../fx/Snowfall"

export default function HollyMarket() {
  const [open, show] = useState(false)
  const [count, change] = useState(1)
  return (
    <div className="fg-hollymarket">
      <Snowfall seed={2} />
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            show(false)
            e.currentTarget.querySelector("button")?.focus()
          }
        }}
        data-open={open}
      >
        <Snowfall trim="cap" />
        <Snowfall trim="lights" />
        <svg aria-hidden="true" viewBox="0 0 60 60" width="41">
          {[0, 1, 2].map((i) => (
            <g key={i} transform={"rotate(" + i * 120 + " 30 30)"}>
              <path
                fill={i === 1 ? "#008461" : "#106049"}
                d="M30 31Q29 22 16 21Q25 16 19 10Q27 12 30 0Q33 12 42 10Q36 16 44 21Q33 22 30 31"
              />
              <path stroke="#adc65b" d="M30 30V8" />
            </g>
          ))}
          {[
            [25, 26],
            [36, 26],
            [30, 36],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="6.5" fill="#e42b35" stroke="#ac131e" />
          ))}
        </svg>
        <strong>
          Holly <em>&amp; Co.</em>
        </strong>
        <button
          type="button"
          className="bag"
          onClick={() => show(!open)}
          aria-label={"Shopping bag, " + count + " items"}
          aria-expanded={open}
        >
          <ShoppingBag size={18} />
          {count}
        </button>
        {open && (
          <div className="basket">
            <Gift size={18} />
            Gift box
            <button
              type="button"
              aria-label="Remove one"
              disabled={!count}
              onClick={() => change(count - 1)}
            >
              <Minus size={16} />
            </button>
            <span aria-live="polite">{count}</span>
            <button type="button" aria-label="Add one" onClick={() => change(count + 1)}>
              <Plus size={16} />
            </button>
          </div>
        )}
      </header>
      <style>{`

.fg-hollymarket{position:relative;isolation:isolate;width:100%;height:100%;min-height:190px;overflow:hidden;container-type:size;display:grid;place-items:center;color:white;font:600 14px/1.3 "Inter Variable",system-ui,sans-serif}
.fg-hollymarket *{box-sizing:border-box}
.fg-hollymarket button{cursor:pointer;font:inherit;border:0;background:none;padding:0;color:inherit}
.fg-hollymarket button:focus-visible,.fg-hollymarket a:focus-visible{outline:3px solid #58e8ff;outline-offset:3px;box-shadow:0 0 0 4px #163057}
.fg-hollymarket .scenery{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}

.fg-hollymarket{background:repeating-linear-gradient(90deg,transparent 0 31px,#fff1 32px 47px),repeating-linear-gradient(0deg,transparent 0 31px,#fff1 32px 47px),radial-gradient(#235e43,#002e25)}
.fg-hollymarket header{width:min(87%,540px);display:flex;position:relative;align-items:center;gap:2%;background:#fff5dc;color:#104434;border-radius:16px;padding:14px 4% 11px;box-shadow:inset 0 -4px #d0b989,0 10px 28px #001d19ab;transform:translateY(-10px);transition:transform .35s}
.fg-hollymarket strong{font:800 clamp(18px,5.6cqw,33px)/1 Georgia,serif;letter-spacing:-.05em}
.fg-hollymarket em{color:#bf2031}
.fg-hollymarket button{display:flex;align-items:center;justify-content:center;gap:6px;background:#b31930;color:white;height:38px;min-width:36px;border-radius:25px}
.fg-hollymarket .bag{margin-left:auto;padding:0 13px}
.fg-hollymarket button:hover{background:#8e1831}
.fg-hollymarket header[data-open=true]{transform:translateY(-35px)}
.fg-hollymarket .basket{position:absolute;right:0;top:calc(100% + 7px);width:min(100%,270px);padding:9px 12px;display:flex;align-items:center;gap:8px;background:#fff5dc;border-radius:16px;box-shadow:0 8px 20px #001d1980;animation:fgHollyPop calc(.36s / var(--fg-rate,1)) ease-out}
.fg-hollymarket .basket button:first-of-type{margin-left:auto}
.fg-hollymarket .basket button:disabled{opacity:.5}
@keyframes fgHollyPop{from{opacity:0;transform:translateY(-10px) scale(.94)}}

@media(prefers-reduced-motion:reduce){.fg-hollymarket *,.fg-hollymarket *::before,.fg-hollymarket *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
