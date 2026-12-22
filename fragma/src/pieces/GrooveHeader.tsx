import { useState } from "react"
import { ShoppingBag, Search, Plus, Minus } from "lucide-react"

export default function GrooveHeader() {
  const items = ["Night Beat", "Studio B", "Lunar Dub"]
  const [query, type] = useState("")
  const [cart, change] = useState([0, 1, 0])
  const [bag, show] = useState(false)
  const visible = items.map((s, i) =>
    bag ? cart[i] > 0 : s.toLowerCase().includes(query.toLowerCase()),
  )
  const count = cart.reduce((a, b) => a + b, 0)
  function adjust(i: number, n: number) {
    change((c) => c.map((x, j) => (j === i ? Math.max(0, x + n) : x)))
  }
  return (
    <div className="fg-grooveheader">
      <div className="scene14">
        <section>
          <header className="spread14">
            <b>SIDE A</b>
            <label className="row14">
              <Search />
              <input
                aria-label="Find records"
                placeholder="Find records"
                value={query}
                onFocus={() => show(false)}
                onChange={(e) => {
                  show(false)
                  type(e.target.value)
                }}
              />
            </label>
            <button
              type="button"
              aria-label="Shopping bag"
              aria-pressed={bag}
              onClick={() => show(!bag)}
            >
              <ShoppingBag />
              {count}
            </button>
          </header>
          <div className="row14 items14">
            {items.map(
              (item, i) =>
                visible[i] && (
                  <div className="item14" key={item}>
                    <i style={{ backgroundColor: ["#f96848", "#c9e760", "#bb8ad3"][i] }} />
                    <b>{item}</b>
                    <div className="row14">
                      <button type="button" aria-label={"Add " + item} onClick={() => adjust(i, 1)}>
                        <Plus />
                      </button>
                      {cart[i]}
                      <button
                        type="button"
                        disabled={!cart[i]}
                        aria-label={"Remove " + item}
                        onClick={() => adjust(i, -1)}
                      >
                        <Minus />
                      </button>
                    </div>
                  </div>
                ),
            )}
            {!visible.some(Boolean) && (
              <span role="status">{bag ? "Empty bag" : "No matches"}</span>
            )}
          </div>
        </section>
      </div>
      <style>{`
.fg-grooveheader{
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

background:repeating-linear-gradient(0deg,#0001 0 1px,transparent 1px 5px),#ff703e;color:#efeae1;
& section .items14{display:grid;height:14.3em;gap:.36em;align-content:start;margin-top:.68em;justify-content:stretch}
& .items14 .item14{width:100%;display:flex;height:4.22em;gap:1.3em;padding:0 .9em}
& .items14 .item14 b{font-size:1.3em;letter-spacing:-.04em}
& .item14>.row14{margin-left:auto}
& .items14 .item14 i{width:3.5em;height:3.5em}
& .item14:nth-child(3) i:after{background:#9be6df}
& section{width:28.9em}
& header{padding:1.08em;background:#191615;border-radius:.4em}
& header b{font:800 1.64em system-ui;letter-spacing:-.06em}
& label{font-size:.93em;border-radius:2em;background:#8882;padding:.65em 1em;width:12em}
& input{width:100%}
& input::placeholder{color:inherit;opacity:.76}
& button{padding:.55em;background:#8882;border-radius:1.2em}
& [aria-pressed=true]{background:#f3592d;color:white}
& .items14{height:13.65em;justify-content:center}
& .item14{display:grid;justify-items:center;gap:.62em;background:#231d1b;padding:.92em;width:9.2em;border-radius:.4em;animation:fgGroove14 calc(.34s / var(--rate)) both}
& .item14 button{font-size:.75em}
& .item14 button:disabled{opacity:.4}
& i{width:5.5em;height:5.5em;display:block;background:repeating-radial-gradient(circle,#222 0 .14em,#333 .14em .21em);border-radius:50%;box-shadow:inset 0 0 0 .2em #000;position:relative}
& i:after{content:"";position:absolute;inset:30%;background:#ffcd65;border-radius:50%}
& .item14:nth-child(2) i:after{background:#fa6049}

}
@keyframes fgGroove14{from{transform:translateY(.6em);opacity:.22}}
@media(prefers-reduced-motion:reduce){.fg-grooveheader *,.fg-grooveheader *::before,.fg-grooveheader *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
