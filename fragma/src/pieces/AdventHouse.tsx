import { useState } from "react"
import {
  Bell,
  Gift,
  Heart,
  Snowflake,
  Star,
  TreePine,
  CandyCane,
  Moon,
  Sparkles,
  Music,
  Cookie,
  Mail,
} from "lucide-react"

export default function AdventHouse() {
  const [opened, change] = useState<number[]>([2, 6])
  const icons = [
    Bell,
    Gift,
    Heart,
    Snowflake,
    Star,
    TreePine,
    CandyCane,
    Moon,
    Sparkles,
    Music,
    Cookie,
    Mail,
  ]
  return (
    <div className="fg-adventhouse">
      <div className="art">
        <div className="head">
          <strong>Advent</strong>
          <button onClick={() => change([])}>Reset</button>
        </div>
        <div className="doors">
          {icons.map((Icon, i) => {
            const open = opened.includes(i)
            return (
              <button
                key={i}
                aria-label={"December " + (i + 13)}
                aria-pressed={open}
                onClick={() =>
                  change((list) => (open ? list.filter((n) => n !== i) : [...list, i]))
                }
              >
                <Icon />
                <span>{i + 13}</span>
              </button>
            )
          })}
        </div>
        <div className="count" role="status">
          {opened.length === 12 ? "Merry Christmas!" : opened.length + " / 12 surprises"}
        </div>
      </div>
      <style>{`
.fg-adventhouse{
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  display:grid;place-items:center;--rate:var(--fg-rate,1);
  font:500 16px/1.35 "Inter Variable",system-ui,sans-serif;
  & *{box-sizing:border-box}
  & button{color:inherit;font:inherit;border:none;padding:0;background:none;cursor:pointer}
  & button:focus-visible{outline:3px solid currentColor;outline-offset:4px}
  & .art{position:absolute;width:min(100cqw,150cqh);height:min(66.6667cqw,100cqh);font-size:min(3cqw,4.5cqh)}

background:#fff2d3;color:#912422;
& .head{margin:3% 8% 2%;display:flex;justify-content:space-between;align-items:center}
& strong{font:italic bold 2.42em Georgia,serif;letter-spacing:-.055em}
& .head button{font-weight:650;border:1px solid;padding:.32em .88em;border-radius:2em}
& .doors{display:grid;margin:0 8%;grid-template-columns:repeat(4,1fr);gap:.6em}
& .doors button{display:grid;position:relative;place-items:center;height:4.09em;background:#391122;color:#ffdc8a;box-shadow:inset 0 .2em .55em #210714;border-radius:.5em;perspective:26em}
& .doors svg{width:2.1em;height:2.1em;transition:transform .52s;transform:scale(.24) rotate(-70deg)}
& .doors button[aria-pressed=true] svg{transform:scale(1) rotate(0deg)}
& .doors span{position:absolute;inset:0;background:radial-gradient(#fff3 1px,transparent 1.5px) center/ .45em .45em,#c73532;color:#fff5d7;display:grid;place-items:center;border-radius:.23em;box-shadow:inset 0 0 0 .08em #0001,0 .08em .1em #4a160538;transform-origin:left;transition:transform calc(.62s / var(--rate)) cubic-bezier(.2,.75,.17,1.22);font: bold 2.12em Georgia,serif}
& .doors button:nth-child(3n+2) span{background:#165e52}
& .doors button:nth-child(4n) span{background:repeating-linear-gradient(45deg,#0000 0 .16em,#fff2 .17em .21em),#ed9253;color:#4c1822}
& .doors button:hover span{transform:rotateY(-22deg)}
& .doors button[aria-pressed=true] span{transform:rotateY(-86deg)}
& .count{font-weight:650;letter-spacing:.05em;text-align:center;margin-top:2%;font-size:.95em}
& .doors button:focus-visible{outline-color:#265b85}
}

@media(prefers-reduced-motion:reduce){.fg-adventhouse *,.fg-adventhouse *::before,.fg-adventhouse *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
