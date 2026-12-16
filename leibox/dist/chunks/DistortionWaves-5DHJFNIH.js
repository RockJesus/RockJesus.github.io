"use client";import{a as Se,b as _t}from"./chunk-Y47UWM6P.js";import{c as Et}from"./chunk-D4VQSCNX.js";var at=Et(Se(),1);var dt=new Map;function Nt(t,e,n={}){let i={...n},r=!1,a=1,o=t.ownerDocument,s=o.defaultView,l=o.createElement("div");l.dataset.motionSurface="",l.style.cssText="display:block;position:relative;width:100%;min-width:0;overflow:hidden;isolation:isolate;",t.appendChild(l);let c=l.attachShadow({mode:"open"}),h=o.createElement("style");h.textContent=":host{display:block}[hidden]{display:none!important}*{box-sizing:border-box}.motion-frame{position:relative;transform-origin:top left;overflow:hidden}.motion-body{position:relative;width:100%;min-height:100%;margin:0}.motion-body>.leibox-otp.otp-stage{height:var(--motion-height)}.motion-body>.leibox-share.share-stage{min-height:var(--motion-height)}:host([data-reduced-motion=true]) *{animation-duration:0s!important;animation-iteration-count:1!important;transition-duration:0s!important}"+e.css.replace(/(^|[,\s}>+~])(?:html|body)(?=[\s,{.#:[>])/g,"$1.motion-body").replace(/:root\b/g,".motion-body").replace(/100(?:s|d|l)?vh/g,"var(--motion-height)").replace(/position\s*:\s*fixed/g,"position:absolute");let u=o.createElement("div");u.className="motion-frame";let f=o.createElement("div");f.className="motion-body",f.innerHTML=e.markup,u.appendChild(f),c.append(h,u);let d=new Set,v=new Set,y=!1,k=new Set,S=new Set,m=new Set,E=[];for(let p of e.css.matchAll(/@font-face\s*\{([^}]+)\}/g)){let w=p[1].match(/font-family:\s*["']?([^;"']+)/)?.[1]?.trim(),C=p[1].match(/src:\s*(url\([^)]*\))/)?.[1];if(!w||!C)continue;let O=`${w}:${C}`,q=dt.get(O);if(!q){let H=new FontFace(w,C,{weight:"100 900"});o.fonts.add(H),H.load().catch(()=>{}),q={face:H,users:0},dt.set(O,q)}q.users++,E.push(()=>{let H=dt.get(O);H&&--H.users===0&&(o.fonts.delete(H.face),dt.delete(O))})}let g=[],A=[],T=(p,w,C,O)=>{p.addEventListener(w,C,O),A.push({target:p,type:w,listener:C,options:O})},L=p=>{if(r)return 0;if(o.hidden||y&&B())return v.add(p),0;let w=s.requestAnimationFrame(C=>{d.delete(w),y=!0,r||p(C)});return d.add(w),w},b=p=>{s.cancelAnimationFrame(p),d.delete(p)},x=(p,w)=>{let C=s.setTimeout(()=>{k.delete(C),r||p()},w);return k.add(C),C},z=(p,w)=>{let C=s.setInterval(()=>{r||p()},w);return S.add(C),C},F=p=>{s.clearTimeout(p),k.delete(p)},M=p=>{s.clearInterval(p),S.delete(p)},R=p=>p==="body"||p==="html"?f:c.querySelector(p),P=new Proxy(o,{get(p,w){if(w==="body"||w==="documentElement")return f;if(w==="activeElement")return c.activeElement;if(w==="getElementById")return O=>c.getElementById(O);if(w==="querySelector")return R;if(w==="querySelectorAll")return O=>c.querySelectorAll(O);if(w==="addEventListener")return(O,q,H)=>{O==="DOMContentLoaded"?g.push(q):T(o,O,q,H)};if(w==="removeEventListener")return o.removeEventListener.bind(o);let C=Reflect.get(p,w,p);return typeof C=="function"?C.bind(p):C}}),B=()=>i.reducedMotion??s.matchMedia("(prefers-reduced-motion: reduce)").matches,U=()=>{if(!o.hidden&&!B()){let p=[...v];v.clear(),p.forEach(L)}};T(o,"visibilitychange",U);let _=p=>{let w=s.matchMedia(p);return new Proxy(w,{get(C,O){if(O==="matches"&&p.includes("prefers-reduced-motion"))return B();if(O==="addEventListener")return(H,Ee)=>T(w,H,Ee);let q=Reflect.get(C,O,C);return typeof q=="function"?q.bind(C):q}})},I=new Proxy(s,{get(p,w){if(w==="document")return P;if(w==="innerWidth")return u.offsetWidth;if(w==="innerHeight")return e.height;if(w==="requestAnimationFrame")return L;if(w==="cancelAnimationFrame")return b;if(w==="setTimeout")return x;if(w==="clearTimeout")return F;if(w==="setInterval")return z;if(w==="clearInterval")return M;if(w==="matchMedia")return _;if(w==="addEventListener")return(O,q,H)=>T(s,O,q,H);let C=Reflect.get(p,w,p);return typeof C=="function"?C.bind(p):C}}),N=()=>{let p=l.clientWidth||e.width;a=e.responsive?1:Math.min(1,p/e.width);let w=i.height??e.height;l.style.setProperty("--motion-height",`${w}px`),u.style.width=`${e.responsive?p:Math.max(e.width,p)}px`,u.style.height=e.responsive?"auto":`${w}px`,u.style.minHeight=e.responsive?`${w}px`:"0",u.style.transform=`scale(${a})`,f.style.minHeight=`${w}px`,l.style.height=e.responsive?"auto":`${w*a}px`,l.dataset.reducedMotion=String(B())},W=new s.ResizeObserver(N);W.observe(l),N();let j=class extends s.ResizeObserver{constructor(p){super(p),m.add(this)}},Y=class extends s.IntersectionObserver{constructor(p,w){super(p,w),m.add(this)}},D={element:l,root:c,update(p){r||(i={...i,...p},N(),U())},destroy(){r||(r=!0,d.forEach(p=>s.cancelAnimationFrame(p)),k.forEach(p=>s.clearTimeout(p)),S.forEach(p=>s.clearInterval(p)),W.disconnect(),m.forEach(p=>p.disconnect()),A.forEach(({target:p,type:w,listener:C,options:O})=>p.removeEventListener(w,C,O)),E.reverse().forEach(p=>p()),c.querySelectorAll("dialog[open]").forEach(p=>p.close()),l.remove(),d.clear(),v.clear(),k.clear(),S.clear())}};return{...D,controller:D,body:f,frame:u,document:P,window:I,on:T,reduced:B,requestAnimationFrame:L,cancelAnimationFrame:b,setTimeout:x,clearTimeout:F,setInterval:z,clearInterval:M,ResizeObserver:j,IntersectionObserver:Y,matchMedia:_,addCleanup(p){E.push(p)},ready(){g.splice(0).forEach(p=>{let w=new Event("DOMContentLoaded");typeof p=="function"?p.call(P,w):p.handleEvent(w)})},point(p){let w=u.getBoundingClientRect();return{x:(p.clientX-w.x)/a,y:(p.clientY-w.y)/a}},rect(p){let w=p.getBoundingClientRect(),C=u.getBoundingClientRect();return{x:(w.x-C.x)/a,y:(w.y-C.y)/a,left:(w.left-C.left)/a,top:(w.top-C.top)/a,right:(w.right-C.left)/a,bottom:(w.bottom-C.top)/a,width:w.width/a,height:w.height/a}}}}var bt={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}},ut=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n];function Ae(t){return{colors:[t,ut(t,[255,255,255],.25),t,ut(t,[0,0,0],.15)],ahead:ut(t,[255,255,255],.45),behind:ut(t,[0,0,0],.3)}}function ke(t){let e=parseInt(t.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function Wt(t){let e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:bt.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:bt.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function lt(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function Rt(t,e,n,i){let r=(a,o,s)=>{let l=1-a;return 3*l*l*a*o+3*l*a*a*s+a*a*a};return a=>{if(a<=0)return 0;if(a>=1)return 1;let o=0,s=1;for(let l=0;l<24;l++){let c=(o+s)/2;r(c,t,n)<a?o=c:s=c}return r((o+s)/2,e,i)}}var oe=Rt(.22,1,.36,1),ot=[.22,1,.36,1],qt=oe;function Te(t){let e=t.easeX1??.22,n=t.easeY1??1,i=t.easeX2??.36,r=t.easeY2??1;return e===.22&&n===1&&i===.36&&r===1?oe:((e!==ot[0]||n!==ot[1]||i!==ot[2]||r!==ot[3])&&(ot=[e,n,i,r],qt=Rt(Math.min(Math.max(e,0),1),n,Math.min(Math.max(i,0),1),r)),qt)}var Ht=Rt(.42,0,.58,1),$=(t,e,n)=>{let i=Math.min(Math.max((n-t)/(e-t),0),1);return i*i*(3-2*i)};function Pt(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var le=60,Me=1.4,Ce=.22,Fe=.5,Le=100,Pe=.45,ze=.2,De=.55;function St(t,e,n,i,r,a,o){let s=lt(r),l=Math.min(Math.max(t,0),1)*s,c=l-r.anticipation,h=$(0,Math.max(r.anticipation,.001),l),u=Math.min(Math.max(c/r.travel,0),1),f=Te(r)(u),d=r.type==="center",v=r.type==="horizontal",y=d?1:Me,k=e.x+e.w/2,S=e.y+e.h/2,m=Math.min(e.w,e.h)/2,E=v?e.h:e.w,g=d?0:Math.max(0,E/2-m),A=v?Math.PI/2:0,T=Math.cos(A),L=Math.sin(A),b=0;if(!d&&a){let w=v?a.y-S:a.x-k;b=Math.min(Math.max(w/Math.max(E/2,1),-1),1)}let x=b*E/2*r.orientation,z=b*r.orientation*Pe,F=A+z,M=$(0,.45,f),R=Math.cos(F),P=Math.sin(F),B=0;for(let w=0;w<4;w++){let C=(w&1?n:0)-k-x*T,O=(w&2?i:0)-S-x*L;B=Math.max(B,Math.hypot((R*C+P*O)*y,-P*C+R*O))}let U=B+(r.swell+le)*y,_=1-$(ze,De,u),I=m+Math.max(r.launchGap,0),N=c<0?I+r.inhale*(1-h):I+(U+Le-I)*f,W=Math.min(Fe*Math.max(r.gatherGlow,0),1),j=m-r.rimSoftness,Y=B+(r.rimSoftness+r.swell)*y,D=o??Pt(),p=$(0,.1,f);return D.ox=k+x*p*T,D.oy=S+x*p*L,D.tilt=A+z*p,D.spine=g*(1-M),D.radius=N,D.moved=f,D.squash=1+(y-1)*$(0,.5,f),D.time=l,D.energy=$(0,.05,u)*_,D.swell=r.swell*$(0,.3,f),D.width=n,D.height=i,D.gravity=r.pull*h*(1-$(0,Ce,c)),D.glow=c<0?W*h:(W+(1-W)*$(0,.07,u))*_,D.clearRadius=j+(Y-j)*Ht((c-r.linger)/Math.max(r.rimFade,.01)),D.hairClearRadius=j+(Y-j)*Ht((c-r.linger-r.hairlineLinger)/Math.max(r.hairlineFade,.01)),D.rim=r.rimStrength*$(0,.1,u)*(1-$(.9,1,l/s)),D.sparkle=$(0,Math.max(r.anticipation,.001)*.35,l),D.flying=Math.max(c,0),D.launched=c>0,D.hasCleared=N>U,D.ring=d,D.sideways=v,D.hold=d?m:0,D}var nt=7,ft=new Float32Array(nt*3),At=(t,e,n)=>{let i=Math.sin(t*e+n)*43758.5453;return i-Math.floor(i)};function Gt(t,e,n,i,r){let a=Math.max(e/2-i,0),o=Math.max(n/2-i,0),s=4*(a+o+.5*Math.PI*i);for(let l=0;l<nt;l++){let c=At(l,12.9898,1.3),h=At(l,78.233,4.1),u=At(l,39.425,2.7),f=s*(l+.35*c)/nt+t*(-22+44*h)*(1+2*r),d=s/nt*(.2+.25*u),v=(.25+.3*r)*Math.sin(t*(1.1+1.2*c)*(1+r)+l*2.4);ft[l*3]=f,ft[l*3+1]=d,ft[l*3+2]=(.2+2.6*h)*(1+v)}return ft}var Oe=.22,Ie=.3,pt=(t,e,n)=>{let i=Math.sin(t*12.9898+e*78.233+n*37.719)*43758.5453;return i-Math.floor(i)};function Be(t){let e=[];for(let n=0;n<Math.round(t.particleCount);n++){let i=n+1,r=o=>i*o%1,a=r(.5497004779);e.push({index:i,column:(r(.7548776662)*2-1)*.92,heading:r(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(r(.8191725134)),drift:15+50*r(.6710436067),sway:3+11*r(.4142135624),swayRate:2.5+3.5*r(.7320508076),twinkleRate:8+12*r(.2360679775),phase:r(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*r(.6457513111)),size:t.particleSize*(.55+.45*a*a),brightness:.3+.7*r(.6055512755),hop:.16+.14*r(.1231056256),hopOffset:r(.472135955)})}return e}function $e(t,e,n,i,r={x:0,y:0,a:0}){let a=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),o=t.brightness*(.7+.3*a),s=Math.min(Math.max(i.particleSpread,0),1),l=n.x+n.w/2,c=n.y+n.h/2;if(!e.launched){let m=e.time/t.hop+t.hopOffset,E=Math.floor(m),g=m-E,A=$(0,.25,g)*(1-$(.55,1,g)),T=1-$(i.anticipation*.75,i.anticipation,e.time),L=e.sparkle*A*T*o*i.gatherDots;if(e.ring){let Y=pt(t.index,E,1)*2*Math.PI,D=Math.min(n.w,n.h)/2+i.particleGap+i.particleFlight,p=D+Math.max(i.particleReach-D,0)*pt(t.index,E,2)-i.particleFlight*g*g;return r.x=l+Math.cos(Y)*p,r.y=c+Math.sin(Y)*p,r.a=L,r}let b=(e.sideways?n.h:n.w)/2,x=(e.sideways?n.w:n.h)/2,z=(pt(t.index,E,1)*2-1)*(b+24),F=i.particleGap+i.particleFlight,M=F+Math.max(i.particleReach-F,0)*pt(t.index,E,2),R=Math.min(n.w,n.h)/2,P=x+M,B=Math.min(Math.max(z,-b+R),b-R),U=e.sideways?l+P:l+z,_=e.sideways?c+z:c-P,I=(e.sideways?l+x:l+B)-U,N=(e.sideways?c+B:c-x)-_,W=Math.max(Math.hypot(I,N),1),j=i.particleFlight*g*g;return r.x=U+I/W*j,r.y=_+N/W*j,r.a=L,r}let h=(1-$(t.life*.55,t.life,e.flying))*o,u=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){let m=Math.min(n.w,n.h)/2,E=m+((e.radius-m)*t.pace+t.drift*e.flying)*s,g=Math.cos(t.heading),A=Math.sin(t.heading);return r.x=e.ox+g*E-A*u,r.y=e.oy+A*E+g*u,r.a=h,r}let f=Math.min(n.w,n.h)/2,d=1+Oe*e.moved*t.pace*s,v=t.column*(e.sideways?n.h:n.w)/2*d+u,y=(f+(e.radius-f)*t.pace*s)*(1-Ie*t.column*t.column)+t.drift*e.flying*s,k=Math.cos(e.tilt),S=Math.sin(e.tilt);return r.x=e.ox+k*v+S*y,r.y=e.oy+S*v-k*y,r.a=h,r}function kt(t){let e=l=>{let c=l/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)},[n,i,r]=[e(t[0]),e(t[1]),e(t[2])],a=Math.cbrt(.4122214708*n+.5363325363*i+.0514459929*r),o=Math.cbrt(.2119034982*n+.6806995451*i+.1073969566*r),s=Math.cbrt(.0883024619*n+.2817188376*i+.6299787005*r);return[.2104542553*a+.793617785*o-.0040720468*s,1.9779984951*a-2.428592205*o+.4505937099*s,.0259040371*a+.7827717662*o-.808675766*s]}var Tt=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Ue=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,_e=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Ne=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[${nt}];
out vec4 outColor;

const float coverZone = ${le.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${nt}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }

  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    if (uSame == 0 && uContent == 1) own = max(own, 1.0 - smoothstep(0.9, 1.0, cover));
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow((d - 30.0) / 50.0, 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow((d + 84.0) / 72.0, 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow((d + 8.0) / 26.0, 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,We=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,qe=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  outColor = vec4(vec3(1.0) * a * cov, a * cov);
}`;function Vt(t,e,n){let i=t.createShader(e);if(t.shaderSource(i,n),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(i)}`);return i}function mt(t,e,n){let i=t.createProgram();if(t.attachShader(i,Vt(t,t.VERTEX_SHADER,e)),t.attachShader(i,Vt(t,t.FRAGMENT_SHADER,n)),t.bindAttribLocation(i,0,"aPos"),t.bindAttribLocation(i,0,"aDot"),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(i)||"link");let r=new Map;return{p:i,loc:a=>(r.has(a)||r.set(a,t.getUniformLocation(i,a)),r.get(a))}}var He=["uC0","uC1","uC2","uR0","uR1","uR2"],K=7;function jt(t){return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var Xt=class{constructor(t,e={}){this.canvas=t,this.screens={content:null,revealed:null},this.blank=null,this.sizePt={w:1,h:1},this.farBlur=-1,this.field=new Float32Array(19),this.dotsSize=0,this.pal=new Float32Array(27),this.palKey=null,this.ahead=new Float32Array(3),this.behind=new Float32Array(3),this.scratches=new Map,this.alpha=!!e.alpha;let n=t.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!n,this.gl=n,!n){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=mt(n,Tt,Ne),this.blur=mt(n,Tt,Ue),this.copy=mt(n,Tt,_e),this.dot=mt(n,We,qe),this.quad=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW),this.dots=n.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(t){return!!this.screens[t]}texture(t,e,n,i=!1){let r=this.gl,a=r.createTexture();return r.bindTexture(r.TEXTURE_2D,a),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n?r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,n):r.texImage2D(r.TEXTURE_2D,0,r.RGBA,t,e,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,i?r.LINEAR_MIPMAP_LINEAR:r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),i&&r.generateMipmap(r.TEXTURE_2D),a}target(t,e){let n=this.gl,i=this.texture(t,e),r=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),{tex:i,fb:r,w:t,h:e}}drop(t){t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb))}quadDraw(t){let e=this.gl;e.useProgram(t.p),e.bindBuffer(e.ARRAY_BUFFER,this.quad),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.drawArrays(e.TRIANGLE_STRIP,0,4)}blurred(t,e,n,i,r){let a=this.gl,o=e/this.sizePt.w,s=i*o,l=Math.max(1,Math.round(s/5)),c=Math.max(1,Math.round(e/l)),h=Math.max(1,Math.round(n/l)),u=r;(!u||u.w!==c||u.h!==h)&&(this.drop(u),u=this.target(c,h));let f=this.scratch(c,h);a.viewport(0,0,c,h),a.bindFramebuffer(a.FRAMEBUFFER,u.fb),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,t),a.useProgram(this.copy.p),a.uniform1i(this.copy.loc("uTex"),0),a.uniform1f(this.copy.loc("uLod"),Math.log2(l)),this.quadDraw(this.copy);let d=s/l;return a.useProgram(this.blur.p),a.uniform1i(this.blur.loc("uTex"),0),a.uniform1f(this.blur.loc("uSigma"),Math.max(d,.01)),a.bindFramebuffer(a.FRAMEBUFFER,f.fb),a.bindTexture(a.TEXTURE_2D,u.tex),a.uniform2f(this.blur.loc("uStep"),1/c,0),this.quadDraw(this.blur),a.bindFramebuffer(a.FRAMEBUFFER,u.fb),a.bindTexture(a.TEXTURE_2D,f.tex),a.uniform2f(this.blur.loc("uStep"),0,1/h),this.quadDraw(this.blur),a.bindFramebuffer(a.FRAMEBUFFER,null),u}scratch(t,e){let n=`${t}x${e}`,i=this.scratches.get(n);return i||(i=this.target(t,e),this.scratches.set(n,i)),i}setScreen(t,e,n,i,r="content"){if(!this.ok)return;let a=this.gl,{w:o,h:s}=jt(t);this.sizePt.w=e,this.sizePt.h=n;let l=this.screens[r];l&&(l.w!==o||l.h!==s)&&(this.dropScreen(l),l=null),l?(a.bindTexture(a.TEXTURE_2D,l.sharp),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t),a.generateMipmap(a.TEXTURE_2D)):l={sharp:this.texture(o,s,t,!0),near:null,far:null,w:o,h:s},l.near=this.blurred(l.sharp,l.w,l.h,K,l.near),l.far=this.blurred(l.sharp,l.w,l.h,Math.max(i,K),l.far),this.screens[r]=l,this.farBlur=i}setSize(t,e){this.sizePt.w=Math.max(t,1),this.sizePt.h=Math.max(e,1)}clearScreen(t){this.ok&&(this.dropScreen(this.screens[t]),this.screens[t]=null)}dropScreen(t){t&&(this.gl.deleteTexture(t.sharp),this.drop(t.near),this.drop(t.far))}patchScreen(t,e,n,i){if(!this.ok)return;let r=this.screens[t];if(!r)return;let{w:a,h:o}=jt(e);if(n<0||i<0||n+a>r.w||i+o>r.h)return;let s=this.gl;s.bindTexture(s.TEXTURE_2D,r.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texSubImage2D(s.TEXTURE_2D,0,n,i,s.RGBA,s.UNSIGNED_BYTE,e),s.generateMipmap(s.TEXTURE_2D)}reblur(t){if(!this.ok)return;let e=this.screens[t];e&&(e.near=this.blurred(e.sharp,e.w,e.h,K,e.near),e.far=this.blurred(e.sharp,e.w,e.h,Math.max(this.farBlur,K),e.far))}setBlur(t){if(!(!this.ok||t===this.farBlur)){this.farBlur=t;for(let e of[this.screens.content,this.screens.revealed])e&&(e.far=this.blurred(e.sharp,e.w,e.h,Math.max(t,K),e.far))}}clear(){if(!this.ok)return;let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let t=this.gl;this.blank=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.blank),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}return this.blank}render(t,e,n,i,r={}){if(!this.ok)return;let a=this.screens.content;if(!a&&!this.alpha)return;if(!t&&this.alpha){this.clear();return}let o=r.same?a:this.screens.revealed??a,s=this.gl,l=this.canvas.width,c=this.canvas.height;s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,l,c),s.disable(s.BLEND);let h=this.main;s.useProgram(h.p);let u=a?null:this.blankTexture();for(let m=0;m<6;m++){let E=m<3?a:o,g=E?m%3===0?E.sharp:m%3===1?E.near.tex:E.far.tex:u;s.activeTexture(s.TEXTURE0+m),s.bindTexture(s.TEXTURE_2D,g),s.uniform1i(h.loc(He[m]),m)}if(s.uniform2f(h.loc("uSize"),this.sizePt.w,this.sizePt.h),s.uniform2f(h.loc("uPx"),l,c),s.uniform1i(h.loc("uLive"),t?1:0),!t){s.uniform1i(h.loc("uRevealed"),0),this.quadDraw(h);return}let f=a?Math.min(Math.max(r.gain??1,0),1):0,d=t.energy*f,v=t.gravity*f,y=this.field;y[0]=t.ox,y[1]=t.oy,y[2]=t.spine,y[3]=t.radius,y[4]=t.squash,y[5]=t.time,y[6]=d,y[7]=t.swell,y[8]=t.width,y[9]=t.height,y[10]=v,y[11]=t.glow,y[12]=t.clearRadius,y[13]=t.rim,y[14]=t.tilt,y[15]=t.ring?1:0,y[16]=t.hold,y[17]=t.launched?1:0,y[18]=t.hairClearRadius,s.uniform1fv(h.loc("uF"),y);let k=d>0;s.uniform1i(h.loc("uContent"),t.hasCleared?0:1),s.uniform1i(h.loc("uRevealed"),t.launched?1:0),s.uniform1i(h.loc("uLens"),k||v>0?1:0),s.uniform1i(h.loc("uSame"),r.same||o===a?1:0),s.uniform1i(h.loc("uRound"),r.round?1:0),s.uniform1f(h.loc("uFloor"),Math.min(Math.max(r.floor??(this.alpha?0:1),0),1)),s.uniform1f(h.loc("uAmplitude"),e.amplitude),s.uniform1f(h.loc("uLensWidth"),e.lensWidth),s.uniform1f(h.loc("uAberration"),e.aberration),s.uniform1f(h.loc("uBlur"),k?Math.max(e.blur,K):0),s.uniform1f(h.loc("uBlurAhead"),e.blurAhead),s.uniform1f(h.loc("uBlurBehind"),e.blurBehind),s.uniform1f(h.loc("uNear"),K);let S=Math.min(e.palette.colors.length,9);if(this.palKey!==e.palette){this.palKey=e.palette;for(let m=0;m<S;m++)this.pal.set(kt(e.palette.colors[m]),m*3);this.ahead.set(kt(e.palette.ahead)),this.behind.set(kt(e.palette.behind))}if(s.uniform3fv(h.loc("uPal"),this.pal),s.uniform1i(h.loc("uPalCount"),Math.max(S,1)),s.uniform3fv(h.loc("uAhead"),this.ahead),s.uniform3fv(h.loc("uBehind"),this.behind),s.uniform1f(h.loc("uLead"),e.lead),s.uniform1f(h.loc("uTail"),e.tail),s.uniform1f(h.loc("uStrength"),e.strength),s.uniform1f(h.loc("uRimWidth"),e.rimWidth),s.uniform1f(h.loc("uRimSoftness"),e.rimSoftness),s.uniform1f(h.loc("uCorner"),e.cornerRadius),s.uniform1f(h.loc("uUneven"),e.rimUnevenness),s.uniform1f(h.loc("uPulse"),e.rimPulse),s.uniform1f(h.loc("uHairW"),e.hairlineWidth),s.uniform1f(h.loc("uHairO"),e.hairlineOpacity),s.uniform1f(h.loc("uHairWhite"),e.hairlineWhite),s.uniform3fv(h.loc("uLumps"),n),this.quadDraw(h),i&&i.count>0){let m=this.dot;s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.useProgram(m.p),s.uniform2f(m.loc("uSize"),this.sizePt.w,this.sizePt.h);let E=l/this.sizePt.w;s.uniform1f(m.loc("uScale"),E),s.uniform1f(m.loc("uPoint"),Math.ceil((e.particleSize+1)*E)+2),s.bindBuffer(s.ARRAY_BUFFER,this.dots),this.dotsSize<i.data.length&&(s.bufferData(s.ARRAY_BUFFER,i.data.byteLength,s.DYNAMIC_DRAW),this.dotsSize=i.data.length),s.bufferSubData(s.ARRAY_BUFFER,0,i.data,0,i.count*3),s.enableVertexAttribArray(0),s.vertexAttribPointer(0,3,s.FLOAT,!1,0,0),s.drawArrays(s.POINTS,0,i.count),s.disable(s.BLEND)}}prime(t,e,n,i,r={}){if(!this.ok)return;let a=this.gl;a.enable(a.SCISSOR_TEST),a.scissor(0,0,1,1),this.render(t,e,n,i,r),a.disable(a.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let t=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&t.deleteTexture(this.blank),this.blank=null;for(let e of this.scratches.values())this.drop(e);this.scratches.clear();for(let e of[this.main,this.blur,this.copy,this.dot])t.deleteProgram(e.p);t.deleteBuffer(this.quad),t.deleteBuffer(this.dots)}},ht="http://www.w3.org/1999/xhtml",it="http://www.w3.org/2000/svg",Ge=new RegExp("^(?:"+["animation","transition","view-timeline","scroll-timeline","timeline-scope","view-transition","scroll-behavior","scroll-snap","scroll-margin","scroll-padding","scroll-marker","scroll-target","overscroll-behavior","anchor-","position-anchor","position-area","position-try","position-visibility","cursor$","pointer-events$","user-select$","-webkit-user-","-moz-user-","touch-action$","will-change$","resize$","caret-","interactivity$","app-region$","-webkit-app-region$","-webkit-tap-highlight","orphans$","widows$","page","break-","speak","interpolate-size$","field-sizing$","reading-flow$","reading-order$","-moz-window","-moz-force-broken","-moz-context-properties$","-moz-orient$","-webkit-line-grid","-webkit-nbsp-mode","-webkit-cursor","-webkit-touch-callout"].join("|")+")"),Ve=/(?:^|-)(?:block|inline)(?:-|$)|^border-(?:start|end)-(?:start|end)-radius$/,je=new Set("border-collapse border-spacing caption-side color color-scheme direction empty-cells font-family font-feature-settings font-kerning font-language-override font-optical-sizing font-palette font-size font-size-adjust font-stretch font-width font-style font-synthesis-weight font-synthesis-style font-synthesis-small-caps font-synthesis-position font-variant-alternates font-variant-caps font-variant-east-asian font-variant-emoji font-variant-ligatures font-variant-numeric font-variant-position font-variation-settings font-weight forced-color-adjust hanging-punctuation hyphenate-character hyphenate-limit-chars hyphens image-orientation image-rendering letter-spacing line-break line-height line-height-step list-style-image list-style-position list-style-type math-depth math-shift math-style overflow-wrap paint-order print-color-adjust quotes ruby-align ruby-position tab-size text-align text-align-last text-anchor text-autospace text-combine-upright text-decoration-skip-ink text-emphasis-color text-emphasis-position text-emphasis-style text-indent text-justify text-orientation text-rendering text-shadow text-size-adjust text-spacing-trim text-transform text-underline-offset text-underline-position text-wrap-mode text-wrap-style text-wrap white-space-collapse white-space visibility word-break word-spacing writing-mode fill fill-opacity fill-rule stroke stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width clip-rule color-interpolation color-interpolation-filters color-rendering shape-rendering marker-start marker-mid marker-end -webkit-font-smoothing -moz-osx-font-smoothing -webkit-text-fill-color -webkit-text-stroke-color -webkit-text-stroke-width -webkit-text-security -webkit-locale -webkit-rtl-ordering -webkit-text-orientation -webkit-writing-mode -webkit-line-break -webkit-border-horizontal-spacing -webkit-border-vertical-spacing -webkit-print-color-adjust -webkit-text-decorations-in-effect -webkit-text-size-adjust -webkit-hyphenate-character -webkit-text-emphasis-color -webkit-text-emphasis-position -webkit-text-emphasis-style -webkit-text-combine -webkit-ruby-position -webkit-text-zoom -webkit-box-direction -webkit-user-modify -moz-text-size-adjust -moz-tab-size -moz-box-direction -webkit-hyphens -webkit-text-underline-position -webkit-font-kerning -webkit-font-feature-settings".split(" ")),Xe=new Set(["border-top-color","border-right-color","border-bottom-color","border-left-color","outline-color","text-decoration-color","column-rule-color","-webkit-text-decoration-color"]),Ye=new Set(["script","style","noscript","template","link","meta","title","head","base","source","track","param","datalist"]),Ke=new Set(["area","br","col","embed","hr","img","input","wbr"]),Je=/^[A-Za-z_][\w.-]*$/,Ze=/^(?:(?:xlink|xml):)?[A-Za-z_][\w.-]*$/,Yt={"*":["dir","lang"],input:["type","placeholder","disabled","min","max","step","size","multiple","readonly"],textarea:["placeholder","rows","cols","disabled","readonly"],select:["multiple","size","disabled"],button:["disabled","type"],option:["disabled","label"],optgroup:["disabled","label"],progress:["value","max"],meter:["value","min","max","low","high","optimum"],td:["colspan","rowspan"],th:["colspan","rowspan"],col:["span"],colgroup:["span"],ol:["start","reversed","type"],li:["value"],details:["open"],dialog:["open"]},G=null,vt=0,V=[],X=[],It=[],Bt=0,wt=0,ce=-1,he=-1,de=-1,ct=-1,zt=[],ue=[],$t={inh:[],non:[]},xt=new Map;function Qe(){vt++}function tn(){vt=Math.max(0,vt-1),vt===0&&G&&(G.host.remove(),G=null,xt.clear())}function en(t){if(G&&G.host.isConnected&&G.doc===t)return!0;if(!t)return!1;G?.host.remove(),G=null,xt.clear();let e=t.createElement("div");e.setAttribute("aria-hidden","true"),e.setAttribute("data-dw-skip",""),e.style.cssText="position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none;";let n=e.attachShadow({mode:"open"}),i=t.createElement("div");i.style.cssText="all:initial;display:none;";let r=t.createElementNS(it,"svg");i.appendChild(r),n.appendChild(i),(t.body??t.documentElement).appendChild(e);let a=t.defaultView;if(!a)return e.remove(),!1;if(G={host:e,doc:t,win:a,hidden:i,svg:r},!V.length){let o=t.createElement("div");i.appendChild(o);let s=a.getComputedStyle(o),l=[],c=[];for(let d=0;d<s.length;d++){let v=s[d];v.startsWith("--")||Ge.test(v)||Ve.test(v)||(je.has(v)?l:c).push(v)}o.remove(),V=l,X=c,It=c.map(d=>Xe.has(d)),Bt=l.indexOf("color"),wt=l.indexOf("font-family"),ce=c.indexOf("transform"),he=c.indexOf("transform-origin"),de=c.indexOf("perspective-origin"),ct=c.indexOf("appearance"),ct<0&&(ct=c.indexOf("-webkit-appearance"));let h=/^border-(?:top|right|bottom|left)-(?:width|style|color)$/,u=/^background-(?:color|image)$/,f=/^padding-(?:top|right|bottom|left)$/;ue=c.map(d=>h.test(d)||u.test(d)||f.test(d)),zt=c.map((d,v)=>h.test(d)||u.test(d)?v:-1).filter(d=>d>=0)}return $t=fe("div",ht,""),!0}function fe(t,e,n){let i=e===it,r=i?"svg:"+t:n?t+":"+n:t,a=xt.get(r);if(a)return a;let o=G,s;try{s=i?o.doc.createElementNS(it,t):o.doc.createElement(t)}catch{s=o.doc.createElement("span")}n&&s.setAttribute("type",n),(i&&t!=="svg"?o.svg:o.hidden).appendChild(s);let l=o.win.getComputedStyle(s),c={inh:V.map(h=>l.getPropertyValue(h)),non:X.map(h=>l.getPropertyValue(h))};return s.remove(),xt.set(r,c),c}var Q=new Map,Mt=new Map,nn=400;function rn(t,e){if(Q.size>=nn){let n=Q.keys().next().value;n!==void 0&&Q.delete(n)}Q.set(t,e)}function pe(t){return new Promise(e=>{let n=new FileReader;n.onload=()=>e(typeof n.result=="string"?n.result:null),n.onerror=()=>e(null),n.readAsDataURL(t)})}async function sn(t){try{let e=new AbortController,n=setTimeout(()=>e.abort(),4e3),i=await fetch(t,{signal:e.signal});return clearTimeout(n),i.ok?await i.text():null}catch{return null}}async function st(t){try{let e=new AbortController,n=setTimeout(()=>e.abort(),4e3),i=await fetch(t,{signal:e.signal});return clearTimeout(n),i.ok?await pe(await i.blob()):null}catch{return null}}async function an(t,e,n,i,r){try{let a=r.createElement("canvas");a.width=n,a.height=i;let o=a.getContext("2d");if(!o)return st(e);o.imageSmoothingQuality="high",o.drawImage(t,0,0,n,i);let s=await new Promise(l=>a.toBlob(l,"image/webp",.96));if(s)return await pe(s)}catch{}return st(e)}function me(t,e){let n=Mt.get(t);return n||(n=e().catch(()=>null).then(i=>{rn(t,i),Mt.delete(t)}),Mt.set(t,n)),n}var Kt=[],Dt="",Jt=new Map,ge=t=>t.trim().replace(/^(["'])(.*)\1$/,"$2"),Ut=t=>ge(t).toLowerCase(),on=t=>t.trim().toLowerCase().replace(/\bnormal\b/g,"400").replace(/\bbold\b/g,"700")||"400",ln=t=>t.toLowerCase().split(",").map(e=>e.trim().replace(/^u\+/,"").split("-").map(n=>n.replace(/^0+(?=.)/,"")).join("-")).filter(Boolean).join(",")||"0-10ffff",ve=(t,e,n,i)=>`${Ut(t)}|${e.trim().toLowerCase()||"normal"}|${on(n)}|${ln(i)}`;function cn(t){let e={},n=0,i="",r=0,a=o=>{let s=t.slice(r,o),l=s.indexOf(":");l>0&&(e[s.slice(0,l).trim().toLowerCase()]=s.slice(l+1).trim())};for(let o=0;o<t.length;o++){let s=t[o];i?s==="\\"?o++:s===i&&(i=""):s==='"'||s==="'"?i=s:s==="("?n++:s===")"?n=Math.max(0,n-1):s===";"&&n===0&&(a(o),r=o+1)}return a(t.length),e}var hn=["font-style","font-weight","font-stretch","font-width","unicode-range","font-feature-settings","font-variation-settings","ascent-override","descent-override","line-gap-override","size-adjust"];function Zt(t,e,n){let i=/@font-face\s*\{([^}]*)\}/gi,r;for(;r=i.exec(t);){let a=cn(r[1]),o=a["font-family"],s=a.src;if(!o||!s)continue;let l=`font-family:"${ge(o).replace(/["\\]/g,"\\$&")}";`;for(let c of hn)a[c]&&(l+=`${c}:${a[c]};`);n.push({family:Ut(o),key:ve(o,a["font-style"]??"",a["font-weight"]??"",a["unicode-range"]??""),descriptors:l,src:s,base:e})}}async function dn(t,e){let n=[...Array.from(t.styleSheets)];t.adoptedStyleSheets&&n.push(...t.adoptedStyleSheets),e&&e!==t&&(e.styleSheets&&n.push(...Array.from(e.styleSheets)),e.adoptedStyleSheets&&n.push(...e.adoptedStyleSheets));let i=n.length+"|"+n.map(s=>s.href??s.ownerNode?.textContent?.length??0).join(",");if(i===Dt)return Kt;let r=[],a=[],o=(s,l)=>{let c=s.href??t.baseURI,h;try{h=s.cssRules}catch{if(s.href){let f=s.href,d=Jt.get(f);d||Jt.set(f,d=sn(f)),a.push(d.then(v=>{v&&Zt(v,f,r)}))}return}let u=f=>{for(let d=0;d<f.length;d++){let v=f[d];if(v.constructor.name==="CSSFontFaceRule"||v.cssText.startsWith("@font-face"))Zt(v.cssText,c,r);else if(v.styleSheet&&l<4)o(v.styleSheet,l+1);else if(v.cssRules&&!v.cssText.startsWith("@keyframes"))try{u(v.cssRules)}catch{}}};u(h)};for(let s of n)o(s,0);return await Promise.all(a),Kt=r,Dt=i,r}function un(t,e){let n=/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)(?:\s*format\(\s*["']?([\w-]+)["']?\s*\))?/g,i=null,r;for(;r=n.exec(t);){let a=r[1]??r[2]??r[3]??"",o=a;if(!a.startsWith("data:"))try{o=new URL(a,e).href}catch{continue}let s=(r[4]??"").toLowerCase();if(s==="woff2"||/\.woff2(?:[?#]|$)/i.test(o))return{url:o,format:"woff2"};i??(i={url:o,format:s})}return i}async function fn(t,e,n){if(!t.size||!e.fonts)return"";let i=await dn(e,n);if(!i.length)return"";let r=new Set;e.fonts.forEach(c=>{c.status==="loaded"&&r.add(ve(c.family,c.style,c.weight,c.unicodeRange))});let a=i.filter(c=>t.has(c.family)&&(r.has(c.key)||!/url\(/i.test(c.src))),o=[],s=a.map(c=>{if(!/url\(/i.test(c.src))return{f:c,source:null};let h=un(c.src,c.base);return h&&!h.url.startsWith("data:")&&Q.get("u:"+h.url)===void 0&&o.push(me("u:"+h.url,()=>st(h.url))),{f:c,source:h}});o.length&&await Promise.all(o);let l="";for(let{f:c,source:h}of s){if(!h){l+=`@font-face{${c.descriptors}src:${c.src};}`;continue}let u=h.url.startsWith("data:")?h.url:Q.get("u:"+h.url);u&&(l+=`@font-face{${c.descriptors}src:url("${u}")${h.format?` format("${h.format}")`:""};}`)}return l}var we=/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g,Ot=t=>/[&<>\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/.test(t)?t.replace(we,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"):t,J=t=>/[&<"\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/.test(t)?t.replace(we,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"):t;function yt(t,e,n){let i=Q.get(e);return i!==void 0?i:(t.missing.has(e)||t.missing.set(e,n),null)}var pn=/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)/g;function be(t,e){return t.replace(pn,(n,i,r,a)=>{let o=i??r??a??"";if(!o||o.startsWith("data:")||o.startsWith("#"))return n;let s;try{s=new URL(o,e.doc.baseURI).href}catch{return n}let l=s.indexOf("#");if(l>=0&&s.slice(0,l)===e.win.location.href.split("#")[0])return`url("${s.slice(l)}")`;let c=yt(e,"u:"+s,()=>st(s));return c?`url("${c}")`:"none"})}function mn(t,e){for(let n of t.split(","))e.families.add(Ut(n))}function gn(t,e){let n=t.currentSrc||t.src;if(!n)return null;if(n.startsWith("data:"))return n;if(!t.complete||!t.naturalWidth)return null;let i=t.naturalWidth,r=t.naturalHeight,a=Math.max(t.clientWidth,1)*e.o.scale,o=Math.max(t.clientHeight,1)*e.o.scale,s=Math.min(1,Math.max(a/i,o/r));if(s>.62||i*r<4e5||/\.svg(?:[?#]|$)/i.test(n))return yt(e,"u:"+n,()=>st(n));let l=Math.max(1,Math.ceil(i*s/16)*16),c=Math.max(1,Math.round(l*r/i));return yt(e,`i:${n}|${l}`,()=>an(t,n,l,c,e.doc))}function vn(t,e){try{if(t.tagName==="CANVAS")return t.width&&t.height?t.toDataURL():null;if(!t.videoWidth||t.readyState<2)return null;let n=e.createElement("canvas");return n.width=t.videoWidth,n.height=t.videoHeight,n.getContext("2d").drawImage(t,0,0),n.toDataURL("image/jpeg",.92)}catch{return null}}function wn(t){if(!t)return"";let e="";for(let n in t)e+=`${n}:${t[n]};`;return e}function Qt(t,e,n,i){let r=i.win.getComputedStyle(t,e),a=r.getPropertyValue("content");if(!a||a==="none"||a==="normal"||a==="-moz-alt-content"||r.getPropertyValue("display")==="none")return"";let o="",s="";for(let h=0;h<V.length;h++){let u=r.getPropertyValue(V[h]);h===Bt&&(s=u),u!==n[h]&&(o+=`${V[h]}:${u};`)}let l=$t.non;for(let h=0;h<X.length;h++){let u=r.getPropertyValue(X[h]);u!==l[h]&&!(It[h]&&u===s)&&(u.indexOf("url(")>=0&&(u=be(u,i)),o+=`${X[h]}:${u};`)}let c="dw"+i.classes++;return i.rules.push(`.${c}${e}{${o}}`),c}function xe(t,e,n,i,r){if(t!==r.root&&r.o.skip?.(t))return;let a=t.namespaceURI,o=a===it;if(!o&&a!==ht)return;let s=t.localName;if(!o&&Ye.has(s)||!Je.test(s))return;let l=r.win.getComputedStyle(t);if(l.getPropertyValue("display")==="none")return;r.nodes++;let c="",h=null,u=!1;if(!o)if(s==="img"){let b=gn(t,r);b&&(c+=` src="${J(b)}"`)}else if(s==="canvas"||s==="video"){let b=vn(t,r.doc);s="img",b&&(c+=` src="${J(b)}"`)}else s==="iframe"||s==="object"||s==="embed"||s==="audio"?(s="div",u=!0):s==="textarea"?h=t.value:s==="input"?(t.type!=="file"&&(c+=` value="${J(t.value)}"`),t.checked&&(c+=' checked=""')):s==="option"&&t.selected&&(c+=' selected=""');let f=!o&&(s==="input"||s==="button")?(t.getAttribute("type")??"").toLowerCase():"",d=fe(s,a,f),v=o?d:$t,y=new Array(V.length),k="";for(let b=0;b<V.length;b++){let x=l.getPropertyValue(V[b]);y[b]=x,(e===null||d.inh[b]!==v.inh[b]||x!==e[b])&&(k+=`${V[b]}:${x};`)}let S=y[Bt];(e===null||y[wt]!==e[wt])&&mn(y[wt],r);let m=!i&&l.getPropertyValue("transform")==="none"&&(l.getPropertyValue("translate")||"none")==="none"&&(l.getPropertyValue("rotate")||"none")==="none"&&(l.getPropertyValue("scale")||"none")==="none"&&(l.getPropertyValue("offset-path")||"none")==="none",E=!1;if(!o&&ct>=0&&d.non[ct]!=="none")for(let b=0;b<zt.length;b++){let x=zt[b];if(l.getPropertyValue(X[x])!==d.non[x]){E=!0;break}}for(let b=0;b<X.length;b++){let x=l.getPropertyValue(X[b]),z=v.non[b],F=d.non[b]===z&&!(E&&ue[b]);if(b===ce&&i)x=x==="none"?i:`${i} ${x}`;else if(F&&(x===z||It[b]&&x===S||b===he&&m||b===de&&l.getPropertyValue("perspective")==="none"))continue;x.indexOf("url(")>=0&&(x=be(x,r)),k+=`${X[b]}:${x};`}k+=wn(r.o.force?.(t));let g=Qt(t,"::before",y,r),A=Qt(t,"::after",y,r);if(o)for(let b=0;b<t.attributes.length;b++){let{name:x,value:z}=t.attributes[b];if(x==="style"||x==="class"||x==="xmlns"||x.startsWith("on")||x.startsWith("xmlns:")||!Ze.test(x))continue;let F=z;if((x==="href"||x==="xlink:href")&&F&&!F.startsWith("#")&&!F.startsWith("data:")){let M;try{M=new URL(F,r.doc.baseURI).href}catch{continue}let R=yt(r,"u:"+M,()=>st(M));if(!R)continue;F=R}c+=` ${x}="${J(F)}"`}else{for(let x of Yt["*"]){let z=t.getAttribute(x);z!==null&&(c+=` ${x}="${J(z)}"`)}let b=Yt[s];if(b)for(let x of b){let z=t.getAttribute(x);z!==null&&(c+=` ${x}="${J(z)}"`)}}let T=g&&A?`${g} ${A}`:g||A,L=`<${s}${a!==n?` xmlns="${a}"`:""}${T?` class="${T}"`:""} style="${J(k)}"${c}`;if(!o&&Ke.has(s)){r.out.push(L+"/>");return}if(r.out.push(L+">"),h!==null)r.out.push(Ot(h));else if(!u){let b=t.scrollLeft,x=t.scrollTop,z=b||x?`translate(${-b}px,${-x}px)`:"",F=t.shadowRoot?t.shadowRoot.childNodes:t.childNodes;if(!o&&s==="slot"){let M=t.assignedNodes({flatten:!0});M.length&&(F=M)}for(let M=0;M<F.length;M++){let R=F[M];R.nodeType===1?xe(R,y,a,z,r):R.nodeType===3&&r.out.push(Ot(R.data))}}r.out.push(`</${s}>`)}function te(t,e,n,i){let r={o:e,root:t,doc:n,win:i,out:[],rules:[],classes:0,nodes:0,missing:new Map,families:new Set};return xe(t,null,ht,"",r),r}var bn={"%":"%25","#":"%23","\n":"%0A","\r":"%0D","	":"%09"};function xn(t){return new Promise((e,n)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>n(new Error("distortion-waves: the snapshot would not load")),i.src="data:image/svg+xml;charset=utf-8,"+t.replace(/[%#\n\r\t]/g,r=>bn[r])})}function ee(t){return!t||t==="transparent"||/(?:,|\/)\s*0(?:\.0+)?%?\s*\)$/.test(t)}function yn(t){let e=t.ownerDocument?.defaultView??window,n=t.parentElement;for(;n;){let r=e.getComputedStyle(n).backgroundColor;if(!ee(r))return r;n=n.parentElement}let i=e.getComputedStyle(t).backgroundColor;return ee(i)?"#fff":i}var Rn=typeof navigator<"u"&&/AppleWebKit/.test(navigator.userAgent)&&!/Chrome|Chromium|Edg\//.test(navigator.userAgent),En=typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports("zoom","2")&&!(typeof navigator<"u"&&/Firefox\//.test(navigator.userAgent));async function Sn(t,e){let n=t.ownerDocument,i=n.defaultView;if(!en(n))throw new Error("distortion-waves: no document to read styles in");let r=performance.now(),a=te(t,e,n,i),o=performance.now()-r;if(a.missing.size){await Promise.all(Array.from(a.missing,([g,A])=>me(g,A)));let E=performance.now();a=te(t,e,n,i),o+=performance.now()-E}let s=await fn(a.families,n,t.getRootNode()),l=performance.now(),c=+e.width.toFixed(3),h=+e.height.toFixed(3),u=Math.max(1,Math.round(e.width*e.scale)),f=Math.max(1,Math.round(e.height*e.scale)),d=s.length>0||a.out.some(E=>E.indexOf("data:")>=0),v=`<style>${Ot(s+a.rules.join(""))}</style>`+a.out.join(""),y=En&&e.scale!==1?`<svg xmlns="${it}" xmlns:xlink="http://www.w3.org/1999/xlink" width="${u}" height="${f}" viewBox="0 0 ${u} ${f}"><foreignObject x="0" y="0" width="${u}" height="${f}"><div xmlns="${ht}" style="position:relative;width:${u}px;height:${f}px;overflow:hidden;"><div style="position:relative;width:${c}px;height:${h}px;overflow:hidden;zoom:${+e.scale.toFixed(4)};">${v}</div></div></foreignObject></svg>`:`<svg xmlns="${it}" xmlns:xlink="http://www.w3.org/1999/xlink" width="${c}" height="${h}" viewBox="0 0 ${c} ${h}"><foreignObject x="0" y="0" width="${c}" height="${h}"><div xmlns="${ht}" style="position:relative;width:${c}px;height:${h}px;overflow:hidden;">${v}</div></foreignObject></svg>`,k=await xn(y);try{await k.decode()}catch{}Rn&&d&&await new Promise(E=>setTimeout(E,60));let S=e.into??n.createElement("canvas");(S.width!==u||S.height!==f)&&(S.width=u,S.height=f);let m=S.getContext("2d",{alpha:!1});if(!m)throw new Error("distortion-waves: no 2D canvas");return m.setTransform(1,0,0,1,0,0),m.fillStyle="#fff",m.fillRect(0,0,u,f),m.fillStyle=e.background,m.fillRect(0,0,u,f),m.drawImage(k,0,0,u,f),{canvas:S,walk:o,raster:performance.now()-l,nodes:a.nodes,size:y.length}}function An(){Dt=""}var kn=393*852,Tn=Rt(.22,1,.36,1),ne=t=>t,Mn=.12,Cn=150,Fn=300,Ln=9e6,Pn=3e4,zn=2e3,Dn="button, a[href], [role=button], input, select, textarea, summary, label, [data-wave-source]",re=(t,e,n)=>Math.min(Math.max(t,e),n),gt=t=>parseFloat(t)||0,ie=new Map;function On(t,e){if(!t)return e;if(typeof t!="string")return t;if(t in bt)return bt[t];if(!/^#?[0-9a-f]{6}$/i.test(t))return e;let n=t.replace("#","").toLowerCase(),i=ie.get(n);return i||(i=Ae(ke(n)),ie.set(n,i)),i}function In(t,e){if(t===e)return!0;if(!t||!e)return!1;let n=Object.keys(t);if(n.length!==Object.keys(e).length)return!1;for(let i of n)if(t[i]!==e[i])return!1;return!0}var Bn=["content"],$n=["content","revealed"],Ct=()=>({canvas:null,ready:!1,stale:!0,busy:!1,dirty:0,cost:0,last:0,began:0,broken:!1,nodes:0,size:0,walk:0,raster:0,count:0});function Ft(t,e,n){t.style.opacity=e>=1?"":String(Math.max(e,0)),t.style.pointerEvents=n?"":"none",t.toggleAttribute("inert",!n),n?t.removeAttribute("aria-hidden"):t.setAttribute("aria-hidden","true")}var Un=class{constructor(t,e,n=null,i=null){Qe();let r=t.ownerDocument,a=r.defaultView;this.env={doc:r,win:a,raf:i?.requestAnimationFrame??(o=>a.requestAnimationFrame(o)),caf:i?.cancelAnimationFrame??(o=>a.cancelAnimationFrame(o)),setTimeout:i?.setTimeout??((o,s)=>a.setTimeout(o,s)),clearTimeout:i?.clearTimeout??(o=>a.clearTimeout(o)),ResizeObserver:i?.ResizeObserver??a.ResizeObserver,matchMedia:i?.matchMedia??(o=>a.matchMedia(o)),reduced:i?.reduced??null},this.opts={},this.first=!0,this.destroyed=!1,this.canvas=null,this.renderer=null,this.failed=!1,this.positioned=!1,this.geom=null,this.geomDirty=!0,this.epoch=0,this.style=Wt("vertical"),this.styleDirty=!0,this.total=lt(this.style),this.particles=[],this.particlesKey="",this.dots={data:new Float32Array(0),count:0},this.front=Pt(),this.probe=Pt(),this.spot={x:0,y:0,a:0},this.frame={floor:0,gain:0,round:!0,same:!0},this.patch=null,this.primed=!1,this.slots={content:Ct(),revealed:Ct()},this.waiting={content:!1,revealed:!1},this.p=0,this.run=null,this.runAt=0,this.raf=0,this.scrubbing=!1,this.fading=!1,this.mode=null,this.lensAt=null,this.lastProp=void 0,this.shown=NaN,this.srcEl=null,this.srcCss={x:0,y:0,w:1,h:1},this.focusCss=null,this.src={x:0,y:0,w:1,h:1},this.focus=null,this.held=!1,this.playOpts=null,this.launchAt=0,this.clearAt=1,this.press=null,this.pointerInside=!1,this.focusInside=!1,this.refreshTimer=0,this.releaseTimer=0,this.idleTimer=0,this.fadeTimer=0,this.abort=new AbortController,this.lastGain=0,this.lastFloor=0,this.lastDraw=0,this.tick=o=>{this.raf=0;let s=this.run;if(!s){this.scrubbing&&this.paint(o);return}s.t0<0&&(s.t0=o);let l=s.dur>0?(o-s.t0)/s.dur:1;if(l>=1){this.finish();return}this.p=s.from+(s.to-s.from)*s.ease(l),this.paint(o),this.raf=this.env.raf(this.tick)},this.root=t,this.a=e,this.b=n,a.getComputedStyle(t).position==="static"&&(t.style.position="relative",this.positioned=!0),this.still=typeof this.env.matchMedia=="function"?this.env.matchMedia("(prefers-reduced-motion: reduce)"):null,this.observer=new MutationObserver(o=>this.onMutations(o)),this.observer.observe(t,{subtree:!0,childList:!0,attributes:!0,characterData:!0}),this.resizer=new this.env.ResizeObserver(()=>this.onResize()),this.resizer.observe(t),this.listen()}scheduleIdle(t){this.env.clearTimeout(this.idleTimer),this.idleTimer=this.env.setTimeout(t,24)}update(t){if(this.destroyed)return;let e=this.opts;this.opts=t;let n=this.first;this.first=!1,(n||e.type!==t.type||e.palette!==t.palette||!In(e.waveStyle,t.waveStyle))&&(this.styleDirty=!0),(n||e.scale!==t.scale||e.resolution!==t.resolution||e.cornerRadius!==t.cornerRadius)&&(this.geomDirty=!0);let i=t.revealed,r=i!==void 0&&i!==this.lastProp;if(i!==void 0&&(this.lastProp=i),t.scrub!=null){this.scrubTo(t.scrub);return}if(this.scrubbing){this.scrubbing=!1,this.go(i??this.p>=.5?1:0);return}if(n){this.p=i?1:0,this.held=!1,this.show(this.p),t.prewarm!==!1&&this.warm();return}if(r){this.go(i?1:0);return}(this.styleDirty||this.geomDirty)&&!this.run&&this.p>0&&this.p<1&&this.invalidate()}setRevealedLayer(t){t!==this.b&&(this.b=t,this.slots.revealed=Ct(),this.renderer?.clearScreen("revealed"),this.shown=NaN,!this.run&&!this.scrubbing&&this.show(this.p>=1?1:0))}play(t){this.destroyed||(this.halt(),this.scrubbing=!1,this.p=0,this.held=!1,this.show(0),this.playOpts=t??null,this.go(1))}reverse(){this.destroyed||(this.scrubbing=!1,this.go(0))}reset(){this.destroyed||(this.halt(),this.scrubbing=!1,this.p=0,this.held=!1,this.mode=null,this.renderer?.clear(),this.canvas&&(this.canvas.style.display="none"),this.show(0),this.rest())}async prepare(){this.destroyed||this.opts.capture===!1||this.motionless()||!this.ensureRenderer()||(this.flush(),await Promise.all(this.needed().map(t=>this.fresh(t)?void 0:this.capture(t))))}get debug(){let t=e=>({ready:e.ready,stale:e.stale,busy:e.busy,cost:e.cost,walk:e.walk,raster:e.raster,nodes:e.nodes,size:e.size,count:e.count});return{progress:this.p,running:!!this.run,mode:this.fading?"fade":this.mode,gain:this.lastGain,floor:this.lastFloor,draw:this.lastDraw,clearAt:this.clearAt,duration:this.total,geometry:this.geom,source:this.src,webgl:!!this.renderer&&!this.renderer.lost,content:t(this.slots.content),revealed:t(this.slots.revealed)}}destroy(){this.destroyed||(this.destroyed=!0,this.halt(),this.env.clearTimeout(this.refreshTimer),this.env.clearTimeout(this.releaseTimer),this.env.clearTimeout(this.idleTimer),this.env.clearTimeout(this.fadeTimer),this.abort.abort(),this.observer.disconnect(),this.resizer.disconnect(),this.dropRenderer(),this.positioned&&(this.root.style.position=""),tn())}measure(){this.geomDirty=!1;let t=this.root,e=t.getBoundingClientRect(),n=this.env.win.getComputedStyle(t),i=t.offsetWidth,r=i>0&&e.width>0?e.width/i:1;(!(r>0)||Math.abs(r-1)<.01)&&(r=1);let a=gt(n.borderLeftWidth),o=gt(n.borderTopWidth),s=gt(n.borderRightWidth),l=gt(n.borderBottomWidth),c=e.width/r,h=e.height/r,u=Math.max(c-a-s,1),f=Math.max(h-o-l,1),d=Math.min(c,h)/2,v=(_,I)=>{let N=_.split(" ")[0],W=parseFloat(N)||0;return Math.max(Math.min(N.endsWith("%")?W/100*c:W,d)-I,0)},y=v(n.borderTopLeftRadius,a),k=v(n.borderTopRightRadius,s),S=v(n.borderBottomRightRadius,s),m=v(n.borderBottomLeftRadius,a),E=this.opts.cornerRadius,g=E!=null&&E>=0?E:Math.max(y,k,S,m),A=E!=null&&E>=0&&y+k+S+m===0?`${E}px`:`${y}px ${k}px ${S}px ${m}px`,T=this.opts.scale??"auto",L=typeof T=="number"&&T>0?T:re(Math.sqrt(u*f/kn),.6,2.2),b=this.renderer?.maxTextureSize||4096,x=this.opts.resolution&&this.opts.resolution>0?this.opts.resolution:Math.min((this.env.win.devicePixelRatio||1)*r,2),z=Math.min(x,Math.sqrt(Ln/(u*f)),b/u,b/f),F=Math.max(1,Math.round(u*z)),M=Math.max(1,Math.round(f*z)),R=this.geom,P=!R||R.W!==F||R.H!==M||R.w!==u||R.h!==f||R.bl!==a||R.bt!==o,B=!R||R.k!==L||R.radius!==g;this.geom={w:u,h:f,bw:c,bh:h,bl:a,bt:o,anc:r,k:L,vw:u/L,vh:f/L,bs:z,W:F,H:M,radius:g,radii:A};let U=this.canvas;if(U&&((U.width!==F||U.height!==M)&&(U.width=F,U.height=M),U.style.borderRadius!==A&&(U.style.borderRadius=A)),P&&(this.epoch++,this.slots.content.stale=!0,this.slots.revealed.stale=!0),(P||B||this.styleDirty)&&(this.restyle(),this.run||this.scrubbing)){if(this.srcEl?.isConnected){let _=this.srcEl.getBoundingClientRect();_.width>0&&_.height>0&&(this.srcCss=this.local(_))}this.retime()}}local(t){let e=this.geom,n=this.root.getBoundingClientRect();return{x:(t.left-n.left)/e.anc-e.bl,y:(t.top-n.top)/e.anc-e.bt,w:t.width/e.anc,h:t.height/e.anc}}restyle(){let t=this.geom;if(!t)return;this.styleDirty=!1;let e=this.opts,n=Wt(e.type??"vertical"),i=e.waveStyle;if(i)for(let o in i){let s=i[o];o!=="palette"&&o!=="type"&&o!=="cornerRadius"&&typeof s=="number"&&isFinite(s)&&(n[o]=s)}n.palette=On(e.palette??i?.palette,n.palette),n.cornerRadius=t.radius/t.k;let r=Math.sqrt(t.k);n.hairlineWidth/=r,n.particleSize/=r,this.style=n,this.total=lt(n);let a=`${Math.round(n.particleCount)}|${n.particleSize}|${n.particleLife}`;a!==this.particlesKey&&(this.particlesKey=a,this.particles=Be(n),this.dots.data.length<this.particles.length*3&&(this.dots={data:new Float32Array(this.particles.length*3),count:0}))}aim(t){let e=this.opts,n=this.playOpts?.source??e.source;if(t===0&&this.held&&n==null)return;let i=this.geom,r=performance.now(),a=this.press&&r-this.press.t<zn?this.press:null,o=null,s=null;if(n&&typeof n.getBoundingClientRect=="function"?o=n:n&&"current"in n?o=n.current:n&&(s=n),!o&&!s){if(a?.el?.isConnected)o=a.el;else if(!a){let f=this.root.getRootNode(),d=(f&&"activeElement"in f?f.activeElement:null)||this.env.doc.activeElement;d&&d!==this.root&&this.root.contains(d)&&(o=d)}}if(o){let f=o.getBoundingClientRect();f.width>0&&f.height>0?s=this.local(f):o=null}let l=e.type??"vertical",c=a?this.local({left:a.x,top:a.y,width:0,height:0}):null,h=null,u=this.playOpts&&"focus"in this.playOpts?this.playOpts.focus:e.focus;if(u!==void 0?h=u:c&&(!o||o===a.el)&&(h={x:c.x,y:c.y}),!s){let f=i.k;if(l==="center"){let d=c??{x:i.w/2,y:i.h/2};s={x:d.x-29*f,y:d.y-29*f,w:58*f,h:58*f}}else if(l==="horizontal"){let d=Math.min(i.h*.5,240*f);s={x:-20*f,y:(i.h-d)/2,w:40*f,h:d}}else{let d=Math.min(i.w-48*f,345*f);s={x:(i.w-d)/2,y:i.h-82*f,w:d,h:58*f}}}this.srcEl=o,this.srcCss=s,this.focusCss=h}retime(){let t=this.geom,e=this.style,n=t.k,i=this.srcCss;this.src={x:i.x/n,y:i.y/n,w:i.w/n,h:i.h/n},this.focus=this.focusCss?{x:this.focusCss.x/n,y:this.focusCss.y/n}:null,this.total=lt(e),this.launchAt=e.anticipation/this.total;let r=s=>St(s,this.src,t.vw,t.vh,e,this.focus,this.probe).hasCleared;if(!r(1)){this.clearAt=1;return}let a=this.launchAt,o=1;for(let s=0;s<22;s++){let l=(a+o)/2;r(l)?o=l:a=l}this.clearAt=o}motionless(){let t=this.opts.reducedMotion??"system";return t==="always"?!0:t==="never"?!1:this.env.reduced?this.env.reduced():!!this.still?.matches}needed(){return this.b?$n:Bn}fresh(t){let e=this.slots[t];return e.ready&&!e.stale}halt(){this.env.caf(this.raf),this.env.clearTimeout(this.fadeTimer),this.raf=0,this.fadeTimer=0,this.run=null,this.fading=!1,this.playOpts=null}go(t){if(this.destroyed)return;this.env.clearTimeout(this.refreshTimer),this.env.clearTimeout(this.releaseTimer),this.env.clearTimeout(this.fadeTimer),this.fadeTimer=0,this.flush();let e=!this.run&&(this.p<=0||this.p>=1);if(e&&this.p===t){this.playOpts=null;return}if(this.env.caf(this.raf),this.raf=0,this.motionless()||!this.ensureRenderer()){this.renderer?.clear(),this.canvas&&(this.canvas.style.display="none"),this.fading=!0,this.mode=null;let i=Fn*Math.abs(t-this.p);this.run={from:this.p,to:t,t0:-1,dur:i,ease:ne},this.motionless()?(this.p=t,this.show(t),this.fadeTimer=this.env.setTimeout(()=>{this.fadeTimer=0,!this.destroyed&&this.run&&this.finish()},Math.min(i,60))):this.raf=this.env.raf(this.tick);return}this.fading=!1,this.measure(),(e||this.geomDirty)&&(this.aim(t),this.mode=null),this.retime(),this.playOpts=null;let n=this.total;if(this.run={from:this.p,to:t,t0:-1,dur:(t===1?n:n/Math.max(this.style.returnSpeed,.05))*1e3,ease:t===1?ne:Tn},e){let i=this.opts.capture!==!1;this.runAt=performance.now();let r=i;for(let a of this.needed()){let o=this.fresh(a);this.waiting[a]=i&&!o,o||(r=!1,i&&!this.slots[a].busy&&this.capture(a))}this.lensAt=r?-1/0:null}this.canvas.style.display="block",this.raf=this.env.raf(this.tick)}paint(t){if(this.fading||!this.renderer||this.renderer.lost){this.show(this.p);return}let e=performance.now();this.draw(t),this.lastDraw=performance.now()-e}invalidate(){!this.raf&&!this.destroyed&&(this.raf=this.env.raf(this.tick))}finish(){let t=this.run.to;this.run=null,this.p=t,this.fading=!1,this.mode=null,this.lensAt=null,this.waiting.content=this.waiting.revealed=!1,this.lastGain=this.lastFloor=0,this.held=t===1,this.renderer&&!this.renderer.lost&&this.renderer.clear(),this.canvas&&(this.canvas.style.display="none"),this.show(t),this.rest(),this.opts.onFinish?.(t===1)}scrubTo(t){let e=re(t,0,1);if(!this.scrubbing){let n=!this.run&&(this.p<=0||this.p>=1);if(this.halt(),this.scrubbing=!0,this.env.clearTimeout(this.refreshTimer),this.env.clearTimeout(this.releaseTimer),this.flush(),this.motionless()||!this.ensureRenderer())this.fading=!0;else{if(this.measure(),n&&(this.aim(1),this.mode=null),this.retime(),this.waiting.content=this.waiting.revealed=!1,this.lensAt=-1/0,this.opts.capture!==!1)for(let i of this.needed())!this.fresh(i)&&!this.slots[i].busy&&this.capture(i);this.canvas.style.display="block"}}(e!==this.p||this.shown!==this.shown||this.styleDirty||this.geomDirty)&&(this.p=e,this.invalidate())}draw(t){let e=this.renderer;this.geomDirty?this.measure():this.styleDirty&&(this.restyle(),this.retime());let n=this.geom,i=this.style,r=this.p;if(r<=0||r>=1){e.clear(),this.lastGain=this.lastFloor=0,this.show(r>=1?1:0);return}let a=!!this.b,o=St(r,this.src,n.vw,n.vh,i,this.focus,this.front),s=this.slots.content,l=this.slots.revealed,c=this.opts.capture!==!1,h=c&&s.ready&&!this.waiting.content&&(!a||l.ready&&!this.waiting.revealed),u=0;h&&(this.lensAt===null&&(this.lensAt=t),u=this.scrubbing||this.lensAt===-1/0?1:$(0,Cn,t-this.lensAt));let f=0,d=!0,v=h,y=Mn/this.total;a&&(!this.scrubbing&&this.mode===null&&r>this.launchAt&&r<this.clearAt+y&&(this.mode=h?"lens":"plain"),!this.scrubbing&&this.mode!==null&&(v=this.mode==="lens"),v?(d=!1,r>=this.clearAt?(this.show(1),f=1-$(this.clearAt,this.clearAt+y,r)):this.show(0)):(u=0,this.show(o.hasCleared?1:o.launched?$(.08,.7,o.moved):0))),this.lastGain=u,this.lastFloor=f,e.setSize(n.vw,n.vh),e.setBlur(i.blur);let k=Gt(r*this.total,n.vw,n.vh,i.cornerRadius,i.rimPulse),S=this.dots,m=0;if(o.time>0){let g=this.src,A=this.particles,T=this.spot;for(let L=0;L<A.length;L++){let b=A[L];$e(b,o,g,i,T),!(T.a<=.002)&&(S.data[m*3]=T.x,S.data[m*3+1]=T.y,S.data[m*3+2]=Math.floor(b.size*10)+Math.min(T.a,.999),m++)}}S.count=m;let E=this.frame;E.floor=f,E.gain=u,E.same=d,h&&this.patchLive(),e.render(o,i,k,S,E),c&&this.chase(t,o,u>0&&(o.energy>0||o.gravity>0)||f>0||a&&v&&o.launched&&r<this.clearAt+y)}patchLive(){let t=this.renderer,e=this.geom;if(!t||!e)return;let n=this.root.querySelectorAll("canvas[data-dw-live]");if(!n.length)return;let i=!1,r=!1;for(let a=0;a<n.length;a++){let o=n[a],s=this.a.contains(o)?"content":this.b&&this.b.contains(o)?"revealed":null;if(!s||!o.width||!o.height)continue;let l=this.slots[s].canvas;if(!l||!t.has(s))continue;let c=this.local(o.getBoundingClientRect()),h=e.bs,u=c.x*h,f=c.y*h,d=Math.max(0,Math.floor(u)),v=Math.max(0,Math.floor(f)),y=Math.min(l.width,Math.ceil(u+c.w*h)),k=Math.min(l.height,Math.ceil(f+c.h*h));if(y<=d||k<=v)continue;let S=y-d,m=k-v;this.patch||(this.patch=this.env.doc.createElement("canvas")),(this.patch.width!==S||this.patch.height!==m)&&(this.patch.width=S,this.patch.height=m);let E=this.patch.getContext("2d");if(!E)return;E.setTransform(1,0,0,1,0,0),E.globalCompositeOperation="copy",E.drawImage(l,d,v,S,m,0,0,S,m),E.globalCompositeOperation="source-over",E.drawImage(o,0,0,o.width,o.height,u-d,f-v,c.w*h,c.h*h),t.patchScreen(s,this.patch,d,v),s==="content"?i=!0:r=!0}i&&t.reblur("content"),r&&t.reblur("revealed")}chase(t,e,n){let i=this.opts.live??!0;for(let r of this.needed()){let a=this.slots[r];if(!(a.busy||a.broken)){if(this.waiting[r]||!a.ready){this.capture(r);continue}if(i===!1||!n||this.scrubbing){this.scrubbing&&a.stale&&this.capture(r);continue}t-a.last<Math.max(90,a.cost*6)||(!a.stale&&i==="animations"&&this.animating(r)&&(a.stale=!0),a.stale&&this.capture(r))}}}animating(t){let e=t==="content"?this.a:this.b;return!e||typeof e.getAnimations!="function"?!1:e.getAnimations({subtree:!0}).some(n=>n.playState==="running")}show(t){if(t===this.shown)return;this.shown=t;let e=this.b;if(!e)Ft(this.a,1,!0);else{let n=t>.5;Ft(this.a,t>=1?0:1,!n),Ft(e,t,n)}this.flush()}ensureRenderer(){if(this.renderer)return this.renderer.lost?null:this.renderer;if(this.failed||this.destroyed)return null;let t=this.env.doc.createElement("canvas");t.setAttribute("data-dw-skip",""),t.setAttribute("aria-hidden","true");let e=t.style;e.position="absolute",e.left=e.top="0",e.width=e.height="100%",e.pointerEvents="none",e.zIndex="1",e.display="none";let n=new Xt(t,{alpha:!0});if(!n.ok)return this.failed=!0,null;let i={signal:this.abort.signal};return t.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.slots.content.ready=this.slots.revealed.ready=!1,this.run&&this.finish()},i),t.addEventListener("webglcontextrestored",()=>{this.destroyed||this.canvas!==t||(this.renderer=new Xt(t,{alpha:!0}),this.primed=!1,this.slots.content.stale=this.slots.revealed.stale=!0,this.scheduleRefresh(!0))},i),this.root.appendChild(t),this.canvas=t,this.renderer=n,this.primed=!1,this.slots.content.ready=this.slots.revealed.ready=!1,this.geomDirty=!0,this.flush(),n}dropRenderer(){let t=this.renderer,e=this.canvas;this.renderer=null,this.canvas=null;for(let n of["content","revealed"]){let i=this.slots[n];i.ready=!1,i.stale=!0,i.canvas=null}t?.ok&&(t.dispose(),e?.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext()),e?.remove(),this.destroyed||this.flush()}async capture(t){let e=this.slots[t],n=t==="content"?this.a:this.b,i=this.renderer;if(e.busy||this.destroyed||!n||!i||i.lost)return;this.flush(),(this.geomDirty||!this.geom)&&this.measure();let r=this.geom,a=this.root,o=this.canvas,s=t==="content"?this.b:this.a,l=e.dirty,c=this.epoch,h=performance.now();e.busy=!0,e.began=h;let u=!1;try{let f=k=>k===o||k===s||k.hasAttribute("data-dw-skip")||k.hasAttribute("data-dw-live"),d=yn(a),v,y=this.opts.capture;if(typeof y=="function")v=await y({element:a,slot:t,width:r.w,height:r.h,scale:r.bs,background:d,ignore:f});else{let k={"border-radius":"0",position:"absolute",left:`${-r.bl}px`,top:`${-r.bt}px`,right:"auto",bottom:"auto",margin:"0",transform:"none",translate:"none",rotate:"none",scale:"none",opacity:"1",visibility:"visible",width:`${r.bw}px`,height:`${r.bh}px`,"box-sizing":"border-box","min-width":"0","min-height":"0","max-width":"none","max-height":"none"},S={opacity:"1",visibility:"visible"},m=await Sn(a,{width:r.w,height:r.h,scale:r.bs,background:d,skip:f,force:E=>E===a?k:E===n?S:void 0,into:e.canvas??void 0});e.canvas=m.canvas,e.walk=m.walk,e.raster=m.raster,e.nodes=m.nodes,e.size=m.size,v=m.canvas}if(this.destroyed||this.renderer!==i||i.lost||c!==this.epoch)return;i.setScreen(v,r.vw,r.vh,this.style.blur,t),e.ready=!0,e.stale=e.dirty!==l,e.broken=!1,e.count++,u=!0}catch{e.broken=!0}finally{e.busy=!1,e.last=performance.now(),e.cost=e.last-h}this.destroyed||(u&&(h>=this.runAt||!e.stale)&&(this.waiting[t]=!1),e.broken&&(this.waiting[t]=!1),this.scrubbing?this.invalidate():this.run||(u&&this.prime(),this.scheduleRefresh()))}prime(){let t=this.renderer,e=this.geom;if(this.primed||!t||t.lost||!e)return;for(let s of this.needed())if(!this.slots[s].ready)return;this.primed=!0;let n=this.style,i=Math.min(e.vw,e.vh)/4,r={x:(e.vw-i)/2,y:(e.vh-i)/2,w:i,h:i},a=St((n.anticipation+n.travel*.1)/lt(n),r,e.vw,e.vh,n,null,this.probe),o=this.dots.data.length>=3?this.dots:null;o&&(o.data[0]=e.vw/2,o.data[1]=e.vh/2,o.data[2]=10.5,o.count=1),t.setSize(e.vw,e.vh),t.setBlur(n.blur),t.prime(a,n,Gt(0,e.vw,e.vh,n.cornerRadius,n.rimPulse),o,{floor:0,gain:1,round:!0,same:!this.b}),o&&(o.count=0)}warm(){this.opts.capture!==!1&&this.scheduleIdle(()=>{this.destroyed||this.run||this.scrubbing||this.motionless()||!this.ensureRenderer()||(this.refresh(),this.rest())})}refresh(){if(!(this.destroyed||this.run||this.scrubbing||this.opts.capture===!1||!this.renderer||this.renderer.lost)){this.flush();for(let t of this.needed()){let e=this.slots[t];!this.fresh(t)&&!e.busy&&!e.broken&&this.capture(t)}}}scheduleRefresh(t=!1){if(this.destroyed||this.run||this.scrubbing||this.opts.capture===!1||!this.renderer||this.renderer.lost||!t&&!this.pointerInside&&!this.focusInside||this.fresh("content")&&(!this.b||this.fresh("revealed")))return;this.env.clearTimeout(this.refreshTimer);let e=Math.max(this.slots.content.cost,this.slots.revealed.cost);this.refreshTimer=this.env.setTimeout(()=>this.scheduleIdle(()=>this.refresh()),Math.max(140,e*8))}rest(){this.destroyed||(this.scheduleRefresh(),this.env.clearTimeout(this.releaseTimer),!(this.pointerInside||this.focusInside||!this.renderer)&&(this.releaseTimer=this.env.setTimeout(()=>{this.destroyed||this.run||this.scrubbing||this.pointerInside||this.focusInside||this.dropRenderer()},Pn)))}mark(t){if(t&&t!==this.root){let r=t.nodeType===1?t:t.parentElement,a=r&&typeof r.closest=="function"?r.closest("[data-dw-skip],canvas[data-dw-live]"):null;if(a&&this.root.contains(a))return!1}let e=this.slots.content,n=this.slots.revealed,i=!!t&&this.a.contains(t);return!i&&t&&this.b&&this.b.contains(t)||(e.dirty++,e.stale=!0,e.broken=!1),i||(n.dirty++,n.stale=!0,n.broken=!1),!0}onMutations(t){let e=!1;for(let n of t){let i=n.target;if(i!==this.canvas){if(n.type==="attributes"){if((i===this.a||i===this.b)&&(n.attributeName==="style"||n.attributeName==="inert"||n.attributeName==="aria-hidden"))continue}else if(n.type==="childList"&&i===this.root){let r=!0;for(let a of[n.addedNodes,n.removedNodes])for(let o=0;o<a.length;o++){let s=a[o];s.nodeType===1&&s.hasAttribute("data-dw-skip")||(r=!1)}if(r)continue}this.mark(i)&&(e=!0)}}e&&this.scheduleRefresh()}flush(){let t=this.observer.takeRecords();t.length&&this.onMutations(t)}onResize(){let t=this.geom;this.geomDirty=!0,t&&(this.scrubbing?this.invalidate():this.run||this.scheduleRefresh(!0))}listen(){let t=this.root,e={signal:this.abort.signal,passive:!0},n={...e,capture:!0},i=r=>{this.mark(r.target)&&this.scheduleRefresh()};t.addEventListener("pointerdown",r=>{let a=r.target,o=a&&typeof a.closest=="function"?a.closest(Dn):null;this.press={el:o&&t.contains(o)?o:null,x:r.clientX,y:r.clientY,t:performance.now()}},n),t.addEventListener("pointerenter",()=>{this.pointerInside=!0,this.env.clearTimeout(this.releaseTimer),!this.renderer&&!this.run&&this.opts.capture!==!1?this.warm():this.scheduleRefresh()},e),t.addEventListener("pointerleave",()=>{this.pointerInside=!1,!this.run&&!this.scrubbing&&this.rest()},e),t.addEventListener("pointerover",i,e),t.addEventListener("pointerout",i,e),t.addEventListener("focusin",r=>{this.focusInside=!0,this.env.clearTimeout(this.releaseTimer),i(r)},e),t.addEventListener("focusout",r=>{let a=r.relatedTarget;this.focusInside=!!a&&t.contains(a),i(r),!this.focusInside&&!this.run&&!this.scrubbing&&this.rest()},e);for(let r of["input","change","transitionend","animationend"])t.addEventListener(r,i,e);t.addEventListener("scroll",i,n),t.addEventListener("load",r=>{this.mark(r.target),this.scheduleRefresh(!0)},n),this.env.doc.fonts?.addEventListener?.("loadingdone",()=>{An(),this.mark(null),this.scheduleRefresh(!0)},e)}},se=540,tt="cubic-bezier(.24,.8,.28,1)",Z=t=>`${t}px`;function _n(t,{card:e,contentLayer:n,revealedLayer:i,overlay:r,button:a,segment:o}){let s=o.querySelector(".dw-mode-highlight"),l=g=>t.window.getComputedStyle(g),c;function h(){let g=o.querySelector('[aria-pressed="true"]');g.offsetWidth&&(s.style.width=Z(g.offsetWidth),s.style.height=Z(g.offsetHeight),s.style.transform=`translate(${Z(g.offsetLeft)}, ${Z(g.offsetTop)})`,o.hasAttribute("data-highlight-ready")||t.requestAnimationFrame(()=>{o.dataset.highlightReady=""}))}function u(){let{width:g,height:A}=l(e);return{width:g,height:A}}function f(){let{left:g,top:A,width:T,height:L,borderRadius:b}=l(a);return{left:g==="auto"?Z(a.offsetLeft):g,top:A==="auto"?Z(a.offsetTop):A,width:T,height:L,borderRadius:b}}function d(g){let A=g.querySelector(".dw-view"),{width:T,padding:L,justifyContent:b,alignItems:x,gap:z,minHeight:F}=l(A),M=A.cloneNode(!0);return M.classList.add("dw-mode-view"),M.setAttribute("aria-hidden","true"),M.setAttribute("data-dw-skip",""),M.inert=!0,Object.assign(M.style,{width:T,padding:L,justifyContent:b,alignItems:x,gap:z,minHeight:F}),M}function v(){let g=t.document.createElement("span");g.className="dw-mode-label";let{fontSize:A,flexDirection:T}=l(a);return Object.assign(g.style,{fontSize:A,flexDirection:T}),g}function y(g){return g.flatMap(A=>{let{opacity:T,transform:L}=l(A);if(Number(T)<.04)return[];let b=A.cloneNode(!0);return Object.assign(b.style,{opacity:T,transform:L}),[b]})}function k(){let g={card:u(),button:f(),mode:e.dataset.mode};if(c)return{...g,views:y(c.views),labels:y(c.labels)};let A=i.getAttribute("aria-hidden")==="false"?i:n,T=v();return T.append(...Array.from(a.childNodes,L=>L.cloneNode(!0))),{...g,views:[d(A)],labels:[T]}}function S(){if(c){for(let g of c.animations)g.cancel();for(let g of c.views)g.remove();c.newLabel.replaceWith(...c.newLabel.childNodes);for(let g of c.labels)g.remove();delete e.dataset.modeMorph,c=null}}function m(g){let A=e.dataset.mode,T=u(),L=f(),b=d(n),x=v();x.append(...a.childNodes);for(let I of g.labels)I.setAttribute("aria-hidden","true");let z=[...g.views,b],F=[...g.labels,x];e.append(...z),a.append(...F),e.dataset.modeMorph="";let M=[e.animate([g.card,T],{duration:se,easing:tt,fill:"both"})],R=[g.button,L];if(A==="horizontal"||g.mode==="horizontal"){let I=A==="horizontal",N=I?L:g.button,W=(parseFloat(g.button.top)+parseFloat(L.top))/2;R.splice(1,0,{offset:I?.38:.46,left:N.left,top:Z(W),width:"68px",height:"48px",borderRadius:"22px"})}M.push(a.animate(R,{duration:se,easing:tt,fill:"both"}));let P=A==="horizontal"?1:g.mode==="horizontal"?-1:0,B=P?`translateX(${P*14}px)`:"translateY(9px)",U=P?`translateX(${P*-9}px)`:"translateY(-7px)";for(let I of g.views)M.push(I.animate([{opacity:I.style.opacity||1,transform:I.style.transform||"none"},{opacity:0,transform:U}],{duration:205,easing:tt,fill:"both"}));M.push(b.animate([{opacity:0,transform:B},{opacity:1,transform:"none"}],{delay:105,duration:365,easing:tt,fill:"both"}));for(let I of g.labels)M.push(I.animate([{opacity:I.style.opacity||1},{opacity:0}],{duration:135,easing:tt,fill:"both"}));M.push(x.animate([{opacity:0},{opacity:1}],{delay:205,duration:225,easing:tt,fill:"both"}));let _={animations:M,views:z,labels:F,newLabel:x};c=_,M[0].addEventListener("finish",()=>{c===_&&S()},{once:!0})}function E(g){let A=t.reduced()||!r.offsetWidth?null:k();S(),g(),A&&m(A)}return new t.ResizeObserver(h).observe(o),t.window.addEventListener("resize",S),t.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",S),t.addCleanup(S),{change:E,finish:S,positionHighlight:h}}var Lt=["vertical","center","horizontal"],Nn=["colorful","green","ocean","sunset","mono"],ae='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.8"/></svg>',rt='<svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-4.8"/></svg>',Wn='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="10" cy="7" rx="6" ry="2.6"/><path d="M4 7v5c0 1.44 2.69 2.6 6 2.6s6-1.16 6-2.6V7"/><path d="M16 10.6c2.38.44 4 1.35 4 2.4v4c0 1.44-2.69 2.6-6 2.6-2.46 0-4.58-.64-5.5-1.56"/></svg>',qn='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8h9"/><path d="M8.5 4l4 4-4 4"/></svg>',Hn='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.5 8h-9"/><path d="M7.5 4l-4 4 4 4"/></svg>';function Gn(t,e){return t==="center"?`<div class="dw-view">
      <div class="dw-badge dw-badge--token" data-dw-source-token>${Wn}</div>
      <h3 class="dw-title">Add credits</h3>
      <p class="dw-caption">Current balance: $65.73</p>
      <ul class="dw-checklist">
        <li><span class="dw-check-dot">${rt}</span><span>Balance goes to $85.73 right away</span></li>
        <li><span class="dw-check-dot">${rt}</span><span>Use credits for document rewrites</span></li>
        <li><span class="dw-check-dot">${rt}</span><span>Credits never expire</span></li>
      </ul>
    </div>`:t==="horizontal"?`<div class="dw-view">
      <span class="dw-h-tag">Draft \xB7 v2.4</span>
      <h3 class="dw-h-title">Release Notes</h3>
      <p class="dw-h-desc">4 shader presets, OKLab edge fringes and live DOM capture ready for production rollout.</p>
      <div class="dw-h-meta">
        <span>Bundle <strong>18.4 kB</strong></span>
        <span>Targets <strong>6 frameworks</strong></span>
      </div>
    </div>`:`<div class="dw-view">
    <div class="dw-badge"><img src="${e}" width="48" height="48" alt=""></div>
    <p class="dw-subtitle">Sending to <strong>Maya Chen</strong></p>
    <p class="dw-amount">$1,250.00</p>
    <div class="dw-rows">
      <div class="dw-row"><span class="dw-row-label">From</span><span class="dw-row-value">Everyday \xB7\xB7 4821</span></div>
      <div class="dw-row"><span class="dw-row-label">Arrives</span><span class="dw-row-value">In seconds</span></div>
      <div class="dw-row"><span class="dw-row-label">Fee</span><span class="dw-row-value">Free</span></div>
      <div class="dw-row"><span class="dw-row-label">Note</span><span class="dw-row-value">Studio rent</span></div>
    </div>
  </div>`}function Vn(t){return t==="center"?`<div class="dw-view">
      <div class="dw-badge dw-badge--check">${ae}</div>
      <h3 class="dw-title">Credits added</h3>
      <p class="dw-caption">New balance: $85.73</p>
      <ul class="dw-checklist">
        <li><span class="dw-check-dot dw-check-dot--ok">${rt}</span><span>$20.00 credited immediately</span></li>
        <li><span class="dw-check-dot dw-check-dot--ok">${rt}</span><span>Ready for document rewrites</span></li>
        <li><span class="dw-check-dot dw-check-dot--ok">${rt}</span><span>Receipt #DW-4082 saved</span></li>
      </ul>
    </div>`:t==="horizontal"?`<div class="dw-view">
      <span class="dw-h-tag dw-h-tag--done">Published \xB7 Live</span>
      <h3 class="dw-h-title">Release Shipped</h3>
      <p class="dw-h-desc">Edge cache updated across all regions. Rollback snapshot stored for instant recovery.</p>
      <div class="dw-h-meta">
        <span>Status <strong>Healthy</strong></span>
        <span>Latency <strong>14 ms</strong></span>
      </div>
    </div>`:`<div class="dw-view">
    <div class="dw-badge dw-badge--check">${ae}</div>
    <p class="dw-subtitle">Sent to <strong>Maya Chen</strong></p>
    <p class="dw-amount">$1,250.00</p>
    <div class="dw-rows">
      <div class="dw-row"><span class="dw-row-label">From</span><span class="dw-row-value">Everyday \xB7\xB7 4821</span></div>
      <div class="dw-row"><span class="dw-row-label">Arrived</span><span class="dw-row-value dw-row-value--ok">Just now</span></div>
      <div class="dw-row"><span class="dw-row-label">Fee</span><span class="dw-row-value">Free</span></div>
      <div class="dw-row"><span class="dw-row-label">Note</span><span class="dw-row-value">Studio rent</span></div>
    </div>
  </div>`}function et(t,e){return t==="horizontal"?e?`${Hn}<span>Back</span>`:`${qn}<span>Ship</span>`:t==="center"?e?"Done":"Buy $20 tokens":e?"Done":"Confirm"}function jn(t){return t==="center"?"green":t==="horizontal"?"ocean":"colorful"}function Xn(t,e={},{css:n,avatar:i,gallery:r=!1}){let a=Lt.includes(e.type)?e.type:"vertical",o=e.palette??null,s=!!e.revealed,l=e.scrub??null,c=r?!1:e.showControls??!0,h=e.onRevealedChange,u=e.onFinish,f=`<div class="dw-scene" data-gallery="${r?"true":"false"}" data-revealed="false" data-mode="${a}">
    <div class="dw-stage">
      <div class="dw-card" data-distortion-wave data-mode="${a}">
        <div class="dw-layer" data-dw-layer="content"></div>
        <div class="dw-layer" data-dw-layer="revealed"></div>
        <div class="dw-overlay" data-dw-layer="overlay" data-dw-skip>
          <button type="button" class="dw-cta" data-dw-cta>Confirm</button>
        </div>
      </div>
    </div>
    <div class="dw-controls" data-dw-controls>
      <div class="dw-seg" role="group" aria-label="Wave type">
        <span class="dw-mode-highlight" aria-hidden="true"></span>
        <button type="button" class="dw-seg-btn" data-type="vertical" aria-pressed="true">Vertical</button>
        <button type="button" class="dw-seg-btn" data-type="center" aria-pressed="false">Center</button>
        <button type="button" class="dw-seg-btn" data-type="horizontal" aria-pressed="false">Horizontal</button>
      </div>
      <div class="dw-swatches" role="group" aria-label="Wave palette">
        <button type="button" class="dw-swatch dw-swatch--colorful" data-palette="colorful" aria-label="Colorful palette" aria-pressed="true"></button>
        <button type="button" class="dw-swatch dw-swatch--green" data-palette="green" aria-label="Green palette" aria-pressed="false"></button>
        <button type="button" class="dw-swatch dw-swatch--ocean" data-palette="ocean" aria-label="Ocean palette" aria-pressed="false"></button>
        <button type="button" class="dw-swatch dw-swatch--sunset" data-palette="sunset" aria-label="Sunset palette" aria-pressed="false"></button>
        <button type="button" class="dw-swatch dw-swatch--mono" data-palette="mono" aria-label="Mono palette" aria-pressed="false"></button>
      </div>
    </div>
  </div>`,d=Nt(t,{markup:f,css:n,width:820,height:540,responsive:!0},e),v=d.root.querySelector(".dw-scene"),y=d.root.querySelector(".dw-card"),k=d.root.querySelector('[data-dw-layer="content"]'),S=d.root.querySelector('[data-dw-layer="revealed"]'),m=d.root.querySelector("[data-dw-cta]"),E=d.root.querySelector("[data-dw-controls]"),g=[...d.root.querySelectorAll("[data-type]")],A=[...d.root.querySelectorAll("[data-palette]")],T=_n(d,{card:y,contentLayer:k,revealedLayer:S,button:m,overlay:d.root.querySelector(".dw-overlay"),segment:d.root.querySelector(".dw-seg")}),L=()=>o||jn(a),b=()=>{y.dataset.mode=a,v.dataset.mode=a,k.innerHTML=Gn(a,i),S.innerHTML=Vn(a),m.classList.toggle("dw-cta--rail",a==="horizontal"),m.innerHTML=et(a,s),E.hidden=!c;let R=L();g.forEach(P=>P.setAttribute("aria-pressed",String(P.dataset.type===a))),A.forEach(P=>P.setAttribute("aria-pressed",String(P.dataset.palette===R))),T.positionHighlight()};b();let x=new Un(y,k,S,d);d.addCleanup(()=>x.destroy());let z=()=>a==="center"&&k.querySelector("[data-dw-source-token]")||m,F=()=>{v.dataset.revealed=String(s),x.update({type:a,palette:L(),revealed:s,source:z(),scrub:l,reducedMotion:d.reduced()?"always":"never",onFinish:R=>{v.dataset.revealed=String(R),u?.(R)}})};F(),d.on(m,"click",()=>{T.finish(),s=!s,l=null,m.innerHTML=et(a,s),F(),h?.(s)});for(let R of g)d.on(R,"click",()=>{let P=R.dataset.type;!Lt.includes(P)||P===a||T.change(()=>{a=P,o=null,s=!1,l=null,x.reset(),b(),F()})});for(let R of A)d.on(R,"click",()=>{let P=R.dataset.palette;Nn.includes(P)&&(o=P,A.forEach(B=>B.setAttribute("aria-pressed",String(B.dataset.palette===P))),F())});let M=(R={})=>{T.finish(),d.update(R),"onRevealedChange"in R&&(h=R.onRevealedChange),"onFinish"in R&&(u=R.onFinish);let P=!1;R.type&&Lt.includes(R.type)&&R.type!==a&&(a=R.type,x.reset(),P=!0),"palette"in R&&(o=R.palette||null,P=!0),!r&&typeof R.showControls=="boolean"&&R.showControls!==c&&(c=R.showControls,P=!0),typeof R.revealed=="boolean"&&(s=R.revealed),"scrub"in R&&(l=R.scrub??null),P?b():m.innerHTML=et(a,s),F()};return{...d.controller,update:M,play(R){T.finish(),s=!0,l=null,m.innerHTML=et(a,!0),v.dataset.revealed="true",x.play(R)},reverse(){T.finish(),s=!1,l=null,m.innerHTML=et(a,!1),v.dataset.revealed="false",x.reverse()},reset(){T.finish(),s=!1,l=null,m.innerHTML=et(a,!1),v.dataset.revealed="false",x.reset()},prepare(){return x.prepare()},get debug(){return x.debug}}}var Yn=`.dw-scene {\r
  position: relative;\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 20px;\r
  width: 100%;\r
  min-height: var(--motion-height, 540px);\r
  padding: 28px 20px;\r
  background: #fff;\r
  color: #111111;\r
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", "PingFang SC", "Helvetica Neue", sans-serif;\r
  -webkit-font-smoothing: antialiased;\r
  box-sizing: border-box;\r
  overflow: hidden;\r
}\r
\r
.dw-scene[data-gallery="true"] {\r
  background: #fff;\r
  padding: 16px;\r
  gap: 0;\r
}\r
\r
.dw-stage {\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 100%;\r
}\r
\r
.dw-card {\r
  position: relative;\r
  display: grid;\r
  width: 380px;\r
  max-width: 100%;\r
  border-radius: 32px;\r
  overflow: hidden;\r
  isolation: isolate;\r
  background: #111;\r
}\r
\r
.dw-card[data-mode="center"] {\r
  width: 354px;\r
}\r
\r
.dw-card[data-mode="horizontal"] {\r
  width: 440px;\r
}\r
\r
.dw-layer {\r
  grid-area: 1 / 1;\r
  min-width: 0;\r
  min-height: 0;\r
  isolation: isolate;\r
}\r
\r
.dw-overlay {\r
  grid-area: 1 / 1;\r
  min-width: 0;\r
  min-height: 0;\r
  position: relative;\r
  z-index: 2;\r
  pointer-events: none;\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: flex-end;\r
  padding: 20px;\r
}\r
\r
.dw-card[data-mode="horizontal"] .dw-overlay {\r
  flex-direction: row;\r
  align-items: stretch;\r
  justify-content: flex-start;\r
  padding: 16px;\r
}\r
\r
.dw-view {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  width: 100%;\r
  min-height: 386px;\r
  padding: 26px 20px 84px;\r
  background: #111;\r
  color: #f5f5f7;\r
  box-sizing: border-box;\r
}\r
\r
.dw-card[data-mode="center"] .dw-view {\r
  min-height: 348px;\r
}\r
\r
.dw-card[data-mode="horizontal"] .dw-view {\r
  min-height: 300px;\r
  padding: 26px 24px 26px 96px;\r
  align-items: flex-start;\r
  justify-content: center;\r
  gap: 14px;\r
}\r
\r
.dw-badge {\r
  width: 48px;\r
  height: 48px;\r
  border-radius: 50%;\r
  display: grid;\r
  place-items: center;\r
  overflow: hidden;\r
  flex-shrink: 0;\r
  margin-bottom: 12px;\r
  background: #282829;\r
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);\r
}\r
\r
.dw-badge--check {\r
  background: radial-gradient(circle at 32% 28%, #5be87d 0%, #2dc852 60%, #1ea640 100%);\r
  box-shadow: 0 0 22px rgba(48, 209, 88, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.35);\r
}\r
\r
.dw-badge--token {\r
  background: #282829;\r
  color: #aaa;\r
}\r
\r
.dw-badge svg {\r
  display: block;\r
}\r
\r
.dw-subtitle {\r
  margin: 0;\r
  font-size: 13px;\r
  line-height: 1.35;\r
  color: #aaa;\r
  font-weight: 500;\r
}\r
\r
.dw-subtitle strong {\r
  color: #f5f5f7;\r
  font-weight: 600;\r
}\r
\r
.dw-amount {\r
  margin: 6px 0 18px;\r
  font-size: 32px;\r
  line-height: 1.12;\r
  font-weight: 700;\r
  letter-spacing: -0.025em;\r
  font-variant-numeric: tabular-nums;\r
  color: #f5f5f7;\r
}\r
\r
.dw-title {\r
  margin: 2px 0 4px;\r
  font-size: 24px;\r
  line-height: 1.2;\r
  font-weight: 700;\r
  letter-spacing: -0.02em;\r
  color: #f5f5f7;\r
}\r
\r
.dw-caption {\r
  margin: 0 0 18px;\r
  font-size: 13px;\r
  line-height: 1.4;\r
  color: #aaa;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.dw-rows {\r
  width: 100%;\r
  background: #242426;\r
  border-radius: 18px;\r
  overflow: hidden;\r
}\r
\r
.dw-row {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 12px;\r
  padding: 11px 14px;\r
  font-size: 13px;\r
  line-height: 1.35;\r
}\r
\r
.dw-row:first-child {\r
  border-top: 0;\r
}\r
\r
.dw-row-label {\r
  color: #aaa;\r
  font-weight: 400;\r
}\r
\r
.dw-row-value {\r
  color: #f5f5f7;\r
  font-weight: 500;\r
  font-variant-numeric: tabular-nums;\r
  text-align: right;\r
}\r
\r
.dw-row-value--ok {\r
  color: #6ee89b;\r
}\r
\r
.dw-checklist {\r
  width: 100%;\r
  background: #242426;\r
  border-radius: 18px;\r
  overflow: hidden;\r
  list-style: none;\r
  margin: 0;\r
  padding: 0;\r
}\r
\r
.dw-checklist li {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 12px 14px;\r
  font-size: 13px;\r
  line-height: 1.35;\r
  color: #ececf0;\r
}\r
\r
.dw-checklist li:first-child {\r
  border-top: 0;\r
}\r
\r
.dw-check-dot {\r
  width: 18px;\r
  height: 18px;\r
  border-radius: 50%;\r
  background: #343436;\r
  color: #d4d4d8;\r
  display: grid;\r
  place-items: center;\r
  flex-shrink: 0;\r
}\r
\r
.dw-check-dot--ok {\r
  background: rgba(48, 209, 88, 0.2);\r
  color: #6ee89b;\r
}\r
\r
/* Horizontal layout specifics */\r
.dw-h-tag {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  padding: 4px 10px;\r
  border-radius: 999px;\r
  font-size: 11px;\r
  font-weight: 600;\r
  letter-spacing: 0.02em;\r
  background: rgba(126, 196, 255, 0.14);\r
  color: #93d0ff;\r
}\r
\r
.dw-h-tag--done {\r
  background: rgba(48, 209, 88, 0.16);\r
  color: #6ee89b;\r
}\r
\r
.dw-h-title {\r
  margin: 0;\r
  font-size: 21px;\r
  line-height: 1.25;\r
  font-weight: 700;\r
  letter-spacing: -0.02em;\r
  color: #f5f5f7;\r
}\r
\r
.dw-h-desc {\r
  margin: 0;\r
  font-size: 13px;\r
  line-height: 1.5;\r
  color: #aaa;\r
}\r
\r
.dw-h-meta {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px 14px;\r
  width: 100%;\r
  padding-top: 10px;\r
  font-size: 12px;\r
  color: #aaa;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.dw-h-meta strong {\r
  color: #e4e4e7;\r
  font-weight: 600;\r
}\r
\r
/* Primary CTA in overlay (stays live and sharp above the wave) */\r
.dw-cta {\r
  pointer-events: auto;\r
  width: 100%;\r
  height: 48px;\r
  border: 0;\r
  border-radius: 24px;\r
  background: #f5f5f7;\r
  color: #111;\r
  font: inherit;\r
  font-size: 15px;\r
  font-weight: 600;\r
  letter-spacing: -0.01em;\r
  cursor: pointer;\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 8px;\r
  transition: transform 140ms ease, background-color 140ms ease;\r
}\r
\r
.dw-cta:hover {\r
  background: #fff;\r
}\r
\r
.dw-cta:active {\r
  transform: scale(0.985);\r
}\r
\r
.dw-cta:focus-visible {\r
  outline: 2px solid #2563eb;\r
  outline-offset: 2px;\r
}\r
\r
.dw-cta--rail {\r
  width: 60px;\r
  height: 100%;\r
  border-radius: 20px;\r
  flex-direction: column;\r
  font-size: 12px;\r
  gap: 6px;\r
}\r
\r
.dw-card[data-mode-morph] > .dw-layer {\r
  visibility: hidden;\r
}\r
\r
.dw-card[data-mode-morph] .dw-cta {\r
  position: absolute;\r
  transform: none;\r
}\r
\r
.dw-view.dw-mode-view {\r
  position: absolute;\r
  inset: 0 auto auto 0;\r
  z-index: 1;\r
  background: transparent;\r
  pointer-events: none;\r
}\r
\r
.dw-mode-label {\r
  position: absolute;\r
  inset: 0;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 6px;\r
  white-space: nowrap;\r
  pointer-events: none;\r
  overflow: hidden;\r
}\r
\r
/* Compact control bar below the card */\r
.dw-controls {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 10px 14px;\r
  width: min(100%, 560px);\r
  padding-top: 12px;\r
  border-top: 1px solid #ededed;\r
}\r
\r
.dw-controls[hidden] {\r
  display: none;\r
}\r
\r
.dw-seg {\r
  position: relative;\r
  isolation: isolate;\r
  display: inline-flex;\r
  align-items: center;\r
  padding: 3px;\r
  border-radius: 999px;\r
  background: #f4f4f4;\r
  gap: 2px;\r
}\r
\r
.dw-mode-highlight {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  border-radius: 999px;\r
  background: #111;\r
  pointer-events: none;\r
}\r
\r
.dw-seg[data-highlight-ready] .dw-mode-highlight {\r
  transition: transform 380ms cubic-bezier(.24,.8,.28,1), width 380ms cubic-bezier(.24,.8,.28,1);\r
}\r
\r
.dw-seg-btn {\r
  position: relative;\r
  border: 0;\r
  background: transparent;\r
  color: #fff;\r
  mix-blend-mode: difference;\r
  font: inherit;\r
  font-size: 12px;\r
  font-weight: 500;\r
  padding: 5px 12px;\r
  border-radius: 999px;\r
  cursor: pointer;\r
  transition: color 140ms ease;\r
}\r
\r
.dw-seg-btn:focus-visible {\r
  z-index: 1;\r
  outline: 2px solid #2563eb;\r
  outline-offset: 2px;\r
}\r
\r
.dw-swatches {\r
  display: inline-flex;\r
  align-items: center;\r
  padding: 4px 8px;\r
  border-radius: 999px;\r
  background: #f4f4f4;\r
  gap: 6px;\r
}\r
\r
.dw-swatch {\r
  width: 18px;\r
  height: 18px;\r
  padding: 0;\r
  border-radius: 50%;\r
  border: 2px solid transparent;\r
  cursor: pointer;\r
  background-clip: padding-box;\r
  transition: transform 140ms ease, border-color 140ms ease;\r
}\r
\r
.dw-swatch:hover {\r
  transform: scale(1.12);\r
}\r
\r
.dw-swatch[aria-pressed="true"] {\r
  border-color: #111111;\r
  transform: scale(1.1);\r
}\r
\r
.dw-swatch:focus-visible {\r
  outline: 2px solid #2563eb;\r
  outline-offset: 2px;\r
}\r
\r
.dw-swatch--colorful {\r
  background: conic-gradient(from 45deg, #ffc915, #eb64a0, #b428e6, #7ec4ff, #7fd9ee, #ffc915);\r
}\r
\r
.dw-swatch--green {\r
  background: linear-gradient(135deg, #befa82, #35ba00);\r
}\r
\r
.dw-swatch--ocean {\r
  background: linear-gradient(135deg, #78e6f0, #2878ff);\r
}\r
\r
.dw-swatch--sunset {\r
  background: linear-gradient(135deg, #ffc850, #f0465a, #dc5ac8);\r
}\r
\r
.dw-swatch--mono {\r
  background: linear-gradient(135deg, #ffffff, #8e93a4);\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .dw-seg[data-highlight-ready] .dw-mode-highlight {\r
    transition: none;\r
  }\r
}\r
\r
@media (max-width: 480px) {\r
  .dw-scene {\r
    padding: 14px 12px;\r
  }\r
  .dw-card,\r
  .dw-card[data-mode="horizontal"] {\r
    width: 100%;\r
    border-radius: 26px;\r
  }\r
  .dw-card[data-mode="horizontal"] .dw-view {\r
    padding: 20px 18px 20px 84px;\r
  }\r
}\r
`,Kn="data:image/webp;base64,UklGRhQIAABXRUJQVlA4IAgIAAAQNwCdASqQAJAAPmEqkUWkIqGU+KZ8QAYEsoBjWCis3IJrMbOLlq1rPo1dNxJVGu6/aAn8R8UysZMdQwMIYyBaV9sM3c5Mh1KE/UbL4AevFwXRghOqT5sZtkbfnmr+qsEy6nxoC2E/5Mc0YYFnmujAe62No77QqYbtbX8y1ijfG7yeeq17UnbXCKc/krktlU0iWX7DNarzwBYophGfftMPZnxRvV3ykwaeMpdMox8na9XRrinN7xx+MJfOJm3eUpC0rl0fp/V9P/2dGZ+UbPBVxIDM6KfgqIiB91VcuNVqtu0P+cfgoxsWpcAEvagZyJx8jo1QlzprdPbrkG2vpYuNSk5N0EBqL2vobc3ty1UA5oHZa5ssVHqV/W4atZDtsh/OGS9ByomHulzCMTRhC/mUQTMKQNLQS/fVvxZ2UtEA+8O5+MymV/AU4u7XLQegLp+pA8mhzE7Aaf7kj37oFE5LFWLTL2j6ya3toBK04sOCItI5pioUtiDY7cxmcwFBBCdYYqazhLVsOnJlLvd71AxIPUAWblBV7RK9z/pfsQDWco8vah2J07Pw1YlxP7urdtKl3DfDK4Osp5tzj5hgSqJTgAD+/hRlOL3452BOnEznxYzdD6m79mORr8RNKhYG0T2b02F5Do34UMDspPG3FgiHEd9immLHSFBTQbK4YvkPmkbWIACexQ82CKchdnXr7ddhBOvg+nO6MHglv60PaL0URoP/sV8DRJab3gn+sCCln8hKZriyXgs8oHgmBLxxT2GObbO3Utlq39sswAsSOKPYU18BZjvoDbv259zR8mHNEu86LUpauILQkpe8YVvNd2auUptudW9lQZCDu45WImhkly3lm6OUCIflhx1Mj6Ws6jufKkxkBCqmeNkyqKO7egm1wQR+ktsw5uIHfSdPI/psBUnFBiJ5+Z6rNNx/0rOos8SYC5+w4kmeEAZVFYuFev3yA2kT+M3pQ8YiI156tv0cHRG0y0WNiYL5RMWEqHFVuuclPbm2EfYAxj33ituPswxWHAMrCwecMpDtrVcAFCxqRUU1oZJoT+p1jcmPRmpsES+u+eEkHIReh3Cii/AeRP5E6yLdboHdTqTqpck9vs/wSfx5A3DRayL73bplrjrRrprkP51zhgxhDytilejrYIPVgVDfJ3zxh+QNW1QlsaDBoHXxDVaD8uF1ezGGLdcvwLTRiiDR0QJ7F6ssok6a/3bValA3dFyMP2n32Sm7S7Xp5vgzJ7haUTqdNjFC0tSGD4TCIoSOyf0On508lUszj5B3fzBKI0CudtRH3uuylEe2V8HUMkCewx2PUMoILZ1p3RWRa5Sulodrpje8CQYJp6QEnR1eMGwUwlzbLiVIawCp/rFrvPEUxrx7Zt3m8JFHWGV/mkwI805KdADZ1LMBm0CIO/GalqvUuQbckQR1KWMhYmIxceJJDh/dKnxVYe8LuUZvXlYhJsaMm9IhdQtn4AnqYKJikUl6MqMrt++rFIot/IGbHE7s7TL0PUsxL1xFJ88lWxBWoiaWjk/7zCft0l71++p0rHUjaVHZpkuK0G2rGBvij6wO49+ofnrUKO3xyGQJvI3ehYDBnaPPPbl7QUMbjqLl51a1cnPvTTzbC5ShAgENLy424llTBFOOKhlVzx2sPzohFFiuat9kWFE8lKlAQOdDPHj0fp/XHGXNQzyfUJJj0WcZq5pVBg65te3xD2MSHJjqU2G9J8WWug1BmuTpXPQ4HJN+OayOR3dv/pLdeZHn4RgfrqFkMvYmSk06CmCuE912RlmtEky+6WuKznNa+pqGuHb3WjSZbGZ39LUWHwGRv58ZNzMt8NgFiO29X+KF1mOhzMHc04lS4yXvaqTSSENsGQMxNV6JpjEDOvaafpro2JMSkxMUps0JrdRzvGno6wVZ6iEn2RbUxUF2FD/6IAje0Njo38s4DPSj72EL3D63EoqiUJ99KKP4gBaRkC5NhABdkAPWgPyOUFqhdfhYDp+grUvAeGfST8/OI6W4gSwggW/4O77kipfHf+R+dAeQ/TrAKMBpFFNViTcf/pHtM3cuDYT+ATLznv3Q6Anrx8/Z8qa3TzkZgdp5Jjx2VBweRbvkJLjIZMPxBEdTwjpS55sJ91p91KrsHHMpHcgS/VaeWf2ZMyVtPDYfVO0zRqET5Q5nTOe4o6EADn2XiXGK3padDHtuKJizLV7g5MML5E2vefRbgOrpUAufWOcyNc58i/HVI70E98OG3Sj5bHVxGZ7fDF0DAwBNN9CaqPb3RpeBYtPslOwsvJcWguZw9d1wGR7nYxtb0EUfo4Ij6saKmCsJU9GWowq8MWS+Harm2u8dym47BOuwBSkJeCAk/TdaJo2YZQj/Ra1ge2G8Uzb8aBJsNbocEHLO7Zi8ciI7Zybpk7tUgAfe7FsWSBbluTjccQqCJlIzkXEFM5rjk2uHyfRGoCWwVPnkVvPhiOEyScvBAKAl6yMVHdANZN5vDS9pzIaHL1hXkfTqSTCO9850fX3KgQ5QRoRmF1h0YOIle6pu54h+KRGXqotpHLgMIFi0s+bBXUM7LXSvpeEjPBW9TRE5buVwIuIhYAwsJueqptISBEXkVXx7BhzMPRAyJpS7VoLvOirgSBiJraI3AzTTklxPyWLggYRrVhSApTxZcnrrUTMdwg1VSCJyEkMD4FgIadv9U81XbX/YtJXZbccXikOqKc1YAnJzOOyuJaowa/oV8YLC2PH5Z9UFGGXAVXrqA8pwAAAA";function ye(t,e={}){return Xn(t,e,{css:Yn,avatar:Kn})}var Re=Et(_t(),1);function sr({options:t,className:e}){let n=(0,at.useRef)(null),i=(0,at.useRef)(null);return(0,at.useEffect)(()=>{let r=ye(n.current,t);return i.current=r,()=>{r.destroy(),i.current=null}},[]),(0,at.useEffect)(()=>{i.current?.update(t??{})},[t]),(0,Re.jsx)("div",{ref:n,className:e,"data-motion-component":"distortion-waves"})}export{sr as DistortionWaves};
/*!
 * MIT License
 * 
 * Copyright (c) 2026 Jakub Antalik
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
/*!
 * Distortion Waves core engine — adapted from distortion-waves@0.1.0 (https://libraries.dev/waves)
 * MIT License — Copyright (c) 2026 Jakub Antalik
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
 */
