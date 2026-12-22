import { useState } from "react"

export default function VelvetParcel() {
  const [open, set] = useState(false)
  return (
    <div className="fg-velvetparcel">
      <div className="art" data-open={open}>
        {Array.from({ length: 19 }, (_, i) => (
          <span
            aria-hidden="true"
            key={i}
            style={{
              left: 5 + ((i * 43) % 90) + "%",
              top: 4 + ((i * i * 13) % 88) + "%",
              animationDelay: -i * 0.32 + "s",
            }}
          >
            ✦
          </span>
        ))}
        <button type="button" aria-expanded={open} onClick={() => set(!open)}>
          <span className="letter" aria-hidden={!open}>
            Merry
            <br />
            Christmas<small>✶ 25 DEC ✶</small>
          </span>
          <span className="box" />
          <span className="lid">
            <i />
            <i />
          </span>
          <b>{open ? "Wrap again" : "Open gift"}</b>
        </button>
      </div>
      <style>{`
.fg-velvetparcel{
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  display:grid;place-items:center;--rate:var(--fg-rate,1);
  font:500 16px/1.35 "Inter Variable",system-ui,sans-serif;
  & *{box-sizing:border-box}
  & button{color:inherit;font:inherit;border:none;padding:0;background:none;cursor:pointer}
  & button:focus-visible{outline:3px solid currentColor;outline-offset:4px}
  & .art{position:absolute;width:min(100cqw,150cqh);height:min(66.6667cqw,100cqh);font-size:min(3cqw,4.5cqh)}

background:radial-gradient(ellipse at 50% 35%,#e75045,#ad1623 55%,#730317);color:#ffefb1;
& .art>span{position:absolute;font-size:1.15em;animation:fgParcelGlow calc(2s / var(--rate)) infinite alternate}
& button{position:absolute;inset:13% 25% 6%;--gold:linear-gradient(97deg,#a95109,#ffda67 30%,#fff5b2 49%,#ebb341 73%,#a24e0e)}
& .box,& .lid{position:absolute;left:12%;width:76%;bottom:22%;height:38%;background:linear-gradient(#71011090,transparent 22%),repeating-linear-gradient(45deg,#fff2 0 1px,transparent 2px 18px),linear-gradient(105deg,#ff4643,#df1122 48%,#a00722);border-radius:.4em;box-shadow:inset 0 -4px 10px #75031385,inset 2px 1px 3px #fff6,0 1em 1.6em #59051987;transition:height .5s}
& .box:after,& .lid:after{content:"";position:absolute;inset:0 40%;background:var(--gold);box-shadow:0 0 4px #64131488}
& .lid{bottom:60%;height:15%;width:84%;left:8%;background:linear-gradient(105deg,#ff685a,#ce0e21 68%,#9f091b);transition:transform calc(.72s / var(--rate)) cubic-bezier(.32,.02,.16,1.24);box-shadow:inset 0 2px 4px #fff9,0 .25em .35em #6e000994}
& .lid i{position:absolute;bottom:103%;width:44%;height:146%;border-radius:80% 40% 70% 40%;background:var(--gold);transform-origin:right bottom;right:50%;rotate:19deg;box-shadow:0 5px 8px #61110069}
& .lid i:before{content:"";position:absolute;inset:17% 8% 6% 10%;border-radius:inherit;background:linear-gradient(10deg,#fff59e,#a25205 40%,#63220b)}
& .lid i+i{left:50%;right:auto;transform-origin:left bottom;rotate:-19deg;border-radius:40% 80% 40% 70%}
& .lid i+i:before{scale:-1 1}
& .lid:before{content:"";position:absolute;left:40%;width:20%;bottom:96%;height:83%;z-index:1;background:var(--gold);border-radius:40%}
& .letter{position:absolute;left:16%;width:68%;bottom:30%;padding:.45em 0 1.1em;border-radius:.25em;font:italic bold 1.88em/.97 Georgia,serif;letter-spacing:-.05em;background:#fff1c8;color:#b30c22;box-shadow:0 5px 18px #5d0a19aa;transform:scale(.6);transition:transform calc(.6s / var(--rate))}
& small{display:block;margin-top:1em;font:700 .4em monospace;letter-spacing:.16em}
& [data-open=true] .letter{transform:translateY(-70%) rotate(-6deg)}
& [data-open=true] .lid{transform:translate(72%,126%) rotate(66deg) scale(.72)}
& [data-open=true] .box{height:26%}
& b{position:absolute;bottom:0;left:22%;width:56%;padding:.65em 0;background:#fff0c7;color:#8a1020;border-radius:2em;font-weight:700;box-shadow:0 .2em #74100e}
& button:hover b{filter:brightness(1.1)}
& [data-open=true]>span{animation-duration:.4s}

}
@keyframes fgParcelGlow{from{opacity:.25;scale:.4}to{opacity:1;scale:1.15}}
@media(prefers-reduced-motion:reduce){.fg-velvetparcel *,.fg-velvetparcel *::before,.fg-velvetparcel *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
