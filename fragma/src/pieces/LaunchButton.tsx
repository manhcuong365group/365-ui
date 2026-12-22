import { ArrowUpRight } from "lucide-react"

export default function LaunchButton({ href = "#work" }: { href?: string } = {}) {
  return (
    <div className="fg-launchbutton">
      <a href={href}>
        Explore work{" "}
        <span>
          <ArrowUpRight size={20} />
        </span>
      </a>
      <style>{`
.fg-launchbutton {
  font: 500 14px/1.4 Inter, system-ui, sans-serif;
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & a { display:flex; align-items:center; gap:20px; background:var(--fg-accent,#ceff67); color:#131911; padding:7px 7px 7px 22px; border-radius:40px; font-weight:650 }
  & span { display:grid; place-items:center; width:40px; height:40px; border-radius:100%; background:#151811; color:white; transition:calc(.3s / var(--fg-rate,1)) }
  & a:hover span { transform:rotate(45deg) scale(.9) }
}
@media(prefers-reduced-motion:reduce){ .fg-launchbutton * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
