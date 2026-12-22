import { useState } from "react"
import { Scan, Search, X } from "lucide-react"

export default function SearchHeader({ onSearch }: { onSearch?: (q: string) => void } = {}) {
  const [open, toggle] = useState(false)
  return (
    <div className="fg-searchheader">
      <header>
        {open ? (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              onSearch?.(String(new FormData(e.currentTarget).get("q")))
              toggle(false)
            }}
          >
            <input autoFocus name="q" aria-label="Search" placeholder="Search archive…" required />
          </form>
        ) : (
          <>
            <Scan /> Archive
          </>
        )}
        <button onClick={() => toggle(!open)} aria-label={open ? "Close" : "Search"}>
          {open ? <X size={18} /> : <Search size={18} />}
        </button>
      </header>
      <style>{`
.fg-searchheader {
  font: 500 14px/1.4 Inter, system-ui, sans-serif;
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & header { display:flex; align-items:center; gap:9px; width:300px; padding:12px 16px; border-radius:16px; background:#fff; color:#162839; font-size:18px; font-weight:650; box-shadow:0 6px 24px #3331 }
  & input { border:0; width:205px; font:inherit; font-size:14px; font-weight:450 }
  & button { display:grid; place-items:center; margin-left:auto; width:38px; height:38px; border-radius:50%; background:var(--fg-accent,#eef2f7) }
}
@media(prefers-reduced-motion:reduce){ .fg-searchheader * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
