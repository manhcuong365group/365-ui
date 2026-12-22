import { useState } from "react"
import { RefreshCw } from "lucide-react"

export default function InkProof() {
  const [shade, set] = useState(221)
  const [dark, toggle] = useState(true)
  const paper = [shade, Math.max(0, shade - 22), Math.max(0, shade - 90)]
  const ink = dark ? [26, 25, 43] : [255, 255, 255]
  function luma(rgb: number[]) {
    return rgb.reduce((sum, n, i) => {
      const k = n / 255
      return (
        sum +
        [0.2126, 0.7152, 0.0722][i] * (k <= 0.04045 ? k / 12.92 : ((k + 0.055) / 1.055) ** 2.4)
      )
    }, 0)
  }
  const a = luma(paper),
    b = luma(ink)
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
  return (
    <div className="fg-inkproof">
      <div className="scene14">
        <section>
          <div
            className="proof14 spread14"
            style={{
              backgroundColor: "rgb(" + paper.join(",") + ")",
              color: "rgb(" + ink.join(",") + ")",
            }}
          >
            <b>Aa</b>
            <strong role="status">{ratio.toFixed(2)}∶1</strong>
          </div>
          <div className="spread14">
            <input
              type="range"
              min="51"
              max="255"
              aria-label="Paper shade"
              value={shade}
              onChange={(e) => set(Number(e.target.value))}
            />
            <button type="button" onClick={() => toggle(!dark)}>
              <RefreshCw />
              Ink
            </button>
          </div>
        </section>
      </div>
      <style>{`
.fg-inkproof{
position:relative;width:100%;height:100%;container-type:size;overflow:hidden;isolation:isolate;
& *,& *::before,& *::after{box-sizing:border-box}
& .scene14{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;font:520 min(3.15cqw,4.6cqh,30px)/1.28 "Inter Variable",system-ui,sans-serif;letter-spacing:-.025em;--rate:var(--fg-rate,1)}
& button,& input,& select{font:inherit;letter-spacing:inherit;color:inherit;border:0;background:none;padding:0;min-width:0}
& button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.52em;transition:transform calc(.22s / var(--rate)),background-color calc(.25s / var(--rate))}
& button:hover{filter:brightness(1.08)}
& button:active{transform:scale(.955)}
& :focus-visible{outline:.14em solid #5592ff;outline-offset:.18em}
& svg.lucide{width:1.35em;height:1.35em;flex:none}
& .row14,& .spread14{display:flex;align-items:center;gap:.64em}
& .spread14{justify-content:space-between}
& .tag14{font:650 .77em/1.3 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.09em}
& .headline14{font-size:2.22em;line-height:1.04;letter-spacing:-.06em}

background:#1b1920;color:white;
& section{width:24em}
& .proof14{padding:1.5em;border-radius:1.2em;margin-bottom:1.4em}
& b{font:7em/1 Georgia;letter-spacing:-.1em}
& strong{font-size:1.55em}
& input{width:15em;accent-color:#ffe5ad}
& button{background:#fff2;padding:.75em 1.23em;border-radius:2em}
}

@media(prefers-reduced-motion:reduce){.fg-inkproof *,.fg-inkproof *::before,.fg-inkproof *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
