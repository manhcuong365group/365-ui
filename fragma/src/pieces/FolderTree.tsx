import { useState } from "react"
import { ChevronRight, Folder, File } from "lucide-react"

export default function FolderTree() {
  const [active, set] = useState("Design")
  return (
    <div className="fg-foldertree">
      <aside>
        {["Design", "Development", "Marketing"].map((name) => (
          <div key={name}>
            <button
              aria-expanded={active === name}
              onClick={() => set(active === name ? "" : name)}
            >
              <ChevronRight size={15} />
              <Folder size={16} />
              {name}
            </button>
            {active === name &&
              ["Brief", "Notes"].map((file) => (
                <a key={file} href={"#" + name + "-" + file}>
                  <File size={14} />
                  {file}
                </a>
              ))}
          </div>
        ))}
      </aside>
      <style>{`
.fg-foldertree {
  font: 500 14px/1.4 Inter, system-ui, sans-serif;
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & aside { width:217px; padding:12px; background:#222728; color:#f5f7f6; border-radius:16px }
  & button,& a { display:flex; gap:9px; padding:8px 10px; align-items:center; border-radius:7px; width:100% }
  & a { padding-left:36px; color:#acb6b1; font-size:13px }
  & a:hover,& button:hover { background:#ffffff14 }
  & [aria-expanded=true] svg:first-child { transform:rotate(90deg) }
  & [aria-expanded=true] { color:var(--fg-accent,#b1f5cc) }
}
@media(prefers-reduced-motion:reduce){ .fg-foldertree * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
