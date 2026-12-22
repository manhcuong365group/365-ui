import { useState } from "react"
import { Plus, Minus } from "lucide-react"

export default function IndexFooter() {
  const [tab, select] = useState("")
  return (
    <div className="fg-indexfooter">
      <footer>
        {Object.entries({
          Product: ["Pricing", "Changelog"],
          Company: ["About", "Careers"],
          Help: ["Docs", "Contact"],
        }).map(([name, links]) => (
          <div key={name}>
            <button aria-expanded={tab === name} onClick={() => select(tab === name ? "" : name)}>
              {name}
              {tab === name ? <Minus size={16} /> : <Plus size={16} />}
            </button>
            {tab === name &&
              links.map((link) => (
                <a key={link} href={"#" + link}>
                  {link}
                </a>
              ))}
          </div>
        ))}
        <small>© {new Date().getFullYear()} Forma Studio</small>
      </footer>
      <style>{`
.fg-indexfooter {
  font: 500 14px/1.4 Inter, system-ui, sans-serif;
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & footer { width:295px; background:var(--fg-accent,#151518); color:white; padding:12px 22px; border-radius:17px }
  & button { display:flex; width:100%; justify-content:space-between; padding:10px 0 }
  & footer>div { border-bottom:1px solid #fff2 }
  & a { display:inline-block; color:#bbb; margin:0 14px 8px 0; font-size:12px }
  & small { display:block; color:#999; margin:12px 0 }
}
@media(prefers-reduced-motion:reduce){ .fg-indexfooter * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
