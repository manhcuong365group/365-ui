import { useState } from "react"
import { Compass, Radio, Music2, Library } from "lucide-react"

export default function BubbleNav({ onChange }: { onChange?: (value: string) => void } = {}) {
  const [active, set] = useState(1)
  const labels = ["Discover", "Radio", "Songs", "Library"]
  return (
    <div className="fg-bubblenav">
      <nav aria-label="Music">
        {[Compass, Radio, Music2, Library].map((Icon, i) => (
          <button
            key={i}
            aria-label={labels[i]}
            aria-pressed={active === i}
            onClick={() => {
              set(i)
              onChange?.(labels[i])
            }}
          >
            <Icon size={21} />
            <span>{labels[i]}</span>
          </button>
        ))}
      </nav>
      <style>{`
.fg-bubblenav {
  font: 500 14px/1.4 Inter, system-ui, sans-serif;
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & nav { display:flex; border-radius:24px; padding:8px; gap:8px; background:#fff; box-shadow:0 12px 30px #30244c33 }
  & button { display:grid; place-items:center; width:55px; height:55px; border-radius:22px; color:#706485; transition:calc(.3s / var(--fg-rate,1)) }
  & [aria-pressed=true] { background:var(--fg-accent,#8056ed); color:white; transform:translateY(-16px); box-shadow:0 6px 15px #7648dc55 }
  & span { position:absolute; font-size:10px; opacity:0; color:#482a83; transition:calc(.3s / var(--fg-rate,1)) }
  & [aria-pressed=true] span { opacity:1; transform:translateY(44px) }
}
@media(prefers-reduced-motion:reduce){ .fg-bubblenav * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
