import { useEffect, useRef } from "react"

export default function VectorSpring({ paused = false }: { paused?: boolean } = {}) {
  const badge = useRef<HTMLButtonElement>(null)
  const swing = useRef({ angle: -0.24, velocity: 0, held: false })
  const wake = useRef(() => {})
  useEffect(() => {
    const el = badge.current!,
      arm = el.parentElement!,
      m = swing.current
    const reduce = matchMedia("(prefers-reduced-motion:reduce)")
    let visible = false,
      frame = 0,
      last = 0
    function step(now: number) {
      frame = 0
      if (!visible || paused || document.hidden) return
      let dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!m.held && reduce.matches) {
        m.angle = 0
        m.velocity = 0
      }
      if (!m.held)
        while (dt > 0) {
          const h = Math.min(dt, 1 / 120)
          m.velocity += (-31 * Math.sin(m.angle) - 1.45 * m.velocity) * h
          m.angle += m.velocity * h
          if (Math.abs(m.angle) > 0.71) {
            m.angle = Math.sign(m.angle) * 0.71
            m.velocity *= -0.46
          }
          dt -= h
        }
      arm.style.transform = "rotate(" + m.angle + "rad)"
      el.style.transform = "rotate(" + (-0.32 * m.angle - 0.035 * m.velocity) + "rad)"
      if (!m.held && Math.abs(m.angle) + Math.abs(m.velocity) > 0.001)
        frame = requestAnimationFrame(step)
    }
    function run() {
      cancelAnimationFrame(frame)
      last = performance.now()
      step(last)
    }
    wake.current = run
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      run()
    })
    io.observe(arm)
    document.addEventListener("visibilitychange", run)
    reduce.addEventListener("change", run)
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      document.removeEventListener("visibilitychange", run)
      reduce.removeEventListener("change", run)
    }
  }, [paused])
  function kick() {
    swing.current.velocity = swing.current.angle > 0 ? -2.7 : 2.7
    wake.current()
  }

  return (
    <div className="fg-vectorspring">
      <div className="arm">
        <i>FRAGMA &nbsp; ✳ &nbsp; FRAGMA</i>
        <button
          ref={badge}
          type="button"
          aria-label="Swing badge"
          onClick={(e) => {
            if (!e.detail) kick()
          }}
          onPointerDown={(e) => {
            if (e.button !== 0 || !e.isPrimary) return
            e.currentTarget.setPointerCapture(e.pointerId)
            Object.assign(swing.current, { held: true, velocity: 0 })
          }}
          onPointerMove={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
            const r = e.currentTarget.parentElement!.parentElement!.getBoundingClientRect()
            const m = swing.current
            const a = Math.max(
              -0.68,
              Math.min(0.68, Math.atan2(r.left + r.width / 2 - e.clientX, e.clientY - r.top)),
            )
            m.velocity = Math.min(3, Math.max(-3, (a - m.angle) * 24))
            m.angle = a
            wake.current()
          }}
          onLostPointerCapture={() => {
            const m = swing.current
            m.held = false
            if (Math.abs(m.velocity) < 0.05 && Math.abs(m.angle) < 0.07) kick()
            else wake.current()
          }}
        >
          <b>
            F—24 <span>✳</span>
          </b>
          <small>DESIGN CLUB</small>
          <strong>All Access</strong>
          <div />
        </button>
      </div>
      <style>{`
.fg-vectorspring{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:repeating-linear-gradient(0deg,transparent 0 23px,#fff1 23px 24px),repeating-linear-gradient(90deg,transparent 0 23px,#fff1 23px 24px),#393de9;
& .arm{position:absolute;top:0;left:50%;width:min(31cqw,45cqh,235px);height:100%;translate:-50%;display:flex;flex-direction:column;align-items:center;transform-origin:50% 0;pointer-events:none}
& i{flex:none;writing-mode:vertical-rl;padding-top:2px;font:bold min(3cqw,4cqh,15px) monospace;white-space:nowrap;overflow:hidden;background:repeating-linear-gradient(#fff1 0 1px,transparent 1px 3px),#15151e;display:block;text-align:center;height:24%;padding-inline:2px;border-inline:4px solid #15151e}
& button{position:relative;pointer-events:auto;touch-action:none;cursor:grab;flex-direction:column;align-items:flex-start;padding:10%;width:100%;aspect-ratio:.76;transform-origin:50% 0;border-radius:9%;background:linear-gradient(134deg,#ffffff38,transparent 44%),var(--fg-accent,#ff5933);box-shadow:0 15px 23px -5px #0e10489c,inset 0 2px 2px #fffd,inset 0 -1px 2px #9d2d07;container-type:inline-size;color:#191124}
& button:before{content:"";position:absolute;top:-6%;left:43%;width:14%;height:14%;border-radius:3px;background:linear-gradient(90deg,#555,#fbfbfd 35%,#9a9a9a 79%,#2b2b2b);box-shadow:0 3px 3px #0005}
& b{display:flex;width:100%;justify-content:space-between;align-items:center;font:900 20cqw Arial;letter-spacing:-.07em}
& span{font-size:40cqw}
& small{margin-top:auto;font:700 9cqw monospace}
& strong{letter-spacing:-.06em;font-size:21cqw;line-height:1.2;white-space:nowrap}
& button div{margin-top:9%;height:15cqw;width:100%;background:repeating-linear-gradient(90deg,#18151e 0 2%,transparent 2% 4%,#18151e 4% 7%,transparent 7% 8%,#18151e 8% 9%,transparent 9% 11%)}

}

@media(prefers-reduced-motion:reduce){.fg-vectorspring *,.fg-vectorspring *::before,.fg-vectorspring *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
