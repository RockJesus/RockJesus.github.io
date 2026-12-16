"use client";import{a as St,b as it}from"./chunk-Y47UWM6P.js";import{c as je}from"./chunk-D4VQSCNX.js";var we=je(St(),1);var Ue=new Map;function at(O,R,h={}){let D={...h},x=!1,B=1,F=O.ownerDocument,C=F.defaultView,z=F.createElement("div");z.dataset.motionSurface="",z.style.cssText="display:block;position:relative;width:100%;min-width:0;overflow:hidden;isolation:isolate;",O.appendChild(z);let S=z.attachShadow({mode:"open"}),ee=F.createElement("style");ee.textContent=":host{display:block}[hidden]{display:none!important}*{box-sizing:border-box}.motion-frame{position:relative;transform-origin:top left;overflow:hidden}.motion-body{position:relative;width:100%;min-height:100%;margin:0}.motion-body>.leibox-otp.otp-stage{height:var(--motion-height)}.motion-body>.leibox-share.share-stage{min-height:var(--motion-height)}:host([data-reduced-motion=true]) *{animation-duration:0s!important;animation-iteration-count:1!important;transition-duration:0s!important}"+R.css.replace(/(^|[,\s}>+~])(?:html|body)(?=[\s,{.#:[>])/g,"$1.motion-body").replace(/:root\b/g,".motion-body").replace(/100(?:s|d|l)?vh/g,"var(--motion-height)").replace(/position\s*:\s*fixed/g,"position:absolute");let k=F.createElement("div");k.className="motion-frame";let V=F.createElement("div");V.className="motion-body",V.innerHTML=R.markup,k.appendChild(V),S.append(ee,k);let N=new Set,T=new Set,ue=!1,G=new Set,J=new Set,j=new Set,ge=[];for(let n of R.css.matchAll(/@font-face\s*\{([^}]+)\}/g)){let a=n[1].match(/font-family:\s*["']?([^;"']+)/)?.[1]?.trim(),m=n[1].match(/src:\s*(url\([^)]*\))/)?.[1];if(!a||!m)continue;let y=`${a}:${m}`,A=Ue.get(y);if(!A){let P=new FontFace(a,m,{weight:"100 900"});F.fonts.add(P),P.load().catch(()=>{}),A={face:P,users:0},Ue.set(y,A)}A.users++,ge.push(()=>{let P=Ue.get(y);P&&--P.users===0&&(F.fonts.delete(P.face),Ue.delete(y))})}let te=[],Me=[],b=(n,a,m,y)=>{n.addEventListener(a,m,y),Me.push({target:n,type:a,listener:m,options:y})},oe=n=>{if(x)return 0;if(F.hidden||ue&&pe())return T.add(n),0;let a=C.requestAnimationFrame(m=>{N.delete(a),ue=!0,x||n(m)});return N.add(a),a},w=n=>{C.cancelAnimationFrame(n),N.delete(n)},Ae=(n,a)=>{let m=C.setTimeout(()=>{G.delete(m),x||n()},a);return G.add(m),m},Le=(n,a)=>{let m=C.setInterval(()=>{x||n()},a);return J.add(m),m},be=n=>{C.clearTimeout(n),G.delete(n)},Ee=n=>{C.clearInterval(n),J.delete(n)},$e=n=>n==="body"||n==="html"?V:S.querySelector(n),Re=new Proxy(F,{get(n,a){if(a==="body"||a==="documentElement")return V;if(a==="activeElement")return S.activeElement;if(a==="getElementById")return y=>S.getElementById(y);if(a==="querySelector")return $e;if(a==="querySelectorAll")return y=>S.querySelectorAll(y);if(a==="addEventListener")return(y,A,P)=>{y==="DOMContentLoaded"?te.push(A):b(F,y,A,P)};if(a==="removeEventListener")return F.removeEventListener.bind(F);let m=Reflect.get(n,a,n);return typeof m=="function"?m.bind(n):m}}),pe=()=>D.reducedMotion??C.matchMedia("(prefers-reduced-motion: reduce)").matches,K=()=>{if(!F.hidden&&!pe()){let n=[...T];T.clear(),n.forEach(oe)}};b(F,"visibilitychange",K);let re=n=>{let a=C.matchMedia(n);return new Proxy(a,{get(m,y){if(y==="matches"&&n.includes("prefers-reduced-motion"))return pe();if(y==="addEventListener")return(P,e)=>b(a,P,e);let A=Reflect.get(m,y,m);return typeof A=="function"?A.bind(m):A}})},_=new Proxy(C,{get(n,a){if(a==="document")return Re;if(a==="innerWidth")return k.offsetWidth;if(a==="innerHeight")return R.height;if(a==="requestAnimationFrame")return oe;if(a==="cancelAnimationFrame")return w;if(a==="setTimeout")return Ae;if(a==="clearTimeout")return be;if(a==="setInterval")return Le;if(a==="clearInterval")return Ee;if(a==="matchMedia")return re;if(a==="addEventListener")return(y,A,P)=>b(C,y,A,P);let m=Reflect.get(n,a,n);return typeof m=="function"?m.bind(n):m}}),ie=()=>{let n=z.clientWidth||R.width;B=R.responsive?1:Math.min(1,n/R.width);let a=D.height??R.height;z.style.setProperty("--motion-height",`${a}px`),k.style.width=`${R.responsive?n:Math.max(R.width,n)}px`,k.style.height=R.responsive?"auto":`${a}px`,k.style.minHeight=R.responsive?`${a}px`:"0",k.style.transform=`scale(${B})`,V.style.minHeight=`${a}px`,z.style.height=R.responsive?"auto":`${a*B}px`,z.dataset.reducedMotion=String(pe())},ne=new C.ResizeObserver(ie);ne.observe(z),ie();let W=class extends C.ResizeObserver{constructor(n){super(n),j.add(this)}},Fe=class extends C.IntersectionObserver{constructor(n,a){super(n,a),j.add(this)}},ce={element:z,root:S,update(n){x||(D={...D,...n},ie(),K())},destroy(){x||(x=!0,N.forEach(n=>C.cancelAnimationFrame(n)),G.forEach(n=>C.clearTimeout(n)),J.forEach(n=>C.clearInterval(n)),ne.disconnect(),j.forEach(n=>n.disconnect()),Me.forEach(({target:n,type:a,listener:m,options:y})=>n.removeEventListener(a,m,y)),ge.reverse().forEach(n=>n()),S.querySelectorAll("dialog[open]").forEach(n=>n.close()),z.remove(),N.clear(),T.clear(),G.clear(),J.clear())}};return{...ce,controller:ce,body:V,frame:k,document:Re,window:_,on:b,reduced:pe,requestAnimationFrame:oe,cancelAnimationFrame:w,setTimeout:Ae,clearTimeout:be,setInterval:Le,clearInterval:Ee,ResizeObserver:W,IntersectionObserver:Fe,matchMedia:re,addCleanup(n){ge.push(n)},ready(){te.splice(0).forEach(n=>{let a=new Event("DOMContentLoaded");typeof n=="function"?n.call(Re,a):n.handleEvent(a)})},point(n){let a=k.getBoundingClientRect();return{x:(n.clientX-a.x)/B,y:(n.clientY-a.y)/B}},rect(n){let a=n.getBoundingClientRect(),m=k.getBoundingClientRect();return{x:(a.x-m.x)/B,y:(a.y-m.y)/B,left:(a.left-m.left)/B,top:(a.top-m.top)/B,right:(a.right-m.left)/B,bottom:(a.bottom-m.top)/B,width:a.width/B,height:a.height/B}}}}function kt(O,R={}){let{document:h,window:D,on:x,requestAnimationFrame:B,cancelAnimationFrame:F,setTimeout:C,clearTimeout:z}=O,S=h.getElementById("stage"),ee=()=>O.reduced(),k={...R},V=!1,N=!1,T=null,ue=null,G=null,J=!1,j={shaders:[],programs:[],textures:[],framebuffers:[],buffers:[],vaos:[]},ge=()=>Number.isFinite(k.holdDuration)?Math.max(.3,k.holdDuration):2.2;function te(){!N&&!V&&T===null&&!h.hidden&&!ee()&&(Ce=performance.now(),T=B(rt))}let Me=h.getElementById("screen-delete"),b=h.getElementById("screen-signin"),oe=h.getElementById("hold-btn-wrap"),w=h.getElementById("hold-btn"),Ae=h.getElementById("hold-btn-fill"),Le=h.getElementById("hold-btn-cooldown"),be=h.getElementById("hold-btn-spark"),Ee=h.getElementById("hold-btn-ring"),$e=h.getElementById("continue-btn"),Re=h.getElementById("restore-btn"),pe=h.getElementById("signin-form"),K=h.getElementById("email-input"),re=h.getElementById("signin-feedback"),_=h.getElementById("burn-canvas"),ie=_.getContext("2d"),ne=h.createElement("canvas"),W=h.getElementById("bloom-canvas"),Fe=W.getContext("2d"),ce=h.getElementById("particles-canvas"),n=ce.getContext("2d");function a(t){return t-Math.floor(t)}function m(t,i){return a(Math.sin(t*127.1+i*311.7)*43758.5453123)}function y(t,i){let o=Math.floor(t),l=Math.floor(i),p=t-o,u=i-l,c=p*p*(3-2*p),r=u*u*(3-2*u),s=m(o,l),d=m(o+1,l),v=m(o,l+1),L=m(o+1,l+1);return s+(d-s)*c+(v-s)*r+(s-d-v+L)*c*r}function A(t,i){let o=0,l=.5,p=t,u=i;for(let c=0;c<4;c++){o+=l*y(p,u);let r=p*1.94-u*.49+11.3,s=p*.49+u*1.94+7.1;p=r,u=s,l*=.5}return o}function P(t,i,o,l){let p=t*1.45+l*.035,u=i*1.45-l*.055,c=A(p*1.35+2.1,u*1.35+1.3),r=A(p*3.9-l*.08,u*3.9+4.7),s=A(t*10.5+5.2,i*10.5-l*.12),d=Math.max(0,1-o*1.65),v=1+d*.36,L=1-d*.24,Te=o*Math.hypot(t*v,i*L),ye=Math.min(1,o*2.5),Ct=((c-.5)*.22+(r-.5)*.095+(s-.5)*.034)*ye;return Math.max(0,Te+Ct)}let e=ne.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!0}),Xe=e?!!e.getExtension("EXT_color_buffer_float"):!1;e&&e.getExtension("OES_texture_float_linear"),(!e||!Xe)&&(b.style.background="#000000");let ut=`#version 300 es
  in vec2 a_pos;
  out vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`,Be=`
  float sq(float x) { return x * x; }
  float hash2(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash2(i), hash2(i + vec2(1.0, 0.0)), u.x),
      mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  float fbm4(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p = vec2(p.x * 1.94 - p.y * 0.49 + 11.3, p.x * 0.49 + p.y * 1.94 + 7.1);
      a *= 0.5;
    }
    return v;
  }
  float voronoiCrack(vec2 p) {
    vec2 n = floor(p);
    vec2 f = fract(p);
    float md = 8.0, md2 = 8.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = vec2(hash2(n + g), hash2(n + g + vec2(17.3, 41.9)));
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < md) { md2 = md; md = d; }
        else if (d < md2) { md2 = d; }
      }
    }
    return sqrt(md2) - sqrt(md);
  }
  float computeEdgeRadius(vec2 dir, vec2 p, float u_radius, float u_time) {
    vec2 np = dir * 1.45 + vec2(u_time * 0.035, -u_time * 0.055);
    float nLobe = fbm4(np * 1.35 + vec2(2.1, 1.3));
    float nTear = fbm4(np * 3.9 + vec2(-u_time * 0.08, 4.7));
    float nJag  = fbm4(dir * 10.5 + vec2(5.2, -u_time * 0.12));
    float nMicro = fbm4(p * 28.0 + vec2(u_time * 0.05, -u_time * 0.10));

    float ovalFactor = clamp(1.0 - u_radius * 1.65, 0.0, 1.0);
    vec2 scaledDir = vec2(dir.x * (1.0 + ovalFactor * 0.36), dir.y * (1.0 - ovalFactor * 0.24));
    float baseR = u_radius * length(scaledDir);
    float scale = min(1.0, u_radius * 2.5);
    float distort = ((nLobe - 0.5) * 0.22 + (nTear - 0.5) * 0.095 + (nJag - 0.5) * 0.034 + (nMicro - 0.5) * 0.020) * scale;
    return max(0.0, baseR + distort);
  }
`,ct=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  out vec4 fragColor;
  uniform sampler2D u_vel;
  uniform sampler2D u_src;
  uniform vec2 u_texel;
  uniform float u_dt;
  uniform float u_dissipation;
  void main() {
    vec2 vel = texture(u_vel, v_uv).xy;
    vec2 coord = v_uv - u_dt * vel * u_texel;
    fragColor = texture(u_src, clamp(coord, vec2(0.001), vec2(0.999))) * u_dissipation;
  }
`,dt=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  out vec4 fragColor;
  uniform sampler2D u_vel;
  uniform vec2 u_texel;
  void main() {
    float L = texture(u_vel, v_uv - vec2(u_texel.x, 0.0)).y;
    float R = texture(u_vel, v_uv + vec2(u_texel.x, 0.0)).y;
    float T = texture(u_vel, v_uv + vec2(0.0, u_texel.y)).x;
    float B = texture(u_vel, v_uv - vec2(0.0, u_texel.y)).x;
    fragColor = vec4(0.5 * ((R - L) - (T - B)), 0.0, 0.0, 1.0);
  }
`,ft=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  out vec4 fragColor;
  uniform sampler2D u_vel;
  uniform sampler2D u_curl;
  uniform sampler2D u_dye;
  uniform vec2 u_texel;
  uniform vec2 u_center;
  uniform float u_aspect;
  uniform float u_dt;
  uniform float u_time;
  uniform float u_charge;
  uniform float u_radius;
  uniform float u_mode;
  ${Be}
  void main() {
    vec2 vel = texture(u_vel, v_uv).xy;
    float L = abs(texture(u_curl, v_uv - vec2(u_texel.x, 0.0)).x);
    float R = abs(texture(u_curl, v_uv + vec2(u_texel.x, 0.0)).x);
    float T = abs(texture(u_curl, v_uv + vec2(0.0, u_texel.y)).x);
    float B = abs(texture(u_curl, v_uv - vec2(0.0, u_texel.y)).x);
    float C = texture(u_curl, v_uv).x;
    vec2 grad = vec2(T - B, R - L);
    grad /= (length(grad) + 1e-4);
    grad *= vec2(1.0, -1.0);
    vel += grad * C * 22.0 * u_dt;

    vec4 dye = texture(u_dye, v_uv);
    // Controlled upward buoyancy so candle flame & bottom tongues stay sculpted near the rim
    vel.y += min(dye.r, 1.8) * 34.0 * u_dt;
    vel.y += dye.g * 5.0 * u_dt;

    vec2 p = (v_uv - u_center) * vec2(u_aspect, 1.0);
    float nA = fbm4(p * 3.8 + vec2(u_time * 0.24, -u_time * 0.38));
    float nB = fbm4(p * 3.8 + vec2(-u_time * 0.20 + 5.1, u_time * 0.16));
    vec2 turb = vec2(nA - 0.5, nB - 0.5) * 15.0;

    
    if (u_charge > 0.62 && u_mode < 0.5) {
      float c = smoothstep(0.62, 1.0, u_charge);
      float jetMask = exp(-sq(p.x * 16.0)) * exp(-sq((p.y - 0.025) * 16.0));
      vel += vec2((nA - 0.5) * 24.0, 128.0 + 35.0 * nB) * jetMask * c * u_dt;
    }

    // Active burn rim: strong vertical flame pillars shooting UPWARD from the bottom arc into the black void!
    if (u_radius > 0.005 && ((u_mode > 0.5 && u_mode < 1.5) || u_mode > 2.5)) {
      float dist = length(p);
      vec2 dir = dist > 0.0001 ? p / dist : vec2(1.0, 0.0);
      float edgeR = computeEdgeRadius(dir, p, u_radius, u_time);
      float sd = dist - edgeR;
      float rim = exp(-sq(sd / 0.032));
      float bottomWeight = (1.0 - smoothstep(-0.85, 0.05, dir.y));
      float upJet = 14.0 + 48.0 * bottomWeight;
      vel += (vec2(0.0, upJet) + turb * 2.2) * rim * u_dt;
    }

    vel += turb * (dye.g * 0.85) * u_dt;
    fragColor = vec4(vel, 0.0, 1.0);
  }
`,mt=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  out vec4 fragColor;
  uniform sampler2D u_vel;
  uniform vec2 u_texel;
  void main() {
    float L = texture(u_vel, v_uv - vec2(u_texel.x, 0.0)).x;
    float R = texture(u_vel, v_uv + vec2(u_texel.x, 0.0)).x;
    float T = texture(u_vel, v_uv + vec2(0.0, u_texel.y)).y;
    float B = texture(u_vel, v_uv - vec2(0.0, u_texel.y)).y;
    fragColor = vec4(0.5 * ((R - L) + (T - B)), 0.0, 0.0, 1.0);
  }
`,pt=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  out vec4 fragColor;
  uniform sampler2D u_pressure;
  uniform sampler2D u_div;
  uniform vec2 u_texel;
  void main() {
    float L = texture(u_pressure, v_uv - vec2(u_texel.x, 0.0)).x;
    float R = texture(u_pressure, v_uv + vec2(u_texel.x, 0.0)).x;
    float T = texture(u_pressure, v_uv + vec2(0.0, u_texel.y)).x;
    float B = texture(u_pressure, v_uv - vec2(0.0, u_texel.y)).x;
    float div = texture(u_div, v_uv).x;
    fragColor = vec4((L + R + B + T - div) * 0.25, 0.0, 0.0, 1.0);
  }
`,ht=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  out vec4 fragColor;
  uniform sampler2D u_pressure;
  uniform sampler2D u_vel;
  uniform vec2 u_texel;
  void main() {
    float L = texture(u_pressure, v_uv - vec2(u_texel.x, 0.0)).x;
    float R = texture(u_pressure, v_uv + vec2(u_texel.x, 0.0)).x;
    float T = texture(u_pressure, v_uv + vec2(0.0, u_texel.y)).x;
    float B = texture(u_pressure, v_uv - vec2(0.0, u_texel.y)).x;
    vec2 vel = texture(u_vel, v_uv).xy;
    vel -= 0.5 * vec2(R - L, T - B);
    fragColor = vec4(vel, 0.0, 1.0);
  }
`,vt=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  out vec4 fragColor;
  uniform sampler2D u_dye;
  uniform vec2 u_center;
  uniform float u_aspect;
  uniform float u_dt;
  uniform float u_time;
  uniform float u_charge;
  uniform float u_radius;
  uniform float u_flare;
  uniform float u_mode;
  uniform float u_postSmoke;
  ${Be}
  void main() {
    vec4 dye = texture(u_dye, v_uv);
    vec2 p = (v_uv - u_center) * vec2(u_aspect, 1.0);
    float n = fbm4(p * 6.5 + vec2(u_time * 0.35, -u_time * 0.85));

    // 1) Continuous tapered candle flame rising from top-center of Hold button (smoothly crossfades during ignition \u2014 ZERO pop!)
    float nozzlePower = (u_mode < 0.5) ? smoothstep(0.58, 1.0, u_charge) : u_flare;
    if (nozzlePower > 0.002) {
      float nozzle = exp(-sq(p.x * 18.0)) * exp(-sq((p.y - 0.02) * 22.0)) * pow(nozzlePower, 1.2);
      dye.r += nozzle * (0.75 + 0.45 * n) * 5.2 * u_dt * 3.6;
    }

    // 3) Asymmetric Active Burn Front:
    
    //    - Top arc stays tight & clean (blue-indigo rim + crisp black soot dots, NO giant purple fog!)
    if (u_radius > 0.0005 && ((u_mode > 0.5 && u_mode < 1.5) || u_mode > 2.5)) {
      float dist = length(p);
      vec2 dir = dist > 0.0001 ? p / dist : vec2(1.0, 0.0);
      float edgeR = computeEdgeRadius(dir, p, u_radius, u_time);
      float sd = dist - edgeR;
      float edgeFade = smoothstep(0.0, 0.055, u_radius) * (1.0 - smoothstep(1.35, 1.85, u_radius));
      float rim = exp(-sq((sd + 0.003) / 0.024)) * edgeFade;

      
      float pillarPattern = smoothstep(0.34, 0.74, fbm4(vec2(p.x * 10.5 + u_time * 0.18, p.y * 2.8 - u_time * 1.05)));
      float bottomWeight = (1.0 - smoothstep(-0.75, 0.22, dir.y));
      float injectStrength = mix(0.28, 1.95 * (0.35 + 1.25 * pillarPattern), bottomWeight);
      if (u_mode > 2.5) {
        injectStrength *= mix(1.0, 1.55, bottomWeight);
      }

      dye.r += rim * injectStrength * (0.55 + 0.65 * n) * u_dt * 4.4;
      dye.g += rim * (0.22 + 0.45 * n) * u_dt * (u_mode > 2.5 ? 2.0 : 0.45);

      // Damp fire deep in the center (sd < -0.14) so Sign in / Email / Continue stay crystal-clear while bottom tongues lick ~16% inward!
      float deepInterior = (1.0 - smoothstep(-0.22, -0.11, sd));
      dye.r *= (1.0 - deepInterior * min(1.0, u_dt * 14.0));
    }

    
    if (u_postSmoke > 0.01 && u_mode < 0.5) {
      float wispSrc = exp(-sq(p.x * 11.0)) * exp(-sq((p.y + 0.045) * 14.0)) * u_postSmoke;
      dye.g += wispSrc * (0.5 + 0.8 * n) * u_dt * 2.6;
    }

    // Fast crisp cooling so flames stay tight & sculpted around the burn rim
    dye.r = max(0.0, dye.r - u_dt * 4.4);
    dye.g = max(0.0, dye.g - u_dt * 0.28);
    dye = clamp(dye, 0.0, 2.6);
    fragColor = dye;
  }
`,gt=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  out vec4 fragColor;
  uniform sampler2D u_dye;
  uniform vec2 u_res;
  uniform vec2 u_center;
  uniform float u_time;
  uniform float u_radius;
  uniform float u_mode;
  uniform float u_charge;
  ${Be}
  void main() {
    vec4 dye = texture(u_dye, v_uv);
    float heat = dye.r;

    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = (v_uv - u_center) * vec2(aspect, 1.0);
    float dist = length(p);
    vec2 dir = dist > 0.0001 ? p / dist : vec2(1.0, 0.0);

    float insideHole = 0.0;
    float rimBoost = 0.0;
    if (u_radius > 0.0005 && ((u_mode > 0.5 && u_mode < 1.5) || u_mode > 2.5)) {
      float edgeR = computeEdgeRadius(dir, p, u_radius, u_time);
      float sd = dist - edgeR;
      float startRamp = smoothstep(0.0, 0.055, u_radius);
      float edgeFade = startRamp * (1.0 - smoothstep(1.35, 1.85, u_radius));
      insideHole = (1.0 - smoothstep(-0.015, 0.015, sd)) * startRamp;
      // Smoothly fade in center-masking as hole widens (0.06..0.22) so rising candle flame NEVER gets chopped!
      float rimZone = smoothstep(-0.12, -0.015, sd) * (1.0 - smoothstep(0.02, 0.14, sd));
      float maskBlend = smoothstep(0.06, 0.22, u_radius);
      heat *= mix(1.0, rimZone, maskBlend);
      // Smooth luminous fire lip modulated by noise
      float lipNoise = 0.45 + 0.85 * fbm4(p * 7.5 + vec2(u_time * 0.2, -u_time * 0.6));
      rimBoost = exp(-sq((sd + 0.003) / 0.012)) * edgeFade * lipNoise * 0.85;
    }

    if (u_mode > 1.5 && u_mode < 2.5) {
      rimBoost = 0.0;
    }

    float totalH = heat + rimBoost;

    // Over WHITE page: ethereal pastel peach-apricot tip -> soft blush pink -> pure blinding white (NO dark purple!)
    vec3 wOut  = vec3(1.02, 0.78, 0.70);
    vec3 wMid  = vec3(1.12, 0.80, 0.92);
    vec3 wCore = vec3(2.40, 2.38, 2.42);

    
    vec3 dOut  = vec3(0.95, 0.24, 0.52);
    vec3 dMid  = vec3(1.35, 0.58, 0.82);
    vec3 dCore = vec3(2.50, 2.45, 2.52);

    vec3 cOut  = mix(wOut,  dOut,  insideHole);
    vec3 cMid  = mix(wMid,  dMid,  insideHole);
    vec3 cCore = mix(wCore, dCore, insideHole);

    vec3 col = mix(vec3(0.0), cOut,  smoothstep(0.08, 0.34, totalH));
    col      = mix(col,       cMid,  smoothstep(0.28, 0.68, totalH));
    col      = mix(col,       cCore, smoothstep(0.58, 1.15, totalH));

    float a = clamp(smoothstep(0.08, 0.62, totalH), 0.0, 1.0);
    fragColor = vec4(col * a, a);
  }
`,bt=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  out vec4 fragColor;
  uniform sampler2D u_tex;
  uniform vec2 u_texel;
  uniform float u_offset;
  void main() {
    vec2 d = u_texel * u_offset;
    vec4 s = texture(u_tex, v_uv) * 4.0;
    s += texture(u_tex, v_uv + vec2(-d.x, -d.y));
    s += texture(u_tex, v_uv + vec2( d.x, -d.y));
    s += texture(u_tex, v_uv + vec2(-d.x,  d.y));
    s += texture(u_tex, v_uv + vec2( d.x,  d.y));
    fragColor = s / 8.0;
  }
`,xt=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  out vec4 fragColor;
  uniform sampler2D u_hdr0;
  uniform sampler2D u_hdr1;
  uniform sampler2D u_hdr2;
  uniform sampler2D u_hdr3;
  uniform sampler2D u_dye;
  uniform float u_mode;
  void main() {
    vec4 b0 = texture(u_hdr0, v_uv);
    vec4 b1 = texture(u_hdr1, v_uv);
    vec4 b2 = texture(u_hdr2, v_uv);
    vec4 b3 = texture(u_hdr3, v_uv);

    // Creamy volumetric HDR fire bloom: crisp white cores with silky coral-pink/magenta halo
    vec3 hdr = b0.rgb * 0.78 + b1.rgb * 0.34 + b2.rgb * 0.15 + b3.rgb * 0.05;
    float lum = max(hdr.r, max(hdr.g, hdr.b));

    vec3 mapped = hdr / (1.0 + hdr * 0.32);
    float alpha = clamp(smoothstep(0.05, 0.85, lum * 0.96), 0.0, 0.96);

    fragColor = vec4(mapped * alpha, alpha);
  }
`,_t=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  out vec4 fragColor;
  uniform sampler2D u_dye;
  uniform vec2 u_res;
  uniform vec2 u_center;
  uniform float u_time;
  uniform float u_radius;
  uniform float u_mode;
  ${Be}
  void main() {
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = (v_uv - u_center) * vec2(aspect, 1.0);
    float dist = length(p);
    vec2 dir = dist > 0.0001 ? p / dist : vec2(1.0, 0.0);

    vec4 dye = texture(u_dye, v_uv);
    vec3 col = vec3(0.0);
    float alpha = 0.0;

    
    if (u_mode < 0.5 || u_mode > 2.5) {
      float s = smoothstep(0.02, 0.85, dye.g);
      float smokeA = clamp(s * 0.34, 0.0, 0.38);
      col = vec3(0.76, 0.76, 0.78);
      alpha = smokeA;
    }

    
    if (u_mode > 1.5 && u_mode < 2.5) {
      fragColor = vec4(0.0, 0.0, 0.0, 1.0);
      return;
    }

    // 3) Synchronized Torn-Paper Burn Edge + Cracks + Black Void
    if (u_radius > 0.002 && ((u_mode > 0.5 && u_mode < 1.5) || u_mode > 2.5)) {
      float isRev = u_mode > 2.5 ? 1.0 : 0.0;
      float edgeR = computeEdgeRadius(dir, p, u_radius, u_time);
      float sd = dist - edgeR;
      float edgeFade = (1.0 - smoothstep(1.35, 1.85, u_radius)) * smoothstep(0.0, 0.025, u_radius);
      float nFine = fbm4(p * 18.0 + vec2(u_time * 0.06, -u_time * 0.14));

      
      
      float revTopSide = mix(0.45, 1.15, smoothstep(-0.6, 0.5, dir.y));
      float scorchSpan = mix(0.016, 0.155 * revTopSide, isRev);
      float scorchMask = (1.0 - smoothstep(0.002, scorchSpan, sd)) * smoothstep(-0.005, 0.004, sd) * edgeFade;
      float scorchStreak = mix(0.9 + 0.2 * nFine, 0.45 + 0.85 * fbm4(vec2(p.x * 7.0, p.y * 2.5 - u_time * 0.35)), isRev);
      float scorchA = clamp(scorchMask * scorchStreak * mix(0.96, 1.12, isRev), 0.0, 0.96);

      vec3 toastLight = vec3(0.84, 0.60, 0.30);
      vec3 toastMid   = vec3(0.44, 0.22, 0.07);
      vec3 toastDark  = vec3(0.11, 0.05, 0.02);
      float st = clamp(sd / max(scorchSpan, 0.001), 0.0, 1.0);
      vec3 scorchCol = mix(toastDark, mix(toastMid, toastLight, smoothstep(0.25, 0.85, st)), smoothstep(0.0, 0.75, st));

      // Razor-sharp glowing combustion hairline
      float hairline = exp(-sq((sd - 0.001) / 0.0055)) * edgeFade;
      vec3 hairlineCol = mix(vec3(1.0, 0.60, 0.22), vec3(1.0, 0.98, 0.95), clamp(hairline * 1.4, 0.0, 1.0));

      // Ultra-fine, subtle dark-orange/crimson charcoal ember cracks ONLY in a narrow charred strip (never a neon grid!)
      float vEdge = voronoiCrack(p * 42.0 + vec2(0.0, -u_time * 0.03));
      float crack = (1.0 - smoothstep(0.0, 0.06, vEdge)) * smoothstep(0.32, 0.72, nFine);
      float crackBand = smoothstep(-0.052, -0.012, sd) * (1.0 - smoothstep(-0.008, 0.002, sd)) * edgeFade;
      vec3 crackCol = mix(vec3(0.65, 0.14, 0.22), vec3(0.95, 0.46, 0.14), nFine) * crack * crackBand * 0.62;

      // Pure black void + moody midnight-indigo inner rim (matches frame_6.0!)
      float holeMask = (1.0 - smoothstep(-0.004, 0.004, sd)) * smoothstep(0.0, 0.032, u_radius);
      float blueIndigo = exp(-sq((sd + 0.022) / 0.034)) * (1.0 - smoothstep(-0.010, 0.005, sd)) * edgeFade;
      vec3 haloTint = mix(vec3(0.24, 0.06, 0.38), vec3(0.10, 0.10, 0.44), smoothstep(-0.2, 0.7, dir.y));

      vec3 innerCol = vec3(0.0);
      innerCol += haloTint * blueIndigo * (0.72 + 0.35 * dye.r);
      innerCol += crackCol;

      float burnAlpha = clamp(max(holeMask, max(scorchA, hairline * 0.96)), 0.0, 1.0);
      vec3 burnCol = mix(scorchCol, innerCol, holeMask);
      burnCol += hairlineCol * hairline * 0.92;

      col = mix(col, burnCol, burnAlpha);
      alpha = max(alpha, burnAlpha);
    }

    fragColor = vec4(col * alpha, alpha);
  }
`,$={},f={},Pe=null;function Z(t,i){function o(r,s){let d=e.createShader(r);return j.shaders.push(d),e.shaderSource(d,s),e.compileShader(d),e.getShaderParameter(d,e.COMPILE_STATUS)?d:(console.error("GLSL Error:",e.getShaderInfoLog(d)),null)}let l=o(e.VERTEX_SHADER,ut),p=o(e.FRAGMENT_SHADER,t);if(!l||!p)return null;let u=e.createProgram();if(j.programs.push(u),e.attachShader(u,l),e.attachShader(u,p),e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS))return console.error("Link Error:",e.getProgramInfoLog(u)),null;let c={};for(let r=0;r<i.length;r++)c[i[r]]=e.getUniformLocation(u,i[r]);return{program:u,u:c}}function de(t,i){let o=e.createTexture();j.textures.push(o),e.bindTexture(e.TEXTURE_2D,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,t,i,0,e.RGBA,e.HALF_FLOAT,null);let l=e.createFramebuffer();return j.framebuffers.push(l),e.bindFramebuffer(e.FRAMEBUFFER,l),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0),e.viewport(0,0,t,i),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),{fb:l,tex:o,w:t,h:i}}function qe(t,i){let o=de(t,i),l=de(t,i);return{w:t,h:i,get read(){return o},get write(){return l},swap(){let p=o;o=l,l=p}}}function yt(){if(!e||!Xe)return!1;Pe=e.createVertexArray(),j.vaos.push(Pe),e.bindVertexArray(Pe);let t=e.createBuffer();j.buffers.push(t),e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),$={advect:Z(ct,["u_vel","u_src","u_texel","u_dt","u_dissipation"]),curl:Z(dt,["u_vel","u_texel"]),forces:Z(ft,["u_vel","u_curl","u_dye","u_texel","u_center","u_aspect","u_dt","u_time","u_charge","u_radius","u_mode"]),div:Z(mt,["u_vel","u_texel"]),pressure:Z(pt,["u_pressure","u_div","u_texel"]),gradSub:Z(ht,["u_pressure","u_vel","u_texel"]),dyeInject:Z(vt,["u_dye","u_center","u_aspect","u_dt","u_time","u_charge","u_radius","u_flare","u_mode","u_postSmoke"]),bloomExtract:Z(gt,["u_dye","u_res","u_center","u_time","u_radius","u_mode","u_charge"]),kawase:Z(bt,["u_tex","u_texel","u_offset"]),bloomComp:Z(xt,["u_hdr0","u_hdr1","u_hdr2","u_hdr3","u_dye","u_mode"]),baseComp:Z(_t,["u_dye","u_res","u_center","u_time","u_radius","u_mode"])};let i=256;return f={vel:qe(i,i),dye:qe(i,i),curl:de(i,i),div:de(i,i),pressure:qe(i,i),hdr0:de(256,256),hdr1:de(128,128),hdr2:de(64,64),hdr3:de(32,32)},Object.values($).every(Boolean)}let Ie=yt();function M(t,i){e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,i)}function X(t){t?(e.bindFramebuffer(e.FRAMEBUFFER,t.fb),e.viewport(0,0,t.w,t.h)):(e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,_.width,_.height)),e.bindVertexArray(Pe),e.drawArrays(e.TRIANGLES,0,6)}let g="delete",ae=!1,E=0,q=0,Oe=0,fe=0,H=0,se=0,De=0,le=0,Ce=performance.now(),Ye=4.7,ze=1.25,Ve=4.7,Y=S.clientWidth||720,U=S.clientHeight||540,Se=Math.min(D.devicePixelRatio||1,2),I={x:Y*.5,y:U*.54},xe={left:0,right:0,top:0,bottom:0};function Je(){let t=O.rect(w);t.width>0&&t.height>0?(I.x=t.left+t.width*.5,I.y=t.top+t.height*.5):(I.x=Y*.5,I.y=U*.54);let i=O.rect($e);i.width>0&&(xe=i)}function He(){Y=S.clientWidth||720,U=S.clientHeight||540,Se=Math.min(D.devicePixelRatio||1,2);let t=Math.round(Y*Se),i=Math.round(U*Se);_.width=t,_.height=i,ne.width=t,ne.height=i,W.width=t,W.height=i,ce.width=t,ce.height=i,n.setTransform(Se,0,0,Se,0,0),Je()}function Ke(t,i){if(t<=.002){b.style.clipPath="circle(0px at 50% 50%)";return}if(t>=(i||1.8)*.96){b.style.clipPath="none";return}let o=96,l=[];for(let p=0;p<o;p++){let u=p/o*Math.PI*2,c=Math.cos(u),r=Math.sin(u),s=Math.max(0,P(c,r,t,le)-.008),d=I.x+c*s*U,v=I.y-r*s*U;l.push(`${d.toFixed(1)}px ${v.toFixed(1)}px`)}b.style.clipPath=`polygon(${l.join(",")})`}let Q=[],wt=780;function Ge(t,i){let o=[];for(let l=0;l<t;l++){let p=l/t*Math.PI*2+(Math.random()-.5)*.52,u=i*(.42+Math.random()*.78);o.push({x:Math.cos(p)*u,y:Math.sin(p)*u})}return o}function ke(t,i,o,l,p){if(Q.length>=wt)return;let u=Math.random()*Math.PI*2,c=l||0,r=p||0;if(o==="scrap"){let s=1.8+Math.random()*4.2;Q.push({type:"scrap",x:t,y:i,vx:c+(Math.random()-.5)*44+Math.cos(u)*18,vy:r-24-Math.random()*76,size:s,rot:Math.random()*Math.PI*2,vrot:(Math.random()-.5)*4.8,tilt:Math.random()*Math.PI*2,vtilt:(Math.random()-.5)*5.6,life:0,maxLife:1.4+Math.random()*2.4,glowing:Math.random()<.7,hollow:Math.random()<.45,shape:Ge(6,s)})}else if(o==="soot"){let s=.7+Math.random()*1.8;Q.push({type:"soot",x:t,y:i,vx:c+(Math.random()-.5)*62,vy:r-42-Math.random()*108,size:s,rot:Math.random()*Math.PI*2,vrot:(Math.random()-.5)*6,tilt:Math.random()*Math.PI,vtilt:(Math.random()-.5)*5,life:0,maxLife:.9+Math.random()*1.8,shape:Ge(4,s)})}else if(o==="spark"){let s=.7+Math.random()*1.8;Q.push({type:"spark",x:t,y:i,vx:c+(Math.random()-.5)*64+Math.cos(u)*24,vy:r-42-Math.random()*110,size:s,rot:0,vrot:0,tilt:0,vtilt:0,life:0,maxLife:.7+Math.random()*1.6,whiteHot:Math.random()<.38,shape:null})}else{let s=1+Math.random()*2.8,d=Math.random()<.22;Q.push({type:"residual",x:t!==null?t:Math.random()*Y,y:i!==null?i:Math.random()*U,vx:(Math.random()-.5)*16,vy:-10-Math.random()*24,size:s,rot:Math.random()*Math.PI*2,vrot:(Math.random()-.5)*2,tilt:Math.random()*Math.PI*2,vtilt:(Math.random()-.5)*2.5,life:0,maxLife:1.8+Math.random()*1.8,warm:d,shape:Ge(5,s)})}}function Ze(t,i,o){for(let l=0;l<t;l++){let p=Math.random()*Math.PI*2,u=Math.cos(p),c=Math.sin(p),r=P(u,c,i,le),s=(Math.random()-.45)*.04,d=(r+s)*U,v=I.x+u*d,L=I.y-c*d;if(v<-40||v>Y+40||L<-40||L>U+40)continue;let Te=c>.15,ye=Math.random();Te&&ye<.72?ke(v,L,"soot",u*22,-48):ye<.8?ke(v,L,"scrap",o?-u*22:u*16,-16):ke(v,L,"spark",o?-u*28:u*22,-32)}}function Mt(t,i){return xe.width>0&&t>=xe.left+4&&t<=xe.right-4&&i>=xe.top+2&&i<=xe.bottom-2}function Et(t){n.clearRect(0,0,Y,U);for(let i=Q.length-1;i>=0;i--){let o=Q[i];if(o.life+=t,o.life>=o.maxLife){Q.splice(i,1);continue}let l=o.life/o.maxLife,p=Math.sin(le*2.1+o.y*.015+o.x*.005)*26,u=Math.cos(le*1.6+o.x*.012)*10;o.x+=(o.vx+p)*t,o.y+=(o.vy+u)*t,o.vx*=1-t*.55,o.rot+=o.vrot*t,o.tilt+=o.vtilt*t;let c=Math.min(1,l*5.5)*Math.pow(1-l,1.3);if(!(c<=.01)){if(o.type==="scrap"){n.save(),n.translate(o.x,o.y),n.rotate(o.rot);let r=.24+.76*Math.abs(Math.cos(o.tilt));n.scale(1,r);let s=o.shape;n.beginPath(),n.moveTo(s[0].x,s[0].y);for(let d=1;d<s.length;d++)n.lineTo(s[d].x,s[d].y);if(n.closePath(),o.hollow&&o.glowing&&l<.75)n.fillStyle=`rgba(36, 20, 14, ${c*.75})`,n.fill(),n.strokeStyle=`rgba(255, 192, 88, ${c*(1-l*.6)})`,n.lineWidth=1.6,n.stroke(),n.beginPath(),n.arc(0,0,o.size*.34,0,Math.PI*2),n.fillStyle=`rgba(255, 240, 200, ${c*(1-l)*.85})`,n.fill();else if(n.fillStyle=`rgba(18, 13, 12, ${c*.94})`,n.fill(),o.glowing&&l<.78){let d=(1-l/.78)*c;n.strokeStyle=`rgba(255, 165, 58, ${d*.98})`,n.lineWidth=1.3,n.stroke()}n.restore()}else if(o.type==="soot"){n.save(),n.translate(o.x,o.y),n.rotate(o.rot);let r=.3+.7*Math.abs(Math.cos(o.tilt));n.scale(1,r);let s=o.shape;n.beginPath(),n.moveTo(s[0].x,s[0].y);for(let d=1;d<s.length;d++)n.lineTo(s[d].x,s[d].y);n.closePath(),n.fillStyle=`rgba(16, 12, 11, ${c*.92})`,n.fill(),n.restore()}else if(o.type==="spark"){let r=o.size*2.6,s=n.createRadialGradient(o.x,o.y,0,o.x,o.y,r);o.whiteHot?(s.addColorStop(0,`rgba(255, 254, 245, ${c})`),s.addColorStop(.38,`rgba(255, 212, 125, ${c*.88})`),s.addColorStop(1,"rgba(255, 110, 30, 0)")):(s.addColorStop(0,`rgba(255, 228, 138, ${c})`),s.addColorStop(.45,`rgba(255, 132, 34, ${c*.82})`),s.addColorStop(1,"rgba(220, 48, 15, 0)")),n.fillStyle=s,n.beginPath(),n.arc(o.x,o.y,r,0,Math.PI*2),n.fill()}else if(o.type==="residual"){let r=c*(o.warm?.85:.62);if(r<=.01)continue;let s=g==="signin"&&Mt(o.x,o.y);n.save(),n.translate(o.x,o.y),n.rotate(o.rot);let d=.28+.72*Math.abs(Math.cos(o.tilt));if(n.scale(1,d),o.warm&&!s){let v=n.createRadialGradient(0,0,0,0,0,o.size*2.4);v.addColorStop(0,`rgba(255, 226, 178, ${r})`),v.addColorStop(.45,`rgba(232, 138, 72, ${r*.6})`),v.addColorStop(1,"rgba(180, 68, 28, 0)"),n.fillStyle=v,n.beginPath(),n.arc(0,0,o.size*2.4,0,Math.PI*2),n.fill()}else{let v=o.shape;n.beginPath(),n.moveTo(v[0].x,v[0].y);for(let L=1;L<v.length;L++)n.lineTo(v[L].x,v[L].y);n.closePath(),n.fillStyle=s?`rgba(42, 42, 46, ${r*.92})`:`rgba(202, 202, 210, ${r})`,n.fill()}n.restore()}}}}function he(){let t=Math.max(0,Math.min(1,E));if(Ae.style.clipPath=`inset(0 ${((1-t)*100).toFixed(2)}% 0 0)`,Le.style.opacity=fe.toFixed(3),t>.005){let i=w.offsetWidth||174;be.style.opacity=Math.min(1,t*3.5).toFixed(2),be.style.transform=`translateX(${(t*i-6).toFixed(1)}px)`;let o=Math.max(0,(t-.5)/.5);if(Ee.style.opacity=(o*.95).toFixed(2),o>.01){let l=o*o;w.style.boxShadow=`
        0 0 ${4+l*14}px rgba(255, 130, 50, ${(l*.52).toFixed(2)}),
        0 0 ${12+l*28}px rgba(215, 110, 195, ${(l*.35).toFixed(2)})
      `}else w.style.boxShadow="";if(t>.7&&ae){let l=(t-.7)*2;w.style.transform=`scale(0.986) translate(${((Math.random()-.5)*l).toFixed(2)}px, ${((Math.random()-.5)*l).toFixed(2)}px)`}else ae?w.style.transform="scale(0.986)":w.style.transform=""}else be.style.opacity="0",Ee.style.opacity="0",w.style.boxShadow="",w.style.transform=""}function Qe(){ae=!1,w.classList.remove("is-holding"),g="burning",z(ue),G=null,_e(),q=0,H=0,De=1,se=0,fe=0,b.classList.remove("is-active"),b.classList.add("is-burning"),b.style.clipPath="circle(0px at 50% 50%)",re.textContent="",re.classList.remove("visible"),ee()?(et(),me()):te()}function et(){g="signin",_e(),k.onStateChange?.("signin"),q=0,Oe=0,E=0,oe.classList.remove("is-ignited"),he(),b.classList.remove("is-burning"),b.classList.add("is-active"),b.style.clipPath="none",Me.setAttribute("aria-hidden","true"),Je(),J&&(K.focus({preventScroll:!0}),J=!1)}function Rt(){g==="signin"&&(g="restoring",_e(),q=0,se=0,re.textContent="",re.classList.remove("visible"),b.classList.remove("is-active"),b.classList.add("is-burning"),oe.classList.remove("is-ignited"),K.blur(),ee()?(tt(),me()):te())}function tt(){g="delete",_e(),k.onStateChange?.("delete"),q=0,H=0,E=0,fe=.85,se=1,he(),b.classList.remove("is-burning","is-active"),b.style.clipPath="circle(0px at 50% 50%)",b.setAttribute("aria-hidden","true"),J&&(w.focus({preventScroll:!0}),J=!1)}function Ft(t){if(!Ie||ee()){b.style.background="#000",ie.clearRect(0,0,_.width,_.height);return}let i=Y/Math.max(U,1),o=I.x/Math.max(Y,1),l=1-I.y/Math.max(U,1),p=g==="delete"?0:g==="burning"?1:g==="signin"?2:3,u=1/f.vel.w,c=1/f.vel.h;e.disable(e.BLEND);{let r=$.curl;e.useProgram(r.program),M(0,f.vel.read.tex),e.uniform1i(r.u.u_vel,0),e.uniform2f(r.u.u_texel,u,c),X(f.curl)}{let r=$.forces;e.useProgram(r.program),M(0,f.vel.read.tex),M(1,f.curl.tex),M(2,f.dye.read.tex),e.uniform1i(r.u.u_vel,0),e.uniform1i(r.u.u_curl,1),e.uniform1i(r.u.u_dye,2),e.uniform2f(r.u.u_texel,u,c),e.uniform2f(r.u.u_center,o,l),e.uniform1f(r.u.u_aspect,i),e.uniform1f(r.u.u_dt,t),e.uniform1f(r.u.u_time,le),e.uniform1f(r.u.u_charge,E),e.uniform1f(r.u.u_radius,H),e.uniform1f(r.u.u_mode,p),X(f.vel.write),f.vel.swap()}{let r=$.div;e.useProgram(r.program),M(0,f.vel.read.tex),e.uniform1i(r.u.u_vel,0),e.uniform2f(r.u.u_texel,u,c),X(f.div)}{let r=$.pressure;e.useProgram(r.program),M(1,f.div.tex),e.uniform1i(r.u.u_div,1),e.uniform2f(r.u.u_texel,u,c);for(let s=0;s<14;s++)M(0,f.pressure.read.tex),e.uniform1i(r.u.u_pressure,0),X(f.pressure.write),f.pressure.swap()}{let r=$.gradSub;e.useProgram(r.program),M(0,f.pressure.read.tex),M(1,f.vel.read.tex),e.uniform1i(r.u.u_pressure,0),e.uniform1i(r.u.u_vel,1),e.uniform2f(r.u.u_texel,u,c),X(f.vel.write),f.vel.swap()}{let r=$.advect;e.useProgram(r.program),M(0,f.vel.read.tex),M(1,f.vel.read.tex),e.uniform1i(r.u.u_vel,0),e.uniform1i(r.u.u_src,1),e.uniform2f(r.u.u_texel,u,c),e.uniform1f(r.u.u_dt,t),e.uniform1f(r.u.u_dissipation,.972),X(f.vel.write),f.vel.swap()}{let r=$.advect;e.useProgram(r.program),M(0,f.vel.read.tex),M(1,f.dye.read.tex),e.uniform1i(r.u.u_vel,0),e.uniform1i(r.u.u_src,1),e.uniform2f(r.u.u_texel,u,c),e.uniform1f(r.u.u_dt,t),e.uniform1f(r.u.u_dissipation,.99),X(f.dye.write),f.dye.swap()}{let r=$.dyeInject;e.useProgram(r.program),M(0,f.dye.read.tex),e.uniform1i(r.u.u_dye,0),e.uniform2f(r.u.u_center,o,l),e.uniform1f(r.u.u_aspect,i),e.uniform1f(r.u.u_dt,t),e.uniform1f(r.u.u_time,le),e.uniform1f(r.u.u_charge,E),e.uniform1f(r.u.u_radius,H),e.uniform1f(r.u.u_flare,De),e.uniform1f(r.u.u_mode,p),e.uniform1f(r.u.u_postSmoke,se),X(f.dye.write),f.dye.swap()}{let r=$.bloomExtract;e.useProgram(r.program),M(0,f.dye.read.tex),e.uniform1i(r.u.u_dye,0),e.uniform2f(r.u.u_res,_.width,_.height),e.uniform2f(r.u.u_center,o,l),e.uniform1f(r.u.u_time,le),e.uniform1f(r.u.u_radius,H),e.uniform1f(r.u.u_mode,p),e.uniform1f(r.u.u_charge,E),X(f.hdr0);let s=$.kawase;e.useProgram(s.program);let d=[f.hdr0,f.hdr1,f.hdr2,f.hdr3];for(let v=0;v<3;v++)M(0,d[v].tex),e.uniform1i(s.u.u_tex,0),e.uniform2f(s.u.u_texel,1/d[v].w,1/d[v].h),e.uniform1f(s.u.u_offset,1.3+v*.65),X(d[v+1])}{e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,_.width,_.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT);let r=$.bloomComp;e.useProgram(r.program),M(0,f.hdr0.tex),M(1,f.hdr1.tex),M(2,f.hdr2.tex),M(3,f.hdr3.tex),M(4,f.dye.read.tex),e.uniform1i(r.u.u_hdr0,0),e.uniform1i(r.u.u_hdr1,1),e.uniform1i(r.u.u_hdr2,2),e.uniform1i(r.u.u_hdr3,3),e.uniform1i(r.u.u_dye,4),e.uniform1f(r.u.u_mode,p),X(null),Fe.clearRect(0,0,W.width,W.height),Fe.drawImage(ne,0,0,W.width,W.height)}{e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,_.width,_.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT);let r=$.baseComp;e.useProgram(r.program),M(0,f.dye.read.tex),e.uniform1i(r.u.u_dye,0),e.uniform2f(r.u.u_res,_.width,_.height),e.uniform2f(r.u.u_center,o,l),e.uniform1f(r.u.u_time,le),e.uniform1f(r.u.u_radius,H),e.uniform1f(r.u.u_mode,p),X(null),ie.clearRect(0,0,_.width,_.height),ie.drawImage(ne,0,0,_.width,_.height)}}function rt(t){if(T=null,N||h.hidden)return;V=!0;let i=Math.max(0,(t-Ce)/1e3),o=Math.min(.033,Math.max(.001,(t-Ce)/1e3));Ce=t,le+=i;let l=Y/Math.max(U,1),p=I.x/Math.max(Y,1),u=1-I.y/Math.max(U,1),c=Math.hypot(Math.max(p,1-p)*l,Math.max(u,1-u))+.48;if(g==="delete"){if(ae){if(E=Math.min(1,E+i/ge()),E>.65&&Math.random()<(E-.6)*1.4){let r=w.offsetWidth||174,s=I.x-r*.5+E*r,d=I.y+(Math.random()-.5)*28;ke(s,d,Math.random()<.6?"spark":"soot",0,-24)}E>=1&&Qe()}else E>0&&(E=Math.max(0,E-o*2.4));fe>0&&(fe=Math.max(0,fe-o*1.5)),se>0&&(se=Math.max(0,se-o*.38)),he()}else if(g==="burning"){q+=i,De=Math.max(0,De-o*1.25);let r=Math.min(1,q/Ye);if(H=Math.pow(r,1.75)*c,Ke(H,c),q>.12&&!oe.classList.contains("is-ignited")&&oe.classList.add("is-ignited"),r>.04&&r<.92){let d=Math.round((6+r*20)*(o*60));Ze(Math.min(d,26),H,!1)}q>=Ye&&et()}else if(g==="signin")Oe+=i,H=c+.2;else if(g==="restoring"){if(q+=i,q<=ze){H=c+.12;let r=q/ze,s=Math.round((6+r*20)*(o*60));for(let d=0;d<Math.min(s,26);d++){let v=Math.random()*Y,L=Math.random()*U,Te=(I.x-v)*.22,ye=(I.y-L)*.22;ke(v,L,Math.random()<.65?"spark":"scrap",Te,ye-18)}}else{let r=Math.min(1,(q-ze)/(Ve-ze));if(H=(1-Math.pow(r,.88))*c,Ke(H,c),r>.78&&(fe=Math.min(.85,(r-.78)/.22*.85),he()),r<.95){let d=Math.round(16*(1-r*.5)*(o*60));Ze(Math.min(d,22),H,!0)}}q>=Ve&&tt()}Ft(o),Et(o),S.dataset.progress=E.toFixed(3),V=!1,ae||E>0||g==="burning"||g==="restoring"||g==="signin"&&Oe<3.5||g==="delete"&&se>0||Q.length?T=B(rt):me()}function _e(){S.dataset.state=g;for(let[t,i]of[[Me,g==="delete"],[b,g==="signin"]])!i&&t.contains(h.activeElement)&&h.activeElement.blur(),t.inert=!i,t.setAttribute("aria-hidden",String(!i))}function me(){for(let t of[_,W,ce])t.getContext("2d").clearRect(0,0,t.width,t.height);g==="signin"&&(ie.fillStyle="#000",ie.fillRect(0,0,_.width,_.height)),S.dataset.progress=E.toFixed(3)}function We(t){if(ve(),T!==null&&F(T),T=null,Q.length=0,E=0,fe=0,se=0,g=t,Oe=4,q=0,H=0,oe.classList.remove("is-ignited"),b.classList.remove("is-burning"),b.classList.toggle("is-active",t==="signin"),b.style.clipPath=t==="signin"?"none":"circle(0px at 50% 50%)",Ie){for(let i of Object.values(f))for(let o of i.read?[i.read,i.write]:[i])e.bindFramebuffer(e.FRAMEBUFFER,o.fb),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT);e.bindFramebuffer(e.FRAMEBUFFER,null)}_e(),he(),me()}function nt(t){g!=="delete"||ae||h.hidden||t.type==="pointerdown"&&(t.button!==0||t.isPrimary===!1)||(ae=!0,J=t.isTrusted,G=t.type==="pointerdown"?t.pointerId:null,w.classList.add("is-holding"),G!==null&&t.isTrusted&&w.setPointerCapture(G),ee()?(E=.5,he(),ue=C(()=>{ae&&Qe()},ge()*1e3)):te())}function ve(t){t?.pointerId!==void 0&&G!==null&&t.pointerId!==G||(z(ue),ue=null,G=null,ae=!1,w.classList.remove("is-holding"),ee()?(E=0,he()):E>0&&te())}x(w,"pointerdown",nt);for(let t of["pointerup","pointercancel","lostpointercapture"])x(w,t,ve);x(w,"blur",()=>ve()),x(D,"blur",()=>ve()),x(w,"keydown",t=>{(t.code==="Space"||t.code==="Enter")&&!t.repeat&&(t.preventDefault(),nt(t)),t.code==="Escape"&&ve()}),x(w,"keyup",t=>{(t.code==="Space"||t.code==="Enter")&&(t.preventDefault(),ve())}),x(Re,"click",t=>{J=t.isTrusted,Rt()}),x(pe,"submit",t=>{t.preventDefault();let i=K.value.trim(),o=!!i&&K.validity.valid;K.setAttribute("aria-invalid",String(!o)),re.textContent=o?"Demo only. No sign-in request was sent.":i?"Enter a valid email address.":"Enter your email address to continue.",re.classList.add("visible"),o||K.focus()}),x(K,"input",()=>{K.removeAttribute("aria-invalid"),re.classList.remove("visible")}),x(h,"visibilitychange",()=>{ve(),h.hidden?(T!==null&&F(T),T=null):(Ce=performance.now(),te())}),x(ne,"webglcontextlost",t=>{t.preventDefault(),Ie=!1,S.dataset.renderer="fallback",b.style.background="#000",Fe.clearRect(0,0,W.width,W.height)});function Ne(){N||(ee()&&We(g==="signin"||g==="burning"?"signin":"delete"),He(),g==="signin"||g==="delete"?me():te())}He(),_e(),me(),S.dataset.renderer=Ie?"webgl2":"fallback",R.state==="signin"&&We("signin");let ot=new O.ResizeObserver(()=>{He(),g==="delete"||g==="signin"?me():te()});return ot.observe(S),x(O.matchMedia("(prefers-reduced-motion:reduce)"),"change",Ne),{refresh:Ne,update(t){N||(k={...k,...t},(t.state==="delete"||t.state==="signin")&&We(t.state),"reducedMotion"in t?Ne():(He(),(g==="delete"||g==="signin")&&me()))},destroy(){if(!N){if(N=!0,z(ue),T!==null&&F(T),ot.disconnect(),Q.length=0,e){for(let[t,i]of[["textures","deleteTexture"],["framebuffers","deleteFramebuffer"],["buffers","deleteBuffer"],["vaos","deleteVertexArray"],["programs","deleteProgram"],["shaders","deleteShader"]])j[t].forEach(o=>e[i](o)),j[t].length=0;e.getExtension("WEBGL_lose_context")?.loseContext()}for(let t of[_,W,ce,ne])t.width=1,t.height=1}}}}function st(O,R={}){let h=at(O,{markup:`\r
  <main class="stage" id="stage">\r
    <!-- Layer 1: White Delete Account Screen -->\r
    <section class="screen" id="screen-delete" aria-label="Delete your account">\r
      <div class="delete-content" id="delete-content">\r
        <p class="user-handle">Keshav, @kshvbgde</p>\r
        <h1 class="delete-title">Delete your account?</h1>\r
        <p class="delete-subtitle">Your 412 links and 38 collections go with it.</p>\r
        <div class="hold-btn-wrap" id="hold-btn-wrap">\r
          <span class="hold-btn-ring" id="hold-btn-ring" aria-hidden="true"></span>\r
          <button\r
            type="button"\r
            class="hold-btn"\r
            id="hold-btn"\r
            aria-label="Hold to delete your account"\r
          >\r
            <span class="hold-btn-label">Hold to delete</span>\r
            <span class="hold-btn-cooldown" id="hold-btn-cooldown" aria-hidden="true"></span>\r
            <span class="hold-btn-fill" id="hold-btn-fill" aria-hidden="true">\r
              <span class="hold-btn-fill-label">Hold to delete</span>\r
            </span>\r
            <span class="hold-btn-spark" id="hold-btn-spark" aria-hidden="true"></span>\r
          </button>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <!-- Layer 2: WebGL2 Navier-Stokes Fluid Smoke + Crisp Burn Edge + Black Void -->\r
    <canvas id="burn-canvas" aria-hidden="true"></canvas>\r
\r
    <!-- Layer 3: Dark Sign In Screen -->\r
    <section class="screen" id="screen-signin" inert aria-label="Sign in" aria-hidden="true">\r
      <div class="signin-content" id="signin-content">\r
        <h1 class="signin-title">Sign in</h1>\r
        <p class="signin-subtitle">Your account is gone.</p>\r
        <form class="signin-form" id="signin-form" novalidate>\r
          <input\r
            type="email"\r
            class="email-input"\r
            id="email-input"\r
            placeholder="Email"\r
            autocomplete="off" aria-describedby="signin-feedback"\r
            aria-label="Email"\r
          />\r
          <button type="submit" class="continue-btn" id="continue-btn">Continue</button>\r
        </form>\r
        <p class="signin-feedback" id="signin-feedback" role="status" aria-live="polite"></p>\r
        <button type="button" class="restore-btn" id="restore-btn">Restore my account</button>\r
      </div>\r
    </section>\r
\r
    <!-- Layer 4: Foreground Multi-Pass HDR Luminous Fire Plumes -->\r
    <canvas id="bloom-canvas" aria-hidden="true"></canvas>\r
\r
    <!-- Layer 5: Foreground Ash, Soot & Glowing Paper Scraps -->\r
    <canvas id="particles-canvas" aria-hidden="true"></canvas>\r
  </main>\r
\r
  `,css:`\r
    :root {\r
      --bg-light: #ffffff;\r
      --bg-dark: #000000;\r
      --text-primary-light: #0e0e10;\r
      --text-secondary-light: #5c5c60;\r
      --text-handle-light: #636366;\r
      --text-primary-dark: #ffffff;\r
      --text-secondary-dark: #86868b;\r
      --text-muted-dark: #78787d;\r
      --input-dark-bg: #18181a;\r
      --input-dark-border: rgba(255, 255, 255, 0.07);\r
      --input-dark-focus: rgba(255, 255, 255, 0.24);\r
      --btn-dark-bg: #111111;\r
      --btn-light-bg: #ffffff;\r
      --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif;\r
    }\r
\r
    *, *::before, *::after {\r
      box-sizing: border-box;\r
      margin: 0;\r
      padding: 0;\r
    }\r
\r
    html, body {\r
      width: 100%;\r
      height: 100%;\r
      overflow: hidden;\r
      background: var(--bg-light);\r
      font-family: var(--font-sans);\r
      -webkit-font-smoothing: antialiased;\r
      -moz-osx-font-smoothing: grayscale;\r
      user-select: none;\r
      -webkit-user-select: none;\r
      touch-action: manipulation;\r
    }\r
\r
    .stage {\r
      position: relative;\r
      width: 100cqw;\r
      height: 100vh;\r
      overflow: hidden;\r
      background: var(--bg-light);\r
    }\r
\r
    .screen {\r
      position: absolute;\r
      inset: 0;\r
      display: flex;\r
      flex-direction: column;\r
      align-items: center;\r
      justify-content: center;\r
      padding: 24px;\r
    }\r
\r
    /* Layer 1: White Delete Account Screen */\r
    #screen-delete {\r
      z-index: 1;\r
      background: var(--bg-light);\r
      color: var(--text-primary-light);\r
    }\r
\r
    .delete-content {\r
      display: flex;\r
      flex-direction: column;\r
      align-items: center;\r
      text-align: center;\r
      transform: translateY(-4px);\r
    }\r
\r
    .user-handle {\r
      font-size: 13.5px;\r
      font-weight: 400;\r
      line-height: 1.35;\r
      color: var(--text-handle-light);\r
      letter-spacing: -0.005em;\r
      margin-bottom: 14px;\r
    }\r
\r
    .delete-title {\r
      font-size: clamp(28px, 4.4cqw, 37px);\r
      font-weight: 700;\r
      line-height: 1.12;\r
      letter-spacing: -0.03em;\r
      color: var(--text-primary-light);\r
      margin-bottom: 12px;\r
    }\r
\r
    .delete-subtitle {\r
      font-size: clamp(14px, 1.8cqw, 15.5px);\r
      font-weight: 400;\r
      line-height: 1.45;\r
      color: var(--text-secondary-light);\r
      letter-spacing: -0.008em;\r
      margin-bottom: 26px;\r
    }\r
\r
    .hold-btn-wrap {\r
      position: relative;\r
      display: inline-flex;\r
      align-items: center;\r
      justify-content: center;\r
      border-radius: 9999px;\r
      transition: opacity 0.18s ease;\r
    }\r
\r
    .hold-btn-wrap.is-ignited {\r
      opacity: 0;\r
      pointer-events: none;\r
    }\r
\r
    .hold-btn-ring {\r
      position: absolute;\r
      inset: -2px;\r
      border-radius: 9999px;\r
      pointer-events: none;\r
      opacity: 0;\r
      background: linear-gradient(90deg, #b83b0a, #ff9924, #ffe699, #a468e6, #6d3da8);\r
      filter: blur(1.4px);\r
    }\r
\r
    .hold-btn {\r
      position: relative;\r
      z-index: 1;\r
      display: inline-flex;\r
      align-items: center;\r
      justify-content: center;\r
      min-width: 174px;\r
      height: 45px;\r
      padding: 0 28px;\r
      border: none;\r
      border-radius: 9999px;\r
      background: var(--btn-dark-bg);\r
      color: #ffffff;\r
      font-family: inherit;\r
      font-size: 14.5px;\r
      font-weight: 500;\r
      letter-spacing: -0.01em;\r
      cursor: pointer;\r
      overflow: hidden;\r
      outline: none;\r
      transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.16s ease;\r
      -webkit-tap-highlight-color: transparent;\r
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.09);\r
    }\r
\r
    .hold-btn:hover {\r
      background: #1a1a1d;\r
    }\r
\r
    .hold-btn:focus-visible {\r
      box-shadow: 0 0 0 3px rgba(17, 17, 17, 0.22);\r
    }\r
\r
    .hold-btn.is-holding {\r
      transform: scale(0.986);\r
    }\r
\r
    .hold-btn-label {\r
      position: relative;\r
      z-index: 1;\r
      pointer-events: none;\r
      white-space: nowrap;\r
    }\r
\r
    .hold-btn-fill {\r
      position: absolute;\r
      inset: 0;\r
      z-index: 2;\r
      pointer-events: none;\r
      display: flex;\r
      align-items: center;\r
      justify-content: center;\r
      background: linear-gradient(\r
        90deg,\r
        #3b0400 0%,\r
        #6d0b00 22%,\r
        #b01d00 54%,\r
        #e84b00 78%,\r
        #ff9a14 91%,\r
        #ffe066 97%,\r
        #fffbe0 100%\r
      );\r
      clip-path: inset(0 100% 0 0);\r
      will-change: clip-path, opacity;\r
    }\r
\r
    .hold-btn-fill::after {\r
      content: "";\r
      position: absolute;\r
      inset: 0;\r
      background: radial-gradient(ellipse at 50% 0%, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0) 68%);\r
      pointer-events: none;\r
    }\r
\r
    .hold-btn-fill-label {\r
      position: relative;\r
      z-index: 1;\r
      color: #120704;\r
      font-size: 14.5px;\r
      font-weight: 500;\r
      letter-spacing: -0.01em;\r
      white-space: nowrap;\r
    }\r
\r
    /* Post-restore molten cooldown glow on button (matches t=17.00s -> 17.50s) */\r
    .hold-btn-cooldown {\r
      position: absolute;\r
      inset: 0;\r
      z-index: 2;\r
      pointer-events: none;\r
      background: linear-gradient(90deg, #6b1505 0%, #b83c10 55%, #e38c38 100%);\r
      opacity: 0;\r
      will-change: opacity;\r
    }\r
\r
    .hold-btn-spark {\r
      position: absolute;\r
      top: -6px;\r
      bottom: -6px;\r
      left: 0;\r
      width: 12px;\r
      z-index: 3;\r
      pointer-events: none;\r
      background: radial-gradient(ellipse at center, rgba(255, 255, 240, 1) 0%, rgba(255, 210, 95, 0.85) 40%, rgba(255, 90, 10, 0) 100%);\r
      opacity: 0;\r
      transform: translateX(-12px);\r
      will-change: transform, opacity;\r
    }\r
\r
    /* Layer 2: WebGL2 Base (Silky Navier-Stokes Smoke + Crisp Paper Burn Edge + Charcoal Cracks + Black Void) */\r
    #burn-canvas {\r
      position: absolute;\r
      inset: 0;\r
      width: 100%;\r
      height: 100%;\r
      z-index: 2;\r
      pointer-events: none;\r
      display: block;\r
    }\r
\r
    /* Layer 3: Dark Sign In Screen */\r
    #screen-signin {\r
      z-index: 3;\r
      background: transparent;\r
      color: var(--text-primary-dark);\r
      pointer-events: none;\r
      opacity: 0;\r
      will-change: clip-path, opacity;\r
    }\r
\r
    #screen-signin.is-active {\r
      pointer-events: auto;\r
      opacity: 1;\r
    }\r
\r
    #screen-signin.is-burning {\r
      pointer-events: none;\r
      opacity: 1;\r
    }\r
\r
    .signin-content {\r
      width: 100%;\r
      max-width: 344px;\r
      display: flex;\r
      flex-direction: column;\r
      align-items: center;\r
      text-align: center;\r
      transform: translateY(-2px);\r
    }\r
\r
    .signin-title {\r
      font-size: clamp(28px, 4.4cqw, 37px);\r
      font-weight: 700;\r
      line-height: 1.12;\r
      letter-spacing: -0.03em;\r
      color: var(--text-primary-dark);\r
      margin-bottom: 10px;\r
    }\r
\r
    .signin-subtitle {\r
      font-size: clamp(14px, 1.8cqw, 15.5px);\r
      font-weight: 400;\r
      line-height: 1.45;\r
      color: var(--text-secondary-dark);\r
      letter-spacing: -0.008em;\r
      margin-bottom: 30px;\r
    }\r
\r
    .signin-form {\r
      width: 100%;\r
      display: flex;\r
      flex-direction: column;\r
      align-items: center;\r
      gap: 10px;\r
    }\r
\r
    .email-input {\r
      width: 100%;\r
      height: 46px;\r
      padding: 0 22px;\r
      border-radius: 9999px;\r
      border: 1px solid var(--input-dark-border);\r
      background: var(--input-dark-bg);\r
      color: #f5f5f7;\r
      font-family: inherit;\r
      font-size: 14.5px;\r
      font-weight: 400;\r
      text-align: center;\r
      outline: none;\r
      transition: border-color 0.2s ease, background-color 0.2s ease;\r
      user-select: text;\r
      -webkit-user-select: text;\r
    }\r
\r
    .email-input::placeholder {\r
      color: #6e6e73;\r
    }\r
\r
    .email-input:focus {\r
      border-color: var(--input-dark-focus);\r
      background: #202024;\r
    }\r
\r
    .continue-btn {\r
      width: 100%;\r
      height: 46px;\r
      border: none;\r
      border-radius: 9999px;\r
      background: var(--btn-light-bg);\r
      color: #111111;\r
      font-family: inherit;\r
      font-size: 14.5px;\r
      font-weight: 500;\r
      letter-spacing: -0.01em;\r
      cursor: pointer;\r
      outline: none;\r
      transition: background-color 0.15s ease, transform 0.14s ease;\r
    }\r
\r
    .continue-btn:hover {\r
      background: #ececef;\r
    }\r
\r
    .continue-btn:active {\r
      transform: scale(0.988);\r
    }\r
\r
    .continue-btn:focus-visible {\r
      box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);\r
    }\r
\r
    .signin-feedback {\r
      min-height: 18px;\r
      margin-top: 4px;\r
      font-size: 12.5px;\r
      color: #a1a1a6;\r
      opacity: 0;\r
      transform: translateY(-2px);\r
      transition: opacity 0.22s ease, transform 0.22s ease;\r
    }\r
\r
    .signin-feedback.visible {\r
      opacity: 1;\r
      transform: translateY(0);\r
    }\r
\r
    .restore-btn {\r
      margin-top: 8px;\r
      padding: 6px 12px;\r
      border: none;\r
      background: transparent;\r
      color: var(--text-muted-dark);\r
      font-family: inherit;\r
      font-size: 13.5px;\r
      font-weight: 400;\r
      letter-spacing: -0.005em;\r
      cursor: pointer;\r
      outline: none;\r
      transition: color 0.18s ease, transform 0.14s ease;\r
    }\r
\r
    .restore-btn:hover {\r
      color: #ffffff;\r
    }\r
\r
    .restore-btn:active {\r
      transform: scale(0.97);\r
    }\r
\r
    .restore-btn:focus-visible {\r
      color: #ffffff;\r
      text-decoration: underline;\r
    }\r
\r
    /* Layer 4: Foreground Crisp Multi-Pass HDR Fluid Fire Bloom */\r
    #bloom-canvas {\r
      position: absolute;\r
      inset: 0;\r
      width: 100%;\r
      height: 100%;\r
      z-index: 4;\r
      pointer-events: none;\r
      display: block;\r
    }\r
\r
    /* Layer 5: Foreground Ash Flakes, Hollow Glowing Paper Scraps & Embers */\r
    #particles-canvas {\r
      position: absolute;\r
      inset: 0;\r
      width: 100%;\r
      height: 100%;\r
      z-index: 5;\r
      pointer-events: none;\r
      display: block;\r
    }\r
  \r
.stage {width:100%;height:var(--motion-height,100dvh);}\r
.hold-btn {touch-action:none;}\r
.email-input::placeholder {color:#929297;}\r
.restore-btn {color:#a1a1a6;}\r
@media (prefers-reduced-motion:reduce) {\r
 *,*::before,*::after {animation-duration:0s!important;transition-duration:0s!important;}\r
}\r

.motion-frame{container-type:inline-size;}`,width:720,height:540,responsive:!0},R),D=kt(h,R);return{...h.controller,update(x){h.controller.update(x),D.update(x)},destroy(){D.destroy(),h.controller.destroy()}}}var lt=je(it(),1);function Ot({options:O,className:R}){let h=(0,we.useRef)(null),D=(0,we.useRef)(null);return(0,we.useEffect)(()=>{let x=st(h.current,O);return D.current=x,()=>{x.destroy(),D.current=null}},[]),(0,we.useEffect)(()=>{D.current?.update(O??{})},[O]),(0,lt.jsx)("div",{ref:h,className:R,"data-motion-component":"account-burn"})}export{Ot as AccountBurn};
