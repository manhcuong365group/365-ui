import { useState, useRef, useEffect } from "react"
import { AudioLines, Triangle } from "lucide-react"

export default function PlasmaKeys() {
  const context = useRef<AudioContext | null>(null)
  const [wave, set] = useState<"sine" | "triangle">("sine"),
    [note, light] = useState(4),
    [hit, strike] = useState(0)
  useEffect(
    () => () => {
      void context.current?.close()
      context.current = null
    },
    [],
  )
  function play(i: number) {
    const c = (context.current ??= new AudioContext())
    void c.resume()
    const o = c.createOscillator(),
      g = c.createGain(),
      t = c.currentTime
    o.type = wave
    o.frequency.value = 261.63 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12][i] / 12)
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.13, t + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4)
    o.connect(g).connect(c.destination)
    o.start()
    o.stop(t + 1.45)
    light(i)
    strike((n) => n + 1)
  }
  const keys = "ASDFGHJK"

  return (
    <div className="fg-plasmakeys">
      <section
        onKeyDown={(e) => {
          const i = keys.indexOf(e.key.toUpperCase())
          if (i >= 0 && !e.ctrlKey && !e.metaKey && !e.altKey) {
            e.preventDefault()
            if (!e.repeat) play(i)
          }
        }}
      >
        <div>
          <b>
            <AudioLines /> Glass piano
          </b>
          <button
            type="button"
            aria-label="Change waveform"
            onClick={() => set(wave === "sine" ? "triangle" : "sine")}
          >
            <Triangle />
            {wave}
          </button>
        </div>
        <div className="notes">
          {"CDEFGABC".split("").map((n, i) => (
            <button
              type="button"
              key={i}
              style={{ color: "hsl(" + (188 + i * 25) + " 100% 73%)" }}
              aria-label={"Play " + n + (i === 7 ? 5 : 4)}
              aria-keyshortcuts={keys[i]}
              aria-pressed={note === i}
              onClick={() => play(i)}
            >
              {note === i && <i key={hit} />}
              <b>{n}</b>
              <small>{keys[i]}</small>
            </button>
          ))}
        </div>
      </section>
      <style>{`
.fg-plasmakeys {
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
  background: radial-gradient(ellipse at 50% 95%, #37245c, #08091a 77%);
  & section {
    width: 24.5em;
  }
  & section > div,
  & b {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.56em;
  }
  & section > div:first-child button {
    border-radius: 4em;
    padding: 0.55em 1em;
    background: #ffffff19;
  }
  & .notes {
    margin-top: 1.3em;
    gap: 0.35em;
  }
  & .notes button {
    position: relative;
    flex-direction: column;
    height: 11.2em;
    flex: 1;
    border-radius: 3em;
    background: linear-gradient(#fff2, transparent 49%, currentColor 138%);
    box-shadow:
      inset 0 1px 1px #fffc,
      inset 0 -1px 3px currentColor,
      inset 0 0 1em #fff1,
      0 1em 1em #04011888;
    justify-content: space-between;
    padding: 1.4em 0;
  }
  & .notes button:hover,
  & .notes button[aria-pressed="true"] {
    background: linear-gradient(transparent -40%, currentColor);
    box-shadow:
      inset 0 -2px 4px white,
      0 0 1.5em color-mix(in srgb, currentColor 46%, transparent);
    translate: 0 0.35em;
  }
  & .notes b {
    color: white;
    font-size: 1.16em;
  }
  & small {
    color: #11142a;
    font-weight: 800;
  }
  & .notes i {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    animation: plasmaHit calc(0.82s / var(--fg-rate,1)) both;
    pointer-events: none;
  }
}
@keyframes plasmaHit {
  from {
    box-shadow: 0 0 0 1px white;
    background: #fff;
  }
  to {
    scale: 1.4 1.3;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-plasmakeys *,
  .fg-plasmakeys *::before,
  .fg-plasmakeys *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
