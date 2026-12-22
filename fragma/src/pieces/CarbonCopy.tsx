import { useState, useEffect } from "react"
import { Copy, Check, Link } from "lucide-react"

export default function CarbonCopy({ url }: { url?: string } = {}) {
  const [status, set] = useState("Copy link")
  useEffect(() => {
    if (status === "Copy link") return
    const id = setTimeout(() => set("Copy link"), 2300)
    return () => clearTimeout(id)
  }, [status])
  async function copy() {
    try {
      await navigator.clipboard.writeText(url ?? window.location.href)
      set("Copied")
    } catch {
      set("Copy failed")
    }
  }
  return (
    <div className="fg-carboncopy">
      <div className="scene14">
        <button type="button" onClick={copy} aria-live="polite" data-copied={status === "Copied"}>
          <span>{status === "Copied" ? <Check /> : <Copy />}</span>
          <b>{status}</b>
        </button>
      </div>
      <style>{`
.fg-carboncopy{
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

background:repeating-linear-gradient(125deg,#fff1 0 .09em,transparent .09em 3em),linear-gradient(145deg,#0d2db4,#347ffa 55%,#1237bf);
& button{color:#eef9ff;position:relative;isolation:isolate;width:13em;height:4.6em;border-radius:1.1em;gap:1em}
& button:before,& button:after{position:absolute;content:"";inset:0;background:#8af8ed;border-radius:inherit;z-index:-2;transform:translate(-.55em,-.65em) rotate(-6deg);transition:transform calc(.36s / var(--rate));box-shadow:0 1em 1.4em #020c4859}
& button:after{z-index:-1;background:#102258;transform:none;border:1px solid #fff6}
& button[data-copied=true]:before{transform:translate(0,.2em)}
& button[data-copied=true]:after{background:#b3fce2}
& button[data-copied=true]{color:#133532}
& b{font-size:1.3em}

}

@media(prefers-reduced-motion:reduce){.fg-carboncopy *,.fg-carboncopy *::before,.fg-carboncopy *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
