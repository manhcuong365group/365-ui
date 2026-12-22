import { useState } from "react"
import { ShoppingBag, Flower } from "lucide-react"

export default function ShopHeader({ items = [] }: { items?: string[] } = {}) {
  const [open, set] = useState(false)
  return (
    <div className="fg-shopheader">
      <header>
        <Flower /> Flora
        <button aria-expanded={open} onClick={() => set(!open)}>
          <ShoppingBag size={17} /> Bag ({items.length})
        </button>
        {open && <section>{items.length ? items.join(", ") : "Your bag is empty"}</section>}
      </header>
      <style>{`
.fg-shopheader {
  font: 500 14px/1.4 Inter, system-ui, sans-serif;
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & header { background:var(--fg-accent,#fffaec); color:#234329; display:flex; align-items:center; flex-wrap:wrap; width:300px; padding:16px; gap:7px; border-radius:6px; font:italic 26px Georgia }
  & button { display:flex; gap:7px; align-items:center; margin-left:auto; font:13px system-ui; border:1px solid; border-radius:40px; padding:8px 12px }
  & section { width:100%; padding-top:14px; font:14px system-ui; border-top:1px solid #0002 }
}
@media(prefers-reduced-motion:reduce){ .fg-shopheader * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
