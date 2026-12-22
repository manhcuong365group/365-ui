import { useState, useEffect, useRef, memo } from "react"

const Digit = memo(function Digit({ value }: { value: string }) {
  const previous = useRef(value)
  const last = previous.current
  useEffect(() => {
    previous.current = value
  }, [value])
  return (
    <span className="digit" aria-hidden="true">
      <i>{value}</i>
      <i className="lower">{last}</i>
      <i key={"top" + value} className="lift">
        {last}
      </i>
      <i key={"bottom" + value} className="lower drop">
        {value}
      </i>
    </span>
  )
})
export default function FlipClock({ paused = false }: { paused?: boolean } = {}) {
  const [date, tick] = useState(() => new Date())
  const [compact, set] = useState(false)
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (paused) return
    let timer = 0
    let visible = false
    function update() {
      clearTimeout(timer)
      if (!visible || document.hidden) return
      tick(new Date())
      timer = window.setTimeout(update, 1000 - (Date.now() % 1000))
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(ref.current!)
    document.addEventListener("visibilitychange", update)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      document.removeEventListener("visibilitychange", update)
    }
  }, [paused])
  const hour = date.getHours()
  const numbers = [compact ? hour % 12 || 12 : hour, date.getMinutes(), date.getSeconds()].map(
    (n) => String(n).padStart(2, "0"),
  )
  const zone = compact ? (hour < 12 ? "AM" : "PM") : "24H"
  return (
    <div className="fg-flipclock">
      <button
        type="button"
        ref={ref}
        onClick={() => set(!compact)}
        aria-label={numbers.join(":") + " " + zone + ". Switch time format"}
      >
        <span className="housing">
          {numbers.map((number, index) => (
            <span key={index} className="pair">
              {index > 0 && <b />}
              <Digit value={number[0]} />
              <Digit value={number[1]} />
            </span>
          ))}
        </span>
        <small>
          <em /> LOCAL TIME <strong>{zone}</strong>
        </small>
      </button>
      <style>{`
.fg-flipclock {
  width:100%;height:100%;min-height:180px;display:grid;place-items:center;container-type:size;
  background:repeating-linear-gradient(90deg,#28252355 0 1px,transparent 1px 5px),radial-gradient(ellipse at 40% 0,#554942,#1d1a19 75%);
  & button {width:min(81cqw,430px);padding:0;cursor:pointer;container-type:inline-size;background:none;border:0}
  & .housing {padding:3.2cqw;display:flex;gap:1cqw;justify-content:center;background:linear-gradient(#35312f,#121110);border-radius:4cqw;box-shadow:0 1px 1px #fff5 inset,0 0 0 1px #151210,0 6px 0 #100e0d,0 16px 19px #0009}
  & .pair {display:flex;align-items:center;gap:1cqw}
  & .digit {position:relative;width:13cqw;height:20cqw;perspective:60cqw}
  & i {display:block;position:absolute;inset:0 0 50%;overflow:hidden;border-radius:1.6cqw 1.6cqw .5cqw .5cqw;background:linear-gradient(#34302d,#211e1d);font:650 17cqw/20cqw Inter,system-ui,sans-serif;font-variant-numeric:tabular-nums;color:var(--fg-accent,#ff8e43);text-shadow:0 0 2.5cqw #ff712744;box-shadow:0 0 0 .35cqw #100d0c;backface-visibility:hidden}
  & i.lower {inset:50% 0 0;line-height:0;background:linear-gradient(#342e2b,#292421);border-radius:.5cqw .5cqw 1.6cqw 1.6cqw}
  & .lift {transform-origin:bottom;animation:flipLift .23s ease-in both}
  & .drop {transform-origin:top;animation:flipDrop .28s .23s ease-out both}
  & .digit:after {content:"";position:absolute;inset:calc(50% - .26cqw) 0 auto;height:.52cqw;background:#130f0f}
  & b,& em {display:block;width:1.3cqw;height:1.3cqw;background:#ff8640;border-radius:50%;box-shadow:0 0 2cqw #ff864088}
  & b {margin:0 1cqw;transform:translateY(-3.6cqw);box-shadow:0 7.2cqw #ff8640}
  & small {display:flex;align-items:center;gap:2cqw;margin-top:7cqw;color:#cec4bd;font:500 3cqw monospace;letter-spacing:.16em}
  & strong {margin-left:auto;color:#ff964d}
}
@keyframes flipLift {from{transform:rotateX(0)}to{transform:rotateX(-90deg);filter:brightness(.4)}}
@keyframes flipDrop {from{transform:rotateX(90deg);filter:brightness(.55)}to{transform:rotateX(0)}}
@media(prefers-reduced-motion:reduce){.fg-flipclock .lift{display:none}.fg-flipclock .drop{animation:none}}
    `}</style>
    </div>
  )
}
