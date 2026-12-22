import { Surface } from "../fx/Surface"

const scene = {
  grid: [176, 52] as [number, number],
  vertex: `
precision highp float;
attribute vec2 uv;
uniform vec2 size;
uniform vec4 state;
varying vec3 N;
varying vec3 P;
mat2 spin(float t){
  return mat2(cos(t),sin(t),-sin(t),cos(t));
}
vec3 shape(vec2 st){
  float t=state.x;
  float a=6.2831853*st.x;
  float b=6.2831853*st.y;
  float wave=mix(cos(6.*a),cos(3.*a),state.w);
  float fold=sin(3.*a+t*.7);
  float width=.32+.044*sin(4.*a+t)+.02*cos(3.*b+a*7.-t*1.5);
  float radius=.765+(.17+.065*sin(.72*t))*wave+width*cos(b);
  vec3 p=vec3(radius*cos(a),radius*sin(a),width*sin(b)+.18*fold);
  p.xy=spin(.23*t+.16+state.w*1.05)*p.xy;
  p.xz=spin(.25+.38*sin(t*.7)+.72*state.y)*p.xz;
  p.yz=spin(-.34+.24*cos(t*.9)-.7*state.z)*p.yz;
  return p;
}
void main(){
  P=shape(uv);
  vec3 du=shape(uv+vec2(.0004,0.))-shape(uv-vec2(.0004,0.));
  vec3 dv=shape(uv+vec2(0.,.0004))-shape(uv-vec2(0.,.0004));
  N=normalize(cross(du,dv));
  float zoom=.69*min(size.x,size.y);
  float w=1.-P.z*.15;
  gl_Position=vec4((P.xy+vec2(0.,.045))*zoom/size,-P.z*.66,w);
}
`,
  fragment: `
precision highp float;
uniform vec2 size;
uniform vec4 state;
varying vec3 N;
varying vec3 P;
float stripe(float x,float center,float width,float softness){
  return 1.-smoothstep(width,width+softness,abs(x-center));
}
vec3 studio(vec3 r){
  float lat=r.y+.24*r.x+.165*sin(r.z*4.+r.x);
  vec3 silver=mix(vec3(.06,.05,.11),vec3(.8,.88,.99),smoothstep(-.45,1.,lat));
  silver=mix(silver,vec3(.07,.076,.1),stripe(lat,.13,.12,.035));
  silver+=vec3(.73,.77,.86)*stripe(lat,.43,.06,.08);
  silver+=vec3(.35,.27,.9)*stripe(lat,-.22,.04,.16);
  silver+=vec3(.75,.85,1.)*stripe(r.x+.23*r.z,.61,.033,.033);
  silver+=vec3(1.,.83,.66)*stripe(r.x-.43*r.y,-.74,.074,.09);
  silver=mix(silver,vec3(.04,.06,.08),stripe(r.x-.2*r.y,.23,.018,.02)*.8);
  silver+=vec3(.62,.7,.26)*smoothstep(.36,.97,-r.y);
  return silver;
}
void main(){
  vec3 n=normalize(N);
  vec3 eye=normalize(vec3(0.,0.,5.)-P);
  vec3 ray=reflect(-eye,n);
  float rim=pow(1.-max(0.,dot(n,eye)),3.);
  vec3 color=studio(ray);
  color+=rim*vec3(.52,.55,.62);
  color+=.09*cos(vec3(.5,2.5,4.)+8.*ray.y+P.z*3.+state.x);
  color*=.9+.22*P.z;
  gl_FragColor=vec4(color,1.);
}
`,
}

export default function LiquidChrome({
  paused = false,
  speed = 1,
  intensity = 1,
}: { paused?: boolean; speed?: number; intensity?: number } = {}) {
  return (
    <div className="fg-liquidchrome">
      <Surface
        scene={scene}
        label="Morph chrome sculpture"
        paused={paused}
        speed={speed}
        intensity={intensity}
      >
        <i className="fallback" aria-hidden="true" />
      </Surface>
      <style>{`
.fg-liquidchrome{position:relative;width:100%;height:100%;min-height:180px;container-type:size;overflow:hidden;
background:radial-gradient(ellipse at 50% 90%,#dfff89,#bbf74c 60%,#a5e345);
 &:before{content:"";position:absolute;bottom:2%;left:20%;width:60%;height:10%;background:radial-gradient(ellipse,#30320063,transparent 68%);filter:blur(5px)}
 & .fallback{width:68cqmin;height:68cqmin;border-radius:42% 58% 48% 55%;background:repeating-radial-gradient(ellipse at 70% 30%,white,#9999b3 10%,#242432 17%,#f7faff 22%);mask:radial-gradient(circle,transparent 25%,black 26%)}
 & [aria-pressed=true] .fallback{transform:rotate(80deg)}
}
 `}</style>
    </div>
  )
}
