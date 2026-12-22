import { useState } from "react"
import { Home, Compass, Heart, User } from "lucide-react"

export default function LunarBar({ onSelect }: { onSelect?: (index: number) => void } = {}) {
  const [index, go] = useState(0)
  const items = ["Home", "Explore", "Favorites", "Profile"]
  return (
    <div className="fg-lunarbar">
      <div className="scene14">
        <div className="tracker14">
          <strong key={index}>{items[index]}</strong>
          <nav aria-label="Bottom navigation">
            <i style={{ transform: "translateX(" + index * 100 + "%)" }} />
            {[Home, Compass, Heart, User].map((Icon, i) => (
              <button
                type="button"
                key={i}
                onClick={() => {
                  go(i)
                  onSelect?.(i)
                }}
                aria-label={items[i]}
                aria-pressed={index === i}
              >
                <Icon />
              </button>
            ))}
          </nav>
        </div>
      </div>
      <style>{`
.fg-lunarbar{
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

& .tracker14{text-align:center}
& strong{display:block;font-size:2.5em;letter-spacing:-.07em;margin-bottom:1.4em;animation:fgMoon14 calc(.4s / var(--rate))}
& nav{position:relative;display:flex;padding:.5em;border-radius:4em;box-shadow:0 1em 2em #1008222e}
& button,& i{width:5.55em;height:4em;position:relative;border-radius:4em}
& button svg.lucide{width:1.65em;height:1.65em}
& i{position:absolute;display:grid;place-items:center;transition:transform calc(.55s / var(--rate)) cubic-bezier(.25,1.38,.48,1)}
& i:before{content:"";width:3.85em;height:3.85em}
color:#e5eaff;background:radial-gradient(#b7bcff80 .055em,transparent .07em) center/3em 3em,radial-gradient(ellipse at bottom,#493e95,#0c0f29 66%);
& nav{background:#171733;border:1px solid #9897ed62}
& i:before{border-radius:50%;box-shadow:inset .46em -.36em #a6c5ff,0 0 1.6em #6374ffb0;background:#354184}
& button{color:#9798ad}& button[aria-pressed=true]{color:white}
}
@keyframes fgMoon14{from{opacity:0;transform:translateY(.4em)}}
@media(prefers-reduced-motion:reduce){.fg-lunarbar *,.fg-lunarbar *::before,.fg-lunarbar *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
