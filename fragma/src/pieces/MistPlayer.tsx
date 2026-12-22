import { useEffect, useRef, useState } from "react"
import { Heart, Pause, Play, SkipBack, SkipForward } from "lucide-react"

const tracks = [
  {
    name: "Afterglow",
    notes: [0, 7, 14, 16, 12, 19, 16, 7],
    image: "/images/1470252649378-9c29740c9fa8.webp",
  },
  {
    name: "Glacial air",
    notes: [-2, 5, 10, 14, 17, 10, 5, 12],
    image: "/images/1464822759023-fed622ff2c3b.webp",
  },
  {
    name: "Saltwater",
    notes: [3, 10, 15, 19, 17, 10, 12, 7],
    image: "/images/1507525428034-b723cf961d3e.webp",
  },
]

export default function MistPlayer({ paused = false }: { paused?: boolean } = {}) {
  const [index, change] = useState(0)
  const [liked, save] = useState<number[]>([])
  const [playing, play] = useState(false)
  const audio = useRef<AudioContext | null>(null)
  const track = tracks[index]
  const favorite = liked.includes(index)
  useEffect(
    () => () => {
      void audio.current?.close()
    },
    [],
  )
  useEffect(() => {
    if (!playing || paused) return
    const ctx = audio.current!
    const bus = ctx.createGain()
    bus.connect(ctx.destination)
    let step = 0,
      next = ctx.currentTime + 0.035
    // Schedule on the audio clock so animation and rendering can't detune the loop.
    function pump() {
      next = Math.max(next, ctx.currentTime)
      while (next < ctx.currentTime + 0.35) {
        const tone = ctx.createOscillator(),
          amp = ctx.createGain()
        tone.frequency.value = 220 * 2 ** (track.notes[step++ % track.notes.length] / 12)
        amp.gain.setValueAtTime(0, next)
        amp.gain.linearRampToValueAtTime(0.053, next + 0.06)
        amp.gain.exponentialRampToValueAtTime(0.0001, next + 2.5)
        tone.connect(amp).connect(bus)
        tone.start(next)
        tone.stop(next + 2.55)
        next += 0.43
      }
    }
    pump()
    const timer = window.setInterval(pump, 150)
    return () => {
      clearInterval(timer)
      bus.gain.setTargetAtTime(0, ctx.currentTime, 0.018)
      window.setTimeout(() => bus.disconnect(), 140)
    }
  }, [playing, paused, track])
  function toggle() {
    if (!playing) {
      audio.current ??= new AudioContext()
      void audio.current.resume()
    }
    play(!playing)
  }
  return (
    <div className="fg-mistplayer" data-track={index} data-playing={playing && !paused}>
      <section aria-label="Ambient player">
        <div className="art">
          <i />
          <img src={track.image} alt="" />
        </div>
        <div aria-live="polite">
          <strong>{track.name}</strong>
          <small>Fragma Sounds</small>
        </div>
        <button
          type="button"
          aria-label="Favorite track"
          aria-pressed={favorite}
          onClick={() => save(favorite ? liked.filter((i) => i !== index) : [...liked, index])}
        >
          <Heart size={21} fill={favorite ? "currentColor" : "none"} />
        </button>
        <div className="wave" aria-hidden="true">
          {Array.from({ length: 58 }, (_, i) => (
            <i
              key={i}
              style={{
                height: 19 + Math.abs(Math.sin((i + index) * 13) * Math.sin(0.28 * i)) * 81 + "%",
                animationDelay: -i * 0.27 + "s",
              }}
            />
          ))}
        </div>
        <div className="transport">
          <button type="button" aria-label="Previous loop" onClick={() => change((index + 2) % 3)}>
            <SkipBack fill="currentColor" size={19} />
          </button>
          <button type="button" aria-label={playing ? "Pause loop" : "Play loop"} onClick={toggle}>
            {playing ? (
              <Pause size={21} fill="currentColor" />
            ) : (
              <Play size={21} fill="currentColor" />
            )}
          </button>
          <button type="button" aria-label="Next loop" onClick={() => change((index + 1) % 3)}>
            <SkipForward fill="currentColor" size={19} />
          </button>
        </div>
      </section>
      <style>{`
.fg-mistplayer{
  container-type:size;overflow:hidden;display:grid;place-items:center;width:100%;height:100%;min-height:180px;background:#feb5b5;position:relative;
  font:500 14px/1.4 Inter,system-ui,sans-serif;color:#401b32;
  & *{box-sizing:border-box}
  &:before{content:"";position:absolute;inset:-20%;background:radial-gradient(ellipse 55% 72% at 22% 20%,#ffeeda 12%,transparent 75%),radial-gradient(ellipse 56% 97% at 68% 105%,#b62367 16%,#ff789a 44%,#ffacc8 54%,transparent 71%),radial-gradient(ellipse 45% 82% at 26% 95%,#e0584c 18%,#ffbc89 58%,transparent 70%),linear-gradient(130deg,#fff2ea,#fd8f8d,#ffa3ce 68%,#ffc2ca);transition:filter .55s}
  &[data-track="1"]:before{filter:hue-rotate(238deg)}
  &[data-track="2"]:before{filter:hue-rotate(156deg)}
  & section{display:grid;grid-template-columns:76px 1fr 40px;align-items:center;gap:10px 9px;padding:19px 17px 13px;width:min(80cqw,318px);position:relative;border-radius:31px;
    background:linear-gradient(125deg,#fff9,#ffffff47);backdrop-filter:blur(var(--fg-frost,16px));box-shadow:inset 1px 1.5px 1px #fffd,inset -1px -1px 1px #fff6,0 20px 40px -14px #65173b6e,0 6px 12px -7px #62093630}
  & .art{height:56px;display:flex;position:relative;align-items:center}
  & .art i{position:absolute;left:21px;width:50px;height:50px;border-radius:50%;background:repeating-radial-gradient(circle,#21172044 0 1px,transparent 1px 3px),conic-gradient(#20151e,#685460,#170f19,#514351,#19141e);box-shadow:1px 4px 7px #59153244}
  & img{position:relative;width:56px;height:56px;border-radius:11px;object-fit:cover;box-shadow:0 4px 8px #532a3647}
  & strong{font-size:clamp(15px,5cqw,20px);letter-spacing:-.055em;display:block;line-height:1.25}
  & small{font-size:12px;opacity:.78}
  & button{cursor:pointer;width:40px;height:40px;display:grid;place-items:center;padding:0;border:none;background:none;border-radius:50%;color:inherit;transition:scale .2s}
  & button:active{scale:.89}
  & button:focus-visible{outline:2px solid currentColor}
  & button[aria-pressed=true]{color:var(--fg-accent,#b80c46)}
  & .wave,& .transport{grid-column:1/-1;display:flex;justify-content:center;align-items:center;gap:18px}
  & .wave{height:24px;gap:2px;margin:0 5px}
  & .wave i{width:3px;background:currentColor;opacity:.64;border-radius:5px}
  & .transport button:nth-child(2){width:46px;height:46px;border-radius:50%;background:#381429;color:#fff4f7;box-shadow:0 5px 11px #50001d40}
  &[data-playing=true] .wave i{animation:mistBeat calc(.72s / var(--fg-rate,1)) infinite alternate ease-in-out}
  &[data-playing=true] .art i{animation:mistSpin calc(4s / var(--fg-rate,1)) linear infinite}
  @container(max-width:335px) or (max-height:220px){& section{width:min(87cqw,285px);padding:12px;gap:6px;grid-template-columns:68px 1fr 36px} & .art{scale:.88;transform-origin:left}}
}
@keyframes mistBeat{from{scale:1 .35}to{scale:1 1.35}}
@keyframes mistSpin{to{rotate:360deg}}
@media(prefers-reduced-motion:reduce){.fg-mistplayer *,.fg-mistplayer:before{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
