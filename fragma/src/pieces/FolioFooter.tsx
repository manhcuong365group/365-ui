import { useState } from "react"
import { ArrowUpRight, Plus, Minus } from "lucide-react"

export default function FolioFooter() {
  const [open, toggle] = useState(false)
  return (
    <div className="fg-foliofooter">
      <footer>
        <span>
          Studio journal <small>© {new Date().getFullYear()}</small>
        </span>
        <button aria-expanded={open} onClick={() => toggle(!open)}>
          Index{open ? <Minus size={28} /> : <Plus size={28} />}
        </button>
        <nav>
          {(open ? ["Work", "Archive", "About", "Contact"] : ["Work", "About"]).map((name) => (
            <a key={name} href={"#" + name.toLowerCase()}>
              {name}
              <ArrowUpRight size={14} />
            </a>
          ))}
        </nav>
      </footer>
      <style>{`
.fg-foliofooter {
  position:relative; width:100%; height:100%; min-height:180px; overflow:hidden; container-type:inline-size;
  font:500 14px/1.45 Inter,system-ui,sans-serif;
  &, & * {box-sizing:border-box}
  & button, & input {color:inherit; font:inherit; border:none; background:none; padding:0}
  & button {cursor:pointer; display:flex; align-items:center; justify-content:center; gap:7px}
  & button:focus-visible {outline:2px solid currentColor;outline-offset:-3px}
  & svg {flex:none}
  display:grid;place-items:center;background:var(--fg-accent,#f6fa88);color:#242417;
  & footer {width:82%}
  & span, & button, & nav{display:flex;justify-content:space-between;align-items:center;width:100%;gap:6px;flex-wrap:wrap}
  & span{font:12px monospace}
  & button {font:italic clamp(45px,21cqw,130px) Georgia;letter-spacing:-.075em;border-bottom:1px solid;margin:8px 0 12px;padding-bottom:5px}
  & button svg {transition:rotate calc(.42s / var(--fg-rate,1))}
  & [aria-expanded=true] svg {rotate:180deg}
  & nav{justify-content:start;gap:4%}
  & a{display:flex;align-items:center;gap:3px;color:inherit;text-decoration:none;animation:folioUp calc(.32s / var(--fg-rate,1)) ease-out;font-size:clamp(11px,3.3cqw,16px)}
  & a:hover{text-decoration:underline}
  @keyframes folioUp{from{opacity:0;transform:translateY(8px)}}
}
@media(prefers-reduced-motion:reduce){.fg-foliofooter *{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
