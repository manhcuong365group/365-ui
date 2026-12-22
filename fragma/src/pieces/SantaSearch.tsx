import { useState } from "react"
import { Mail, Search, X, Snowflake } from "lucide-react"
import { Snowfall } from "../fx/Snowfall"

export default function SantaSearch({ onSelect }: { onSelect?: (name: string) => void } = {}) {
  const [open, show] = useState(false)
  const [query, edit] = useState("")
  const letters = ["Santa Claus", "Mrs. Claus", "Rudolph", "Elves"]
  const matches = letters.filter((name) => name.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <div className="fg-santasearch">
      <Snowfall seed={5} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Snowflake
          key={i}
          className="crystal"
          style={{
            left: [3, 19, 65, 85, 8, 68][i] + "%",
            top: [2, 74, 3, 66, 51, 80][i] + "%",
            width: ((i % 3) + 1) * 6 + "%",
            animationDelay: -i * 6 + "s",
          }}
        />
      ))}
      <header
        data-open={open}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            show(false)
            e.currentTarget.querySelector("button")?.focus()
          }
        }}
      >
        <Snowfall trim="cap" />
        <Mail size={28} />
        <strong>
          North Pole <i>Post</i>
        </strong>
        <button
          type="button"
          aria-label="Find a recipient"
          aria-expanded={open}
          onClick={() => show(!open)}
        >
          {open ? <X size={19} /> : <Search size={19} />}
        </button>
        {open && (
          <div className="find">
            <input
              autoFocus
              aria-label="Recipient"
              placeholder="To whom?"
              value={query}
              onChange={(e) => edit(e.target.value)}
            />
            <div>
              {matches.map((name) => (
                <button
                  type="button"
                  key={name}
                  onClick={() => {
                    edit(name)
                    onSelect?.(name)
                  }}
                >
                  {name}
                </button>
              ))}
              {!matches.length && <span role="status">No match</span>}
            </div>
          </div>
        )}
      </header>
      <style>{`

.fg-santasearch{position:relative;isolation:isolate;width:100%;height:100%;min-height:190px;overflow:hidden;container-type:size;display:grid;place-items:center;color:white;font:600 14px/1.3 "Inter Variable",system-ui,sans-serif}
.fg-santasearch *{box-sizing:border-box}
.fg-santasearch button{cursor:pointer;font:inherit;border:0;background:none;padding:0;color:inherit}
.fg-santasearch button:focus-visible,.fg-santasearch a:focus-visible{outline:3px solid #58e8ff;outline-offset:3px;box-shadow:0 0 0 4px #163057}
.fg-santasearch .scenery{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}

.fg-santasearch{background:radial-gradient(ellipse at 47% 43%,#eb4c4e,#aa0826 66%,#6e0520)}
.fg-santasearch .crystal{position:absolute;height:auto;color:#fff5;stroke-width:1;animation:fgPostFlake calc(23s / var(--fg-rate,1)) linear infinite}
.fg-santasearch header{position:relative;display:flex;align-items:center;gap:3%;color:#9e1523;width:min(88%,530px);background:linear-gradient(#fff4db,#fff4db) padding-box,repeating-linear-gradient(-50deg,#be1432 0 9px,#fff 9px 17px,#165850 17px 26px,#fff 26px 34px) border-box;border:6px solid transparent;box-shadow:0 9px 26px #4a001e7d;padding:10px 3% 8px;border-radius:14px;transition:transform .3s}
.fg-santasearch strong{font:800 clamp(17px,5.4cqw,29px)/1 Georgia,serif;letter-spacing:-.04em}
.fg-santasearch i{color:#00604e}
.fg-santasearch header>svg:first-child{top:-13px!important}
.fg-santasearch header>button{border-radius:50%;background:#106352;color:white;display:grid;place-items:center;width:37px;height:37px;margin-left:auto}
.fg-santasearch header[data-open=true]{transform:translateY(-43px)}
.fg-santasearch .find{position:absolute;left:-6px;right:-6px;top:calc(100% + 9px);padding:6px 8px;border-radius:12px;background:#fff4db;animation:fgPostFind .32s ease-out}
.fg-santasearch input{border:1px solid #9f6e5f;font:inherit;font-size:16px;color:#51252a;background:white;border-radius:7px;padding:4px 8px;width:100%}
.fg-santasearch .find div{display:flex;gap:5px;overflow:auto;align-items:center;height:35px;font-size:12px}
.fg-santasearch .find button{white-space:nowrap;font-size:12px;color:#106352;padding:5px 7px;border-radius:8px;background:#10635218}
.fg-santasearch .find button:hover{background:#106352;color:white}
@keyframes fgPostFlake{to{transform:rotate(360deg)}}
@keyframes fgPostFind{from{opacity:0;transform:translateY(-12px)}}

@media(prefers-reduced-motion:reduce){.fg-santasearch *,.fg-santasearch *::before,.fg-santasearch *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
