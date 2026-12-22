import { useEffect as useSkyEffect, useRef as useSkyRef } from "react"

type SkyFrame = {
  c: CanvasRenderingContext2D
  t: number
  mix: number
  x: number
  y: number
  random: () => number
  glow: (x: number, y: number, r: number, color: string) => void
}
function Observatory({
  draw,
  active,
  paused = false,
  speed = 1,
}: {
  draw: (frame: SkyFrame) => void
  active: boolean
  paused?: boolean
  speed?: number
}) {
  const canvas = useSkyRef<HTMLCanvasElement>(null)
  const time = useSkyRef(0)
  const blend = useSkyRef(active ? 1 : 0)
  const pointer = useSkyRef({ x: 0, y: 0 })
  useSkyEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext("2d")
    if (!ctx) return
    const c = ctx
    const still = matchMedia("(prefers-reduced-motion: reduce)")
    const parent = el.parentElement!
    let raf = 0,
      visible = false,
      prev = 0,
      seed = 1
    function random() {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
      return seed / 4294967296
    }
    function glow(x: number, y: number, r: number, color: string) {
      const g = c.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, color)
      g.addColorStop(1, color.slice(0, 7) + "00")
      c.fillStyle = g
      c.fillRect(x - r, y - r, 2 * r, 2 * r)
    }
    function render(now: number) {
      cancelAnimationFrame(raf)
      if (!visible || document.hidden) return
      if (prev && now - prev < 32 && !paused && !still.matches) {
        raf = requestAnimationFrame(render)
        return
      }
      const dt = prev ? Math.min(0.08, (now - prev) / 1000) : 0
      prev = now
      const moving = !paused && !still.matches
      if (moving) time.current += dt * speed
      blend.current +=
        (Number(active) - blend.current) * (moving ? 1 - Math.exp(-dt * 6 * speed) : 1)
      const s = Math.min(el.width / 600, el.height / 400)
      if (!s) return
      c.resetTransform()
      c.clearRect(0, 0, el.width, el.height)
      c.save()
      c.translate(el.width / 2, el.height / 2)
      c.scale(s, s)
      seed = 2468
      draw({
        c,
        t: time.current,
        mix: blend.current,
        x: still.matches ? 0 : pointer.current.x,
        y: still.matches ? 0 : pointer.current.y,
        random,
        glow,
      })
      c.restore()
      if (moving) raf = requestAnimationFrame(render)
    }
    function refresh() {
      prev = 0
      render(performance.now())
    }
    function resize() {
      const ratio = Math.min(
        2,
        devicePixelRatio,
        1400 / Math.max(el.clientWidth, el.clientHeight, 1),
      )
      el.width = Math.round(el.clientWidth * ratio)
      el.height = Math.round(el.clientHeight * ratio)
      refresh()
    }
    function move(e: PointerEvent) {
      const b = parent.getBoundingClientRect()
      pointer.current = {
        x: (e.clientX - b.left) / b.width - 0.5,
        y: (e.clientY - b.top) / b.height - 0.5,
      }
    }
    function leave() {
      pointer.current = { x: 0, y: 0 }
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      refresh()
    })
    const ro = new ResizeObserver(resize)
    io.observe(el)
    ro.observe(el)
    parent.addEventListener("pointermove", move)
    parent.addEventListener("pointerleave", leave)
    document.addEventListener("visibilitychange", refresh)
    still.addEventListener("change", refresh)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      parent.removeEventListener("pointermove", move)
      parent.removeEventListener("pointerleave", leave)
      document.removeEventListener("visibilitychange", refresh)
      still.removeEventListener("change", refresh)
    }
  }, [active, draw, paused, speed])
  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  )
}
export { Observatory, type SkyFrame }
