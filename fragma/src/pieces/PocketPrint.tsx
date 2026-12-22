import { useState } from "react"
import { Download, Sun } from "lucide-react"

export default function PocketPrint() {
  const [printed, set] = useState(0)
  function save() {
    const anchor = document.createElement("a")
    anchor.href =
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 320"><rect width="500" height="320" fill="#ff6937"/><circle cx="250" cy="146" r="95" fill="#ffeaa5"/><path d="M0 300L223 165 360 210 500 135V320H0Z" fill="#39224f"/></svg>',
      )
    anchor.download = "Sundown.svg"
    anchor.click()
    set((x) => x + 1)
  }
  return (
    <div className="fg-pocketprint">
      <div className="scene14">
        <div className="printer14">
          <i key={printed}>
            <Sun />
          </i>
          <button type="button" onClick={save}>
            <Download />
            {printed ? "Save again" : "Save print"}
          </button>
        </div>
      </div>
      <style>{`
.fg-pocketprint{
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

background:#ffa389;
& .printer14{position:relative;margin-top:6em}
& button{width:14em;height:4.6em;color:white;font-weight:680;border-radius:1em;background:linear-gradient(#53326d,#281136);box-shadow:0 .4em #1c1028,0 1em 2em #65222670}
& i{position:absolute;inset:auto 1.4em 91%;display:grid;place-items:center;background:#ff6937;height:7.5em;border:.48em solid #fff1dc;box-shadow:0 .25em 1em #3e091b48;animation:fgPaper14 calc(.8s / var(--rate)) steps(10)}
& i:before{content:"";position:absolute;inset:0;background:#39224f;clip-path:polygon(0 94%,45% 52%,72% 66%,100% 42%,100% 100%,0 100%);z-index:1}
& i svg.lucide{width:3.85em;height:3.85em;background:#ffeaa5;border-radius:50%;color:transparent}

}
@keyframes fgPaper14{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0)}}
@media(prefers-reduced-motion:reduce){.fg-pocketprint *,.fg-pocketprint *::before,.fg-pocketprint *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
