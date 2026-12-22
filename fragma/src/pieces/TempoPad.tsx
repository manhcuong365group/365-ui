import { useState, useRef, useEffect } from "react"
import { Play, Pause, Trash2 } from "lucide-react"

export default function TempoPad({ paused = false }: { paused?: boolean } = {}) {
  const [notes, set] = useState([0, 2, 5, 8, 12, 14, 16, 19, 22]),
    [tempo, bpm] = useState(106),
    [playing, play] = useState(false),
    [step, show] = useState(-1)
  const c = useRef<AudioContext | null>(null),
    pattern = useRef(notes)
  pattern.current = notes
  useEffect(
    () => () => {
      void c.current?.close()
      c.current = null
    },
    [],
  )
  useEffect(() => {
    if (!playing || paused) return
    let n = 0
    const tick = () => {
      const ctx = c.current!
      show(n)
      for (let j = 0; j < 3; j++)
        if (pattern.current.includes(j * 8 + n)) {
          const osc = ctx.createOscillator(),
            gain = ctx.createGain(),
            t = ctx.currentTime
          osc.frequency.setValueAtTime([660, 440, 110][j], t)
          osc.frequency.exponentialRampToValueAtTime([360, 325, 49][j], t + 0.14)
          gain.gain.setValueAtTime(0.15, t)
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.23)
          osc.connect(gain).connect(ctx.destination)
          osc.start()
          osc.stop(t + 0.25)
        }
      n = (n + 1) % 8
    }
    tick()
    const timer = setInterval(tick, 30000 / tempo)
    return () => clearInterval(timer)
  }, [playing, tempo, paused])

  return (
    <div className="fg-tempopad">
      <section>
        <div>
          <button
            type="button"
            aria-label="Play pattern"
            aria-pressed={playing}
            onClick={() => {
              if (!playing) {
                c.current ??= new AudioContext()
                void c.current.resume()
              }
              show(-1)
              play(!playing)
            }}
          >
            {playing ? <Pause /> : <Play />}
          </button>
          <b>{tempo} BPM</b>
          <input
            type="range"
            min="60"
            max="180"
            aria-label="Tempo"
            value={tempo}
            onChange={(e) => bpm(+e.target.value)}
          />
          <button type="button" aria-label="Clear pattern" onClick={() => set([])}>
            <Trash2 />
          </button>
        </div>
        <nav aria-label="Pattern">
          {Array.from({ length: 24 }, (_, i) => (
            <button
              type="button"
              key={i}
              aria-label={["High", "Mid", "Bass"][Math.floor(i / 8)] + " " + ((i % 8) + 1)}
              aria-pressed={notes.includes(i)}
              style={{
                color: ["#fda96f", "#cc91ff", "#8eecbe"][Math.floor(i / 8)],
                outline: step === i % 8 ? "2px solid white" : undefined,
              }}
              onClick={() => set(notes.includes(i) ? notes.filter((n) => n !== i) : [...notes, i])}
            />
          ))}
        </nav>
      </section>
      <style>{`
.fg-tempopad {
  position: relative;
  display: grid;
  place-items: center;
  isolation: isolate;
  overflow: hidden;
  container-type: size;
  width: 100%;
  height: 100%;
  min-height: 180px;
  color: #fff;
  font:
    500 14px/1.3 "Inter Variable",
    system-ui,
    sans-serif;
  & * {
    box-sizing: border-box;
  }
  & button,
  & input {
    font: inherit;
    color: inherit;
    border: none;
    background: none;
    padding: 0;
    min-width: 0;
  }
  & button {
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    gap: 0.5em;
    transition:
      transform calc(0.28s / var(--fg-rate,1)),
      background-color 0.22s,
      color 0.22s;
  }
  & button:active {
    transform: scale(0.96);
  }
  & button:disabled {
    cursor: default;
    opacity: 0.48;
  }
  & :focus-visible {
    outline: 2px solid #438dff;
    outline-offset: 2px;
  }
  & svg.lucide {
    width: 1.35em;
    height: 1.35em;
    flex: none;
  }
  & > section {
    position: relative;
    font-size: clamp(9px, min(3.35cqw, 5cqh), 22px);
  }
  background: linear-gradient(20deg, #131219, #343038);
  & section {
    width: 25em;
    padding: 1.25em;
    background: #18171e;
    border-radius: 1.55em;
    box-shadow:
      inset 0 1px 1px #ffffff5c,
      0 0.75em 1.4em #0005;
  }
  & section > div {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.8em;
  }
  & input {
    flex: 1;
    accent-color: #fff;
  }
  & button {
    background: #393741;
    border-radius: 0.64em;
    height: 2.5em;
    width: 2.5em;
  }
  & nav {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    gap: 0.35em;
    margin-top: 1em;
  }
  & nav button {
    background: #2c2b34;
    box-shadow:
      inset 0 1px 1px #fff3,
      0 0.2em #080811;
  }
  & nav [aria-pressed="true"] {
    background: currentColor;
    box-shadow:
      0 0 0.8em color-mix(in srgb, currentColor 32%, transparent),
      inset 0 1px white;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-tempopad *,
  .fg-tempopad *::before,
  .fg-tempopad *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
