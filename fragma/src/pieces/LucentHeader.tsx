import { useRef, useState } from "react"
import { Aperture, Menu, X, ArrowDown } from "lucide-react"
import { Optic } from "../fx/Optic"

export default function LucentHeader({ bend }: { bend?: number } = {}) {
  const [show, toggle] = useState(false),
    [small, shrink] = useState(false),
    [active, set] = useState(0)
  const page = useRef<HTMLDivElement>(null)
  const sites = ["Dunes", "Alpine", "Lagoon"]
  const photos = [
    "/images/1500534314209-a25ddb2bd429.webp",
    "/images/1464822759023-fed622ff2c3b.webp",
    "/images/1507525428034-b723cf961d3e.webp",
  ]
  function go(i: number) {
    page.current?.scrollTo({ top: i * page.current.clientHeight })
    toggle(false)
  }
  return (
    <div className="fg-lucentheader">
      <div
        ref={page}
        className="pages"
        onScroll={(e) => {
          const el = e.currentTarget
          shrink(el.scrollTop > 32)
          set(Math.round(el.scrollTop / el.clientHeight))
        }}
      >
        {sites.map((name, i) => (
          <section
            key={name}
            style={{
              backgroundImage: "linear-gradient(#1a16110c,#180a0147),url(" + photos[i] + ")",
            }}
          >
            <strong>{name}</strong>
            <button type="button" aria-label={"After " + name} onClick={() => go((i + 1) % 3)}>
              <ArrowDown size={21} />
            </button>
          </section>
        ))}
      </div>
      <header data-compact={small}>
        <Optic power={bend} tint="#2616037a" blur={5} />
        <Aperture size={23} />
        <b>Voyage</b>
        <small>0{active + 1} / 03</small>
        <button
          type="button"
          aria-expanded={show}
          aria-label="Travel menu"
          onClick={() => toggle(!show)}
        >
          {show ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>
      {show && (
        <nav aria-label="Choose destination">
          <Optic power={bend} tint="#231609ab" blur={8} />
          {sites.map((name, i) => (
            <button type="button" key={name} onClick={() => go(i)}>
              {name}
            </button>
          ))}
        </nav>
      )}
      <style>{`
.fg-lucentheader{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:#4a3425;
& .pages{position:absolute;inset:0;overflow:auto;scroll-behavior:smooth;scroll-snap-type:y mandatory;scrollbar-width:none}
& section{display:flex;align-items:flex-end;justify-content:space-between;height:100%;background-size:cover;background-position:center;padding:0 8% 8cqh;scroll-snap-align:start}
& strong{font:italic clamp(44px,15cqw,95px)/1 Georgia;letter-spacing:-.06em}
& button{width:42px;height:42px;border-radius:25px}
& section button{border:1px solid #fffd;background:#0003}
& header,& nav{isolation:isolate;position:absolute;display:flex;align-items:center;border-radius:50px}
& header{top:15%;height:55px;width:min(73%,520px);padding:0 7px 0 15px;gap:8px;transition:width calc(.45s / var(--fg-rate,1)),height .4s}
& header b{font-size:17px;letter-spacing:-.06em}
& small{margin-left:auto;font-variant-numeric:tabular-nums;font-size:11px}
& [data-compact=true]{width:162px;height:48px}
& [data-compact=true] b{display:none}
& nav{top:calc(15% + 62px);padding:4px 9px;animation:lucentOpen calc(.33s / var(--fg-rate,1)) ease-out}
& nav button{font-size:13px;width:70px}
& button:hover{background:#fff3}

}
@keyframes lucentOpen{from{translate:0 -18px;scale:.6;opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-lucentheader *,.fg-lucentheader *::before,.fg-lucentheader *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
