import{a as z,f as x,k as W}from"./chunk-5NT2CQF2.js";import"./chunk-D4VQSCNX.js";var X={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function Y(m){let p=m.replace("#",""),t=parseInt(p.length===3?p.replace(/./g,"$&$&"):p.slice(0,6),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}var te=2.27;function ae(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var se=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),ne=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,re=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

layout( std140 ) uniform Lens {
  vec2 uSize;
  float uUnit;
  vec2 uCenter;
  vec2 uStretch;
  vec2 uHalf;
  float uRadius;
  float uBevel;
  float uRefract;
  vec2 uShift;
  float uMag;
  float uDisp;
  float uBlurC;
  float uBlurE;
  float uBlurShift;
  vec3 uSurface;
  float uTopRefl;
  vec3 uFrostCenter;
  vec3 uFrostEdge;
  float uFrost;
  float uInner;
  vec2 uLightDir;
  float uLightMix;
  float uDevicePx;
  float uRim;
  float uCaustic;
  vec4 uLight;
  float uLensOn;
  float uFgHide;
  float uShSoft;
  float uShOff;
  float uShOp;
};
uniform sampler2D uBack;
uniform sampler2D uFront;

in vec2 vUv;
out vec4 outColor;

vec2 px;
vec2 p;
vec2 st;
vec2 stBack;
vec4 baseTexel;
vec4 base;
vec2 local;
vec2 q;
float dist;
vec2 qH;
float h;
vec2 qHx;
vec2 qHy;
vec3 normal;
float depth;
float edge;
vec2 qDx;
vec2 qDy;
vec2 sdfDir;
vec2 refr;
vec2 origin;
vec2 magnified;
vec2 atG;
vec2 uvG;
float disp;
vec2 atR;
vec2 uvR;
vec2 stR;
float lod;
vec4 texelR;
vec2 uvGreen;
vec2 stG;
vec4 texelG;
vec2 atB;
vec2 uvB;
vec2 stB;
vec4 texelB;
vec3 glass;
float nx;
float up;
float left;
float right;
float down;
float lightCos;
float facing;
vec3 rimCol;
float away;
float lean;
float rimW;
float aa;
float mask;
vec2 stFg;
vec2 stFront;
vec4 fgTexel;
vec4 fg;
vec2 qNear;
vec2 qFar;
float keep;
vec4 col;

void main() {
  px = ( vec2( vUv.x, ( 1.0 - vUv.y ) ) * uSize );
  p = ( px / vec2( uUnit ) );
  st = vec2( vUv.x, vUv.y );
  stBack = st;
  baseTexel = texture( uBack, stBack );
  base = baseTexel;

  // The lens: this pixel from its centre, and how far outside its edge (negative inside)
  local = ( ( p - uCenter ) / uStretch );
  q = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  dist = ( ( length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) ) - uRadius );

  // Surface normal from the bevel height field (0 at the rim, 1 across the flat middle)
  qH = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  h = sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qH, 0.0 ) ) + min( max( qH.x, qH.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) );
  qHx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qHy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  normal = normalize( vec3( ( - ( ( vec2( ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHx, 0.0 ) ) + min( max( qHx.x, qHx.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ), ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHy, 0.0 ) ) + min( max( qHy.x, qHy.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ) ) / vec2( 1.25 ) ) * vec2( 42.0 ) ) ), 1.0 ) );
  depth = clamp( ( 1.0 - h ), 0.0, 1.0 );
  edge = smoothstep( ( uBevel * 0.35 ), 0.0, ( - dist ) );
  qDx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qDy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  sdfDir = normalize( vec2( ( ( ( length( max( qDx, 0.0 ) ) + min( max( qDx.x, qDx.y ), 0.0 ) ) - uRadius ) - dist ), ( ( ( length( max( qDy, 0.0 ) ) + min( max( qDy.x, qDy.y ), 0.0 ) ) - uRadius ) - dist ) ) );

  // Refraction with chromatic dispersion; the layers are read where nothing was drawn as the
  // surface the control sits on
  refr = ( - ( ( sdfDir * vec2( uRefract ) ) * vec2( pow( edge, 1.6 ) ) ) );
  origin = ( uCenter + uShift );
  magnified = ( local * vec2( ( 1.0 / ( ( uMag * h ) + 1.0 ) ) ) );
  atG = ( ( ( origin + magnified ) + refr ) * vec2( uUnit ) );
  uvG = clamp( vec2( ( atG.x / uSize.x ), ( 1.0 - ( atG.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  disp = ( uDisp * 0.35 );
  atR = ( ( ( origin + magnified ) + ( refr * vec2( ( disp + 1.0 ) ) ) ) * vec2( uUnit ) );
  uvR = clamp( vec2( ( atR.x / uSize.x ), ( 1.0 - ( atR.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stR = uvR;
  lod = max( ( mix( uBlurC, uBlurE, pow( edge, 1.3 ) ) + uBlurShift ), 0.0 );
  texelR = textureLod( uBack, stR, lod );
  uvGreen = uvG;
  stG = uvGreen;
  texelG = textureLod( uBack, stG, lod );
  atB = ( ( ( origin + magnified ) + ( refr * vec2( ( 1.0 - disp ) ) ) ) * vec2( uUnit ) );
  uvB = clamp( vec2( ( atB.x / uSize.x ), ( 1.0 - ( atB.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stB = uvB;
  texelB = textureLod( uBack, stB, lod );
  glass = vec3( ( texelR.xyz + ( vec3( ( 1.0 - texelR.w ) ) * uSurface ) ).x, ( texelG.xyz + ( vec3( ( 1.0 - texelG.w ) ) * uSurface ) ).y, ( texelB.xyz + ( vec3( ( 1.0 - texelB.w ) ) * uSurface ) ).z );

  // Top reflection
  nx = ( local.x / uHalf.x );
  glass = ( glass * pow( clamp( ( vec3( 1.0 ) - ( vec3( 1.0, 1.0, 0.72 ) * vec3( ( ( ( ( smoothstep( 0.75, -0.05, ( local.y / uHalf.y ) ) * ( ( nx * -0.12 ) + 1.0 ) ) * uTopRefl ) * 0.6 ) + 0.02 ) ) ) ), vec3( 0.0 ), vec3( 1.0 ) ), vec3( 0.45454545454545453 ) ) );

  // Frosted resting state
  glass = mix( glass, mix( uFrostCenter, uFrostEdge, pow( depth, 1.6 ) ), uFrost );

  // Inner shading
  up = clamp( ( - sdfDir.y ), 0.0, 1.0 );
  left = clamp( ( - sdfDir.x ), 0.0, 1.0 );
  right = clamp( sdfDir.x, 0.0, 1.0 );
  down = clamp( sdfDir.y, 0.0, 1.0 );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.19 ), ( uBevel * -0.024 ), dist ) * ( ( ( up + ( left * 0.6 ) ) + ( right * 0.3 ) ) + ( down * 0.15 ) ) ) * uInner ) * 2.2 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.73 ), ( uBevel * -0.13 ), dist ) * left ) * uInner ) * 2.0 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( exp( ( - pow( ( ( dist + ( uBevel * 0.45 ) ) / ( uBevel * 0.26 ) ), 2.0 ) ) ) * ( ( ( ( right * 0.9 ) + ( up * 0.5 ) ) + ( left * 0.4 ) ) + ( down * 0.3 ) ) ) * uInner ) * 1.5 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );

  // Rim light + fresnel. With a pointer on the page the rim faces the cursor instead: a bright
  // lit side and a faint cool bounce on the far side, so the highlight drifts a little as the
  // cursor moves. Only lean the fixed studio lighting toward the cursor (0.4): a full swing
  // reads as fake.
  lightCos = dot( sdfDir, uLightDir );
  facing = clamp( lightCos, 0.0, 1.0 );
  rimCol = mix( vec3( 1.0, 1.0, 1.0 ), mix( vec3( 0.82, 0.9, 1.08 ), vec3( 1.2, 0.95, 0.78 ), smoothstep( 0.1, -0.5, nx ) ), ( down * 0.6 ) );
  away = clamp( ( - lightCos ), 0.0, 1.0 );
  lean = ( uLightMix * 0.4 );
  rimCol = mix( rimCol, vec3( 0.12, 0.6, 1.2 ), ( mix( left, away, lean ) * 0.85 ) );
  rimW = max( ( uDevicePx * 1.1 ), 1.0 );
  glass = ( glass + ( rimCol * vec3( ( ( ( smoothstep( ( rimW * 1.6 ), 0.0, abs( ( dist + ( rimW * 1.8 ) ) ) ) * mix( ( ( ( ( pow( right, 2.0 ) * exp( ( - pow( ( local.y / 30.0 ), 2.0 ) ) ) ) * 0.9 ) + ( pow( down, 2.0 ) * 0.2 ) ) + ( pow( left, 2.0 ) * 0.55 ) ), ( ( pow( facing, 2.0 ) * 0.9 ) + ( pow( away, 2.0 ) * 0.55 ) ), lean ) ) * uRim ) + ( ( pow( clamp( ( 1.0 - normal.z ), 0.0, 1.0 ), 6.0 ) * mix( right, facing, lean ) ) * 0.02 ) ) ) ) );

  // Caustic
  glass = ( glass + ( vec3( 1.0, 0.92, 0.86 ) * vec3( ( ( smoothstep( 0.72, 0.98, depth ) * down ) * uCaustic ) ) ) );

  // Pointer light (LIGHT in engine.ts): white laid over the glass, strongest under the
  // pointer and falling off evenly to nothing at its radius.
  glass = mix( glass, vec3( 1.0, 1.0, 1.0 ), ( uLight.w * max( ( 1.0 - ( length( ( ( p - uCenter ) - uLight.xy ) ) / max( uLight.z, 0.001 ) ) ), 0.0 ) ) );

  // The edge of the lens, one pixel soft
  aa = max( fwidth( dist ), 0.0001 );
  mask = ( smoothstep( aa, ( - aa ), dist ) * uLensOn );

  // Foreground layer on top (optionally hidden inside the clear lens)
  stFg = vec2( vUv.x, vUv.y );
  stFront = stFg;
  fgTexel = texture( uFront, stFront );
  fg = ( fgTexel * vec4( ( 1.0 - ( ( mask * ( 1.0 - uFrost ) ) * uFgHide ) ) ) );

  // Glass drop shadow (tight + ambient), kept close to the glass and faded at the canvas border
  qNear = ( ( abs( ( local - vec2( 0.0, uShOff ) ) ) - uHalf ) + vec2( uRadius ) );
  qFar = ( ( abs( ( local - vec2( 0.0, ( uShOff * 1.6 ) ) ) ) - uHalf ) + vec2( uRadius ) );
  keep = pow( clamp( ( 1.0 - ( ( clamp( ( ( ( ( ( 1.0 - smoothstep( -6.0, uShSoft, ( ( length( max( qNear, 0.0 ) ) + min( max( qNear.x, qNear.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) + ( ( 1.0 - smoothstep( -10.0, ( uShSoft * 1.5 ), ( ( length( max( qFar, 0.0 ) ) + min( max( qFar.x, qFar.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) ) * ( ( smoothstep( -0.1, 0.9, ( local.y / uHalf.y ) ) * 0.92 ) + 0.08 ) ) * smoothstep( -4.0, 14.0, dist ) ), 0.0, 0.85 ) * smoothstep( 0.0, 14.0, min( min( px.x, px.y ), min( ( uSize.x - px.x ), ( uSize.y - px.y ) ) ) ) ) * uLensOn ) ), 0.0, 1.0 ), 0.45454545454545453 );

  // Outside the lens the backdrop under its shadow, inside it the glass, and the foreground over both
  col = ( fg + ( mix( vec4( ( base.xyz * vec3( keep ) ), ( base.w + ( ( 1.0 - base.w ) * ( 1.0 - keep ) ) ) ), vec4( clamp( glass, vec3( 0.0 ), vec3( 1.0 ) ), 1.0 ), mask ) * vec4( ( 1.0 - fg.w ) ) ) );
  outColor = max( vec4( col.xyz, col.w ), 0.0 );
}
`,K=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function $(){let m=document.createElement("canvas");return m.width=2,m.height=2,m}function j(m){let p=m.closest("[data-theme]")?.getAttribute("data-theme");return p?p==="dark"?"dark":"light":document.documentElement.classList.contains("dark")?"dark":"light"}function B(m,p){let[t,R,y]=Y(p);m[0]=t,m[1]=R,m[2]=y}async function ie(){let m=document.createElement("canvas"),p=m.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!p)throw new Error("WebGL2 is not available");let t=p,R=0,y=0,u,o=new Float32Array(0),T=!1;function F(){let e=(c,h)=>{let s=t.createShader(c);return t.shaderSource(s,h),t.compileShader(s),s},a=e(t.VERTEX_SHADER,ne),r=e(t.FRAGMENT_SHADER,re),n=t.createProgram();if(t.attachShader(n,a),t.attachShader(n,r),t.bindAttribLocation(n,0,"aPos"),t.bindAttribLocation(n,1,"aUv"),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS)){if(t.isContextLost())return!1;for(let c of[a,r])t.getShaderParameter(c,t.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",t.getShaderInfoLog(c));throw new Error("The glass shader did not link")}t.useProgram(n),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,se,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,16,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,2,t.FLOAT,!1,16,8);let l=t.getUniformBlockIndex(n,"Lens");t.uniformBlockBinding(n,l,0);let f=t.getActiveUniforms(n,t.getUniformIndices(n,[...K]),t.UNIFORM_OFFSET);return u=Object.fromEntries(K.map((c,h)=>[c,f[h]/4])),o=new Float32Array(t.getActiveUniformBlockParameter(n,l,t.UNIFORM_BLOCK_DATA_SIZE)/4),t.bindBufferBase(t.UNIFORM_BUFFER,0,t.createBuffer()),t.bufferData(t.UNIFORM_BUFFER,o.byteLength,t.DYNAMIC_DRAW),t.uniform1i(t.getUniformLocation(n,"uBack"),0),t.uniform1i(t.getUniformLocation(n,"uFront"),1),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),!0}T=F();function U(e,a,r,n){return t.activeTexture(t.TEXTURE0+a),e?t.bindTexture(t.TEXTURE_2D,e):(e=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,r),n&&t.generateMipmap(t.TEXTURE_2D),e}let w=new Set,C=window.matchMedia("(prefers-reduced-motion: reduce)"),M=0,v=()=>{M||(M=requestAnimationFrame(I))};m.addEventListener("webglcontextlost",e=>{e.preventDefault(),T=!1}),m.addEventListener("webglcontextrestored",()=>{for(let e of w)e.bgTex=e.fgTex=null,e.dirty=!0;R=m.width,y=m.height,T=F(),v()});let k=new IntersectionObserver(e=>{for(let a of e)for(let r of w)r.canvas===a.target&&(r.visible=a.isIntersecting,r.visible&&(r.dirty=!0));v()}),A=()=>{w.forEach(e=>e.dirty=!0),v()};new MutationObserver(A).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),new MutationObserver(A).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function G(e,a){let r=Math.min(window.devicePixelRatio||1,2),n=Math.max(2,Math.round(a.width*r)),l=Math.max(2,Math.round(a.height*r));if(!(n===e.devW&&l===e.devH&&r===e.dpr)){e.devW=n,e.devH=l,e.dpr=r,e.canvas.width=n,e.canvas.height=l;for(let f of[e.bgCanvas,e.fgCanvas])f.width=n,f.height=l}}let d={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",e=>{d.x=e.clientX,d.y=e.clientY,d.active=!0,d.moved=!0,v()},{passive:!0}),window.addEventListener("scroll",()=>{d.moved=!0,v()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{d.active=!1,d.moved=!0,v()});for(let e of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(e,v,{passive:!0,capture:!0});let g={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",e=>{!x.on||e.pointerId!==g.id||(g.x=e.clientX,g.y=e.clientY,g.over=e.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{!x.on||e.button!==0||W.has(e)||(g.x=e.clientX,g.y=e.clientY,g.over=e.target,g.id=e.pointerId)},{passive:!0,capture:!0});let _=e=>{if(e.pointerId===g.id){g.id=-1;for(let a of w)a.light.press=!1}};window.addEventListener("pointerup",_,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_,{passive:!0,capture:!0});let O=e=>{if(e.key!==" "&&e.key!=="Enter")return;let a=e.type==="keydown";if(a&&(!x.on||e.repeat))return;let r=document.activeElement;for(let n of w){let l=n.canvas.parentElement,f=a&&!!r&&!!l&&(l.contains(r)||r.contains(l));f&&!n.light.key&&!n.light.press&&(n.light.x=n.light.y=0),n.light.key=f}v()};window.addEventListener("keydown",O,!0),window.addEventListener("keyup",O,!0),window.addEventListener("focusout",()=>{for(let e of w)e.light.key=!1;v()},!0);function Z(e,a,r,n){let l=e.light,f=e.u.light;if(!x.on&&l.glow.x===0&&f[3]===0)return{changed:!1,moving:!1};if(x.on&&e.lensHx>0&&g.id!==-1&&!l.press){let E=e.canvas.getBoundingClientRect(),N=E.left+e.lensX*a.unit,V=E.top+e.lensY*a.unit,D=e.canvas.parentElement;Math.abs(g.x-N)<=e.lensHx*a.unit&&Math.abs(g.y-V)<=e.lensHy*a.unit&&!!D&&g.over instanceof Node&&D.contains(g.over)&&!D.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(l.press=!0,l.x=g.x-N,l.y=g.y-V)}let c=l.press||l.key,h=x.on&&c?x.press:0,s=!1;n?(l.glow.x=h,l.glow.v=0):s=z(l.glow,h,c?{omega:2*Math.PI/Math.max(x.rise,.01),zeta:Math.min(1,Math.max(.05,1-x.riseBounce))}:{omega:2*Math.PI/Math.max(x.fade,.01),zeta:1},r);let i=Math.min(1,Math.max(0,l.glow.x)),b=j(e.canvas)==="dark"?x.strengthDark:x.strength,ee=Math.min(Math.max(x.sizeMin,x.sizeMax),Math.max(x.sizeMin,x.size*2*Math.max(e.lensHx,e.lensHy)*a.unit)),S=i>0?[l.x/a.unit,l.y/a.unit,ee/a.unit,i*Math.min(1,Math.max(0,b))]:[0,0,1,0],q=S[0]!==f[0]||S[1]!==f[1]||S[2]!==f[2]||S[3]!==f[3];if(q)for(let E=0;E<4;E++)f[E]=S[E];return{changed:q,moving:s}}function P(e,a){let r=e.canvas.getBoundingClientRect(),n=d.x-(r.left+e.lensX*a.unit),l=d.y-(r.top+e.lensY*a.unit),c=Math.hypot(n,l)>.5?Math.round(Math.atan2(l,n)*(360/Math.PI)):e.aim,h=a.cursorLight?d.mix:0,s=h===e.u.lightMix&&(h===0||c===e.aim);return c!==e.aim&&(e.aim=c,e.u.lightDir[0]=Math.cos(c*Math.PI/360),e.u.lightDir[1]=Math.sin(c*Math.PI/360)),e.u.lightMix=h,!s}function H(e){if(!T||!e.bgTex||!e.fgTex)return;(R<e.devW||y<e.devH)&&(R=m.width=Math.max(R,e.devW),y=m.height=Math.max(y,e.devH)),t.viewport(0,y-e.devH,e.devW,e.devH),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e.bgTex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,e.fgTex);let a=e.u;o.set(a.size,u.uSize),o[u.uUnit]=a.unit,o[u.uDevicePx]=a.devicePx,o[u.uBlurShift]=a.blurShift,o.set(a.center,u.uCenter),o.set(a.half,u.uHalf),o[u.uRadius]=a.radius,o[u.uBevel]=a.bevel,o[u.uRefract]=a.refract,o[u.uMag]=a.mag,o[u.uDisp]=a.disp,o[u.uBlurC]=a.blurC,o[u.uBlurE]=a.blurE,o[u.uFrost]=a.frost,o[u.uRim]=a.rim,o[u.uCaustic]=a.caustic,o[u.uInner]=a.inner,o[u.uTopRefl]=a.topRefl,o[u.uShOp]=a.shOp,o[u.uShSoft]=a.shSoft,o[u.uShOff]=a.shOff,o.set(a.stretch,u.uStretch),o.set(a.shift,u.uShift),o.set(a.frostCenter,u.uFrostCenter),o.set(a.frostEdge,u.uFrostEdge),o.set(a.surface,u.uSurface),o[u.uLensOn]=a.lensOn,o.set(a.lightDir,u.uLightDir),o[u.uLightMix]=a.lightMix,o.set(a.light,u.uLight),o[u.uFgHide]=a.fgHide,t.bufferSubData(t.UNIFORM_BUFFER,0,o),t.drawArrays(t.TRIANGLES,0,6),e.ctx.clearRect(0,0,e.devW,e.devH),e.ctx.drawImage(m,0,0,e.devW,e.devH,0,0,e.devW,e.devH)}function J(e,a){let r=performance.now(),n=e.spec();G(e,n);let l=j(e.canvas),f=X[l],c=e.bgCanvas.getContext("2d"),h=e.fgCanvas.getContext("2d");for(let b of[c,h])b.setTransform(1,0,0,1,0,0),b.clearRect(0,0,e.devW,e.devH),b.setTransform(e.dpr,0,0,e.dpr,0,0);let s=n.draw(c,h,f,l);T&&(e.bgTex=U(e.bgTex,0,e.bgCanvas,!0),e.fgTex=U(e.fgTex,1,e.fgCanvas,!1));let i=e.u;i.size[0]=e.devW,i.size[1]=e.devH,i.unit=n.unit*e.dpr,i.devicePx=1/(n.unit*e.dpr),i.blurShift=Math.log2(Math.max(n.unit*e.dpr/te,.001)),i.center[0]=s.x,i.center[1]=s.y,i.half[0]=Math.max(s.hx,.5),i.half[1]=Math.max(s.hy,.5),i.radius=Math.max(0,Math.min(s.radius,Math.min(s.hx,s.hy)-.5)),i.bevel=Math.max(s.bevel,1),i.refract=s.refract,i.mag=s.mag,i.disp=s.disp,i.blurC=s.blurCenter,i.blurE=s.blurEdge,i.frost=s.frost,i.rim=s.rim,i.caustic=s.caustic,i.inner=s.inner,i.topRefl=s.topRefl,i.shOp=s.shadowOpacity,i.shSoft=s.shadowSoftness,i.shOff=s.shadowOffset,i.stretch[0]=s.stretchX,i.stretch[1]=s.stretchY,i.shift[0]=s.shiftX,i.shift[1]=0,B(i.frostCenter,s.frostCenter??f.frostCenter),B(i.frostEdge,s.frostEdge??f.frostEdge),(a||!e.surface)&&(e.surface=getComputedStyle(e.canvas).getPropertyValue("--glass-surface").trim()||f.surface),B(i.surface,e.surface.startsWith("#")?e.surface:f.surface),i.lensOn=s.visible===!1?0:1,i.fgHide=n.fgUnderLens??0,e.lensX=s.x,e.lensY=s.y,e.lensHx=s.visible===!1?0:s.hx*s.stretchX,e.lensHy=s.visible===!1?0:s.hy*s.stretchY,P(e,n),H(e),e.renders++,e.renderMs+=performance.now()-r}let L=0;function I(e){M=0;let a=L?Math.min((e-L)/1e3,1/30):1/60;L=e;let r=d.active?1:0,n=d.mix;d.mix=C.matches?r:d.mix+(r-d.mix)*Math.min(1,a*6),Math.abs(d.mix-r)<.002&&(d.mix=r);let l=d.moved||d.mix!==n;d.moved=!1;let f=d.mix!==r;for(let c of w){let h=c.spec(),s=h.step?.(a,C.matches)??!1;if(s&&(f=!0),!c.visible)continue;let i=Z(c,h,a,C.matches);if(i.moving&&(f=!0),s||c.dirty||h.alwaysRender){let b=c.dirty;c.dirty=!1,J(c,b),h.alwaysRender&&(f=!0)}else if(l&&c.devW>0){let b=c.spec();(b.cursorLight&&P(c,b)||i.changed)&&H(c)}else i.changed&&c.devW>0&&H(c)}f?M=requestAnimationFrame(I):L=0}return v(),{async createView(e,a){let r={canvas:e,ctx:e.getContext("2d",{willReadFrequently:!1}),spec:a,bgCanvas:$(),fgCanvas:$(),bgTex:null,fgTex:null,u:ae(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return w.add(r),k.observe(e),G(r,a()),v(),{invalidate:()=>{r.dirty=!0,v()},stats:()=>({renders:r.renders,ms:r.renderMs}),dispose:()=>{w.delete(r),k.unobserve(e),t.deleteTexture(r.bgTex),t.deleteTexture(r.fgTex)}}}}}var Q=null;function fe(){return Q??(Q=ie()),Q}export{fe as getGlassRuntime};
