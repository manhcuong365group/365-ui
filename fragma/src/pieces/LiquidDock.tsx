import { useRef, useState, type CSSProperties } from "react"
import { House, Compass, Heart, UserRound } from "lucide-react"

const destinations = ["Home", "Explore", "Favorites", "Profile"]
const glyphs = [House, Compass, Heart, UserRound]

export default function LiquidDock({
  onChange,
  wallpaper,
}: {
  onChange?: (name: string) => void
  wallpaper?: string
} = {}) {
  const [current, setCurrent] = useState(1)
  const [drag, move] = useState<number | null>(null)
  const nav = useRef<HTMLElement>(null)
  function select(i: number) {
    setCurrent(i)
    if (i !== current) onChange?.(destinations[i])
  }
  function position(x: number) {
    const r = nav.current!.getBoundingClientRect()
    return Math.min(3, Math.max(0, ((x - r.left) / r.width) * 4 - 0.5))
  }
  return (
    <div className="fg-liquiddock" style={{ "--wall": wallpaper } as CSSProperties}>
      <nav
        aria-label="Destinations"
        ref={nav}
        data-drag={drag !== null}
        style={{ "--slot": drag ?? current } as CSSProperties}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          move(position(e.clientX))
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) move(position(e.clientX))
        }}
        onPointerUp={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            select(Math.round(position(e.clientX)))
            move(null)
          }
        }}
        onLostPointerCapture={() => move(null)}
        onKeyDown={(e) => {
          const i = destinations.indexOf((e.target as HTMLElement).getAttribute("aria-label") ?? "")
          const next = (
            { ArrowRight: (i + 1) % 4, ArrowLeft: (i + 3) % 4, Home: 0, End: 3 } as Record<
              string,
              number
            >
          )[e.key]
          if (next === undefined) return
          e.preventDefault()
          select(next)
          nav.current?.querySelectorAll("button")[next].focus()
        }}
      >
        <i aria-hidden="true" />
        {glyphs.map((Icon, i) => (
          <button
            type="button"
            key={i}
            aria-label={destinations[i]}
            aria-pressed={current === i}
            data-lit={Math.round(drag ?? current) === i}
            onClick={(e) => {
              if (!e.detail) select(i)
            }}
          >
            <Icon strokeWidth={1.85} />
          </button>
        ))}
      </nav>
      <style>{`
.fg-liquiddock{
  --silk:radial-gradient(ellipse 89% 155% at 98% 131%,#010b47 23%,#0062ea 39%,#29f6ff 45%,#d2ffff 46%,#149cff 46.6%,#152bbb 51%,transparent 66%),
  radial-gradient(ellipse 95% 162% at 4% -48%,#130343 18%,#224cfb 44%,#97dcff 50%,#d5faff 50.6%,#57adfa 51%,#5159ff 55%,transparent 73%),
  radial-gradient(ellipse 87% 120% at 107% -44%,#eaffff 22%,#14d0f9 54%,#255ef7 60%,#190d83 76%,#050634 98%);
  position:relative;display:grid;place-items:center;container-type:size;overflow:hidden;width:100%;height:100%;min-height:150px;
  background:var(--wall,var(--silk)) center/cover;
  & nav{--u:min(20cqw,31cqh,94px);position:relative;display:flex;width:calc(4 * var(--u));height:var(--u);border-radius:999px;touch-action:pan-y;user-select:none;
  background:linear-gradient(130deg,#ffffff54,#7eceff24 53%,#ffffff31);backdrop-filter:blur(var(--fg-frost,16px)) saturate(130%);
  box-shadow:0 20px 40px -10px #00083f9c,0 4px 8px #01022947,inset 1px 1.5px 1px #ffffffde,inset -1px -1px 1px #b4deffb0,inset 0 -5px 11px #d4fbff45,inset 0 0 2px 3px #fff3}
  & i{position:absolute;pointer-events:none;left:calc(var(--slot) * 25% - 3%);top:-9%;width:31%;height:118%;border-radius:100px;
  overflow:hidden;background:linear-gradient(150deg,#ffffff50,#c7d9ff11 48%,#fff2);
  box-shadow:0 7px 14px -3px #02094ca6,0 2px 3px #09003c9e,inset 1px 2px 2px white,inset -1px -2px 1px #e1feff,inset -4px 2px 6px #14daffb0,inset 3px -2px 6px #ffcbffbd,inset 0 0 11px 1px #ffffffad;
  transition:left calc(.55s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.25,1.45,.32,1)),scale .2s}
  & i:before{content:"";position:absolute;left:50%;top:50%;width:100cqw;height:100cqh;translate:calc(-50% + (1.5 - var(--slot)) * var(--u)) -50%;background:var(--wall,var(--silk)) center/cover;z-index:-1;opacity:.77;scale:1.38;transform-origin:calc(50% + (var(--slot) - 1.5)*var(--u)) center;filter:saturate(135%) blur(2px);transition:translate calc(.55s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.25,1.45,.32,1)),transform-origin .4s}
  & i:after{content:"";position:absolute;inset:3px;border-radius:inherit;background:linear-gradient(155deg,#fffd,transparent 26%,transparent 68%,#e6ffff99);box-shadow:inset 0 0 3px #fff8}
  & [data-drag=true] i{transition:left .06s,scale .25s;scale:1.09 1.13}
  & [data-drag=true] i:before{transition:none}
  & button{position:relative;width:25%;height:100%;display:grid;place-items:center;background:none;border:none;border-radius:50%;padding:0;color:white;cursor:pointer}
  & svg{width:35%;height:auto;pointer-events:none;filter:drop-shadow(0 2px 3px #00134899);transition:transform calc(.34s / var(--fg-rate,1)),fill .3s;fill:transparent}
  & [data-lit=true] svg{transform:scale(1.32);fill:#ffffff42}
  & button:focus-visible{outline:2px solid white;outline-offset:-5px}
}
@media(prefers-reduced-motion:reduce){.fg-liquiddock *,.fg-liquiddock i:before{transition:none!important}}
`}</style>
    </div>
  )
}
