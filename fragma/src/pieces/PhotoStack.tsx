import { useState } from "react"

export default function PhotoStack() {
  const [top, setTop] = useState(0)
  const photos = [
    "/images/1470770841072-f978cf4d019e.webp",
    "/images/1507525428034-b723cf961d3e.webp",
    "/images/1500534314209-a25ddb2bd429.webp",
  ]
  const [start, setStart] = useState<number | null>(null)
  const advance = (step: number) => setTop((i) => (i + step + 3) % 3)
  return (
    <div className="fg-photostack">
      <button
        aria-label="Next photograph"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          setStart(e.clientX)
        }}
        onPointerUp={(e) => {
          advance(start !== null && e.clientX - start > 24 ? -1 : 1)
          setStart(null)
        }}
        onPointerCancel={() => setStart(null)}
        onClick={(e) => {
          if (e.detail === 0) advance(1)
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") advance(-1)
          if (e.key === "ArrowRight") advance(1)
        }}
      >
        {photos.map((id, i) => (
          <img
            key={id}
            draggable={false}
            alt={["Alpine lake", "Beach", "Desert"][i]}
            data-depth={(i - top + 3) % 3}
            src={id}
          />
        ))}
      </button>
      <style>{`
.fg-photostack {
  font: 500 14px/1.4 Inter, system-ui, sans-serif;
  & * { box-sizing: border-box; }
  & button, & a { color: inherit; font: inherit; cursor: pointer; text-decoration: none; }
  & button { border: 0; padding: 0; background: transparent; }
  & svg { flex-shrink: 0; }
  & button { position:relative; width:188px; height:154px; display:block; touch-action:pan-y }
  & img { position:absolute; inset:0; height:100%; width:100%; object-fit:cover; padding:6px; background:white; border-radius:15px; box-shadow:0 5px 15px #38281936; transition:transform calc(.5s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,.85,.24,1.2)); }
  & [data-depth="0"] { transform:rotate(-6deg) translateY(5px); z-index:3 }
  & [data-depth="1"] { transform:rotate(10deg) translate(17px,-5px); z-index:2 }
  & [data-depth="2"] { transform:rotate(-18deg) translate(-16px,-9px); z-index:1 }
  & button:hover [data-depth="1"] { transform:rotate(16deg) translate(36px,-5px) }
  & button:hover [data-depth="2"] { transform:rotate(-23deg) translate(-35px,-8px) }
}
@media(prefers-reduced-motion:reduce){ .fg-photostack * { transition:none!important; animation:none!important } }
      `}</style>
    </div>
  )
}
