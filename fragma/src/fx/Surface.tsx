import { useEffect, useRef, useState } from "react"

type Scene = {
  vertex: string
  fragment: string
  grid: [number, number]
  texture?: () => HTMLCanvasElement
}

function createRenderer(gl: WebGLRenderingContext, scene: Scene) {
  const program = gl.createProgram()!
  const vertices = gl.createBuffer()
  const elements = gl.createBuffer()
  const texture = scene.texture ? gl.createTexture() : null
  function dispose() {
    gl.deleteBuffer(vertices)
    gl.deleteBuffer(elements)
    gl.deleteTexture(texture)
    gl.deleteProgram(program)
  }
  function attach(kind: number, source: string) {
    const shader = gl.createShader(kind)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw Error(gl.getShaderInfoLog(shader) || "Shader compilation failed")
    }
  }
  try {
    attach(gl.VERTEX_SHADER, scene.vertex)
    attach(gl.FRAGMENT_SHADER, scene.fragment)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(program) || "Link failed")
    gl.useProgram(program)
    const [cols, rows] = scene.grid
    const coords = [],
      indices = []
    for (let y = 0; y <= rows; y++) {
      for (let x = 0; x <= cols; x++) {
        coords.push(x / cols, y / rows)
        if (x < cols && y < rows) {
          const a = y * (cols + 1) + x,
            b = a + cols + 1
          indices.push(a, a + 1, b, b, a + 1, b + 1)
        }
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, vertices)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(coords), gl.STATIC_DRAW)
    const uv = gl.getAttribLocation(program, "uv")
    gl.enableVertexAttribArray(uv)
    gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elements)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW)
    if (scene.texture) {
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, scene.texture())
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      gl.generateMipmap(gl.TEXTURE_2D)
    }
    gl.enable(gl.DEPTH_TEST)
    const size = gl.getUniformLocation(program, "size")
    const state = gl.getUniformLocation(program, "state")
    return {
      dispose,
      draw(t: number, x: number, y: number, blend: number) {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
        gl.uniform2f(size, gl.drawingBufferWidth, gl.drawingBufferHeight)
        gl.uniform4f(state, t, x, y, blend)
        gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0)
      },
    }
  } catch (error) {
    dispose()
    throw error
  }
}

// state = elapsed seconds, smoothed pointer x/y in [-1,1], variant blend.
export function Surface({
  scene,
  label,
  paused,
  speed,
  intensity,
  children,
}: {
  scene: Scene
  label: string
  paused: boolean
  speed: number
  intensity: number
  children: React.ReactNode
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const motion = useRef({ time: 0, px: 0, py: 0, x: 0, y: 0, blend: 0 })
  const [active, select] = useState(false)
  const inputs = useRef({ active, speed, intensity, paused })
  const repaint = useRef(() => {})
  useEffect(() => {
    inputs.current = { active, speed, intensity, paused }
    repaint.current()
  }, [active, speed, intensity, paused])
  useEffect(() => {
    const canvas = ref.current!
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    let renderer: ReturnType<typeof createRenderer> | undefined
    let request = 0,
      last = 0,
      visible = false,
      failed = false
    const m = motion.current
    const paint = (now: number) => {
      request = 0
      if (inputs.current.paused || !visible || document.hidden || failed) return
      if (!renderer) {
        const gl = canvas.getContext("webgl", {
          alpha: true,
          antialias: scene.grid[0] > 1,
          premultipliedAlpha: false,
        })
        if (!gl) {
          failed = true
          return
        }
        try {
          renderer = createRenderer(gl, scene)
        } catch (err) {
          failed = true
          console.error(err)
          return
        }
      }
      const still = reduced.matches
      const { active, speed, intensity } = inputs.current
      if (!still) request = requestAnimationFrame(paint)
      const interacting = m.px !== 0 || m.py !== 0 || Math.abs(Number(active) - m.blend) > 0.01
      const interval = interacting ? 15 : canvas.width > 720 ? 29 : 39
      if (last && now - last < interval && !still) return
      const dt = last ? Math.min(0.08, (now - last) * 0.001) : 0
      last = now
      const follow = still ? 1 : 1 - Math.exp(-dt * 7)
      m.blend += (Number(active) - m.blend) * follow
      m.x += (m.px - m.x) * follow
      m.y += (m.py - m.y) * follow
      if (!still) m.time += dt * speed
      renderer.draw(m.time, m.x * intensity, m.y * intensity, m.blend)
      if (!canvas.dataset.ready) canvas.dataset.ready = "true"
    }
    function refresh() {
      cancelAnimationFrame(request)
      last = 0
      paint(performance.now())
    }
    const resize = new ResizeObserver(([{ contentRect: r }]) => {
      const scale = Math.min(
        r.width < 520 ? 1.25 : 1.5,
        1180 / Math.max(1, r.width),
        920 / Math.max(1, r.height),
      )
      canvas.width = Math.max(1, Math.round(r.width * scale))
      canvas.height = Math.max(1, Math.round(r.height * scale))
      refresh()
    })
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    })
    function lost(e: Event) {
      e.preventDefault()
      failed = true
      cancelAnimationFrame(request)
      renderer = undefined
      delete canvas.dataset.ready
    }
    function restore() {
      failed = false
      refresh()
    }
    resize.observe(canvas)
    observer.observe(canvas)
    repaint.current = refresh
    document.addEventListener("visibilitychange", refresh)
    reduced.addEventListener("change", refresh)
    canvas.addEventListener("webglcontextlost", lost)
    canvas.addEventListener("webglcontextrestored", restore)
    return () => {
      repaint.current = () => {}
      cancelAnimationFrame(request)
      resize.disconnect()
      observer.disconnect()
      document.removeEventListener("visibilitychange", refresh)
      reduced.removeEventListener("change", refresh)
      canvas.removeEventListener("webglcontextlost", lost)
      canvas.removeEventListener("webglcontextrestored", restore)
      renderer?.dispose()
    }
  }, [scene])
  return (
    <button
      type="button"
      className="fg-surface"
      aria-label={label}
      aria-pressed={active}
      onClick={() => select((value) => !value)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        motion.current.px = (2 * (e.clientX - r.left)) / r.width - 1
        motion.current.py = 1 - (2 * (e.clientY - r.top)) / r.height
      }}
      onPointerLeave={() => {
        motion.current.px = 0
        motion.current.py = 0
      }}
    >
      {children}
      <canvas aria-hidden="true" ref={ref} />
      <style>{`
.fg-surface{position:absolute;inset:0;width:100%;height:100%;display:grid;place-items:center;cursor:pointer;overflow:hidden;background:none;border:0;padding:0;touch-action:pan-y}
.fg-surface canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0}
.fg-surface canvas[data-ready]{opacity:1}
.fg-surface:has(canvas[data-ready]) .fallback{display:none}
.fg-surface:focus-visible{outline:3px solid white;outline-offset:-5px}
 `}</style>
    </button>
  )
}
