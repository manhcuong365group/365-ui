import { useState } from "react"
import { ShoppingBag, Search, Plus, Minus } from "lucide-react"

export default function MarketHeader() {
  const items = ["Peach", "Lime", "Fig"]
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
    <div className="fg-marketheader">
      <div className="scene14">
        <section>
          <header className="spread14">
            <b>Ripe.</b>
            <label className="row14">
              <Search />
              <input
                aria-label="Find fruit"
                placeholder="Find fruit"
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
.fg-marketheader{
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

background:#cad9ae;color:#193f2b;
& section{width:28.9em}
& header{padding:1.08em;background:#fffef2;border-radius:1.5em}
& header b{font:800 1.64em Georgia;letter-spacing:-.06em}
& label{font-size:.93em;border-radius:2em;background:#8882;padding:.65em 1em;width:12em}
& input{width:100%}
& input::placeholder{color:inherit;opacity:.76}
& button{padding:.55em;background:#8882;border-radius:1.2em}
& [aria-pressed=true]{background:#1a5032;color:white}
& .items14{height:13.65em;justify-content:center}
& .item14{display:grid;justify-items:center;gap:.62em;background:#fffef2;padding:.92em;width:9.2em;border-radius:1.38em;animation:fgRipe14 calc(.34s / var(--rate)) both}
& .item14 button{font-size:.75em}
& .item14 button:disabled{opacity:.4}
& i{width:5.5em;height:5.5em;display:block;border-radius:56% 46% 48% 42%;box-shadow:inset -.55em -.7em 1.2em #932a183a,inset .4em .4em .68em #ffefa969;position:relative;scale:.86}
& i:after{content:"";position:absolute;width:2em;height:1em;top:-.5em;right:1em;background:#3e773d;border-radius:0 100%;rotate:-25deg}
& .item14:nth-child(2) i:after{rotate:10deg}

}
@keyframes fgRipe14{from{transform:translateY(.6em);opacity:.22}}
@media(prefers-reduced-motion:reduce){.fg-marketheader *,.fg-marketheader *::before,.fg-marketheader *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
