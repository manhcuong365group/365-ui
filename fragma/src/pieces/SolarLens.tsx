import { Surface } from "../fx/Surface"

const scene = {
  grid: [1, 1] as [number, number],
  vertex: `
precision highp float;
attribute vec2 uv;
uniform vec2 size;
uniform vec4 state;
void main(){ gl_Position=vec4(uv*2.-1.,0.,1.); }
`,
  fragment: `
precision highp float;
uniform vec2 size;
uniform vec4 state;
float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float stars(vec2 p,float scale){
  vec2 cell=p*scale;
  vec2 id=floor(cell);
  float h=hash(id);
  vec2 d=fract(cell)-.2-.6*vec2(hash(id+7.),hash(id-5.));
  return smoothstep(.84,1.,h)*exp(-dot(d,d)*170.)*(.55+.45*sin(h*133.+state.x));
}
// Filaments shear faster on the inner edge.
float flow(float radius,float a,float t){
  float phase=a-t/(.65+radius*radius);
  float w=radius*60.+sin(phase*4.+radius*6.)*1.4+sin(phase*9.-t)*.4;
  return .58+.18*sin(w)+.14*sin(w*2.8+sin(phase*17.))+.1*cos(w*6.+phase*21.);
}
float glow(float d,float width){return width/(abs(d)+width);}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*size)/min(size.x,size.y)*4.75;
  float t=state.x*.78;
  float tilt=.19+state.y*.24+.033*sin(t);
  p=mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt))*p;
  p-=state.yz*.13;
  float r=length(p);
  float a=atan(p.y,p.x);
  vec2 sky=p*(1.-.6/max(.45,r*r));
  vec3 color=vec3(.012,.012,.027)+vec3(.75,.8,1.)*(stars(sky,9.)+stars(sky+.5,16.)*.48);
  float dust=hash(floor(gl_FragCoord.xy));
  float d=r-1.;
  float nearSide=smoothstep(-.04,.3,p.y);
  // The two images of the far disk have different apparent thicknesses.
  float rim=1.105+.12*nearSide;
  float warped=length(p*vec2(.78,1.))-.06*p.x;
  float band=warped-rim;
  float lensed=exp(-abs(band)*(14.-nearSide*9.))*flow(warped,a,t);
  float ring=glow(d,.012)+.12*glow(d,.12);
  float energy=(2.3*lensed*(.16+nearSide)+ring*2.)*smoothstep(.97,1.005,r);
  float slope=.155+state.z*.075+.022*sin(.8*t);
  float center=-slope*1.6+.07*sin(p.x*.95+t*.9);
  float breadth=.05+slope*(.42+abs(p.x)*.39);
  float plane=(p.y-center)/breadth;
  float radius=length(vec2(p.x,plane));
  float pattern=flow(radius,atan(plane,p.x),t*3.);
  float asymmetry=1.-.23*p.x;
  float edge=abs(plane);
  float streaks=exp(-edge*1.15)*(.75+pattern*1.7);
  float hot=glow(plane,.055)*1.8;
  float disk=(streaks+hot)*exp(-abs(p.x)*.38)*(.84+.18*sin(t+2.*p.x));
  energy+=disk+.12*exp(-edge*.48-abs(p.x)*.36);
  energy*=clamp(asymmetry,.48,1.7);
  energy*=.94+.12*dust;
  color*=smoothstep(.94,1.02,r);
  vec3 warm=vec3(1.4,.39,.1);
  vec3 cold=vec3(.18,.56,1.45);
  vec3 radiance=energy*mix(warm,cold,state.w);
  radiance+=energy*energy*mix(vec3(.24,.37,.19),vec3(.16,.27,.3),state.w);
  color+=vec3(1.)-exp(-radiance);
  color+=.018*dust;
  gl_FragColor=vec4(color,1.);
}
`,
}

export default function SolarLens({
  paused = false,
  speed = 1,
  intensity = 1,
}: { paused?: boolean; speed?: number; intensity?: number } = {}) {
  return (
    <div className="fg-solarlens">
      <Surface
        scene={scene}
        label="Switch plasma temperature"
        paused={paused}
        speed={speed}
        intensity={intensity}
      >
        <span className="fallback" aria-hidden="true" />
      </Surface>
      <style>{`
.fg-solarlens{position:relative;width:100%;height:100%;min-height:180px;container-type:size;overflow:hidden;
background:#080611;
 & .fallback{position:absolute;width:44cqmin;height:44cqmin;box-shadow:0 0 8px #fff,0 0 35px 8px #ff631a,inset 0 0 7px #ff8340;border-radius:50%;background:black}
 & .fallback:before{content:"";position:absolute;width:240cqw;height:3%;top:58%;left:50%;background:white;box-shadow:0 0 9px 3px #ffab58,0 0 23px 6px #ff531a;transform:translateX(-50%) rotate(-12deg)}
 & [aria-pressed=true] .fallback{filter:hue-rotate(190deg)}
}
 `}</style>
    </div>
  )
}
