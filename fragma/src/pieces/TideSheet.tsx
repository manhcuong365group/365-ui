import { useState, useRef } from "react"
import { MapPin, ChevronUp, Heart } from "lucide-react"

export default function TideSheet() {
  const [open, set] = useState(false)
  const [liked, save] = useState(false)
  const start = useRef<number | null>(null)
  const [offset, drag] = useState(0)
  return (
    <div className="fg-tidesheet">
      <img src="/images/1470770841072-f978cf4d019e.webp" alt="Lake in the mountains" />
      <section
        data-open={open}
        style={{ translate: "0 " + offset + "px", transition: offset ? "none" : undefined }}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            e.preventDefault()
            set(false)
          }
        }}
      >
        <button
          className="handle"
          aria-expanded={open}
          aria-label="Trip details"
          onPointerDown={(e) => {
            start.current = e.clientY
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            if (start.current !== null)
              drag(Math.max(open ? 0 : -96, Math.min(open ? 96 : 0, e.clientY - start.current)))
          }}
          onPointerCancel={() => {
            start.current = null
            drag(0)
          }}
          onPointerUp={(e) => {
            if (start.current !== null) {
              const d = e.clientY - start.current
              set(Math.abs(d) > 22 ? d < 0 : !open)
            }
            start.current = null
            drag(0)
          }}
          onClick={(e) => {
            if (!e.detail) set(!open)
          }}
        >
          <MapPin size={18} />
          Lake retreat
          <ChevronUp size={18} />
        </button>
        <div inert={!open}>
          <small>2 nights · 2 guests</small>
          <button aria-pressed={liked} onClick={() => save(!liked)}>
            <Heart fill={liked ? "currentColor" : "none"} size={16} />
            {liked ? "Saved" : "Save trip"}
          </button>
        </div>
      </section>
      <style>{`
.fg-tidesheet {
  position:relative; width:100%; height:100%; min-height:180px; overflow:hidden; container-type:inline-size;
  font:500 14px/1.45 Inter,system-ui,sans-serif;
  &, & * {box-sizing:border-box}
  & button, & input {color:inherit; font:inherit; border:none; background:none; padding:0}
  & button {cursor:pointer; display:flex; align-items:center; justify-content:center; gap:7px}
  & button:focus-visible {outline:2px solid currentColor;outline-offset:-3px}
  & svg {flex:none}
  color:#252521;background:#425441;
  & img{width:100%;height:100%;object-fit:cover}
  & section{position:absolute;bottom:max(7%,env(safe-area-inset-bottom));left:6%;right:6%;margin:auto;max-width:360px;overflow:hidden;background:#fffdf8f5;backdrop-filter:blur(14px);border-radius:23px;box-shadow:0 10px 25px #0e211666;height:66px;transition:height calc(.4s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.25,1.1,.35,1)),translate calc(.22s / var(--fg-rate,1))}
  & section[data-open=true]{height:162px}
  & .handle{width:100%;height:66px;touch-action:none;cursor:grab;font-weight:650;padding:12px 20px 0;justify-content:start}
  & .handle:before{content:"";position:absolute;top:9px;left:45%;width:10%;height:4px;background:#27271638;border-radius:5px}
  & .handle svg:last-child{margin-left:auto;transition:transform calc(.35s / var(--fg-rate,1))}
  & [data-open=true] .handle svg:last-child{transform:rotate(180deg)}
  & section div{padding:0 20px}
  & section div button {width:100%;height:44px;background:var(--fg-accent,#203f34);color:white;border-radius:14px;margin-top:10px}
  & [aria-pressed=true]{color:#ffd6bd}
}
@media(prefers-reduced-motion:reduce){.fg-tidesheet *{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
