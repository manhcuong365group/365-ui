import { useEffect, useRef, useState } from "react"

const fragment = `
precision highp float;
uniform vec2 size;
uniform vec2 cursor;
uniform float time;
uniform float tone;
void main(){
  vec2 uv=gl_FragCoord.xy/size;
  vec2 p=(uv-.5)*vec2(size.x/size.y,1.);
  float t=time*.45;
  p+=.15*(cursor-.5)/(1.+5.*length(cursor-uv));
  float v=p.y-.29*sin(p.x*2.8+t)-.11*cos(p.x*4.-t*1.7);
  float d=0.;
  for(int i=1;i<=4;i++){
    float f=float(i);
    d+=.085*sin(f*4.*v+sin(3.*p.x+t+f)+t*.6)/f;
    v+=d*.4;
  }
  float band=sin(12.*v+2.6*d+sin(4.*p.x-t));
  vec3 ink=mix(vec3(.035,.025,.14),vec3(.035,.11,.18),tone);
  vec3 dye=mix(vec3(.32,.12,.97),vec3(.015,.67,.68),tone);
  vec3 edge=mix(vec3(1.,.33,.71),vec3(.66,1.,.33),tone);
  vec3 color=mix(ink,dye,smoothstep(-.95,1.,band));
  color+=edge*pow(max(0.,1.-abs(cos(6.*v+1.3*d+sin(4.*p.x-t)*.5-.56))),14.);
  color+=vec3(.52,.64,.95)*pow(max(0.,band),9.)*.85;
  color*=.83+.2*cos(p.x*2.1-t);
  color+=.026*(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5);
  gl_FragColor=vec4(color,1.);
}`

export default function SilkField({
  paused = false,
  speed = 1,
}: { paused?: boolean; speed?: number } = {}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [cool, set] = useState(false)
  const pointer = useRef([0.5, 0.5])
  const clock = useRef(1)
  useEffect(() => {
    if (paused) return
    const canvas = ref.current!
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false })
    if (!gl) return
    const program = gl.createProgram()!
    function attach(type: number, source: string) {
      const shader = gl!.createShader(type)!
      gl!.shaderSource(shader, source)
      gl!.compileShader(shader)
      gl!.attachShader(program, shader)
      gl!.deleteShader(shader)
    }
    attach(gl.VERTEX_SHADER, "attribute vec2 p; void main(){gl_Position=vec4(p,0.,1.);}")
    attach(gl.FRAGMENT_SHADER, fragment)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      return
    }
    gl.useProgram(program)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const pos = gl.getAttribLocation(program, "p")
    gl.enableVertexAttribArray(pos)
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0)
    const size = gl.getUniformLocation(program, "size")
    const time = gl.getUniformLocation(program, "time")
    const cursor = gl.getUniformLocation(program, "cursor")
    gl.uniform1f(gl.getUniformLocation(program, "tone"), Number(cool))
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    let id = 0,
      last = 0,
      visible = false,
      x = 0.5,
      y = 0.5
    const paint = (now: number) => {
      if (!visible || document.hidden || gl.isContextLost()) return
      if (!reduced.matches) id = requestAnimationFrame(paint)
      if (last && now - last < 31) return
      if (last) clock.current += Math.min(64, now - last) * 0.001 * speed
      last = now
      x += (pointer.current[0] - x) * 0.11
      y += (pointer.current[1] - y) * 0.11
      gl.uniform1f(time, clock.current)
      gl.uniform2f(cursor, x, y)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      canvas.style.opacity = "1"
    }
    function restart() {
      cancelAnimationFrame(id)
      last = 0
      paint(performance.now())
    }
    const resize = new ResizeObserver(([{ contentRect: r }]) => {
      const scale = Math.min(window.devicePixelRatio, 1.3, 900 / Math.max(r.width, r.height))
      canvas.width = Math.max(1, r.width * scale)
      canvas.height = Math.max(1, r.height * scale)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(size, canvas.width, canvas.height)
      restart()
    })
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      restart()
    })
    const lost = () => {
      canvas.style.opacity = "0"
      cancelAnimationFrame(id)
    }
    canvas.addEventListener("webglcontextlost", lost)
    resize.observe(canvas)
    observer.observe(canvas)
    reduced.addEventListener("change", restart)
    document.addEventListener("visibilitychange", restart)
    return () => {
      cancelAnimationFrame(id)
      resize.disconnect()
      observer.disconnect()
      reduced.removeEventListener("change", restart)
      document.removeEventListener("visibilitychange", restart)
      canvas.removeEventListener("webglcontextlost", lost)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [cool, paused, speed])
  return (
    <div className="fg-silkfield">
      <button
        type="button"
        aria-pressed={cool}
        aria-label="Switch silk palette"
        onClick={() => set(!cool)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          pointer.current = [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height]
        }}
      >
        <canvas ref={ref} aria-hidden="true" />
        <span>Silk</span>
      </button>
      <style>{`
.fg-silkfield{
 position:relative;width:100%;height:100%;min-height:180px;container-type:size;
 & button {position:absolute;inset:0;width:100%;height:100%;display:grid;place-items:center;overflow:hidden;border:0;color:white;cursor:pointer;background:linear-gradient(145deg,#21115a,#9152f1,#272579 52%,#fb92cd 66%,#352482)}
 & button[aria-pressed=true]{background:linear-gradient(145deg,#082947,#10aaa5,#9deb80,#083140)}
 & canvas{position:absolute;inset:0;width:100%;height:100%;opacity:0}
 & span{position:relative;font:italic min(27cqw,42cqh) Georgia,serif;letter-spacing:-.085em;text-shadow:0 5px 35px #13063888;transition:transform calc(.6s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.24,.8,.26,1.5))}
 & button:hover span{transform:skewX(-7deg) scale(1.09)}
}
@media(prefers-reduced-motion:reduce){.fg-silkfield button:hover span{transform:none}}
 `}</style>
    </div>
  )
}
