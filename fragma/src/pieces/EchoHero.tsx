import { useState } from "react"
import { ArrowUpRight, ArrowRight, ArrowLeft, Disc3 } from "lucide-react"

export default function EchoHero() {
  const [index, turn] = useState(0),
    [details, open] = useState(false)
  const artists = ["Echo\nForm", "Blue\nRoom", "Sun\nTape"]
  return (
    <div className="fg-echohero">
      <div className="scene">
        <div className="poster" style={{ background: ["#ff603a", "#587af4", "#f4d655"][index] }}>
          <div className="spread">
            <b className="row">
              <Disc3 />
              FM.STUDIO
            </b>
            <small className="tiny">Live / 0{index + 1}</small>
          </div>
          <div className="disc" style={{ transform: "rotate(" + index * 108 + "deg)" }}>
            <i />
          </div>
          <div className="headline" key={index}>
            {artists[index]}
          </div>
          <div className="spread">
            <button className="ticket" aria-expanded={details} onClick={() => open(!details)}>
              {details ? "Close" : "Lineup"}
              <ArrowUpRight />
            </button>
            <div className="row">
              <button aria-label="Previous poster" onClick={() => turn((index + 2) % 3)}>
                <ArrowLeft />
              </button>
              <button aria-label="Next poster" onClick={() => turn((index + 1) % 3)}>
                <ArrowRight />
              </button>
            </div>
          </div>
          {details && (
            <div className="setlist">
              {artists.map((v, i) => (
                <button
                  key={v}
                  onClick={() => {
                    turn(i)
                    open(false)
                  }}
                >
                  {19 + i}:00　{v}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <style>{`
.fg-echohero {
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  & *, & *::before, & *::after{box-sizing:border-box}
  & .scene{position:absolute;inset:0;overflow:auto;scrollbar-width:thin;display:grid;place-items:center;font:500 min(3.1cqw,4.6cqh,24px)/1.32 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.02em}
  & button,& input,& textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;padding:0;background:none;min-width:0}
  & button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.48em;transition:background calc(.22s / var(--fg-rate,1)),transform calc(.22s / var(--fg-rate,1))}
  & button:hover{filter:brightness(1.1)}
  & button:active{transform:scale(.96)}
  & button:disabled{opacity:.55;cursor:default}
  & :focus-visible{outline:2px solid #669dff;outline-offset:2px}
  & svg.lucide{width:1.28em;height:1.28em;flex:none}
  & .row{display:flex;align-items:center;gap:.6em}
  & .spread{display:flex;align-items:center;justify-content:space-between;gap:.6em}
  & .tiny{font:600 .74em/1.25 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}

& .scene{background:#121112;color:#151313}
& .poster{isolation:isolate;width:100%;height:100%;position:relative;overflow:hidden;padding:1.55em;display:flex;flex-direction:column;justify-content:space-between;transition:background .5s}
& .disc{width:min(62cqw,87cqh);aspect-ratio:1;position:absolute;top:8%;right:-9%;z-index:-1;border-radius:50%;background:repeating-radial-gradient(circle,#0000 0 2px,#0009 2.5px 4px),conic-gradient(#090909,#676367,#070707 22%,#191719 46%,#888,#111 68%,#121212);box-shadow:-1em 1em 2em #12050040;display:grid;place-items:center;transition:transform calc(1.1s / var(--fg-rate,1)) cubic-bezier(.2,.7,.1,1)}
& .disc i{width:37%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#130c0a 0 6%,transparent 6%),repeating-linear-gradient(32deg,#fff5cd 0 .6em,#ff7a37 .6em .74em)}
& .headline{font:900 7em/.76 "Inter Variable",system-ui;letter-spacing:-.105em;white-space:pre-line;animation:fgEcho .55s;color:#fff9df;mix-blend-mode:normal}
& .ticket,& .row button{background:#161311;color:white;padding:.72em 1.14em;border-radius:2em}
& .row button{padding:.7em;background:#fff9df;color:#111}
& .setlist{position:absolute;bottom:5em;left:1.55em;display:grid;justify-items:start;background:#fff9df;padding:1em;border-radius:.8em;box-shadow:0 .6em 2em #0003}
& .setlist button{padding:.62em}
& .tiny{background:#fff9df;padding:.5em}

}
@media(prefers-reduced-motion:reduce){.fg-echohero *{animation:none!important;transition:none!important}}
@keyframes fgEcho{from{transform:translateY(.5em);opacity:.4}}`}</style>
    </div>
  )
}
