import { useState, useRef } from "react"
import { Images, Layers, MapPin, Search, X } from "lucide-react"
import { Optic } from "../fx/Optic"

export default function LagoonTabs({
  bend,
  onChange,
}: { bend?: number; onChange?: (label: string) => void } = {}) {
  const [index, pick] = useState(0),
    [open, show] = useState(false),
    [query, type] = useState("")
  const [drag, move] = useState<number | null>(null)
  const origin = useRef(0)
  function slot(e: React.PointerEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    return Math.max(0, Math.min(2, ((e.clientX - r.left) / r.width) * 3 - 0.5))
  }
  const names = ["Library", "Albums", "Places"]
  const results = names.filter((n) => n.toLowerCase().includes(query.toLowerCase()))
  function choose(i: number) {
    pick(i)
    show(false)
    type("")
    onChange?.(names[i])
  }

  return (
    <div className="fg-lagoontabs">
      <div
        className="water"
        style={{ backgroundPosition: ["50% 54%", "78% 42%", "0% 64%"][index] }}
      />
      <section>
        {open ? (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (results.length) choose(names.indexOf(results[0]))
            }}
          >
            <Optic power={bend} tint="#ffffffe0" />
            <Search size={20} />
            <input
              autoFocus
              aria-label="Find album"
              placeholder="Find a tab"
              value={query}
              onChange={(e) => type(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.preventDefault()
                  e.stopPropagation()
                  show(false)
                }
              }}
            />
            <button type="button" aria-label="Close search" onClick={() => show(false)}>
              <X size={18} />
            </button>
            <aside>
              {results.length
                ? results.map((n) => (
                    <button key={n} type="button" onClick={() => choose(names.indexOf(n))}>
                      {n}
                    </button>
                  ))
                : "No results"}
            </aside>
          </form>
        ) : (
          <>
            <nav
              aria-label="Photo tabs"
              data-drag={drag !== null}
              onPointerDown={(e) => {
                if (e.button !== 0 || !e.isPrimary) return
                origin.current = e.clientX
                e.currentTarget.setPointerCapture(e.pointerId)
              }}
              onPointerMove={(e) => {
                if (
                  e.currentTarget.hasPointerCapture(e.pointerId) &&
                  Math.abs(e.clientX - origin.current) > 3
                )
                  move(slot(e))
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                  choose(Math.round(slot(e)))
                  move(null)
                }
              }}
              onLostPointerCapture={() => move(null)}
            >
              <Optic power={bend} tint="#ffffff66" blur={3} />
              <i style={{ translate: (drag ?? index) * 100 + "% 0" }} />
              {[Images, Layers, MapPin].map((Icon, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={(e) => {
                    if (e.detail === 0) choose(i)
                  }}
                  data-lit={i === Math.round(drag ?? index)}
                  aria-pressed={i === index}
                >
                  <Icon size={23} strokeWidth={2.2} />
                  {names[i]}
                </button>
              ))}
            </nav>
            <button
              type="button"
              aria-label="Search albums"
              onClick={() => {
                type("")
                show(true)
              }}
            >
              <Optic power={bend} tint="#ffffff80" />
              <Search size={26} strokeWidth={2.4} />
            </button>
          </>
        )}
      </section>
      <style>{`
.fg-lagoontabs{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:#64b7ba;color:#10232b;
& .water{position:absolute;inset:0;background:url("/images/1507525428034-b723cf961d3e.webp") center/140% auto;filter:saturate(1.35);transition:background-position calc(.9s / var(--fg-rate,1))}
@container(aspect-ratio<1){& .water{background-size:auto 140%}}
& section{width:min(88cqw,398px);display:flex;gap:10px;align-items:center;--h:clamp(56px,16cqw,73px)}
& nav,& section>button,& form{position:relative;isolation:isolate;border-radius:80px;height:var(--h);display:flex;align-items:center;animation:lagoonIn calc(.46s / var(--fg-rate,1)) ease-out}
& nav{flex:1;padding:5px;touch-action:pan-y;user-select:none}
& nav[data-drag=true] i{transition:translate .055s,scale .19s;scale:1.06 1.24;background:#fff7;backdrop-filter:blur(1px) saturate(1.65);box-shadow:inset 1px 2px 1px white,inset -1px -2px 2px #fffd,inset 0 0 9px #fff,0 7px 12px #0615364a}
& nav[data-drag=true] button[data-lit=true]{scale:1.13}
& section>button{width:var(--h);transition:scale .26s}
& button:active{scale:.9}
& nav button{width:33.333%;z-index:1;flex-direction:column;gap:2px;font-weight:650;font-size:clamp(10px,2.9cqw,13px);height:100%;border-radius:40px;transition:color .3s,scale .2s}
& nav i{position:absolute;inset:5px auto 5px 5px;width:calc((100% - 10px)/3);border-radius:50px;background:#ffffff9c;box-shadow:inset 0 1px 1px #fff;transition:scale .3s,translate calc(.45s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.25,1.38,.48,1))}
& nav button[data-lit=true]{color:var(--fg-accent,#005bd8)}
& form{width:100%;padding:0 15px;gap:9px;translate:0 -23px}
& input{flex:1;width:0}
& form button{min-height:40px;min-width:32px}
& aside{position:absolute;display:flex;gap:12px;justify-content:center;align-items:center;left:4%;top:calc(100% + 6px);width:92%;font-size:13px;background:#fffD;min-height:40px;border-radius:22px}

}
@keyframes lagoonIn{from{opacity:.6;transform:scale(.89,1.09)}}
@media(prefers-reduced-motion:reduce){.fg-lagoontabs *,.fg-lagoontabs *::before,.fg-lagoontabs *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
