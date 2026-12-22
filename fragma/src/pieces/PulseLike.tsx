import { useState } from "react"
import { Heart } from "lucide-react"

export default function PulseLike({ onChange }: { onChange?: (liked: boolean) => void } = {}) {
  const [liked, set] = useState(false)
  return (
    <div className="fg-pulselike">
      <button
        aria-label="Like"
        aria-pressed={liked}
        onClick={() => {
          set(!liked)
          onChange?.(!liked)
        }}
      >
        <Heart fill={liked ? "currentColor" : "none"} />
        {liked ? 129 : 128}
      </button>
      <style>{`
.fg-pulselike {
  font: 500 14px/1.4 Inter, system-ui, sans-serif;
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & button { padding:16px 26px; border-radius:50px; display:flex; gap:12px; align-items:center; color:var(--fg-accent,#fa3357); background:white; font-size:19px; box-shadow:0 8px 24px #a4245833 }
  & [aria-pressed=true] svg { animation:fgBeat calc(.5s / var(--fg-rate,1)) }
  @keyframes fgBeat { 40% { transform:scale(1.55) rotate(-15deg) } }
}
@media(prefers-reduced-motion:reduce){ .fg-pulselike * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
