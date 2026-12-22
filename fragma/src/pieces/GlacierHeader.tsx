import { useState, useRef } from "react"
import { Aperture, ArrowUpRight } from "lucide-react"

export default function GlacierHeader() {
  const [small, set] = useState(false)
  const page = useRef<HTMLElement>(null)
  const [section, choose] = useState(0)
  const names = ["Field notes", "Blue hour", "Last light"]
  return (
    <div className="fg-glacierheader">
      <section
        ref={page}
        aria-label="Photography journal"
        tabIndex={0}
        onScroll={(e) => {
          const node = e.currentTarget
          set(node.scrollTop > 30)
          choose(Math.min(2, Math.floor((node.scrollTop + 70) / node.clientHeight)))
        }}
      >
        <header data-small={small}>
          <Aperture size={19} />
          North
          <button
            onClick={() =>
              page.current?.scrollTo({ top: page.current.clientHeight * ((section + 1) % 3) })
            }
          >
            {section === 2 ? "Top" : "Next"}
            <ArrowUpRight size={14} />
          </button>
        </header>
        {[
          "/images/1500534314209-a25ddb2bd429.webp",
          "/images/1464822759023-fed622ff2c3b.webp",
          "/images/1470252649378-9c29740c9fa8.webp",
        ].map((image, i) => (
          <div
            key={image}
            style={{ backgroundImage: "linear-gradient(#17120c12,#180c093d),url(" + image + ")" }}
          >
            {names[i]}
          </div>
        ))}
      </section>
      <style>{`
.fg-glacierheader {
  position:relative; width:100%; height:100%; min-height:180px; overflow:hidden; container-type:inline-size;
  font:500 14px/1.45 Inter,system-ui,sans-serif;
  &, & * {box-sizing:border-box}
  & button, & input {color:inherit; font:inherit; border:none; background:none; padding:0}
  & button {cursor:pointer; display:flex; align-items:center; justify-content:center; gap:7px}
  & button:focus-visible {outline:2px solid currentColor;outline-offset:-3px}
  & svg {flex:none}
  color:white;background:#442c20;
  & section{height:100%;overflow:auto;scrollbar-width:none;scroll-behavior:smooth;overscroll-behavior:contain}
  & header{position:sticky;top:16px;display:flex;align-items:center;gap:6px;height:52px;width:80%;margin:0 auto -52px;padding:0 10px 0 16px;border-radius:17px;background:#251b1640;backdrop-filter:blur(17px);border:1px solid #ffffff50;transition:width calc(.4s / var(--fg-rate,1)),height calc(.4s / var(--fg-rate,1)),background calc(.4s / var(--fg-rate,1)),border-radius calc(.4s / var(--fg-rate,1)),margin calc(.4s / var(--fg-rate,1));font-weight:650}
  & [data-small=true]{width:min(64%,300px);height:42px;margin-bottom:-42px;border-radius:30px;background:#151414ab}
  & button{margin-left:auto;color:var(--fg-accent,#231915);background:white;height:30px;border-radius:18px;font-size:12px;padding:0 12px}
  & section div{height:100%;display:flex;align-items:flex-end;padding:0 8% 10%;background-size:cover;background-position:center;font:italic clamp(32px,12cqw,80px) Georgia;letter-spacing:-.06em}
}
@media(prefers-reduced-motion:reduce){.fg-glacierheader *{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
