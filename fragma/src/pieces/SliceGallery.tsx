import { useState, useRef } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

const scenes = [
  { title: "Alpine", photo: "/images/1464822759023-fed622ff2c3b.webp" },
  { title: "Coast", photo: "/images/1507525428034-b723cf961d3e.webp" },
  { title: "Dunes", photo: "/images/1500534314209-a25ddb2bd429.webp" },
]

export default function SliceGallery() {
  const [slide, show] = useState({ index: 0, last: 0, direction: 1, step: 0 })
  const start = useRef<number | null>(null)
  function change(direction: number) {
    show((prev) => ({
      index: (prev.index + direction + scenes.length) % scenes.length,
      last: prev.index,
      direction,
      step: prev.step + 1,
    }))
  }
  const scene = scenes[slide.index]
  return (
    <div
      className="fg-slicegallery"
      role="region"
      aria-label="Landscapes"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") change(-1)
        if (e.key === "ArrowRight") change(1)
      }}
    >
      <div
        className="land"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          start.current = e.clientX
        }}
        onPointerUp={(e) => {
          if (start.current === null) return
          const distance = e.clientX - start.current
          if (Math.abs(distance) > 28) change(distance > 0 ? -1 : 1)
          start.current = null
        }}
        onPointerCancel={() => (start.current = null)}
      >
        <img src={scenes[slide.last].photo} alt="" draggable={false} />
        {slide.index !== slide.last && (
          <div
            key={slide.step}
            className="slices"
            onAnimationEnd={(event) => {
              const last =
                slide.direction === 1
                  ? event.currentTarget.lastElementChild
                  : event.currentTarget.firstElementChild
              if (event.target === last)
                show((current) =>
                  current.step === slide.step ? { ...current, last: current.index } : current,
                )
            }}
          >
            {Array.from({ length: 7 }, (_, i) => (
              <img
                src={scene.photo}
                key={i}
                alt=""
                draggable={false}
                style={{
                  clipPath:
                    "inset(0 " +
                    (((6 - i) * 100) / 7 - 0.1) +
                    "% 0 " +
                    ((i * 100) / 7 - 0.1) +
                    "%)",
                  animationDelay:
                    "calc(" + (slide.direction === 1 ? i : 6 - i) * 0.055 + "s / var(--fg-rate,1))",
                  animationName: i % 2 === 0 ? "sliceTop" : "sliceBottom",
                }}
              />
            ))}
          </div>
        )}
        <h3 key={scene.title} aria-live="polite">
          {scene.title}
        </h3>
      </div>
      <nav aria-label="Slides">
        <button type="button" aria-label="Previous scene" onClick={() => change(-1)}>
          <ArrowLeft size={16} />
        </button>
        <span>
          {scenes.map(({ title }, i) => (
            <i key={title} data-current={i === slide.index} />
          ))}
        </span>
        <button type="button" aria-label="Next scene" onClick={() => change(1)}>
          <ArrowRight size={16} />
        </button>
      </nav>
      <style>{`
.fg-slicegallery {
  width:100%;height:100%;min-height:180px;position:relative;overflow:hidden;background:var(--fg-accent,#263239);container-type:size;color:white;
  & .land,& img,& .slices,& .land:after {position:absolute;inset:0;width:100%;height:100%;object-fit:cover;user-select:none}
  & .land {touch-action:pan-y;cursor:grab;display:grid;place-items:center}
  & .land:active {cursor:grabbing}
  & .land:after {content:"";background:linear-gradient(#1218200d,#0a13233a 48%,#08132488)}
  & .slices img {animation-duration:calc(.72s / var(--fg-rate,1));animation-fill-mode:both;animation-timing-function:var(--fg-curve,cubic-bezier(.72,0,.18,1))}
  & h3 {position:relative;z-index:1;margin:0;font:italic min(18cqw,27cqh) Georgia,serif;letter-spacing:-.065em;text-shadow:0 3px 12px #0002;animation:sliceHeading calc(.86s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.25,.8,.3,1)) both}
  & nav {position:absolute;bottom:9%;width:100%;display:flex;align-items:center;justify-content:center;gap:15px}
  & button {display:grid;place-items:center;width:34px;height:34px;border-radius:50%;color:white;border:1px solid #ffffff6b;background:#ffffff12;backdrop-filter:blur(10px);cursor:pointer;transition:calc(.25s / var(--fg-rate,1))}
  & button:hover {background:white;color:#192633}
  & span {display:flex;gap:5px}
  & i {width:5px;height:5px;background:#ffffff70;border-radius:6px;transition:calc(.45s / var(--fg-rate,1))}
  & [data-current=true]{background:white;width:20px}
}
@keyframes sliceTop{from{transform:translateY(-100%)}to{transform:none}}
@keyframes sliceBottom{from{transform:translateY(100%)}to{transform:none}}
@keyframes sliceHeading{from{transform:translateY(30%);opacity:0;filter:blur(12px)}to{transform:none;opacity:1;filter:none}}
@media(prefers-reduced-motion:reduce){.fg-slicegallery *{animation:none!important;transition:none!important}}
    `}</style>
    </div>
  )
}
