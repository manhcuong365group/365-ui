import { useState } from "react"
import { ChevronsLeftRight, ArrowLeftRight } from "lucide-react"
import { Optic } from "../fx/Optic"

export default function IrisCompare({ bend = 32 }: { bend?: number } = {}) {
  const [x, drag] = useState(46),
    [look, pick] = useState(0),
    [reverse, swap] = useState(false)
  const effects = [
    "grayscale(1) contrast(1.18)",
    "sepia(.85) brightness(.93)",
    "hue-rotate(-46deg) saturate(2)",
  ]

  return (
    <div className="fg-iriscompare">
      <section>
        <div className="photo" />
        <div
          className="photo"
          style={{
            filter: effects[look],
            clipPath: reverse ? "inset(0 0 0 " + x + "%)" : "inset(0 " + (100 - x) + "% 0 0)",
          }}
        />
        <div className="cut" style={{ left: x + "%" }}>
          <i>
            <Optic power={bend} tint="#32241155" />
            <ChevronsLeftRight />
          </i>
        </div>
        <input
          type="range"
          min="7"
          max="93"
          aria-label="Split position"
          value={x}
          onChange={(e) => drag(+e.target.value)}
        />
        <button type="button" onClick={() => pick((look + 1) % 3)}>
          {["Noir", "Sepia", "Slide"][look]} · 0{look + 1}
        </button>
        <button
          type="button"
          aria-label="Invert split"
          aria-pressed={reverse}
          onClick={() => swap(!reverse)}
        >
          <ArrowLeftRight />
        </button>
      </section>
      <style>{`
.fg-iriscompare {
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
  background: #171e23;
  & section,
  & .photo,
  & input {
    width: 100%;
    height: 100%;
  }
  & .photo,
  & input,
  & .cut {
    position: absolute;
    inset: 0;
  }
  & .photo {
    background: url("/images/1500534314209-a25ddb2bd429.webp") center/cover;
    transition: filter calc(0.48s / var(--fg-rate,1));
  }
  & .cut {
    width: 2px;
    background: white;
    display: grid;
    align-items: center;
    box-shadow: 0 0 0.4em #1117;
  }
  & i {
    display: grid;
    place-items: center;
    width: 3.4em;
    height: 3.4em;
    border-radius: 50px;
    position: relative;
    isolation: isolate;
    translate: -50%;
  }
  & input {
    margin: 0;
    opacity: 0;
    cursor: ew-resize;
  }
  & section:has(:focus-visible) i {
    outline: 3px solid #fff;
  }
  & button {
    position: absolute;
    left: 7%;
    top: 10%;
    padding: 0.73em 1.1em;
    border-radius: 3em;
    background: #0f1b28aa;
    backdrop-filter: blur(12px);
  }
  & button + button {
    top: auto;
    bottom: 10%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-iriscompare *,
  .fg-iriscompare *::before,
  .fg-iriscompare *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
