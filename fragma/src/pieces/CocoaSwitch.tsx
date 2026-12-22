import { useState } from "react"

export default function CocoaSwitch() {
  const [hot, set] = useState(false)
  return (
    <div className="fg-cocoaswitch">
      <div className="art" data-hot={hot}>
        <div className="steam" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <button
          role="switch"
          aria-label="Warm cocoa"
          aria-checked={hot}
          onClick={() => set((h) => !h)}
        >
          <span className="saucer">
            <span className="drink">
              <i />
              <i />
              <i />
              <b />
            </span>
          </span>
          <span className="words">{hot ? "Hot" : "Iced"}</span>
        </button>
        <strong aria-live="polite">{hot ? "Warm & cozy" : "Snow day"}</strong>
      </div>
      <style>{`
.fg-cocoaswitch{
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  display:grid;place-items:center;--rate:var(--fg-rate,1);
  font:500 16px/1.35 "Inter Variable",system-ui,sans-serif;
  & *{box-sizing:border-box}
  & button{color:inherit;font:inherit;border:none;padding:0;background:none;cursor:pointer}
  & button:focus-visible{outline:3px solid currentColor;outline-offset:4px}
  & .art{position:absolute;width:min(100cqw,150cqh);height:min(66.6667cqw,100cqh);font-size:min(3cqw,4.5cqh)}

background:repeating-linear-gradient(45deg,#fff1 0 1px,transparent 1px 6px),radial-gradient(ellipse at 50% 42%,#ffe6e6,#e9a6b2);color:#762639;
& button{position:absolute;left:23%;top:28%;width:54%;height:39%;border-radius:9em;background:linear-gradient(160deg,#6894b0,#bce5eb);border:.6em solid #fff3e9;box-shadow:0 .4em #cf8d8b,0 1em 2em #8024315c,inset .24em .35em .82em #2c071b66}
& [data-hot=true] button{background:linear-gradient(150deg,#871821,#ed5940)}
& .saucer{position:absolute;left:2%;top:4%;height:92%;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:#fff9ea;box-shadow:0 .25em .4em #39101866,inset -.24em -.27em .3em #dab595;transition:transform calc(.67s / var(--rate)) cubic-bezier(.42,-.23,.24,1.24);z-index:1}
& .saucer:before{content:"";position:absolute;width:25%;height:16%;right:-13%;border:.45em solid #fff3dc;border-radius:1em;z-index:-1}
& .drink{position:relative;width:86%;height:86%;border-radius:50%;background:radial-gradient(#622817,#8d4227 60%,#dcb27b 64%,#702e23 70%);box-shadow:inset .16em .3em .44em #481318}
& .drink i{position:absolute;background:#ffeed7;box-shadow:inset -.13em -.2em #ecbeae,0 .14em .12em #5b0b14;width:25%;height:25%;border-radius:28%;left:14%;top:40%;rotate:22deg}
& .drink i+i{left:42%;top:16%;rotate:-20deg}
& .drink i+i+i{left:49%;top:53%;rotate:12deg}
& .drink b{position:absolute;right:7%;top:-26%;height:68%;width:14%;background:repeating-linear-gradient(35deg,#fb4847 0 .3em,white .32em .65em);rotate:30deg;border-radius:1em;box-shadow:.1em .08em .22em #76342288}
& [data-hot=true] .saucer{transform:translateX(139%) rotate(188deg)}
& .words{position:absolute;right:14%;top:50%;translate:0 -50%;color:#183953;font:italic bold 2em Georgia,serif}
& [data-hot=true] .words{right:auto;left:13%;color:#fff2d9}
& strong{position:absolute;top:76%;width:100%;text-align:center;font:600 1.11em "Inter Variable",sans-serif}
& .steam{position:absolute;left:57%;top:9%;display:flex;gap:.55em;opacity:0}
& [data-hot=true] .steam{opacity:1;transition:opacity .4s .4s}
& .steam i{width:.84em;height:3em;border-left:.26em solid white;border-radius:50%;animation:fgSteam calc(1.6s / var(--rate)) infinite}
& .steam i+i{animation-delay:-.8s}

}
@keyframes fgSteam{0%{translate:0 .6em;opacity:0}45%{opacity:1}100%{translate:.4em -.9em;opacity:0}}
@media(prefers-reduced-motion:reduce){.fg-cocoaswitch *,.fg-cocoaswitch *::before,.fg-cocoaswitch *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
