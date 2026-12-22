import { useEffect, useRef, useState } from "react"
import { Play, Pause, SkipForward, SkipBack, Volume2 } from "lucide-react"
import { Optic } from "../fx/Optic"
export default function RakedSound({
  paused = false,
  bend,
}: { paused?: boolean; bend?: number } = {}) {
  const [playing, play] = useState(false),
    [track, pick] = useState(0),
    [volume, adjust] = useState(42)
  const audio = useRef<AudioContext | null>(null)
  const output = useRef<GainNode | null>(null)
  const names = ["Sidewalk", "Quiet rain", "Night train"]
  const live = playing && !paused

  useEffect(
    () => () => {
      void audio.current?.close()
      audio.current = null
    },
    [],
  )
  useEffect(() => {
    const ctx = audio.current
    if (!ctx || !live) return
    const bus = ctx.createGain()
    output.current = bus
    bus.gain.value = 0
    bus.connect(ctx.destination)
    const notes = [
      [0, 7, 14, 19, 15, 10, 14, 7],
      [3, 10, 15, 22, 17, 19, 10, 5],
      [-2, 5, 10, 17, 12, 14, 5, 12],
    ][track]
    let step = 0,
      at = ctx.currentTime + 0.02
    function pump() {
      if (!ctx) return
      at = Math.max(at, ctx.currentTime)
      while (at < ctx.currentTime + 0.35) {
        const hz = 174.61 * 2 ** (notes[step % 8] / 12)
        for (const interval of [1, 1.005, 2.003]) {
          const voice = ctx.createOscillator(),
            amp = ctx.createGain()
          voice.frequency.value = hz * interval
          voice.connect(amp).connect(bus)
          const gain = interval > 2 ? 0.012 : 0.054
          amp.gain.setValueAtTime(0, at)
          amp.gain.linearRampToValueAtTime(gain, at + 0.09)
          amp.gain.exponentialRampToValueAtTime(0.0001, at + 4)
          voice.start(at)
          voice.stop(at + 4.1)
        }
        step++
        at += [0.88, 0.63, 1.08][track]
      }
    }
    pump()
    const timer = setInterval(pump, 165)
    return () => {
      clearInterval(timer)
      bus.gain.setTargetAtTime(0, ctx.currentTime, 0.025)
      output.current = null
      window.setTimeout(() => bus.disconnect(), 190)
    }
  }, [live, track])
  useEffect(() => {
    const ctx = audio.current
    if (ctx) output.current?.gain.setTargetAtTime(volume / 100, ctx.currentTime, 0.02)
  }, [volume, track, live])
  function toggle() {
    if (!playing) {
      audio.current ??= new AudioContext()
      void audio.current.resume()
    }
    play(!playing)
  }
  return (
    <div className="fg-rakedsound">
      <section data-live={live}>
        <div
          className="cassette"
          style={{ backgroundColor: ["#ff733e", "#6bcbd9", "#fbb945"][track] }}
        >
          <header>
            <b>{String.fromCharCode(65 + track)}</b>
            <strong aria-live="polite">{names[track]}</strong>
            <span>
              STEREO
              <br />
              C·60
            </span>
          </header>
          <div className="window">
            <Optic power={bend} blur={2} tint="#150d13b3" />
            {[0, 1].map((i) => (
              <i
                key={i}
                style={{
                  animationDuration: "calc(" + (i + 1.8 + track * 0.5) + "s / var(--fg-rate,1))",
                }}
              />
            ))}
          </div>
          <div className="stripe" />
        </div>
        <div className="controls">
          <nav aria-label="Tape transport">
            <button
              type="button"
              aria-label="Previous soundscape"
              onClick={() => pick((track + 2) % 3)}
            >
              <SkipBack size={16} fill="currentColor" />
            </button>
            <button
              type="button"
              aria-label={playing ? "Pause soundscape" : "Play soundscape"}
              onClick={toggle}
            >
              {playing ? (
                <Pause size={20} fill="currentColor" />
              ) : (
                <Play size={20} fill="currentColor" />
              )}
            </button>
            <button
              type="button"
              aria-label="Next soundscape"
              onClick={() => pick((track + 1) % 3)}
            >
              <SkipForward size={16} fill="currentColor" />
            </button>
          </nav>
          <label>
            <Volume2 size={16} />
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              aria-label="Tape volume"
              onChange={(e) => adjust(Number(e.target.value))}
            />
          </label>
        </div>
      </section>
      <style>{`
.fg-rakedsound {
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

  background: linear-gradient(145deg, #413e37, #19191a);
  & section {
    width: 23em;
  }
  & .cassette {
    background: repeating-linear-gradient(0deg, #ffffff10 0 1px, transparent 1px 3px);
    border: 0.48em solid #151415;
    border-radius: 1em;
    padding: 0.65em 1em 0.85em;
    color: #231d1b;
    box-shadow:
      0 0.7em 1em #0006,
      0 0 0 1px #fff4;
    transition: background-color 0.5s;
  }
  & header,
  & .window,
  & .controls,
  & nav,
  & label {
    display: flex;
    gap: 0.8em;
    align-items: center;
  }
  & header {
    height: 3em;
  }
  & b {
    font-size: 1.6em;
    font-weight: 800;
    background: #231d1b;
    color: #fff4cd;
    border-radius: 0.3em;
    padding: 0.08em 0.35em;
  }
  & strong {
    font-size: 1.68em;
    line-height: 1;
    letter-spacing: -0.075em;
    font-weight: 800;
  }
  & span {
    margin-left: auto;
    font: 800 0.83em monospace;
    text-align: right;
  }
  & .window {
    position: relative;
    isolation: isolate;
    justify-content: space-between;
    border-radius: 80px;
    background: repeating-linear-gradient(90deg, #fff9 0 1px, transparent 1px 0.5em) center/6em 1em
      no-repeat;
    padding: 0.6em 0.7em;
    margin: 0.8em 0;
  }
  & i {
    border-radius: 50%;
    width: 4.5em;
    height: 4.5em;
    background:
      radial-gradient(
        circle,
        #201d20 18%,
        transparent 19% 38%,
        #fcf0d3 39% 51%,
        #242127 52% 65%,
        #96765b 66%
      ),
      repeating-conic-gradient(#fcf0d3 0 16deg, #242127 16deg 60deg);
    box-shadow:
      inset 0 0 0 0.2em #161315,
      0 0 0 0.28em #ffffff22;
    animation: tapeRoll 3s linear infinite paused;
  }
  & [data-live="true"] i {
    animation-play-state: running;
  }
  & .stripe {
    height: 1em;
    background: repeating-linear-gradient(#281f1b 0 0.15em, transparent 0.17em 0.32em);
  }
  & .controls {
    justify-content: space-between;
    padding: 1.2em 0.6em 0;
  }
  & button {
    height: 3em;
    width: 3em;
    color: #201c1c;
    border-radius: 0.55em;
    background: #ffeccc;
    box-shadow: 0 0.24em #ac9979;
  }
  & button:active {
    translate: 0 0.17em;
  }
  & input {
    width: 6.5em;
    accent-color: #ffdfac;
  }
}
@keyframes tapeRoll {
  to {
    rotate: 360deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-rakedsound *,
  .fg-rakedsound *::before,
  .fg-rakedsound *::after {
    animation: none !important;
    transition: none !important;
  }
}
`}</style>
    </div>
  )
}
