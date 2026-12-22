import { useState, useRef } from "react"
import { ArrowLeft, Bookmark, Mountain } from "lucide-react"

export default function SummitBar() {
  const [small, set] = useState(false)
  const [marked, save] = useState(false)
  const scroll = useRef<HTMLElement>(null)
  return (
    <div className="fg-summitbar">
      <section
        ref={scroll}
        tabIndex={0}
        aria-label="Trail guide"
        onScroll={(e) => set(e.currentTarget.scrollTop > 45)}
      >
        <header data-small={small}>
          <button aria-label="Back to top" onClick={() => scroll.current?.scrollTo({ top: 0 })}>
            <ArrowLeft size={19} />
          </button>
          <strong>Skyline Trail</strong>
          <button aria-label="Save trail" aria-pressed={marked} onClick={() => save(!marked)}>
            <Bookmark fill={marked ? "currentColor" : "none"} size={18} />
          </button>
        </header>
        <img src="/images/1464822759023-fed622ff2c3b.webp" alt="Rocky peak" />
        {["Ridge approach", "Glacier lookout", "Summit", "Descent"].map((label, i) => (
          <div key={i}>
            <Mountain size={19} />
            {label}
            <small>{[1.8, 3.4, 5.2, 8.6][i]} km</small>
          </div>
        ))}
      </section>
      <style>{`
.fg-summitbar {
  position:relative; width:100%; height:100%; min-height:180px; overflow:hidden; container-type:inline-size;
  font:500 14px/1.45 Inter,system-ui,sans-serif;
  &, & * {box-sizing:border-box}
  & button, & input {color:inherit; font:inherit; border:none; background:none; padding:0}
  & button {cursor:pointer; display:flex; align-items:center; justify-content:center; gap:7px}
  & button:focus-visible {outline:2px solid currentColor;outline-offset:-3px}
  & svg {flex:none}
  background:var(--fg-accent,#f4f3ee);color:#182125;
  & section{height:100%;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scroll-behavior:smooth}
  & header{position:sticky;top:0;z-index:1;background:#f4f3eeed;backdrop-filter:blur(15px);padding:env(safe-area-inset-top) 10px 0;height:100px;display:flex;justify-content:space-between;align-items:flex-start;transition:height calc(.33s / var(--fg-rate,1)),margin-bottom calc(.33s / var(--fg-rate,1))}
  & button{height:44px;width:44px}
  & strong{position:absolute;left:19px;bottom:10px;letter-spacing:-.05em;font-size:30px;transition:all calc(.32s / var(--fg-rate,1))}
  & [data-small=true]{height:50px;margin-bottom:50px;box-shadow:0 1px 0 #0001}
  & [data-small=true] strong{font-size:17px;left:57px;bottom:14px}
  & img{height:max(150px,70%);width:calc(100% - 32px);margin:0 16px;object-fit:cover;border-radius:16px}
  & section div{margin:0 20px;padding:20px 0;border-bottom:1px solid #ddd;display:flex;align-items:center;gap:12px}
  & small{margin-left:auto}
}
@media(prefers-reduced-motion:reduce){.fg-summitbar *{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
