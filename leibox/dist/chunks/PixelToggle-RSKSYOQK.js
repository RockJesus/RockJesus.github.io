"use client";import{a as De,b as xe}from"./chunk-Y47UWM6P.js";import{c as pe}from"./chunk-D4VQSCNX.js";var re=pe(De(),1);var le=new Map;function ye(t,n,p={}){let g={...p},y=!1,l=1,s=t.ownerDocument,h=s.defaultView,m=s.createElement("div");m.dataset.motionSurface="",m.style.cssText="display:block;position:relative;width:100%;min-width:0;overflow:hidden;isolation:isolate;",t.appendChild(m);let e=m.attachShadow({mode:"open"}),u=s.createElement("style");u.textContent=":host{display:block}[hidden]{display:none!important}*{box-sizing:border-box}.motion-frame{position:relative;transform-origin:top left;overflow:hidden}.motion-body{position:relative;width:100%;min-height:100%;margin:0}.motion-body>.leibox-otp.otp-stage{height:var(--motion-height)}.motion-body>.leibox-share.share-stage{min-height:var(--motion-height)}:host([data-reduced-motion=true]) *{animation-duration:0s!important;animation-iteration-count:1!important;transition-duration:0s!important}"+n.css.replace(/(^|[,\s}>+~])(?:html|body)(?=[\s,{.#:[>])/g,"$1.motion-body").replace(/:root\b/g,".motion-body").replace(/100(?:s|d|l)?vh/g,"var(--motion-height)").replace(/position\s*:\s*fixed/g,"position:absolute");let r=s.createElement("div");r.className="motion-frame";let a=s.createElement("div");a.className="motion-body",a.innerHTML=n.markup,r.appendChild(a),e.append(u,r);let c=new Set,f=new Set,k=!1,M=new Set,S=new Set,v=new Set,E=[];for(let o of n.css.matchAll(/@font-face\s*\{([^}]+)\}/g)){let i=o[1].match(/font-family:\s*["']?([^;"']+)/)?.[1]?.trim(),x=o[1].match(/src:\s*(url\([^)]*\))/)?.[1];if(!i||!x)continue;let P=`${i}:${x}`,q=le.get(P);if(!q){let d=new FontFace(i,x,{weight:"100 900"});s.fonts.add(d),d.load().catch(()=>{}),q={face:d,users:0},le.set(P,q)}q.users++,E.push(()=>{let d=le.get(P);d&&--d.users===0&&(s.fonts.delete(d.face),le.delete(P))})}let L=[],D=[],R=(o,i,x,P)=>{o.addEventListener(i,x,P),D.push({target:o,type:i,listener:x,options:P})},A=o=>{if(y)return 0;if(s.hidden||k&&N())return f.add(o),0;let i=h.requestAnimationFrame(x=>{c.delete(i),k=!0,y||o(x)});return c.add(i),i},T=o=>{h.cancelAnimationFrame(o),c.delete(o)},C=(o,i)=>{let x=h.setTimeout(()=>{M.delete(x),y||o()},i);return M.add(x),x},O=(o,i)=>{let x=h.setInterval(()=>{y||o()},i);return S.add(x),x},z=o=>{h.clearTimeout(o),M.delete(o)},H=o=>{h.clearInterval(o),S.delete(o)},b=o=>o==="body"||o==="html"?a:e.querySelector(o),U=new Proxy(s,{get(o,i){if(i==="body"||i==="documentElement")return a;if(i==="activeElement")return e.activeElement;if(i==="getElementById")return P=>e.getElementById(P);if(i==="querySelector")return b;if(i==="querySelectorAll")return P=>e.querySelectorAll(P);if(i==="addEventListener")return(P,q,d)=>{P==="DOMContentLoaded"?L.push(q):R(s,P,q,d)};if(i==="removeEventListener")return s.removeEventListener.bind(s);let x=Reflect.get(o,i,o);return typeof x=="function"?x.bind(o):x}}),N=()=>g.reducedMotion??h.matchMedia("(prefers-reduced-motion: reduce)").matches,V=()=>{if(!s.hidden&&!N()){let o=[...f];f.clear(),o.forEach(A)}};R(s,"visibilitychange",V);let F=o=>{let i=h.matchMedia(o);return new Proxy(i,{get(x,P){if(P==="matches"&&o.includes("prefers-reduced-motion"))return N();if(P==="addEventListener")return(d,w)=>R(i,d,w);let q=Reflect.get(x,P,x);return typeof q=="function"?q.bind(x):q}})},j=new Proxy(h,{get(o,i){if(i==="document")return U;if(i==="innerWidth")return r.offsetWidth;if(i==="innerHeight")return n.height;if(i==="requestAnimationFrame")return A;if(i==="cancelAnimationFrame")return T;if(i==="setTimeout")return C;if(i==="clearTimeout")return z;if(i==="setInterval")return O;if(i==="clearInterval")return H;if(i==="matchMedia")return F;if(i==="addEventListener")return(P,q,d)=>R(h,P,q,d);let x=Reflect.get(o,i,o);return typeof x=="function"?x.bind(o):x}}),W=()=>{let o=m.clientWidth||n.width;l=n.responsive?1:Math.min(1,o/n.width);let i=g.height??n.height;m.style.setProperty("--motion-height",`${i}px`),r.style.width=`${n.responsive?o:Math.max(n.width,o)}px`,r.style.height=n.responsive?"auto":`${i}px`,r.style.minHeight=n.responsive?`${i}px`:"0",r.style.transform=`scale(${l})`,a.style.minHeight=`${i}px`,m.style.height=n.responsive?"auto":`${i*l}px`,m.dataset.reducedMotion=String(N())},te=new h.ResizeObserver(W);te.observe(m),W();let ce=class extends h.ResizeObserver{constructor(o){super(o),v.add(this)}},Q=class extends h.IntersectionObserver{constructor(o,i){super(o,i),v.add(this)}},Z={element:m,root:e,update(o){y||(g={...g,...o},W(),V())},destroy(){y||(y=!0,c.forEach(o=>h.cancelAnimationFrame(o)),M.forEach(o=>h.clearTimeout(o)),S.forEach(o=>h.clearInterval(o)),te.disconnect(),v.forEach(o=>o.disconnect()),D.forEach(({target:o,type:i,listener:x,options:P})=>o.removeEventListener(i,x,P)),E.reverse().forEach(o=>o()),e.querySelectorAll("dialog[open]").forEach(o=>o.close()),m.remove(),c.clear(),f.clear(),M.clear(),S.clear())}};return{...Z,controller:Z,body:a,frame:r,document:U,window:j,on:R,reduced:N,requestAnimationFrame:A,cancelAnimationFrame:T,setTimeout:C,clearTimeout:z,setInterval:O,clearInterval:H,ResizeObserver:ce,IntersectionObserver:Q,matchMedia:F,addCleanup(o){E.push(o)},ready(){L.splice(0).forEach(o=>{let i=new Event("DOMContentLoaded");typeof o=="function"?o.call(U,i):o.handleEvent(i)})},point(o){let i=r.getBoundingClientRect();return{x:(o.clientX-i.x)/l,y:(o.clientY-i.y)/l}},rect(o){let i=o.getBoundingClientRect(),x=r.getBoundingClientRect();return{x:(i.x-x.x)/l,y:(i.y-x.y)/l,left:(i.left-x.left)/l,top:(i.top-x.top)/l,right:(i.right-x.left)/l,bottom:(i.bottom-x.top)/l,width:i.width/l,height:i.height/l}}}}var Oe=`#version 300 es
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`,_e=`#version 300 es
precision highp float;
out vec4 color;
uniform vec2 resolution, sceneSize, trackHalf, knobCenter, knobHalf;
uniform float switchScale, theme, angle, impulse, gallery;
uniform sampler2D glyph;

float roundedDistance(vec2 p, vec2 halfSize, float radius) {
  vec2 q = abs(p) - halfSize + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}

vec2 roundedNormal(vec2 p, vec2 halfSize, float radius) {
  vec2 q = abs(p) - halfSize + radius;
  vec2 n = max(q, 0.0);
  if (n.x + n.y < 0.001) n = q.x > q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  return normalize(n) * sign(p);
}

float ledDistance(vec2 p, float radius) {
  vec2 q = p - knobCenter;
  float offset = atan(q.y, q.x) - angle;
  float around = abs(atan(sin(offset), cos(offset)));
  float beyondTip = max(0.0, around - 0.92) * 122.0;
  float across = roundedDistance(q, knobHalf, radius) - 7.8;
  return length(vec2(beyondTip, across)) - 1.8;
}

vec3 illuminate(vec3 base, vec3 hue, float light) {
  vec3 add = base + hue * light;
  vec3 tint = mix(base, hue + 0.035, 1.0 - exp(-light * 1.18));
  return mix(add, tint, theme);
}

float mask(vec2 relative) {
  return texture(glyph, relative / 256.0 + 0.5).a;
}

float frostedMask(vec2 p, float haze) {
  float soft = (mask(p + vec2(4.0, 0.0)) + mask(p - vec2(4.0, 0.0))
              + mask(p + vec2(0.0, 4.0)) + mask(p - vec2(0.0, 4.0))) * 0.25;
  return mix(mask(p), soft, haze);
}

void main() {
  vec2 uv = vec2(gl_FragCoord.x, resolution.y - gl_FragCoord.y) / resolution;
  vec2 p = (uv - 0.5) * sceneSize / switchScale + trackHalf;
  vec2 onTrack = p - trackHalf;
  vec2 onKnob = p - knobCenter;
  float radius = min(69.0, min(knobHalf.x, knobHalf.y) - 1.0);
  vec3 hue = mix(vec3(0.435, 0.525, 1.0), vec3(1.0, 0.659, 0.180), theme);
  float strength = 1.0 + 0.38 * impulse;
  float led = ledDistance(p, radius);
  float distanceToLight = max(led, 0.0);
  float spill = (0.43 * exp(-distanceToLight / 21.0) + 0.33 * exp(-distanceToLight / 85.0)) * strength;
  float track = roundedDistance(onTrack, trackHalf, 86.0);
  float shadow = 1.0 - smoothstep(-10.0, 42.0, roundedDistance(onTrack - vec2(0.0, 17.0), trackHalf, 86.0));
  shadow *= mix(0.48, 0.17, theme);
  vec2 fromSky = (uv - vec2(0.92, -0.08)) / vec2(1.40, 1.55);
  float gradient = smoothstep(0.0, 0.84, length(fromSky));
  vec3 sky = mix(vec3(0.129, 0.129, 0.137), vec3(0.925, 0.925, 0.918), theme);
  vec3 base = mix(vec3(0.051, 0.051, 0.055), vec3(0.804, 0.804, 0.800), theme);
  vec3 background = mix(mix(sky, base, gradient), vec3(0.957), gallery);
  float sceneLight = max(0.0, spill - 0.016) * mix(0.94, 0.66, max(theme, gallery));
  background *= 1.0 - shadow;
  vec3 outside = gallery > 0.5
    ? mix(background, hue, 1.0 - exp(-sceneLight))
    : illuminate(background, hue, sceneLight);

  vec3 surface = outside;
  if (track < 0.65) {
    float floorY = onTrack.y / trackHalf.y;
    float trackWall = smoothstep(-19.0, 0.0, roundedDistance(onTrack - vec2(0.0, 8.0), trackHalf, 86.0));
    vec3 floorColor = vec3(mix(0.035, 0.903, theme) + floorY * mix(0.009, 0.005, theme) - trackWall * mix(0.025, 0.11, theme));
    floorColor = illuminate(floorColor, hue, spill * 0.56);
    float knobShadow = 1.0 - smoothstep(-8.0, 25.0, roundedDistance(onKnob - vec2(0.0, 11.0), knobHalf, radius));
    floorColor *= 1.0 - knobShadow * mix(0.52, 0.14, theme);
    float rim = 1.0 - smoothstep(0.0, 1.5, abs(track + 0.8));
    floorColor += rim * mix(0.047 + floorY * 0.022, floorY * 0.06, theme);
    surface = mix(outside, floorColor, 1.0 - smoothstep(-0.65, 0.65, track));
  }

  float knob = roundedDistance(onKnob, knobHalf, radius);
  if (knob < 1.0) {
    float depth = max(-knob, 0.0);
    vec2 normal = roundedNormal(onKnob, knobHalf, radius);
    float bevel = pow(1.0 - clamp(depth / 31.0, 0.0, 1.0), 2.6);
    vec2 throughGlass = onKnob * 0.945 - normal * bevel * 47.0;
    vec2 fringe = normal * bevel * 3.8 + onKnob * 0.004;
    float haze = 0.06 + 0.74 * bevel;
    vec3 pixels = vec3(frostedMask(throughGlass - fringe, haze),
                       frostedMask(throughGlass, haze),
                       frostedMask(throughGlass + fringe, haze));

    float height = onKnob.y / knobHalf.y * 0.5 + 0.5;
    vec3 glass = mix(vec3(0.17 - height * 0.065), vec3(0.956 - height * 0.014), theme);
    vec3 ink = mix(vec3(1.0, 0.956, 0.906), vec3(0.145, 0.134, 0.123), theme);
    glass = mix(glass, ink, pixels);
    glass += vec3(1.0, 0.80, 0.58) * frostedMask(throughGlass, 1.0) * 0.13 * (1.0 - theme);
    float internal = (exp(-distanceToLight / 28.0) * 0.79 + exp(-distanceToLight / 73.0) * 0.22) * strength;
    float bevelLight = exp(-depth / 2.8) * exp(-distanceToLight / 47.0);
    glass = illuminate(glass, hue, internal * mix(1.25, 1.08, theme) + bevelLight * mix(0.94, 0.62, theme));
    float topReflection = max(0.0, dot(normal, normalize(vec2(-0.35, -1.0))));
    glass += topReflection * topReflection * exp(-depth / 1.55) * mix(0.48, 0.66, theme);
    glass += topReflection * bevel * mix(0.06, 0.12, theme);
    glass -= max(0.0, -normal.y) * bevel * mix(0.035, 0.016, theme);
    surface = mix(surface, glass, 1.0 - smoothstep(-0.7, 0.7, knob));
  }

  float nearLed = exp(-distanceToLight / 5.5) * 0.36;
  surface = illuminate(surface, hue, nearLed * strength);
  surface = mix(surface, mix(hue, vec3(1.0), mix(0.68, 0.4, theme)), 1.0 - smoothstep(-0.6, 0.6, led));
  float grain = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  surface += grain * 0.021 * mix(1.0, 0.0, gallery * smoothstep(130.0, 240.0, max(track, distanceToLight)));
  color = vec4(clamp(surface, 0.0, 1.0), 1.0);
}`;function Me(t,n,p){let g=t.createShader(n);return g?(t.shaderSource(g,p),t.compileShader(g),t.getShaderParameter(g,t.COMPILE_STATUS)?g:(t.deleteShader(g),null)):null}function ze(t,{width:n,height:p,scale:g,dpr:y,gallery:l}){let h=t.ownerDocument.createElement("canvas");h.width=h.height=256;let m=h.getContext("2d"),e=m&&t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let u=Me(e,e.VERTEX_SHADER,Oe),r=Me(e,e.FRAGMENT_SHADER,_e),a=e.createProgram();if(a&&u&&r&&(e.attachShader(a,u),e.attachShader(a,r),e.linkProgram(a)),u&&e.deleteShader(u),r&&e.deleteShader(r),!a||!e.getProgramParameter(a,e.LINK_STATUS))return a&&e.deleteProgram(a),null;let c=e.createTexture();if(!c)return e.deleteProgram(a),null;let k=Object.fromEntries(["resolution","sceneSize","trackHalf","knobCenter","knobHalf","switchScale","theme","angle","impulse","gallery","glyph"].map(M=>[M,e.getUniformLocation(a,M)]));return e.useProgram(a),e.uniform2f(k.trackHalf,n/2,p/2),e.uniform1f(k.switchScale,g),e.uniform1f(k.gallery,Number(l)),e.uniform1i(k.glyph,0),e.bindTexture(e.TEXTURE_2D,c),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,256,256,0,e.RGBA,e.UNSIGNED_BYTE,null),{resize(M,S){let v=Math.min(y,Math.sqrt(12e5/(M*S)));t.width=Math.max(1,Math.round(M*v)),t.height=Math.max(1,Math.round(S*v)),e.viewport(0,0,t.width,t.height),e.uniform2f(k.resolution,t.width,t.height),e.uniform2f(k.sceneSize,M,S)},draw(M,S,v,E,L,D){m.clearRect(0,0,256,256),L.draw(m,{x:128,y:128},S,D,!0),e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,h),e.uniform2f(k.knobCenter,M.x+M.width/2,M.y+M.height/2),e.uniform2f(k.knobHalf,M.width/2,M.height/2),e.uniform1f(k.theme,S),e.uniform1f(k.angle,Math.PI/2-v%1*Math.PI*2),e.uniform1f(k.impulse,E),e.drawArrays(e.TRIANGLES,0,3)},destroy(){e.deleteTexture(c),e.deleteProgram(a),e.isContextLost()||e.getExtension("WEBGL_lose_context")?.loseContext()}}}var oe=520,de=272,se=240,ae=16,Re=248,J=140,we=.83,me=69,he=Math.PI*2,Y=(t,n=0,p=1)=>Math.min(p,Math.max(n,t)),_=(t,n,p)=>t+(n-t)*p,ge=(t,n)=>(t%n+n)%n,ke=t=>t.match(/../g).map(n=>parseInt(n,16)),ie=(t,n,p)=>t.map((g,y)=>Math.round(_(g,n[y],p))),ee=(t,n=1)=>`rgba(${t.join(",")},${n})`,Ne={background:["0d0d0e","cdcdcc"],halo:["212123","ececea"],focus:["d6d6ff","5d3609"],"track-top":["09090a","dededd"],"track-bottom":["0d0d0e","ebebea"],"track-inset":["000000","bdbdba"],"track-light":["1a1a1d","ffffff"],"track-edge":["242426","f3f3f2"],"track-shadow":["000000","9d9b96"],"knob-top":["53535b","ffffff"],"knob-bottom":["282831","eeede9"],"knob-rim":["ffffff","ffffff"],"knob-shadow":["000000","7c7b77"]},qe={"knob-top":[.5,.94],"knob-bottom":[.42,.88],"knob-rim":[.27,.62],"knob-shadow":[.44,.35]},He=Object.entries(Ne).map(([t,n])=>({name:t,night:ke(n[0]),day:ke(n[1])})),Fe=[111,134,255],Ge=[255,168,46];function Xe(){let t=[];for(let n=-8;n<=8;n++)for(let p=-8;p<=8;p++){if(Math.hypot(p,n)>6.6)continue;Math.hypot(p-3.3,n+2.4)>5.4?t.push([p,n,1]):(p+n)%2===0&&t.push([p,n,.15])}return t.concat([[7,-7,1],[6,-7,.45],[8,-7,.45],[7,-8,.45],[7,-6,.45]])}function Be(){let t=[];for(let n=-3;n<=3;n++)for(let p=-3;p<=3;p++)Math.hypot(p,n)<=3.7&&t.push([p,n,1]);for(let n=0;n<8;n++){let p=n*Math.PI/4;(n%2?[5.9,7.2]:[5.6,6.6,7.6]).forEach(y=>{t.push([Math.round(Math.cos(p)*y),Math.round(Math.sin(p)*y),1])})}return t}var be=[{pixels:Xe(),size:6.85},{pixels:Be(),size:6.85}],Ue=Math.max(...be.map(t=>t.pixels.length))+20;function $e(){let t=0,n=Array.from({length:Ue},()=>{let s=Math.random()*he,h=Math.sqrt(Math.random())*74;return{scatterX:Math.cos(s)*h,scatterY:Math.sin(s)*h*.85,x:0,y:0,vx:0,vy:0,tx:0,ty:0,opacity:0,targetOpacity:0,phase:Math.random()*he}});function p(s,h){t=s;let{pixels:m,size:e}=be[s],u=[...m];for(let r=u.length-1;r>0;r--){let a=Math.floor(Math.random()*(r+1));[u[r],u[a]]=[u[a],u[r]]}n.forEach((r,a)=>{let c=u[a];r.tx=c?c[0]*e:r.scatterX,r.ty=c?c[1]*e:r.scatterY,r.targetOpacity=c?.[2]??0,h&&(r.x=r.tx,r.y=r.ty,r.opacity=r.targetOpacity,r.vx=r.vy=0)})}function g(s){for(let h of n){let m=Math.random()*he,e=(60+Math.random()*200)*s;h.vx+=Math.cos(m)*e,h.vy+=Math.sin(m)*e}}function y(s,h,m,e,u){let r=s>.5?1:0;r!==t&&p(r,!1);let a=Math.max(h,Y(1-Math.abs(2*s-1)*1.6)),c=!1;for(let f of n){f.phase+=u*2;let k=_(f.tx,f.scatterX,a)+Math.sin(f.phase)*a*6,M=_(f.ty,f.scatterY,a)+Math.cos(f.phase*.82)*a*6;if(f.vx+=((k-f.x)*340-f.vx*27)*u,f.vy+=((M-f.y)*340-f.vy*27)*u,m){let v=f.x-(m.x-e.x),E=f.y-(m.y-e.y),L=Math.hypot(v,E);if(L>0&&L<49){let D=(1-(L/49)**2)*2800*u/L;f.vx+=v*D,f.vy+=E*D}}f.x+=f.vx*u,f.y+=f.vy*u;let S=Math.max(f.targetOpacity*(1-a*.25),a*.55);f.opacity=_(f.opacity,S,Math.min(1,u*(S>f.opacity?9:12))),c||(c=Math.abs(k-f.x)+Math.abs(M-f.y)>.15||Math.abs(f.vx)+Math.abs(f.vy)>.8||Math.abs(S-f.opacity)>.005)}return{scatter:a,moving:c}}function l(s,h,m,e,u=!1){let{size:r}=be[t],a=u?[255,255,255]:ie([255,245,233],[37,34,31],m);u||(s.shadowColor="#fff0d9");for(let c of n){if(c.opacity<.02)continue;let f=Y(Math.hypot(c.vx,c.vy)/420),k=r*.82*(1-f*.35)*(1-e*.35);u||(s.shadowBlur=c.targetOpacity>.9?Math.max(0,(1-2*m)*4):0),s.fillStyle=ee(a,c.opacity*(1-f*.2)),s.fillRect(h.x+c.x-k/2,h.y+c.y-k/2,k,k)}}return{assign:p,advance:y,draw:l,burst:g}}function Ee({x:t,y:n,width:p,height:g},y){let l=t+p,s=n+g,h=t+p/2,m=n+g/2,e=Math.min(y,p/2,g/2),u=Math.PI*e/2,r=p-2*e,a=g-2*e,c=2*(r+a)+4*u,f=r/2+u+a/2,k=r+2*u+a,M=[],S=0,v=(R,A,T,C)=>{let O=Math.hypot(T-R,C-A);O&&(S+=O,M.push({end:S,length:O,point:z=>[_(R,T,z),_(A,C,z)]}))},E=(R,A,T)=>{S+=u,M.push({end:S,length:u,point:C=>{let O=T+C*Math.PI/2;return[R+Math.cos(O)*e,A+Math.sin(O)*e]}})};return v(h,n,l-e,n),E(l-e,n+e,-Math.PI/2),v(l,n+e,l,s-e),E(l-e,s-e,0),v(l-e,s,t+e,s),E(t+e,s-e,Math.PI/2),v(t,s-e,t,n+e),E(t+e,n+e,Math.PI),v(t+e,n,h,n),{point:R=>{let A=ge(R,c),T=M.find(C=>A<=C.end)??M.at(-1);return T.point(1-(T.end-A)/T.length)},phaseDistance:R=>{let A=ge(R,1)*4,T=Math.floor(A),C=[k,f,0,f+k,k];return _(T===2?c:C[T],C[T+1],A-T)},perimeter:c,center:{x:h,y:m}}}function Te(t,n,p){return Array.from({length:49},(g,y)=>{let l=y/48,s=n+(l-.5)*p,[h,m]=t.point(s),[e,u]=t.point(s-1),[r,a]=t.point(s+1),c=Math.hypot(r-e,a-u)||1;return{x:h,y:m,nx:(a-u)/c,ny:(e-r)/c,taper:Math.sin(Math.PI*l)}})}function ne(t,n,{width:p,exponent:g,offset:y=0,color:l,opacity:s=1,blur:h=0}){let m=new Path2D,e=(u,r)=>{let a=y+r*p/2*u.taper**g;return[u.x+u.nx*a,u.y+u.ny*a]};m.moveTo(...e(n[0],1));for(let u of n)m.lineTo(...e(u,1));for(let u=n.length-1;u>=0;u--)m.lineTo(...e(n[u],-1));m.closePath(),t.save(),t.globalAlpha=s,t.fillStyle=ee(l),h&&"filter"in t?t.filter=`blur(${h}px)`:h&&(t.shadowBlur=h*2,t.shadowColor=t.fillStyle),t.fill(m),t.restore()}function Ye(t,n,p,g,y){let l=p.getContext("2d");p.width=Math.round((oe+2*J)*g),p.height=Math.round((de+2*J)*g);let s,h=t.ownerDocument.createElement("canvas");t.style.setProperty("--pixel-switch-scale",we);let m=ze(h,{width:oe,height:de,scale:we,dpr:g,gallery:t.hasAttribute("data-preview")}),e=!!m,u;if(m){h.className="pixel-glass",h.setAttribute("aria-hidden","true"),t.prepend(h),p.hidden=!0,t.dataset.glassRenderer="",m.resize(t.clientWidth||720,t.clientHeight||540);let a=new y.ResizeObserver(([c])=>{let{width:f,height:k}=c.contentRect;!e||!f||!k||(m.resize(f,k),u&&r(...u))});a.observe(t),y.on(h,"webglcontextlost",()=>{e=!1,a.disconnect(),delete t.dataset.glassRenderer,h.hidden=!0,p.hidden=!1,u&&r(...u),u=void 0}),y.addCleanup(()=>m.destroy())}function r(a,c,f,k,M,S){if(c!==s){for(let{name:V,night:F,day:j}of He){let W=qe[V];t.style.setProperty(`--${V}`,ee(ie(F,j,c),W?_(...W,c):1))}s=c}if(Object.assign(n.style,{left:`${a.x}px`,top:`${a.y}px`,width:`${a.width}px`,height:`${a.height}px`}),e){u=[a,c,f,k,M,S],m.draw(a,c,f,k,M,S);return}if(!l)return;l.setTransform(g,0,0,g,g*J,g*J),l.clearRect(-J,-J,oe+2*J,de+2*J);let v=8,E=Ee({x:a.x-v,y:a.y-v,width:a.width+2*v,height:a.height+2*v},me+v),L=Ee(a,me),D=_(.31,.33,c)*(1-.12*Math.sin(he*ge(f,.5))),R=Te(E,E.phaseDistance(f),E.perimeter*D),A=Te(L,L.phaseDistance(f),L.perimeter*D*1.25),T=ie(Fe,Ge,c),C=ie(T,[255,255,255],.72),O=ie(T,C,.48),z=c<.55;l.globalCompositeOperation=z?"lighter":"source-over",ne(l,R,{width:64,exponent:.5,offset:16,color:T,blur:25,opacity:_(.86,.54,c)}),ne(l,R,{width:18,exponent:.6,offset:4,color:T,blur:8,opacity:.74}),ne(l,R,{width:9,exponent:.75,color:O,blur:2,opacity:.94}),ne(l,R,{width:3.5,exponent:.6,color:C,blur:.35}),l.globalCompositeOperation="source-over";let H=new Path2D;H.roundRect(a.x,a.y,a.width,a.height,me),l.save(),l.clip(H);let b=A[24],U=se*_(.57,.7,c)*(1+k*.3);l.save(),l.translate(b.x,b.y),l.rotate(Math.atan2(b.nx,-b.ny)),l.scale(se*.84,U*.62);let N=l.createRadialGradient(0,0,0,0,0,1);N.addColorStop(0,ee(C,_(.91,.84,c))),N.addColorStop(.23,ee(T,_(.9,.52,c))),N.addColorStop(.56,ee(T,_(.46,.23,c))),N.addColorStop(1,ee(T,0)),l.fillStyle=N,l.fillRect(-1,-1,2,2),l.restore(),ne(l,A,{width:22,exponent:.5,color:z?C:O,blur:8,opacity:.76-k*.35}),ne(l,A,{width:8,exponent:.6,color:C,blur:2,opacity:.92}),M.draw(l,L.center,c,S),l.restore()}return r}function Se(t,n,p){let g=Math.max(-t,t-1,0),y=Math.min(.16,g*1.12),l=1-p*.055,s=se*Y((1+n-y)*l,.82,1.19),h=se*Y((1-n*.45+y*.42)*l,.85,1.08),m=ae+se/2+Y(t)*Re;return{x:t>1?oe-ae-s:t<0?ae:Y(m-s/2,ae,oe-ae-s),y:(de-h)/2,width:s,height:h}}var ue=.5,Ke=224,Ve=15.5,We=420,je=24,ve=t=>t?ue:0,Ze=t=>t*t*(3-2*t),Je=t=>1-(1-t)**3;function Qe(t,n,p,g=!1){let y=ye(t,{width:720,height:540,css:p,markup:'<div class="pixel-scene"><button class="pixel-switch" type="button" role="switch" aria-label="Day mode"><span class="pixel-knob" aria-hidden="true"></span><canvas class="pixel-effects" aria-hidden="true"></canvas></button></div>'},n),{root:l,on:s,requestAnimationFrame:h,cancelAnimationFrame:m,reduced:e}=y,u=l.querySelector(".pixel-scene"),r=l.querySelector(".pixel-switch"),a=t.ownerDocument,c=a.defaultView;g&&(u.dataset.preview="");let f=Math.min(g?1:1.5,c.devicePixelRatio||1),k=Ye(u,l.querySelector(".pixel-knob"),l.querySelector("canvas"),f,y),M=$e(),S={sound:!0,...n},v=!!S.checked,E=Number(v),L=E,D=ve(v),R=0,A=0,T=0,C=0,O=0,z,H,b,U,N=0,V=0,F,j=!1,W=!1;function te(d=Se(E,A,C),w=0,I=0){k(d,Y(L),D,I,M,w)}function ce(){N&&m(N),N=0,V=0}function Q(){ce(),E=L=Number(v),D=ve(v),R=A=T=C=O=0,z=H=void 0,M.assign(E,!0),te()}function Z(){!N&&!a.hidden&&!e()&&(N=h(o))}function o(d){N=0;let w=V?Y((d-V)/1e3,.001,.033):1/60;V=d;let I=w/4,$=0;if(b?.active){let B=1/(1+Math.exp(-(E-.5)/.07));L=_(L,B,1-Math.exp(-w*14)),D=_(D,b.base+Y(E)*ue,1-Math.exp(-w*18)),R*=Math.exp(-w*16),$=.5}else{if(z){let B=Y((d-z.start)/z.duration);L=_(z.from,Number(v),Ze(B)),B===1&&(z=void 0)}if(H){let B=Y((d-H.start)/H.duration);D=_(H.from,H.to,Je(B)),$=Math.min(1,B*8)*(1-B)**2.2,B===1&&(H=void 0)}for(let B=0;B<4;B++)R+=((Number(v)-E)*Ke-R*Ve)*I,E+=R*I;Math.abs(E-Number(v))<1e-4&&Math.abs(R)<.001&&(E=Number(v),R=0)}let K=Math.min(.18,Math.abs(R)*.024);for(let B=0;B<4;B++)T+=((K-A)*We-T*je)*I,A+=T*I;!K&&Math.abs(A)<1e-4&&Math.abs(T)<.001&&(A=T=0);let G=+!!b;C=_(C,G,1-Math.exp(-w*(b?30:21))),Math.abs(C-G)<.001&&(C=G),O=Math.max(b&&!b.active?.3:0,O-w*7);let X=Se(E,A,C),fe={x:X.x+X.width/2,y:X.y+X.height/2},Le=U&&d-U.at<160?U:void 0,{scatter:Pe,moving:Ie}=M.advance(Y(L),O,Le,fe,w);te(X,Pe,$),Ie||O||E!==Number(v)||A||C!==G||z||H||b?.active?Z():V=0}function i(){if(!(!S.sound||!c.AudioContext))try{F??(F=new c.AudioContext),F.state==="suspended"&&F.resume().catch(()=>{});let d=F.createOscillator(),w=F.createGain(),I=F.currentTime;d.type="triangle",d.frequency.setValueAtTime(v?1500:900,I),d.frequency.exponentialRampToValueAtTime(v?2300:480,I+.06),w.gain.setValueAtTime(1e-4,I),w.gain.exponentialRampToValueAtTime(.1,I+.005),w.gain.exponentialRampToValueAtTime(1e-4,I+.09),d.connect(w).connect(F.destination),d.onended=()=>{d.disconnect(),w.disconnect()},d.start(I),d.stop(I+.1)}catch{}}function x(d,w,I=!1){let $=d!==v;if(v=d,r.setAttribute("aria-checked",String(v)),e()||a.hidden)Q();else{let K=c.performance.now(),G=w==="click",X=ve(v),fe=G?Math.ceil(D+.1-X)+X:Math.round(D-X)+X;z={from:L,start:K,duration:G?v?100:70:140},H={from:D,to:fe,start:K+(G?10:0),duration:G?900:700},G&&(C=Math.max(C,.65),O=.8,M.burst(1.1)),Z()}$&&w!=="update"&&w!=="cancel"&&(I&&i(),S.onCheckedChange?.(v))}function P(d){let w=r.getBoundingClientRect(),I=w.width/oe;return{x:(d.clientX-w.left)/I,y:(d.clientY-w.top)/I}}s(r,"pointerdown",d=>{if(!d.isPrimary||d.button!==0||b)return;let w=P(d);b={id:d.pointerId,startX:w.x,startPosition:E,x:w.x,at:c.performance.now(),velocity:0,active:!1,base:0},j=!1,r.setPointerCapture(d.pointerId),e()||(O=.3,M.burst(.35),Z())}),s(r,"pointermove",d=>{if(b&&d.pointerId!==b.id)return;let w=P(d);if(U=d.pointerType==="touch"&&!b?void 0:{...w,at:c.performance.now()},b){let I=w.x-b.startX;if(!b.active&&Math.abs(I)>3&&(b.active=!0,b.base=Math.round(D-E*ue),r.dataset.dragging="",z=H=void 0),b.active){let $=b.startPosition+I/Re,K=$<0?-((-$)**.6)*.05:$>1?1+($-1)**.6*.05:$,G=c.performance.now(),X=Math.max(1,G-b.at);b.velocity=_(b.velocity,(w.x-b.x)/X,.5),R=_(R,(K-E)*1e3/X,.5),b.x=w.x,b.at=G,E=K,O=Math.max(O,Y(Math.abs(b.velocity)*1.6)*.9),e()&&(L=+(K>=.5),D=b.base+Y(K)*ue,M.assign(L,!0),te())}}Z()}),s(r,"pointerleave",()=>{U=void 0,Z()});function q(d){if(!b||d.pointerId!==b.id)return;let w=d.type==="pointerup",{active:I,velocity:$,at:K}=b;if(b=void 0,(d.pointerType==="touch"||!w)&&(U=void 0),delete r.dataset.dragging,!I)return;j=!0;let G=c.performance.now()-K<=120&&Math.abs($)>.6,X=w?G?$>0:E>=.5:v;x(X,w?"drag":"cancel",d.isTrusted)}return s(r,"pointerup",q),s(r,"pointercancel",q),s(r,"lostpointercapture",q),s(r,"click",d=>{d.detail&&j||x(!v,"click",d.isTrusted)}),s(a,"visibilitychange",()=>{a.hidden&&(b=U=void 0,delete r.dataset.dragging,Q())}),s(c.matchMedia("(prefers-reduced-motion: reduce)"),"change",()=>{e()&&Q()}),y.addCleanup(()=>{F&&F.close().catch(()=>{})}),r.setAttribute("aria-checked",String(v)),Q(),{...y.controller,update(d){W||(S={...S,...d},y.controller.update(d),typeof d.checked=="boolean"&&d.checked!==v?(b&&r.hasPointerCapture(b.id)&&(j=!0,r.releasePointerCapture(b.id)),b=U=void 0,delete r.dataset.dragging,x(d.checked,"update")):e()&&!b&&Q())},destroy(){W||(W=!0,ce(),y.controller.destroy())}}}var et=`.pixel-scene {\r
  position: relative;\r
  display: grid;\r
  min-height: var(--motion-height, 540px);\r
  place-items: center;\r
  isolation: isolate;\r
  overflow: hidden;\r
  background: radial-gradient(ellipse 140% 155% at 92% -8%, var(--halo), var(--background) 84%);\r
}\r
\r
.pixel-scene[data-preview] { background: #f4f4f4; }\r
\r
.pixel-switch {\r
  position: relative;\r
  width: 520px;\r
  height: 272px;\r
  padding: 0;\r
  border: 0;\r
  border-radius: 86px;\r
  background: linear-gradient(180deg, var(--track-top), var(--track-bottom));\r
  box-shadow: inset 0 12px 24px var(--track-inset), inset 0 -2px 4px var(--track-light),\r
    0 1.5px 0 var(--track-edge), 0 26px 46px -20px var(--track-shadow);\r
  transform: scale(var(--pixel-switch-scale, .83));\r
  outline-offset: 8px;\r
  cursor: grab;\r
  touch-action: pan-y;\r
  user-select: none;\r
  -webkit-tap-highlight-color: transparent;\r
}\r
\r
.pixel-switch[data-dragging] { cursor: grabbing; }\r
.pixel-switch:focus-visible { outline: 2px solid var(--focus); }\r
.pixel-switch > * { pointer-events: none; }\r
\r
.pixel-knob {\r
  position: absolute;\r
  display: block;\r
  border-radius: 69px;\r
  background: linear-gradient(180deg, var(--knob-top), var(--knob-bottom));\r
  box-shadow: inset 0 0 0 1px var(--knob-rim), inset 0 0 5px #ffffff2e,\r
    0 16px 22px -9px var(--knob-shadow), 0 4px 9px var(--knob-shadow);\r
}\r
\r
.pixel-effects {\r
  position: absolute;\r
  display: block;\r
  width: 800px;\r
  height: 552px;\r
  left: -140px;\r
  top: -140px;\r
}\r
\r
.pixel-glass {\r
  position: absolute;\r
  inset: 0;\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  pointer-events: none;\r
}\r
\r
.pixel-scene[data-glass-renderer] .pixel-switch {\r
  background: transparent;\r
  box-shadow: none;\r
}\r
\r
.pixel-scene[data-glass-renderer] .pixel-knob { visibility: hidden; }\r
`;function Ce(t,n={}){return Qe(t,n,et)}var Ae=pe(xe(),1);function st({options:t,className:n}){let p=(0,re.useRef)(null),g=(0,re.useRef)(null);return(0,re.useEffect)(()=>{let y=Ce(p.current,t);return g.current=y,()=>{y.destroy(),g.current=null}},[]),(0,re.useEffect)(()=>{g.current?.update(t??{})},[t]),(0,Ae.jsx)("div",{ref:p,className:n,"data-motion-component":"pixel-toggle"})}export{st as PixelToggle};
