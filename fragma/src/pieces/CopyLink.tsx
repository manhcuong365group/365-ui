import { useState } from "react"
import { Link2, Check } from "lucide-react"

export default function CopyLink({ url = location.href }: { url?: string } = {}) {
  const [status, setStatus] = useState("Copy link")
  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setStatus("Copied!")
    } catch {
      window.prompt("Copy this link", url)
    }
  }
  return (
    <div className="fg-copylink">
      <button
        onClick={copy}
        aria-live="polite"
        onBlur={() => setStatus("Copy link")}
        onAnimationEnd={() => setStatus("Copy link")}
        data-done={status === "Copied!"}
      >
        {status === "Copied!" ? <Check size={19} /> : <Link2 size={20} />} {status}
      </button>
      <style>{`
.fg-copylink {
  font: 500 14px/1.4 Inter, system-ui, sans-serif;
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & button { display:flex; gap:10px; align-items:center; justify-content:center; background:white; color:#151527; border-radius:16px; height:54px; width:154px; font-size:16px; font-weight:600; box-shadow:0 6px 0 var(--fg-accent,#cad1f1),0 10px 2px #17229d55,0 18px 25px #00136155; transition:calc(.16s / var(--fg-rate,1)) }
  & button:hover { transform:translateY(-2px) }
  & button:active { transform:translateY(5px); box-shadow:0 1px 0 var(--fg-accent,#cad1f1) }
  & [data-done=true] { animation:fgCopied calc(1.8s / var(--fg-rate,1)) both; color:#11734a }
  @keyframes fgCopied { 0%,90% { background:#d6fff0 } 100% { background:white } }
}
@media(prefers-reduced-motion:reduce){ .fg-copylink * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
