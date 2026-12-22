import { useState, useRef, useEffect } from "react"
import { Power, Bookmark, RotateCcw, Move, Layers } from "lucide-react"
type Look = { levels: number[]; k: number }
type SceneMemory = { look: Look; positions: number[][] }
const rooms = ["Studio", "Loft", "Library"]
const fixtures = ["Amber lamp", "Pendant", "Wall wash", "Cool lamp", "Desk light"]
const colors = [20, 45, 157, 195, 339]
const looks: Look[] = [
  { levels: [48, 72, 34, 84, 25], k: 3400 },
  { levels: [82, 43, 28, 47, 76], k: 5100 },
  { levels: [13, 8, 16, 6, 38], k: 2450 },
]
export default function LightConsole({
  onChange,
  onSave,
  speed = 1,
  paused = false,
}: {
  speed?: number
  paused?: boolean
  onChange?: (look: Look) => void
  onSave?: (room: string, look: Look) => void
} = {}) {
  const [room, setRoom] = useState(0)
  const [scenes, change] = useState([looks[0], looks[1], looks[2]])
  const [saved, store] = useState<Record<number, SceneMemory>>({})
  const [enabled, power] = useState(true)
  const [preset, select] = useState(0)
  const scene = scenes[room]
  const memory = saved[room]
  // Each channel trails a scene change slightly, including its visible readout.
  const [display, render] = useState(scene)
  const current = useRef(scene)
  const direct = useRef(false)
  useEffect(() => {
    const from = current.current
    const to = enabled ? scene : { ...scene, levels: [0, 0, 0, 0, 0] }
    const duration =
      paused || matchMedia("(prefers-reduced-motion:reduce)").matches
        ? 0
        : (direct.current ? 64 : 820) / speed
    direct.current = false
    const start = performance.now()
    let frame = 0
    function update(now: number) {
      const progress = duration ? Math.max(0, Math.min(1, (now - start) / duration)) : 1
      function mix(a: number, b: number, i: number) {
        const t = Math.max(0, (progress - i * 0.028) / (1 - i * 0.028))
        return a + (b - a) * (1 - (1 - t) ** 3)
      }
      current.current =
        progress < 1
          ? { k: mix(from.k, to.k, 0), levels: from.levels.map((v, i) => mix(v, to.levels[i], i)) }
          : to
      render(current.current)
      if (progress < 1) frame = requestAnimationFrame(update)
    }
    update(start)
    return () => cancelAnimationFrame(frame)
  }, [enabled, scene, speed, paused])
  const warmth = (display.k - 2200) / 4800
  function apply(next: Look, mode = -1) {
    direct.current = mode === -1 && next !== memory?.look
    power(true)
    change(scenes.map((s, i) => (room === i ? next : s)))
    select(mode)
    onChange?.(next)
  }
  function save() {
    store({ ...saved, [room]: { look: scene, positions: layouts[room] } })
    onSave?.(rooms[room], scene)
  }

  const [channel, focus] = useState(3)
  const [layouts, arrange] = useState(() =>
    rooms.map(() => [
      [19, 23],
      [73, 24],
      [24, 76],
      [58, 56],
      [86, 81],
    ]),
  )
  const field = useRef<HTMLDivElement>(null)
  function position(i: number, x: number, y: number) {
    const limit = (n: number) => Math.min(90, Math.max(10, n))
    const point = [limit(x), limit(y)]
    // Keep every light selectable even when two pools overlap.
    if (layouts[room].some(([a, b], j) => j !== i && Math.hypot(a - point[0], b - point[1]) < 19))
      return
    arrange(layouts.map((row, j) => (j === room ? row.map((p, k) => (k === i ? point : p)) : row)))
  }
  return (
    <div className="fg-lightconsole">
      <section>
        <div className="top">
          <button
            type="button"
            aria-label={"Change room, " + rooms[room]}
            onClick={() => {
              const i = (room + 1) % 3
              setRoom(i)
              power(true)
              select(looks.indexOf(scenes[i]))
              onChange?.(scenes[i])
            }}
          >
            <Layers />
            {rooms[room]} / 0{room + 1}
          </button>
          <button
            type="button"
            aria-label="Recall look"
            disabled={!memory}
            onClick={() => {
              if (memory) {
                arrange(layouts.map((row, i) => (i === room ? memory.positions : row)))
                apply(memory.look, looks.indexOf(memory.look))
              }
            }}
          >
            <RotateCcw />
          </button>
          <button
            type="button"
            title="Save light levels and positions"
            aria-label="Save look"
            onClick={save}
          >
            <Bookmark fill={memory ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            aria-label="All lamps"
            aria-pressed={enabled}
            onClick={() => {
              power(!enabled)
              onChange?.(enabled ? { ...scene, levels: [0, 0, 0, 0, 0] } : scene)
            }}
          >
            <Power />
          </button>
        </div>
        <div className="map" ref={field}>
          {layouts[room].map(([x, y], i) => {
            const v = display.levels[i] / 100
            const hue = colors[i] + (warmth - 0.5) * 64
            return (
              <i
                key={i}
                style={{
                  left: x + "%",
                  top: y + "%",
                  width: 48 + v * 77 + "%",
                  opacity: v ** 0.6,
                  background:
                    "radial-gradient(closest-side,hsl(" +
                    hue +
                    " 100% 72%),hsl(" +
                    hue +
                    " 100% 50% / .65) 28%,transparent)",
                }}
              />
            )
          })}
          <svg aria-hidden="true" viewBox="0 0 160 150" preserveAspectRatio="none">
            <path
              d="M0 6H154V145H6V6 M55 6V62H18 M116 145V105H160 M91 6V25 M6 89H25 M96 145V136"
              fill="none"
              stroke="#ffe7bf70"
              strokeWidth="2"
            />
            <rect x="59" y="53" width="63" height="39" rx="15" stroke="#ffffff52" fill="#0001" />
            {[29, 66, 110].map((n) => (
              <path key={n} d={"M" + n + " 3h18"} stroke="#fffb" />
            ))}
          </svg>
          {layouts[room].map(([x, y], i) => (
            <button
              type="button"
              key={i}
              title={fixtures[i]}
              aria-label={fixtures[i]}
              aria-pressed={channel === i}
              style={{ left: x + "%", top: y + "%" }}
              onClick={() => focus(i)}
              onPointerDown={(e) => {
                focus(i)
                e.currentTarget.setPointerCapture(e.pointerId)
              }}
              onPointerMove={(e) => {
                if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
                const b = field.current!.getBoundingClientRect()
                position(
                  i,
                  (100 * (e.clientX - b.left)) / b.width,
                  (100 * (e.clientY - b.top)) / b.height,
                )
              }}
              onKeyDown={(e) => {
                if (!e.key.startsWith("Arrow")) return
                e.preventDefault()
                position(
                  i,
                  x + (e.key === "ArrowLeft" ? -3 : e.key === "ArrowRight" ? 3 : 0),
                  y + (e.key === "ArrowUp" ? -3 : e.key === "ArrowDown" ? 3 : 0),
                )
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <div className="edit">
          <b>
            <Move />
            {fixtures[channel]}
          </b>
          <strong>{Math.round(display.levels[channel])}%</strong>
          <input
            type="range"
            aria-label="Fixture brightness"
            value={enabled ? scene.levels[channel] : 0}
            onChange={(e) =>
              apply({
                ...scene,
                levels: scene.levels.map((v, j) => (j === channel ? +e.target.value : v)),
              })
            }
          />
          <label>
            White point <span>{Math.round(display.k)} K</span>
            <input
              type="range"
              min="2200"
              max="7000"
              step="50"
              aria-label="Light temperature"
              value={scene.k}
              onChange={(e) => apply({ ...scene, k: +e.target.value })}
            />
          </label>
        </div>
        <nav aria-label="Scene presets">
          {["Dawn", "Read", "Night"].map((name, i) => (
            <button
              type="button"
              key={name}
              aria-pressed={i === preset}
              onClick={() => apply(looks[i], i)}
            >
              {name}
            </button>
          ))}
        </nav>
      </section>
      <style>{`
.fg-lightconsole {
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

  background: #151914;
  color: #fff6df;
  & section {
    width: 26em;
    display: grid;
    grid-template-columns: 14.1em 1fr;
    gap: 0.9em 1.35em;
  }
  & .top,
  & nav {
    grid-column: 1/-1;
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  & .top button {
    height: 2.25em;
    min-width: 2.35em;
    border-radius: 0.65em;
    background: #ffffff10;
  }
  & .top button:first-child {
    background: none;
    margin-right: auto;
    font-weight: 660;
    letter-spacing: -0.03em;
  }
  & .top button:last-child[aria-pressed="true"] {
    background: #dcff92;
    color: #23291d;
  }
  & .map {
    isolation: isolate;
    position: relative;
    height: 11.8em;
    background:
      radial-gradient(#ffffff25 0.75px, transparent 0.9px) 0 0/0.75em 0.75em,
      #0a100e;
    border-radius: 0.85em;
    overflow: hidden;
  }
  & .map i {
    position: absolute;
    aspect-ratio: 1;
    translate: -50% -50%;
    mix-blend-mode: screen;
  }
  & .map > svg {
    position: absolute;
    width: 100%;
    height: 100%;
  }
  & .map button {
    position: absolute;
    translate: -50% -50%;
    width: 2.2em;
    height: 2.2em;
    border-radius: 50%;
    cursor: grab;
    touch-action: none;
    user-select: none;
    font: bold 0.85em monospace;
    color: #fff;
    background: #131b1bb0;
    backdrop-filter: blur(var(--fg-frost,16px));
    box-shadow: 0 0 0 1px #fffa;
  }
  & .map button[aria-pressed="true"] {
    background: #fff;
    color: #1c2421;
    box-shadow:
      0 0 0 0.24em #0003,
      0 0 0 0.3em white;
  }
  & .edit {
    align-self: center;
    display: grid;
    gap: 0.62em;
  }
  & b {
    display: flex;
    align-items: center;
    gap: 0.6em;
    font-size: 0.94em;
  }
  & strong {
    font-size: 3.35em;
    line-height: 1.05;
    font-weight: 410;
    letter-spacing: -0.085em;
  }
  & input {
    accent-color: #dcff92;
    width: 100%;
    height: 1.55em;
  }
  & label {
    display: grid;
    grid-template-columns: 1fr auto;
    font-size: 0.79em;
    gap: 0.5em 0.1em;
    color: #dddcd1;
  }
  & label input {
    grid-column: 1/-1;
    accent-color: #ffbc78;
    background: linear-gradient(90deg, #ffa758, #ceddff) center/100% 0.45em no-repeat;
    appearance: none;
  }
  & nav button {
    flex: 1;
    background: #ffffff0e;
    padding: 0.54em;
    border-radius: 0.52em;
    font-size: 0.9em;
  }
  & nav button[aria-pressed="true"] {
    background: #eae7d3;
    color: #22251b;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-lightconsole *,
  .fg-lightconsole *::before,
  .fg-lightconsole *::after {
    animation: none !important;
    transition: none !important;
  }
}
`}</style>
    </div>
  )
}
