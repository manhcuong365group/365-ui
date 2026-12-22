import { Mail, ArrowUpRight } from "lucide-react"

export default function ContactFooter({ email = "hello@example.com" }: { email?: string } = {}) {
  return (
    <div className="fg-contactfooter">
      <footer>
        <strong>Let’s talk.</strong>
        <a href={"mailto:" + email}>
          <Mail size={16} />
          {email}
          <ArrowUpRight size={17} />
        </a>
        <small>© Studio North</small>
      </footer>
      <style>{`
.fg-contactfooter {
  font: 500 14px/1.4 Inter, system-ui, sans-serif;
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & footer { width:285px; background:var(--fg-accent,#ee552e); color:#211107; padding:24px; border-radius:9px }
  & strong { font-size:42px; letter-spacing:-2px }
  & a { display:flex; align-items:center; gap:10px; padding:13px 0; border-bottom:1px solid #32190844 }
  & a:hover { text-decoration:underline }
  & small { display:block; margin-top:18px }
}
@media(prefers-reduced-motion:reduce){ .fg-contactfooter * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
