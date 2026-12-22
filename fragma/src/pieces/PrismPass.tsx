import { useRef, useState, useEffect } from "react"
import { Asterisk, Rotate3D } from "lucide-react"

// Project circular cross-sections along a trefoil knot, painting far rings first.
function drawFoil(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!
  const path = (t: number) => [
    Math.sin(t) + 2 * Math.sin(2 * t),
    Math.cos(t) - 2 * Math.cos(2 * t),
    -Math.sin(3 * t),
  ]
  const rings = Array.from({ length: 210 }, (_, i) => {
    const t = (i / 210) * 2 * Math.PI
    const [x, y, z] = path(t)
    const [dx, dy, dz] = path(t + 0.001).map((value, j) => value - [x, y, z][j])
    const angle = Math.atan2(dy, dx)
    const tilt = dz / Math.hypot(dx, dy, dz)
    return { x, y, z, angle, tilt }
  })
  ctx.clearRect(0, 0, 600, 600)
  ctx.save()
  ctx.translate(300, 274)
  ctx.rotate(0.22)
  for (const { x, y, z, angle, tilt } of rings.sort((a, b) => a.z - b.z)) {
    ctx.save()
    ctx.translate(x * 72, y * 72)
    ctx.rotate(angle)
    const color = ctx.createLinearGradient(0, -59, 0, 59)
    const hue = 220 + Math.sin(angle * 2) * 60 + 45 * z
    color.addColorStop(0, "#18172e")
    color.addColorStop(0.18, "hsl(" + hue + " 90% 72%)")
    color.addColorStop(0.32, "white")
    color.addColorStop(0.53, "#30255a")
    color.addColorStop(0.68, "hsl(" + (hue + 62) + " 85% 72%)")
    color.addColorStop(0.86, "#e5fffc")
    color.addColorStop(1, "#252136")
    ctx.beginPath()
    ctx.ellipse(0, 0, Math.max(2, Math.abs(tilt) * 59), 59, 0, 0, Math.PI * 2)
    ctx.fillStyle = color
    ctx.fill()
    ctx.strokeStyle = "rgba(19,10,38,.76)"
    ctx.lineWidth = 1.5
    ctx.stroke()
    ctx.restore()
  }
  ctx.restore()
}

export default function PrismPass() {
  const [flipped, flip] = useState(false)
  const photo = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    drawFoil(photo.current!)
  }, [])
  return (
    <div className="fg-prismpass">
      <button
        type="button"
        aria-pressed={flipped}
        aria-label="Flip Prism pass"
        onClick={() => flip(!flipped)}
        onPointerMove={(e) => {
          const card = e.currentTarget
          const rect = card.getBoundingClientRect()
          const x = (e.clientX - rect.left) / rect.width
          const y = (e.clientY - rect.top) / rect.height
          card.style.setProperty("--rx", (y - 0.5) * -32 + "deg")
          card.style.setProperty("--ry", (x - 0.5) * 35 + "deg")
          card.style.setProperty("--hot", x * 100 + "% " + y * 100 + "%")
        }}
        onPointerLeave={(e) => e.currentTarget.removeAttribute("style")}
      >
        <span className="tilt">
          <span className="flip">
            <span className="face" aria-hidden={flipped}>
              <strong>
                <Asterisk size={29} strokeWidth={3} />
                Prism
              </strong>
              <canvas width={600} height={600} ref={photo} aria-hidden="true" />
              <small>
                ALL ACCESS
                <br />
                N° 0246
              </small>
              <Rotate3D size={17} />
            </span>
            <span className="face back" aria-hidden={!flipped}>
              <strong>Member pass</strong>
              <i />
              <small>F R G M &nbsp; / &nbsp; 2 0 2 6 &nbsp; / &nbsp; 0 2 4 6</small>
            </span>
          </span>
        </span>
      </button>
      <style>{`
.fg-prismpass {
  width:100%;height:100%;min-height:180px;display:grid;place-items:center;container-type:size;overflow:hidden;
  background:repeating-linear-gradient(120deg,transparent 0 2px,#ffffff28 2px 3px),linear-gradient(135deg,#aca6c7,#f1ecff 55%,#b7afd4);
  & button {perspective:900px; border:0; background:none;cursor:pointer; padding:0;width:min(71cqw,103cqh,410px);aspect-ratio:1.64; font-family:Inter,system-ui,sans-serif; color:#17162a}
  & .tilt,& .flip,& .face{display:block;width:100%;height:100%;transform-style:preserve-3d;position:relative;border-radius:5.5%/9%}
  & .tilt {transform:rotate(-9deg) rotateX(var(--rx,8deg)) rotateY(var(--ry,-13deg));transition:transform calc(.25s / var(--fg-rate,1)) ease-out}
  & .flip {transition:transform calc(.86s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.22,.8,.15,1.08));box-shadow:0 26px 28px -12px #2a1f5477,0 4px 5px #3027503a}
  & [aria-pressed=true] .flip {transform:rotateY(180deg)}
  & .face {container-type:inline-size;position:absolute;inset:0;backface-visibility:hidden;overflow:hidden;
    background:linear-gradient(117deg,#ffffff57,transparent 42%,#eaf8ff59),conic-gradient(from 55deg at 60% 48%,var(--fg-accent,#9efffa),#efedbb,#ffb6e4,#cbacff,var(--fg-accent,#9efffa));
    box-shadow:inset 0 1px 2px white,inset 1px 0 0 white,inset 0 -2px 1px #4b377b55}
  & .face:after {content:"";position:absolute;inset:0;background:radial-gradient(circle at var(--hot,20% 30%),#ffffff9e,transparent 52%),linear-gradient(115deg,transparent 35%,#ffffffad 49%,transparent 62%);background-size:100% 100%,260% 100%;mix-blend-mode:overlay;animation:passGleam calc(5s / var(--fg-rate,1)) ease-in-out infinite}
  & strong {position:absolute;top:10%;left:5%;font-size:8cqw;letter-spacing:-.06em;display:flex;align-items:center;line-height:1}
  & small {position:absolute;left:7%;bottom:12%;font:600 3.4cqw/1.45 monospace;text-align:left;letter-spacing:.06em}
  & canvas {position:absolute;right:0;top:2%;width:57%;height:auto;filter:drop-shadow(2px 3px 2px #331e6838)}
  & .face>svg {position:absolute;right:6%;bottom:9%}
  & .back {transform:rotateY(180deg);background:linear-gradient(125deg,#14121f,#40385f);color:white}
  & .back strong {left:7%;font-size:6cqw}
  & i {position:absolute;inset:38% 7% 27%;background:repeating-linear-gradient(90deg,#fff 0 1px,transparent 1px 3px,#fff 3px 6px,transparent 6px 9px,#fff 9px 11px,transparent 11px 12px)}
}
@keyframes passGleam {0%,18%{background-position:0 0,120% 0} 70%,100%{background-position:0 0,-20% 0}}
@media(prefers-reduced-motion:reduce){.fg-prismpass .tilt{transform:none}.fg-prismpass .flip{transition:none}.fg-prismpass .face:after{animation:none}}
    `}</style>
    </div>
  )
}
