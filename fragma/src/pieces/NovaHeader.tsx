import { useState } from "react"
import { Asterisk, Menu, X, ArrowUpRight } from "lucide-react"

export default function NovaHeader() {
  const [open, toggle] = useState(false)
  return (
    <div className="fg-novaheader">
      <header>
        <Asterisk size={26} /> Nova
        <button aria-expanded={open} onClick={() => toggle(!open)}>
          {open ? "Close" : "Menu"}
          {open ? <X size={15} /> : <Menu size={15} />}
        </button>
        <nav data-open={open}>
          {["Work", "Studio", "Contact"].map((label) => (
            <a key={label} href={"#" + label.toLowerCase()} onClick={() => toggle(false)}>
              {label}
              <ArrowUpRight size={15} />
            </a>
          ))}
        </nav>
      </header>
      <style>{`
.fg-novaheader {
  font: 500 14px/1.4 Inter, system-ui, sans-serif;
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & header { width:306px; padding:12px 14px; color:white; font-size:19px; font-weight:650; letter-spacing:-1px; border-radius:18px; background:#171421e8; border:1px solid #ffffff29; display:flex; align-items:center; flex-wrap:wrap; gap:5px; box-shadow:0 12px 22px #0004 }
  & button { margin-left:auto; display:flex; align-items:center; gap:8px; background:var(--fg-accent,#f6f4ff); border-radius:20px; color:#171421; padding:8px 13px; font-size:12px; letter-spacing:0 }
  & nav { width:100% }
  & a { display:flex; justify-content:space-between; padding:8px; font-size:14px; font-weight:450; letter-spacing:0 }
  & a:hover { color:#c6b3ff }
  & nav[data-open=false] { display:none }
  @container (min-width:650px) {
    & header { width:500px; padding:16px 22px }
    & button { display:none }
    & nav[data-open] { display:flex; width:auto; margin-left:auto; gap:8px }
    & a { gap:5px }
  }
}
@media(prefers-reduced-motion:reduce){ .fg-novaheader * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
