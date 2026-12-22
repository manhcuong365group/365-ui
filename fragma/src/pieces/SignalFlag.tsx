import { useMemo } from "react"
import { Surface } from "../fx/Surface"

function artwork(wordmark: string) {
  const canvas = document.createElement("canvas")
  canvas.width = 2048
  canvas.height = 1024
  const ctx = canvas.getContext("2d")!
  ctx.fillStyle = "black"
  ctx.fillRect(0, 0, 2048, 1024)
  ctx.fillStyle = "white"
  ctx.font = "bold 42px monospace"
  ctx.fillText(wordmark.toUpperCase() + "   /   DESIGN DIVISION", 92, 129, 1500)
  ctx.textAlign = "right"
  ctx.fillText("F—01", 1956, 129)
  ctx.fillRect(92, 178, 1864, 4)
  ctx.save()
  ctx.translate(150, 354)
  ctx.transform(1, 0, -0.31, 1, 70, 0)
  for (let i = 0; i < 3; i++) ctx.fillRect(0, i * 111, 336 - i * 88, 85)
  ctx.restore()
  ctx.font = "900 390px Arial, sans-serif"
  ctx.letterSpacing = "-26px"
  ctx.textAlign = "left"
  ctx.fillText(wordmark, 530, 655, 1330)
  ctx.font = "bold 95px Arial"
  ctx.letterSpacing = "0px"
  ctx.fillText("✳", 1860, 425)
  for (let y = 0; y < 2; y++)
    for (let x = 0; x < 40; x++) {
      if ((x + y) % 2 === 0) ctx.fillRect(92 + x * 46.6, 840 + y * 46.6, 47, 47)
    }
  return canvas
}
const scene = {
  grid: [128, 64] as [number, number],
  vertex: `
precision highp float;
attribute vec2 uv;
uniform vec2 size;
uniform vec4 state;
varying vec2 texCoord;
varying vec3 normal;
varying float bend;
vec3 sheet(vec2 st) {
  float t=state.x*2.55;
  float x=st.x,y=st.y-.5;
  float wind=t-10.2*x+2.3*y+sin(5.*x-3.*y+t*.42)*.64;
  float slack=.25+.75*x;
  float angle=.32*state.y;
  float ripple=sin(wind)*.205+sin(1.83*wind+4.*y+t*.34)*.047;
  float seam=.022*sin(18.*(x+.35*y)-t)*cos(4.*y);
  float z=(ripple+seam)*slack+.14*y*sin(4.*x+t)+angle*(x-.5);
  float u=(x-.5)*2.64+slack*(.092*sin(wind+1.4)+.085*y*sin(wind))+.18*y;
  float v=y*1.48+.16*(x-.5)+slack*(.095*cos(wind-.22)+.13*sin(5.*x-t*.76))+.125*x*state.z;
  return vec3(u,v,z);
}
void main(){
  texCoord=vec2(uv.x,1.-uv.y);
  vec3 p=sheet(uv);
  vec3 dx=sheet(uv+vec2(.002,0.))-p;
  vec3 dy=sheet(uv+vec2(0.,.002))-p;
  normal=normalize(cross(dx,dy));
  bend=p.z;
  vec2 ratio=vec2(min(.69,size.y/size.x),min(1.,size.x/size.y*.69));
  float w=1.-p.z*.29;
  gl_Position=vec4(p.xy*ratio*(.865-.05*abs(state.z)),-p.z,w);
}
`,
  fragment: `
precision highp float;
uniform vec2 size;
uniform vec4 state;
uniform sampler2D fabric;
varying vec2 texCoord;
varying vec3 normal;
varying float bend;
void main(){
  vec3 n=normalize(normal);
  vec3 l=normalize(vec3(-.62,.52,.64));
  vec3 h=normalize(l+vec3(0.,0.,1.));
  float sheen=pow(max(0.,dot(n,h)),14.);
  float diffuse=.41+.69*max(0.,dot(n,l));
  vec3 dye=mix(vec3(.045,.18,.89),vec3(1.,.19,.035),state.w);
  float ink=texture2D(fabric,texCoord).r;
  vec3 base=mix(dye,vec3(1.,.987,.944),ink);
  vec3 color=base*diffuse*(.96+bend*.72)+vec3(.55,.68,.92)*sheen*.31;
  vec2 edge=min(texCoord,1.-texCoord);
  float hem=min(edge.x*1.6,edge.y);
  color*=1.-.23*exp(-900.*abs(hem-.016));
  float thread=sin(gl_FragCoord.x*2.)*cos(gl_FragCoord.y*2.);
  gl_FragColor=vec4(color+.025*thread,1.);
}
`,
}

export default function SignalFlag({
  paused = false,
  speed = 1,
  intensity = 1,
  wordmark = "Fragma",
}: { paused?: boolean; speed?: number; intensity?: number; wordmark?: string } = {}) {
  const printed = useMemo(() => ({ ...scene, texture: () => artwork(wordmark) }), [wordmark])
  return (
    <div className="fg-signalflag">
      <Surface
        scene={printed}
        label="Switch flag colors"
        paused={paused}
        speed={speed}
        intensity={intensity}
      >
        <span className="fallback">{wordmark}</span>
      </Surface>
      <style>{`
.fg-signalflag{position:relative;width:100%;height:100%;min-height:180px;container-type:size;overflow:hidden;
background:linear-gradient(150deg,#d3deeb,#f5f2ea 55%,#c4c9d2);
 & canvas{filter:drop-shadow(0 3.5cqmin 2.5cqmin #11194550)}
 & .fallback{width:82%;height:66%;background:linear-gradient(115deg,#102d99,#5363fc,#152299,#3f70ff);color:white;display:grid;place-items:center;font:800 14cqmin Arial,sans-serif;letter-spacing:-.075em;transform:rotate(-8deg) skew(-6deg)}
 & [aria-pressed=true] .fallback{filter:hue-rotate(145deg)}
}
 `}</style>
    </div>
  )
}
