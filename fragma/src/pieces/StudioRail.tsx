import { useState } from "react"
import { Layers, LayoutDashboard, Folder, Inbox, Settings, PanelLeft } from "lucide-react"

export default function StudioRail({ onChange }: { onChange?: (tab: string) => void } = {}) {
  const [open, toggle] = useState(true)
  const [tab, select] = useState(0)
  const names = ["Overview", "Projects", "Inbox", "Settings"]
  return (
    <div className="fg-studiorail">
      <aside data-open={open}>
        <button aria-label="Toggle sidebar" aria-expanded={open} onClick={() => toggle(!open)}>
          <Layers size={20} />
          <span>Studio</span>
          {open && <PanelLeft size={15} />}
        </button>
        {[LayoutDashboard, Folder, Inbox, Settings].map((Icon, i) => (
          <button
            key={i}
            aria-pressed={i === tab}
            aria-label={names[i]}
            onClick={() => {
              select(i)
              onChange?.(names[i])
            }}
          >
            <Icon size={16} />
            <span>{names[i]}</span>
          </button>
        ))}
      </aside>
      <style>{`
.fg-studiorail {
  font: 500 14px/1.4 Inter, system-ui, sans-serif;
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & aside { background:white; padding:10px; width:190px; border-radius:16px; color:#63636a; box-shadow:0 12px 32px #2d335722,0 1px 3px #24284b24; transition:width calc(.3s / var(--fg-rate,1)); overflow:hidden }
  & button { width:100%; display:flex; align-items:center; text-align:left; gap:11px; padding:9px 11px; border-radius:8px; font-size:13px }
  & button:first-child { color:#141419; margin-bottom:8px; font-weight:700; font-size:15px }
  & span { flex:1 }
  & [data-open=false] { width:62px }
  & [data-open=false] span { display:none }
  & button:hover { background:#f6f6f9 }
  & [aria-pressed=true] { color:var(--fg-accent,#5842df); background:#efedff }
}
@media(prefers-reduced-motion:reduce){ .fg-studiorail * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
