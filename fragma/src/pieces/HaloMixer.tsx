import { useState } from "react"
import { Wifi, Bluetooth, Plane, Moon, Sun, Volume2, VolumeX } from "lucide-react"
import { Optic } from "../fx/Optic"

export default function HaloMixer({ bend }: { bend?: number } = {}) {
  const [flags, toggle] = useState([true, true, false, false])
  const [levels, adjust] = useState([72, 41])
  const labels = ["Wi-Fi", "Bluetooth", "Flight mode", "Focus mode"]

  return (
    <div className="fg-halomixer">
      <div className="glow" style={{ filter: "brightness(" + (0.53 + levels[0] * 0.0065) + ")" }} />
      <section>
        <div className="keys">
          <Optic power={bend} tint="#27233742" blur={9} />
          {[Wifi, Bluetooth, Plane, Moon].map((Icon, i) => (
            <button
              type="button"
              key={i}
              aria-label={labels[i]}
              aria-pressed={flags[i]}
              onClick={() => toggle(flags.map((v, j) => (i === j ? !v : v)))}
            >
              <Icon size={24} strokeWidth={2.25} />
            </button>
          ))}
        </div>
        {[Sun, levels[1] ? Volume2 : VolumeX].map((Icon, i) => (
          <label key={i}>
            <Optic power={bend} tint="#23172865" blur={8} />
            <i style={{ height: levels[i] + "%" }} />
            <Icon size={23} color={levels[i] > 20 ? "#342b42" : "white"} />
            <input
              aria-label={i ? "Sound level" : "Brightness"}
              type="range"
              min={0}
              max={100}
              value={levels[i]}
              onChange={(e) => adjust(levels.map((v, k) => (k === i ? Number(e.target.value) : v)))}
            />
          </label>
        ))}
      </section>
      <style>{`
.fg-halomixer{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:#603978;
& .glow{position:absolute;inset:-8%;background:radial-gradient(ellipse 95% 92% at 8% 98%,#200849 5%,#7c10ba 44%,#ff517b 62%,#ff996a 66%,transparent 67%),radial-gradient(ellipse 130% 90% at 110% 110%,#35147b 47%,#7434ef 64%,#fd5baa 72%,#ffac69 78%,transparent 79%),linear-gradient(143deg,#ffc99e,#ff4c69 45%,#ae257e);transition:filter .15s}
& section{width:min(81cqw,128cqh,358px);aspect-ratio:2.1;display:grid;grid-template-columns:2.12fr 1fr 1fr;gap:4%}
& .keys,& label{position:relative;isolation:isolate;border-radius:clamp(26px,9cqw,44px)}
& .keys{display:grid;grid-template-columns:1fr 1fr;gap:8%;padding:8%}
& button{border-radius:99px;background:#ffffff40;box-shadow:inset 0 .7px 1px #fffa;transition:background .35s,scale calc(.32s / var(--fg-rate,1))}
& button:active{scale:.81}
& button[aria-pressed=true]{background:var(--fg-accent,#007bff)}
& button:nth-last-child(2)[aria-pressed=true]{background:#fa8a09}
& button:last-child[aria-pressed=true]{background:#fafaff;color:#8245d2}
& label{display:grid;place-items:end center;padding-bottom:18px;border-radius:88px}
& i{position:absolute;bottom:0;left:0;width:100%;background:#fff;clip-path:inset(0);transition:height .1s}
& label{overflow:hidden;box-shadow:0 10px 20px #31102c3b}
& label>svg{position:relative;pointer-events:none}
& input{opacity:0;cursor:ns-resize;position:absolute;inset:0;width:100%;height:100%;margin:0;writing-mode:vertical-lr;direction:rtl}
& label:focus-within{outline:2px solid white;outline-offset:3px}
}

@media(prefers-reduced-motion:reduce){.fg-halomixer *,.fg-halomixer *::before,.fg-halomixer *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
