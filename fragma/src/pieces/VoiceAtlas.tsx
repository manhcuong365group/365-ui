import { useState, useRef, useEffect } from "react"

function useFrames(
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void,
  paused: boolean,
  speed: number,
) {
  const ref = useRef<HTMLCanvasElement>(null)
  const latest = useRef(draw)
  const time = useRef(0)
  const wake = useRef(() => {})
  useEffect(() => {
    latest.current = draw
    wake.current()
  }, [draw])
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!
    const reduce = matchMedia("(prefers-reduced-motion:reduce)")
    let frame = 0,
      last = 0,
      visible = false
    function tick(now: number) {
      if (!visible || document.hidden || paused) return
      if (!reduce.matches) frame = requestAnimationFrame(tick)
      if (last && now - last < 31) return
      if (last && !reduce.matches) time.current += Math.min(0.07, (now - last) / 1000) * speed
      last = now
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.save()
      latest.current(ctx, canvas.width, canvas.height, time.current)
      ctx.restore()
    }
    function refresh() {
      cancelAnimationFrame(frame)
      last = 0
      tick(performance.now())
    }
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      refresh()
    })
    const resize = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect
      const scale = Math.min(2, 1280 / Math.max(width, height, 1))
      canvas.width = Math.max(1, Math.round(width * scale))
      canvas.height = Math.max(1, Math.round(height * scale))
      refresh()
    })
    wake.current = refresh
    observer.observe(canvas)
    resize.observe(canvas)
    reduce.addEventListener("change", refresh)
    document.addEventListener("visibilitychange", refresh)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      reduce.removeEventListener("change", refresh)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [paused, speed])
  return ref
}
export const voiceModes = [
  "Listening",
  "Thinking",
  "Speaking",
  "Recording",
  "Connecting",
  "Transcribing",
  "Filtering",
  "Sending",
] as const
type VoiceMode = (typeof voiceModes)[number]

const colors = [
  "#b0ffe1",
  "#eeff89",
  "#ffba7c",
  "#ff9b91",
  "#7cffe9",
  "#eee3fd",
  "#ffcf98",
  "#adccff",
]
// Eight harmonics of a polar curve share one dial. Each envelope
// travels at a different speed across the stacked contours.
function paint(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  index: number,
  gain: number,
) {
  const k = Math.min(w, h) / 230
  ctx.translate(w / 2, h / 2)
  ctx.scale(k, k)
  const tau = Math.PI * 2
  ctx.strokeStyle = colors[index]
  for (let i = 0; i < 72; i++) {
    const a = (i * tau) / 72,
      x = Math.cos(a),
      y = Math.sin(a)
    ctx.globalAlpha = i % 6 ? 0.28 : 0.76
    ctx.beginPath()
    ctx.moveTo(x * 109, y * 109)
    ctx.lineTo(x * (i % 6 ? 106 : 101), y * (i % 6 ? 106 : 101))
    ctx.stroke()
  }
  ctx.globalCompositeOperation = "lighter"
  for (let n = 0; n < 25; n++) {
    const u = n / 24,
      phase = u * 3 + t * (1 + index * 0.08)
    ctx.lineWidth = n === 24 ? 1.8 : 0.94
    ctx.globalAlpha = 0.17 + 0.5 * u
    ctx.beginPath()
    for (let j = 0; j <= 240; j++) {
      const a = (j / 240) * tau,
        b = a + t * 0.17 + u * 0.34
      const r =
        30 +
        u * 33 +
        gain *
          (Math.sin(a * (index + 3) + phase) * 16 +
            Math.sin(2 * a - t + u * 4) * 11 +
            Math.cos(a * 7 + t * 1.5) * 5)
      ctx.lineTo(r * Math.cos(b), r * Math.sin(b))
    }
    ctx.closePath()
    ctx.stroke()
  }
}
type SignalProps = { paused?: boolean; speed?: number; amplitude?: number }
export function VoiceGlyph({
  mode,
  paused = false,
  speed,
  amplitude = 1,
}: SignalProps & { mode: VoiceMode }) {
  const ref = useFrames(
    (ctx, w, h, t) =>
      paint(ctx, w, h, t, voiceModes.indexOf(mode), Math.min(1.2, Math.max(0, amplitude))),
    paused,
    speed ?? 1,
  )
  return (
    <canvas
      aria-hidden="true"
      ref={ref}
      style={{ display: "block", width: "100%", height: "100%", pointerEvents: "none" }}
    />
  )
}
export default function VoiceAtlas({
  paused = false,
  speed = 1,
  amplitude = 1,
  onSelect,
}: SignalProps & { onSelect?: (mode: VoiceMode | null) => void } = {}) {
  const [mode, set] = useState(1)
  const [power, adjust] = useState(85)
  const [solo, zoom] = useState(false)
  return (
    <div className="fg-voiceatlas">
      <section data-solo={solo} style={{ color: colors[mode] }}>
        <button
          type="button"
          className="scope"
          aria-label="Enlarge voice display"
          aria-pressed={solo}
          onClick={() => {
            zoom(!solo)
            onSelect?.(solo ? null : voiceModes[mode])
          }}
        >
          <VoiceGlyph
            mode={voiceModes[mode]}
            paused={paused}
            speed={speed}
            amplitude={(amplitude * power) / 85}
          />
        </button>
        <aside>
          <small>SIGNAL / 0{mode + 1}</small>
          <strong aria-live="polite">{voiceModes[mode]}</strong>
          <nav aria-label="Voice modes">
            {voiceModes.map((m, i) => (
              <button
                type="button"
                key={m}
                title={m}
                aria-label={m}
                aria-pressed={mode === i}
                onClick={() => {
                  set(i)
                  onSelect?.(m)
                }}
              >
                {i + 1}
              </button>
            ))}
          </nav>
          <label>
            Gain{" "}
            <input
              type="range"
              max="100"
              value={power}
              aria-label="Signal gain"
              onChange={(e) => adjust(+e.target.value)}
            />
          </label>
        </aside>
      </section>
      <style>{`
.fg-voiceatlas {
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  overflow: hidden;
  container-type: size;
  width: 100%;
  height: 100%;
  min-height: 180px;
  font:
    500 14px/1.3 "Inter Variable",
    system-ui,
    sans-serif;
  color: #fff;
  & * {
    box-sizing: border-box;
  }
  & button,
  & input {
    font: inherit;
    color: inherit;
    border: 0;
    background: none;
    padding: 0;
    min-width: 0;
  }
  & button {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.54em;
    transition:
      background-color 0.24s,
      color 0.24s;
  }
  & button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  & :focus-visible {
    outline: 2px solid #39a5ff;
    outline-offset: 2px;
  }
  & input[type="range"] {
    cursor: pointer;
    margin: 0;
  }
  & svg.lucide {
    width: 1.36em;
    height: 1.36em;
    flex: none;
  }
  & section {
    position: relative;
    font-size: clamp(9px, min(3.36cqw, 5cqh), 26px);
  }

  background: radial-gradient(circle at 27% 50%, #143940, #07181e 57%);
  & section {
    width: 27em;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.1em;
  }
  & .scope {
    width: 15em;
    height: 15em;
    flex: none;
    border-radius: 50%;
    background: #06192466;
    filter: drop-shadow(0 0 0.35em #cbff7022);
  }
  & aside {
    flex: 1;
    display: grid;
    gap: 0.72em;
  }
  & small {
    letter-spacing: 0.17em;
    font: 600 0.93em monospace;
  }
  & strong {
    font-size: 1.51em;
    letter-spacing: -0.06em;
    color: white;
  }
  & nav {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.37em;
    margin: 0.33em 0;
  }
  & nav button {
    border: 1px solid #ffffff38;
    border-radius: 50%;
    aspect-ratio: 1;
    font: 600 0.91em monospace;
    color: white;
  }
  & nav button[aria-pressed="true"] {
    color: #0c1d20;
    background: white;
  }
  & label {
    display: flex;
    gap: 0.6em;
    font-size: 0.86em;
  }
  & input {
    width: 6.8em;
    accent-color: currentColor;
  }
  & [data-solo="true"] aside {
    display: none;
  }
  & [data-solo="true"] .scope {
    width: 18em;
    height: 18em;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-voiceatlas *,
  .fg-voiceatlas *::before,
  .fg-voiceatlas *::after {
    animation: none !important;
    transition: none !important;
  }
}
`}</style>
    </div>
  )
}
