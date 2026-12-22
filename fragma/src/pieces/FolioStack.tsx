import { useState } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

export default function FolioStack() {
  const [open, choose] = useState(1)
  const [print, show] = useState(-1)
  const names = ["Terrain", "Afterglow", "Pacific"]
  const [large, pick] = useState(0)
  const photos = [
    "/images/1470770841072-f978cf4d019e.webp",
    "/images/1464822759023-fed622ff2c3b.webp",
    "/images/1500534314209-a25ddb2bd429.webp",
    "/images/1470252649378-9c29740c9fa8.webp",
    "/images/1507525428034-b723cf961d3e.webp",
  ]
  function photo(i: number, k: number) {
    return photos[(i * 2 + k) % photos.length]
  }
  return (
    <div className="fg-foliostack">
      <section inert={print >= 0}>
        <div className="slide">
          <img key={open * 3 + large} src={photo(open, large)} alt="" />
          <button
            type="button"
            className="inspect"
            aria-label="Enlarge selected photo"
            onClick={() => show(large)}
          >
            <span>F / {String(open + 1).padStart(2, "0")}</span>
            <strong>{names[open]}</strong>
            <small>35 mm · 0{large + 1} / 03</small>
          </button>
        </div>
        <div className="film">
          {[0, 1, 2].map((k) => (
            <button
              type="button"
              key={k}
              aria-label={names[open] + " print " + (k + 1)}
              aria-pressed={k === large}
              onClick={() => pick(k)}
              onDoubleClick={() => show(k)}
            >
              <img src={photo(open, k)} alt="" />
            </button>
          ))}
        </div>
        <nav>
          {names.map((name, i) => (
            <button
              type="button"
              key={name}
              aria-label={name + " collection"}
              aria-pressed={open === i}
              onClick={() => {
                choose(i)
                pick(0)
              }}
            >
              {name}
            </button>
          ))}
        </nav>
      </section>
      {print >= 0 && (
        <div
          className="table"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation()
              e.preventDefault()
              pick(print)
              show(-1)
            }
            if (e.key === "ArrowRight") show((print + 1) % 3)
            if (e.key === "ArrowLeft") show((print + 2) % 3)
          }}
        >
          <button
            type="button"
            autoFocus
            aria-label="Previous photograph"
            onClick={() => show((print + 2) % 3)}
          >
            <ChevronLeft />
          </button>
          <button
            className="full"
            aria-label="Close photograph"
            type="button"
            onClick={() => {
              pick(print)
              show(-1)
            }}
          >
            <img key={print} src={photo(open, print)} alt={names[open]} />
            <X size={16} />
          </button>
          <button type="button" aria-label="Next photograph" onClick={() => show((print + 1) % 3)}>
            <ChevronRight />
          </button>
        </div>
      )}

      <style>{`
.fg-foliostack {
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

  background: #e1dcce;
  color: #2c2318;
  & section {
    display: grid;
    grid-template-columns: 18.8em 5.45em;
    gap: 1em 0.78em;
  }
  & .slide {
    position: relative;
    overflow: hidden;
    border-radius: 0.3em 1.7em 0.3em 0.3em;
    box-shadow: 0 0.6em 1em #41372340;
  }
  & img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  & .slide img {
    position: absolute;
    animation: folioShutter calc(0.6s / var(--fg-rate,1)) both;
  }
  & .inspect {
    position: absolute;
    inset: 0;
    color: white;
    background: linear-gradient(transparent 24%, #1e18255e);
    padding: 1.15em;
    align-items: start;
    flex-direction: column;
    outline-offset: -3px;
  }
  & .inspect span {
    font: 700 0.9em monospace;
    background: #14121366;
    border-radius: 2em;
    padding: 0.5em 0.74em;
    backdrop-filter: blur(var(--fg-frost,16px));
    margin-bottom: auto;
  }
  & .inspect strong {
    font: italic 3em/0.9 Georgia;
    letter-spacing: -0.06em;
  }
  & small {
    letter-spacing: 0.1em;
  }
  & .film {
    display: grid;
    gap: 0.4em;
    background:
      repeating-linear-gradient(#e1dcce 0 0.32em, transparent 0.32em 0.71em) left 0.14em top/.28em 100%
        no-repeat,
      repeating-linear-gradient(#e1dcce 0 0.32em, transparent 0.32em 0.71em) right 0.14em top/.28em 100%
        no-repeat,
      #241e1b;
    padding: 0.55em 0.65em;
  }
  & .film button {
    height: 4em;
    opacity: 0.65;
  }
  & .film button[aria-pressed="true"] {
    outline: 2px solid #ff743e;
    opacity: 1;
  }
  & nav {
    grid-column: 1/-1;
    display: flex;
    justify-content: space-between;
  }
  & nav button {
    padding: 0.54em 1.45em;
    border-radius: 2em;
  }
  & nav [aria-pressed="true"] {
    background: #25221e;
    color: white;
  }
  & .table {
    position: absolute;
    inset: 0;
    background: #141315;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  & .table button {
    width: 12%;
    height: 60%;
  }
  & .table .full {
    width: 76%;
    height: 90%;
    position: relative;
  }
  & .full img {
    object-fit: contain;
  }
  & .full svg {
    position: absolute;
    top: 0.7em;
    right: 0.7em;
    background: #0009;
    border-radius: 100%;
  }
}
@keyframes folioShutter {
  from {
    clip-path: inset(0 100% 0 0);
    scale: 1.1;
  }
  to {
    clip-path: inset(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .fg-foliostack *,
  .fg-foliostack *::before,
  .fg-foliostack *::after {
    animation: none !important;
    transition: none !important;
  }
}
`}</style>
    </div>
  )
}
