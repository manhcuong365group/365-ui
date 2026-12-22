import { useState, useRef } from "react"
import { Shapes, Eraser } from "lucide-react"

export default function PixelStamp() {
  const patterns = [
    [
      "00000000000",
      "00111011100",
      "01111111110",
      "01111111110",
      "00111111100",
      "00011111000",
      "00001110000",
      "00000100000",
      "00000000000",
    ],
    [
      "00000100000",
      "00001110000",
      "00001110000",
      "00011111000",
      "01111111110",
      "00011111000",
      "00001110000",
      "00001110000",
      "00000100000",
    ],
    [
      "00000000000",
      "00010001000",
      "00010001000",
      "00000000000",
      "01000000010",
      "00100000100",
      "00011111000",
      "00000000000",
      "00000000000",
    ],
  ].map((p) => p.join("").split("").map(Number))
  const [index, choose] = useState(0),
    [dots, draw] = useState(patterns[0])
  const [focus, move] = useState(49)
  const paint = useRef(0)
  function mark(i: number, value: number) {
    draw((old) => old.map((v, j) => (j === i ? value : v)))
  }

  return (
    <div className="fg-pixelstamp">
      <section>
        <div
          role="group"
          aria-label="LED pixels"
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return
            e.currentTarget.setPointerCapture(e.pointerId)
            const i = Number((e.target as HTMLElement).dataset.pixel)
            if (!Number.isInteger(i)) return
            paint.current = 1 - dots[i]
            mark(i, paint.current)
            move(i)
          }}
          onPointerMove={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
            const r = e.currentTarget.getBoundingClientRect()
            const x = Math.floor(((e.clientX - r.left) / r.width) * 11),
              y = Math.floor(((e.clientY - r.top) / r.height) * 9)
            if (x >= 0 && x < 11 && y >= 0 && y < 9) mark(x + 11 * y, paint.current)
          }}
        >
          {dots.map((v, i) => (
            <button
              type="button"
              data-pixel={i}
              key={i}
              aria-pressed={!!v}
              aria-label={"Pixel " + (i + 1)}
              tabIndex={focus === i ? 0 : -1}
              onClick={(e) => {
                if (!e.detail) mark(i, 1 - v)
              }}
              onKeyDown={(e) => {
                const step = (
                  { ArrowUp: -11, ArrowDown: 11, ArrowLeft: -1, ArrowRight: 1 } as Record<
                    string,
                    number
                  >
                )[e.key]
                if (!step) return
                e.preventDefault()
                const next = Math.min(98, Math.max(0, i + step))
                move(next)
                e.currentTarget.parentElement!.querySelectorAll("button")[next].focus()
              }}
            />
          ))}
        </div>
        <aside>
          <b>PIX.0{index + 1}</b>
          <button
            type="button"
            aria-label="Next stamp"
            onClick={() => {
              const n = (index + 1) % 3
              choose(n)
              draw(patterns[n])
            }}
          >
            <Shapes size={20} />
          </button>
          <button type="button" aria-label="Clear pixels" onClick={() => draw(dots.map(() => 0))}>
            <Eraser size={18} />
          </button>
        </aside>
      </section>
      <style>{`
.fg-pixelstamp{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:linear-gradient(140deg,#e4ff79,#80bd43);color:#eef2db;
& section{width:min(76cqw,117cqh,402px);display:flex;align-items:center;justify-content:space-between;background:linear-gradient(145deg,#343532,#171916);padding:min(3.2cqw,5cqh,17px);border-radius:25px;box-shadow:inset 0 2px 1px #fff6,0 4px 0 #050506,0 18px 23px -7px #16210080}
& div{display:grid;grid-template-columns:repeat(11,1fr);width:72%;background:#0d0f0b;aspect-ratio:11/9;border-radius:12px;box-shadow:0 1px 1px #fff6,inset 0 3px 8px black;touch-action:none}
& div button{position:relative}
& div button:after{pointer-events:none;content:"";position:absolute;inset:15%;border-radius:50%;background:#272922;transition:background calc(.24s / var(--fg-rate,1)),box-shadow .25s}
& div button[aria-pressed=true]:after{background:var(--fg-accent,#d1ff47);box-shadow:0 0 8px #b6ff32a8,inset 0 1px 1px #fff}
& aside{width:24%;display:grid;place-items:center;gap:clamp(4px,2cqw,14px)}
& b{font:600 clamp(9px,2.6cqw,14px) monospace}
& aside button{border-radius:50%;background:#343833;box-shadow:0 2px 4px #000,inset 0 1px 1px #727772;width:clamp(36px,11cqw,57px);aspect-ratio:1}
& aside button:active{scale:.91}
}

@media(prefers-reduced-motion:reduce){.fg-pixelstamp *,.fg-pixelstamp *::before,.fg-pixelstamp *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
