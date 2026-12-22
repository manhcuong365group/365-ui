import { useState } from "react"
import { ArrowDownRight, ArrowUpLeft } from "lucide-react"

export default function MosaicField() {
  const photos = [
    "/images/1464822759023-fed622ff2c3b.webp",
    "/images/1500534314209-a25ddb2bd429.webp",
    "/images/1470252649378-9c29740c9fa8.webp",
  ]
  const [i, set] = useState(0),
    [reverse, flip] = useState(false)

  return (
    <div className="fg-mosaicfield">
      <section>
        <button
          type="button"
          className="picture"
          aria-label="Next mosaic"
          onClick={() => set((i + 1) % 3)}
          style={{ backgroundImage: "url(" + photos[(i + 2) % 3] + ")" }}
        >
          {Array.from({ length: 96 }, (_, n) => {
            const x = n % 12,
              y = Math.floor(n / 12)
            return (
              <i
                key={i * 100 + n}
                style={{
                  backgroundImage: "url(" + photos[i] + ")",
                  backgroundPosition: (x / 11) * 100 + "% " + (y / 7) * 100 + "%",
                  animationDelay:
                    "calc(" + (reverse ? 18 - x - y : x + y) * 0.032 + "s / var(--fg-rate,1))",
                }}
              />
            )
          })}
          <strong>{["Peak", "Dune", "Dawn"][i]}</strong>
        </button>
        <button
          type="button"
          aria-label="Reverse cascade"
          aria-pressed={reverse}
          onClick={() => flip(!reverse)}
        >
          {reverse ? <ArrowUpLeft /> : <ArrowDownRight />} 0{i + 1}
        </button>
      </section>
      <style>{`
.fg-mosaicfield {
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
  background: #192535;
  & section {
    width: 100%;
    height: 100%;
  }
  & .picture {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: grid;
    gap: 0;
    grid-template-columns: repeat(12, 1fr);
    grid-template-rows: repeat(8, 1fr);
    background-size: 100% 100%;
    perspective: 40em;
  }
  & i {
    height: calc(100% + 1px);
    width: calc(100% + 1px);
    background-size: 1200% 800%;
    animation: mosaicFall calc(0.67s / var(--fg-rate,1)) both var(--fg-curve,cubic-bezier(0.18, 0.9, 0.33, 1));
  }
  & strong {
    position: absolute;
    left: 7%;
    bottom: 9%;
    font-size: 4em;
    letter-spacing: -0.08em;
    text-shadow: 0 1px 0.25em #26201788;
  }
  & button + button {
    position: absolute;
    left: 7%;
    top: 10%;
    padding: 0.6em 1em;
    border-radius: 3em;
    background: #1118;
  }
}
@keyframes mosaicFall {
  from {
    transform: rotateY(98deg) translateZ(8em) scale(0.3);
    opacity: 0;
  }
  70% {
    box-shadow: inset 0 0 0 1px #ffffff77;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-mosaicfield *,
  .fg-mosaicfield *::before,
  .fg-mosaicfield *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
