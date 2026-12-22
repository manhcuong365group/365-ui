import { Surface } from "../fx/Surface"

function poster() {
  const canvas = document.createElement("canvas")
  canvas.width = 2048
  canvas.height = 1024
  const c = canvas.getContext("2d")!
  c.fillStyle = "#fff9ed"
  c.fillRect(0, 0, 2048, 1024)
  c.translate(1024, 512)
  c.beginPath()
  c.arc(88, -14, 222, 0, Math.PI * 2)
  c.fillStyle = "#ff4c12"
  c.fill()
  c.fillStyle = "#171513"
  c.textAlign = "center"
  c.font = "italic bold 338px Georgia,serif"
  c.fillText("Forma", 0, 88, 940)
  c.font = "bold 20px monospace"
  c.fillText("F  /  06                              OPTICAL STUDIES", 0, 280)
  c.fillText("+                                               +", 0, -267)
  return canvas
}

const scene = {
  grid: [1, 1] as [number, number],
  texture: poster,
  vertex: `attribute vec2 uv;
void main(){gl_Position=vec4(uv*2.-1.,0.,1.);}`,
  fragment: `
precision highp float;
uniform sampler2D paper;
uniform vec2 size;
uniform vec4 state;
vec3 ink(vec2 uv) {
  vec3 col=texture2D(paper,clamp(.5+uv*vec2(.25,-.5),.001,.999)).rgb;
  return mix(col,vec3(col.b,col.g*.86,col.r),state.w);
}
// Two fluted profiles share a continuous centre. Blend distances, not angles.
float profile(vec2 p){
  float angle=atan(p.y,p.x+.00001)+.13*state.x;
  float radius=length(p);
  float flute=mix(cos(6.*angle),cos(4.*angle+.8),state.w);
  float cut=sqrt(.51+.49*flute);
  return .318+.165*mix(.68,cut,smoothstep(.0,.29,radius))-radius;
}
float heightAt(vec2 p){
  float d=max(0.,profile(p));
  float dome=.235*sqrt(max(0.,1.-dot(p,p)*3.9));
  float ridge=.06*sin(19.*min(.093,d));
  return .32*sqrt(d+.002)+dome+ridge;
}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*size)/min(size.y,size.x*.74)*1.4;
  vec2 center=vec2(.106*sin(.7*state.x),.065*cos(state.x*.85))+state.yz*.37;
  vec2 q=p-center;
  float d=profile(q);
  float shadow=profile(q+vec2(-.027,.054));
  vec3 col=ink(p)*(1.-.38*exp(min(shadow,0.)*12.));
  col+=vec3(.24,.19,.09)*exp(-abs(shadow+.04)*46.);
  if(d>-.004){
    vec2 eps=vec2(.003,0.);
    vec2 slope=vec2(heightAt(q+eps)-heightAt(q-eps),heightAt(q+eps.yx)-heightAt(q-eps.yx))/.006;
    vec3 n=normalize(vec3(-slope,1.));
    vec3 ray=refract(vec3(0.,0.,-1.),n,.64);
    vec2 shift=ray.xy*(.39+heightAt(q)*.61);
    float spread=.047+.095*pow(1.-n.z,2.);
    vec3 lens=vec3(ink(p+shift*(1.+spread)).r,ink(p+shift).g,ink(p+shift*(1.-spread)).b);
    vec3 r=reflect(vec3(0.,0.,-1.),n);
    float rim=pow(1.-n.z,2.);
    float softbox=smoothstep(.75,.99,dot(r,normalize(vec3(-.58,.85,.62))));
    float strip=smoothstep(.94,.997,abs(dot(r,normalize(vec3(.72,.36,-.33)))));
    float edge=exp(-abs(d-.013)*310.);
    lens=mix(lens,vec3(.79,.9,1.),.08+.55*rim);
    lens*=.99-.36*exp(-abs(d-.035)*110.);
    lens+=vec3(1.,.98,.95)*(.67*softbox+.9*strip+.78*edge);
    lens+=.24*pow(max(0.,1.-abs(r.y+.65)),14.);
    col=mix(col,lens,smoothstep(-.003,.003,d));
  }
  col+=.027*(fract(sin(dot(gl_FragCoord.xy,vec2(31.1,13.7)))*31415.26)-.5);
  gl_FragColor=vec4(col,1.);
}`,
}

export default function CrystalBloom({
  paused = false,
  speed = 1,
  intensity = 1,
}: {
  paused?: boolean
  speed?: number
  intensity?: number
} = {}) {
  return (
    <div className="fg-crystalbloom">
      <Surface
        scene={scene}
        label="Change glass cut"
        paused={paused}
        speed={speed}
        intensity={intensity}
      >
        <span aria-hidden="true" className="fallback">
          Forma
        </span>
      </Surface>
      <style>{`
.fg-crystalbloom{position:relative;width:100%;height:100%;min-height:180px;container-type:size;background:#fff9ed;
& .fallback{font:italic bold 40cqmin Georgia;color:#161412;background:radial-gradient(circle at 56%,#ff4c12 34%,transparent 35%);padding-block:20cqmin}
& .fallback:after{content:"";position:absolute;width:57cqmin;height:57cqmin;top:50%;left:50%;translate:-50% -50%;rotate:35deg;border-radius:40%;box-shadow:inset 4px 6px 7px white,inset -6px -9px 12px #ffe6ddaa,4px 16px 16px #42130344;backdrop-filter:blur(2px)}
& [aria-pressed=true] .fallback{filter:hue-rotate(210deg)}
& [aria-pressed=true] .fallback:after{border-radius:50%}
}`}</style>
    </div>
  )
}
