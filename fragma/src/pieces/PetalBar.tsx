import { useState } from "react"
import { Home, Compass, Heart, User } from "lucide-react"

export default function PetalBar({ onSelect }: { onSelect?: (index: number) => void } = {}) {
  const [index, go] = useState(0)
  const items = ["Home", "Explore", "Favorites", "Profile"]
  return (
    <div className="fg-petalbar">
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
.fg-petalbar{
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
& strong{display:block;font-size:2.5em;letter-spacing:-.07em;margin-bottom:1.4em;animation:fgPetalBar14 calc(.4s / var(--rate))}
& nav{position:relative;display:flex;padding:.5em;border-radius:4em;box-shadow:0 1em 2em #1008222e}
& button,& i{width:5.55em;height:4em;position:relative;border-radius:4em}
& button svg.lucide{width:1.65em;height:1.65em}
& i{position:absolute;display:grid;place-items:center;transition:transform calc(.55s / var(--rate)) cubic-bezier(.25,1.38,.48,1)}
& i:before{content:"";width:3.85em;height:3.85em}
color:#562342;background:linear-gradient(125deg,#ffddd0,#ff9dbc);
& strong{font-family:Georgia,serif;font-style:italic}
& nav{background:#fff3dd}
& i:before{border-radius:55% 48% 8%;background:#bc2551;rotate:45deg}
& button[aria-pressed=true]{color:white}
}
@keyframes fgPetalBar14{from{opacity:0;transform:translateY(.4em)}}
@media(prefers-reduced-motion:reduce){.fg-petalbar *,.fg-petalbar *::before,.fg-petalbar *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
