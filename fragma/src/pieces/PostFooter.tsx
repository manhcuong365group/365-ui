import { useState } from "react"
import { ArrowRight, Globe } from "lucide-react"

export default function PostFooter() {
  const [vi, change] = useState(false),
    [done, set] = useState(false)
  return (
    <div className="fg-postfooter">
      <div className="scene14">
        <footer>
          <div className="spread14">
            <b className="tag14">Letterpress · 2026</b>
            <button type="button" onClick={() => change(!vi)}>
              <Globe />
              {vi ? "VI" : "EN"}
            </button>
          </div>
          <strong>{vi ? "Bản tin tuần" : "Weekly notes"}</strong>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              set(!done)
            }}
          >
            {!done && (
              <input
                aria-label="Sample email"
                type="email"
                required
                defaultValue="mai@example.com"
              />
            )}
            <button type="submit">
              {done ? (vi ? "Thử lại" : "Reset") : vi ? "Đăng ký" : "Join"}
              <ArrowRight />
            </button>
          </form>
          <div role="status">
            {done
              ? vi
                ? "Đã đăng ký mô phỏng"
                : "Demo joined"
              : vi
                ? "Mẫu thử · Không gửi thư"
                : "Preview only · No mail sent"}
          </div>
        </footer>
      </div>
      <style>{`
.fg-postfooter{
position:relative;width:100%;height:100%;container-type:size;overflow:hidden;isolation:isolate;
& *,& *::before,& *::after{box-sizing:border-box}
& .scene14{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;font:520 min(3.15cqw,4.6cqh,30px)/1.28 "Inter Variable",system-ui,sans-serif;letter-spacing:-.025em;--rate:var(--fg-rate,1)}
& button,& input,& select{font:inherit;letter-spacing:inherit;color:inherit;border:0;background:none;padding:0;min-width:0}
& button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.52em;transition:transform calc(.22s / var(--rate)),background-color calc(.25s / var(--rate))}
& button:hover{filter:brightness(1.08)}
& button:active{transform:scale(.955)}
& :focus-visible{outline:.14em solid #5592ff;outline-offset:.18em}
& svg.lucide{width:1.35em;height:1.35em;flex:none}
& .row14,& .spread14{display:flex;align-items:center;gap:.64em}
& .spread14{justify-content:space-between}
& .tag14{font:650 .77em/1.3 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.09em}
& .headline14{font-size:2.22em;line-height:1.04;letter-spacing:-.06em}

background:linear-gradient(165deg,#f6efdc 34%,#a3292b 34%);color:#ffe9c3;
& footer{width:100%;padding:2.1em;background:#a3292b;align-self:end}
& strong{font:italic 3.04em Georgia;letter-spacing:-.06em;display:block;margin:.5em 0}
& form{display:flex;background:#fff2df;border-radius:2em;padding:.36em;color:#65131c}
& input{flex:1;padding-left:.96em}
& form button{background:#772024;color:white;border-radius:2em;padding:.65em 1em}
& [role=status]{margin-top:.95em;font-size:.87em}
}

@media(prefers-reduced-motion:reduce){.fg-postfooter *,.fg-postfooter *::before,.fg-postfooter *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
