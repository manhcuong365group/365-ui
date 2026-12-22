import { Surface } from "../fx/Surface"

const mercury = {
  grid: [1, 1] as [number, number],
  texture() {
    const canvas = document.createElement("canvas")
    canvas.width = 2048
    canvas.height = 1024
    const c = canvas.getContext("2d")!
    c.fillStyle = "#000"
    c.fillRect(0, 0, 2048, 1024)
    c.textAlign = "center"
    c.fillStyle = "#fff"
    c.font = "italic 900 405px Arial"
    c.letterSpacing = "-30px"
    c.fillText("flow", 982, 630)
    return canvas
  },
  vertex: `attribute vec2 uv;void main(){gl_Position=vec4(uv*2.-1.,0.,1.);}`,
  fragment: `
precision highp float;
uniform vec2 size;
uniform vec4 state;
uniform sampler2D poster;
float fuse(float a,float b){
 float r=mix(.083,.16,state.w);
 float h=max(r-abs(a-b),0.)/r;
 return min(a,b)-h*h*r*.25;
}
float field(vec2 p){
 float t=state.x*.69;
 float a=length(p-.165*vec2(sin(t),cos(1.4*t))-state.yz*.34)-.223;
 float b=length(p-.4*vec2(cos(t+.43),.63*sin(t+.43)))-.138;
 float c=length(p+.39*vec2(cos(t-.43),.62*sin(t-.43)))-.122;
 float d=length(p-vec2(.48*sin(1.7*t+.65),.336*cos(t*1.22+.85)))-.067;
 float e=length(p+.43*vec2(sin(1.4*t+.9),.67*cos(1.1*t+.2)))-.053;
 return fuse(fuse(a,b),fuse(c,fuse(d,e)));
}
vec3 art(vec2 p){
 vec2 grid=abs(fract(p*10.+.5)-.5);
 float line=1.-smoothstep(.003,.021,min(grid.x,grid.y));
 float word=texture2D(poster,clamp(.5+p*vec2(.5,-1.),.001,.999)).r;
 vec3 blue=vec3(.042,.185,.86)+p.y*.09;
 vec3 lime=vec3(.87,1.,.35);
 vec3 base=mix(blue,lime,state.w);
 return mix(base+line*mix(.26,-.19,state.w),mix(lime,blue,state.w),word);
}
void main(){
 vec2 p=(gl_FragCoord.xy-size*.5)/min(size.y,size.x*.72);
 float d=field(p);
 vec3 color=art(p);
 float shade=field(p+vec2(-.02,.043));
 color*=1.-.55*exp(-max(0.,shade)*21.);
 color+=.23*exp(-abs(shade+.016)*75.);
 if(d<.003){
   vec2 h=vec2(.002,0.);
   vec2 grad=vec2(field(p+h)-field(p-h),field(p+h.yx)-field(p-h.yx))/.004;
   vec3 n=normalize(vec3(grad*exp(d*7.),sqrt(max(.001,-d*6.))));
   vec2 offset=n.xy*(.072+.11*length(n.xy));
   vec3 drop=vec3(art(p-1.06*offset).r,art(p-offset).g,art(p-.94*offset).b);
   vec3 r=reflect(vec3(0.,0.,-1.),n);
   float rim=pow(1.-n.z,2.);
   float bright=smoothstep(.89,.995,dot(r,normalize(vec3(-.45,.86,.36))));
   float glint=smoothstep(.965,.997,abs(dot(r,normalize(vec3(-.55,.83,-.3)))));
   drop=mix(drop,vec3(.75,.92,1.),rim*.79+.10);
   drop*=1.-.56*exp(-abs(d+.014)*152.);
   drop+=.94*bright+glint+.8*exp(-abs(d+.004)*430.)+.27*pow(max(0.,-r.y),8.);
   color=mix(color,drop,1.-smoothstep(-.002,.002,d));
 }
 gl_FragColor=vec4(color,1.);
}`,
}
export default function MercuryType({
  paused = false,
  speed = 1,
  intensity = 1,
}: { paused?: boolean; speed?: number; intensity?: number } = {}) {
  return (
    <div className="fg-mercurytype">
      <Surface
        scene={mercury}
        label="Invert ink"
        paused={paused}
        speed={speed}
        intensity={intensity}
      >
        <span className="fallback">flow</span>
      </Surface>
      <style>{`
.fg-mercurytype{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

background:#173de4;& .fallback{font:900 46cqmin/1 Arial;letter-spacing:-.1em;color:#d9ff57}
& .fallback:before{content:"";position:absolute;inset:21% 32%;border-radius:100%;box-shadow:inset 3px 5px 7px white,0 12px 20px #0007;backdrop-filter:blur(4px)}
& [aria-pressed=true] .fallback{filter:hue-rotate(180deg)}

}

@media(prefers-reduced-motion:reduce){.fg-mercurytype *,.fg-mercurytype *::before,.fg-mercurytype *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
