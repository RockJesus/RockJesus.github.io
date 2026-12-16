function Pe(b,a,{omega:M,zeta:W},ee){let P=b.x-a;if(W>.9995){let J=b.v+M*P,he=Math.exp(-M*ee);b.x=a+(P+J*ee)*he,b.v=(b.v-M*J*ee)*he}else{let J=M*Math.sqrt(1-W*W),he=(b.v+W*M*P)/J,q=Math.exp(-W*M*ee),xe=Math.cos(J*ee),Oe=Math.sin(J*ee),Ee=(P*xe+he*Oe)*q;b.x=a+Ee,b.v=q*J*(he*xe-P*Oe)-W*M*Ee}let Se=Math.max(1,Math.abs(a)),de=Math.abs(b.x-a)<5e-4*Se&&Math.abs(b.v)<.005*Se;return de&&(b.x=a,b.v=0),!de}var De={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},v={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},wt={...De,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Bo={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},jt={...De,stack:3.5,hold:.5},Po={...wt,stack:jt.stack,hold:jt.hold},_={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Do={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},k={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},oe={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Ro(b){return oe.on?Math.min(Math.max(oe.reach*b,oe.reachMin),Math.max(oe.reachMin,oe.reachMax)):0}var zo={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},xt=new WeakSet,Oo={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}},Lo="default",Kt=new Set;function Uo(b){return Kt.add(b),()=>void Kt.delete(b)}var Xo=b=>b??Lo,_o=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Jt(b,a,M=.55){return a>0?Math.sign(b)*a*(1-1/(Math.abs(b)*M/a+1)):0}var Io={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},Wo={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:1,gooey:0,softness:40,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,closeKick:1,frostFrom:0,frostTo:.05},Ho={open:.94,openBounce:.18,close:.56,closeBounce:.1,lead:1.6,follow:1.4,round:.34,roundFrom:.35,roundUntil:.8,labelFrom:.02,labelTo:.3,labelBlur:3,contentFrom:.4,contentTo:.9,closeFade:.12,contentBlur:6,frostFrom:0,frostTo:.3},ze=(b,a,M)=>b+(a-b)*M,x=(b,a=0,M=1)=>Math.max(a,Math.min(M,b)),ot=(b,a,M)=>{let W=x((M-b)/(a-b));return W*W*(3-2*W)},Vo=(b,a,M)=>[ze(b[0],a[0],M),ze(b[1],a[1],M),ze(b[2],a[2],M)],Yo=b=>`rgb(${Math.round(b[0]*255)} ${Math.round(b[1]*255)} ${Math.round(b[2]*255)})`,Co=b=>!!b&&b!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(b)&&!/\/\s*0\)$/.test(b);function qo(b){for(let a=b;a;a=a.parentElement){let M=getComputedStyle(a).backgroundColor;if(Co(M))return M}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Fo=120,Qt=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],No=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Ao=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function Go(){let b=document.createElement("canvas"),a=b.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!a)return null;let M=(e,t)=>{let s=a.createShader(e);return s?(a.shaderSource(s,t),a.compileShader(s),s):null},W=M(a.VERTEX_SHADER,No),ee=M(a.FRAGMENT_SHADER,Ao),P=a.createProgram();if(!W||!ee||!P)return null;if(a.attachShader(P,W),a.attachShader(P,ee),a.linkProgram(P),!a.getProgramParameter(P,a.LINK_STATUS)){for(let e of[W,ee])a.getShaderParameter(e,a.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",a.getShaderInfoLog(e));return null}a.useProgram(P),a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);let Se=a.getAttribLocation(P,"a");a.enableVertexAttribArray(Se),a.vertexAttribPointer(Se,2,a.FLOAT,!1,0,0);let de=()=>{let e=document.createElement("canvas");return{canvas:e,ctx:e.getContext("2d")}},J=e=>{a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,e?a.LINEAR_MIPMAP_LINEAR:a.LINEAR)},he=e=>{let t=a.createTexture();return a.bindTexture(a.TEXTURE_2D,t),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array(4)),J(e),e&&a.generateMipmap(a.TEXTURE_2D),t},q=de(),xe=(e,t,s,n)=>{let o=t.width,r=t.height;if(!e.tex||e.w!==o||e.h!==r?(e.tex&&a.deleteTexture(e.tex),e.tex=a.createTexture(),a.bindTexture(a.TEXTURE_2D,e.tex),J(s),a.texStorage2D(a.TEXTURE_2D,s?Math.floor(Math.log2(Math.max(o,r)))+1:1,a.RGBA8,o,r),e.w=o,e.h=r,n=null):a.bindTexture(a.TEXTURE_2D,e.tex),n&&q.ctx){let i=Math.min(o,Math.max(q.canvas.width,n.w)),d=Math.min(r,Math.max(q.canvas.height,n.h));(q.canvas.width!==i||q.canvas.height!==d)&&(q.canvas.width=i,q.canvas.height=d),n={x:Math.min(n.x,o-i),y:Math.min(n.y,r-d),w:i,h:d};let u=q.ctx;u.globalCompositeOperation="copy",u.imageSmoothingEnabled=!1,u.drawImage(t,n.x,n.y,n.w,n.h,0,0,n.w,n.h),a.texSubImage2D(a.TEXTURE_2D,0,n.x,r-n.y-n.h,a.RGBA,a.UNSIGNED_BYTE,q.canvas)}else n=null,a.texSubImage2D(a.TEXTURE_2D,0,0,0,a.RGBA,a.UNSIGNED_BYTE,t);return s&&a.generateMipmap(a.TEXTURE_2D),n??null},Oe=de(),Ee=de();if(!Oe.ctx||!Ee.ctx)return null;let Zt=12,we=new Map,eo=0,vt=(e,t)=>{let s=de();return s.canvas.width=e,s.canvas.height=t,s},to=(e,t,s,n)=>{let o=`${e}x${t}|${s}x${n}`,r=we.get(o);if(!r){if(we.size>=Zt){let i="",d=1/0;for(let[f,l]of we)l.used<d&&([i,d]=[f,l.used]);let u=we.get(i);for(let f of u?[u.back,u.front]:[])f&&(f.canvas.width=f.canvas.height=0);we.delete(i)}we.set(o,r={back:vt(e,t),front:null,used:0})}return s&&!r.front&&(r.front=vt(s,n)),r.used=++eo,r},oo={most:2},ao=(e,t)=>{let s=e.refraction;if(!s||e.blob?.material||x(s.blurMix??1)<1)return 0;let n=Math.max(0,s.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*t;return n>0?x(Math.floor(Math.log2(n*.8)-.5),0,oo.most):0},Ue=new Map,be=de();if(!be.ctx)return null;let rt=[],ce=new Map,ae=.5,yt=400,ro=2e3,Xe=!1,Mt=!1,Te={back:he(!0),front:he(!1)};a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,Te.front),a.activeTexture(a.TEXTURE0);let no=120;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!0),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),a.uniform1i(a.getUniformLocation(P,"uBack"),0),a.uniform1i(a.getUniformLocation(P,"uFront"),1),a.uniform1i(a.getUniformLocation(P,"uAround"),2);let _e={area:15e4,sigma:5,texel:2.5,most:3};a.uniform1i(a.getUniformLocation(P,"uFrostPic"),3);let nt=a.getUniformLocation(P,"uFrostPass"),st=0,T={tex:null,fbo:null,w:0,h:0,broken:!1},so=(e,t)=>{if(T.broken)return!1;if(T.tex&&T.w>=e&&T.h>=t)return!0;let s=Math.max(T.w,e),n=Math.max(T.h,t);return T.tex&&a.deleteTexture(T.tex),T.tex=a.createTexture(),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,T.tex),J(!1),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,s,n),T.fbo??(T.fbo=a.createFramebuffer()),a.bindFramebuffer(a.FRAMEBUFFER,T.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,T.tex,0),T.broken=a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE,a.bindFramebuffer(a.FRAMEBUFFER,null),T.w=s,T.h=n,!T.broken},it=new Map,io=e=>(it.has(e)||it.set(e,a.getUniformLocation(P,e)),it.get(e)??null),re=[],ve=[],ke=[],h=(e,t,s,n,o)=>{ve.push(e),ke.push(s===void 0?1:n===void 0?2:o===void 0?3:4),re.push(t,s??0,n??0,o??0)},St=new Map,lo=()=>{for(let e=0;e<ve.length;e++){let t=e*4,s=re[t],n=re[t+1],o=re[t+2],r=re[t+3],i=St.get(ve[e]);if(i&&i[0]===s&&i[1]===n&&i[2]===o&&i[3]===r)continue;i?[i[0],i[1],i[2],i[3]]=[s,n,o,r]:St.set(ve[e],i=[s,n,o,r]);let d=io(ve[e]);ke[e]===1?a.uniform1f(d,s):ke[e]===2?a.uniform2f(d,s,n):ke[e]===3?a.uniform3f(d,s,n,o):a.uniform4f(d,s,n,o,r)}},Et=new WeakMap,ne=new Set,Tt=window.matchMedia("(prefers-reduced-motion: reduce)"),Ie=!1,lt=document.createElement("canvas");lt.width=lt.height=1;let Be=lt.getContext("2d",{willReadFrequently:!0}),uo=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,We=new Map,ho=e=>{if(!Be)return[1,1,1,1];let t=uo.test(e)&&!/currentcolor/i.test(e),s=t?We.get(e):void 0;if(s)return[s[0],s[1],s[2],s[3]];let n=document.createElement("span");n.style.color=e,document.body.appendChild(n);let o=getComputedStyle(n).color;n.remove(),Be.clearRect(0,0,1,1),Be.fillStyle=o,Be.fillRect(0,0,1,1);let[r,i,d,u]=Be.getImageData(0,0,1,1).data;return t&&(We.size>400&&We.clear(),We.set(e,[r/255,i/255,d/255,u/255])),[r/255,i/255,d/255,u/255]},N={x:0,y:0,active:!1,moved:!1,mix:0},R={x:0,y:0,over:null,id:-1},Q=new Map,ut=!1,V=e=>e.canvas.parentElement,kt=e=>!!e.blob&&Math.abs(R.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(R.y-(e.sy+e.blob.y))<=e.blob.hy,Bt=(e,t)=>{if((Math.abs(R.x-t.sx)>t.hx||Math.abs(R.y-t.sy)>t.hy)&&!kt(t))return!1;if(t.free)return!0;let s=V(e);return!!s&&R.over instanceof Node&&s.contains(R.over)&&!s.matches(':disabled, [data-disabled], [aria-disabled="true"]')},co=e=>{let t=V(e);for(let[s,n]of Q){let o=V(s);if(s!==e&&!n.free&&s.visible&&t&&o&&o!==t&&t.contains(o)&&Bt(s,n))return!1}return!0},fo=(e,t,s)=>{let n=Q.get(e);if(!n)return!1;let o=n.press||n.key,r=_.on&&o?_.press:0;if(s){let i=n.glow.x!==r;return n.glow.x=r,n.glow.v=0,i}return Pe(n.glow,r,o?{omega:2*Math.PI/Math.max(_.rise,.01),zeta:x(1-_.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(_.fade,.01),zeta:1},t)},Rt=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",se=new Map,He=(e,t=!1)=>{if(t)return{...He(e),...Bo};if(e<=0)return De;if(e>=1)return wt;let s={...De};for(let n of Object.keys(s))s[n]=ze(De[n],wt[n],e);return s},Re=(e,t,s,n,o,r=!1,i=!1)=>{let d=V(e);if(!d)return null;let u=se.get(e);u||se.set(e,u={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let f=d.getBoundingClientRect();u.glow.x<.08&&(u.spread.x=u.spread.v=0),u.x=t===void 0?0:x(t-(f.left+f.width/2),-f.width/2,f.width/2),u.y=s===void 0?0:x(s-(f.top+f.height/2),-f.height/2,f.height/2),u.choice=!!n,u.halo=r,u.brief=i,u.height=(n??o??d).offsetHeight,u.small=n?0:1-ot(2,2.4,(o??d).offsetWidth/Math.max(u.height,1));let l=He(u.small,u.brief);return u.level=Math.min(Math.max(u.glow.x,0)+(n?l.select:1),l.stack),u.hold=l.hold,L(),u},mo=(e,t,s)=>{let n=se.get(e);if(!n)return!1;if(s){let f=n.glow.x!==0;return n.glow.x=n.glow.v=n.spread.x=n.spread.v=n.hold=0,f}let o=n.by!==-1||n.key||n.hold>0,r=n.hold>0;n.hold=Math.max(0,n.hold-t);let i=He(n.small,n.brief),d=Pe(n.glow,o?n.level:0,{omega:o?i.riseSpeed:i.fadeSpeed,zeta:1},t),u=Pe(n.spread,o||n.glow.x>.004?1:0,{omega:i.spreadSpeed,zeta:1},t);return r||d||u&&n.glow.x>.004},Lt=e=>{let t=se.get(e);if(!t||t.glow.x<=.004)return;let s=He(t.small,t.brief),n=Math.max(.5,e.grow??1),o=x(t.spread.x),r=t.choice?s.selectReach+s.selectSpread*o:s.reach+s.spread*o;return{x:t.x/n,y:t.y/n,r:t.height*r,amount:Math.max(0,t.glow.x)*s.amount,blob:1,halo:t.halo?{around:"body",amount:s.halo}:void 0}},te=new Map,Ct=e=>{let t=te.get(e);return t||te.set(e,t={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),t},Ft=(e,t)=>{let s=e.getBoundingClientRect();return{x:s.left+s.width/2-t.x.x,y:s.top+s.height/2-t.y.x}},Nt=(e,t)=>{t.by=null,e.held=!1},bo=(e,t,s)=>{let n=te.get(e);if(!n&&e.grow===void 0)return!1;let o=V(e);if(!o)return!1;let r=n??Ct(e);r.by&&(e.pull!==!0||!k.on)&&Nt(e,r);let i=1,d=1,u=!1;if(s)r.x.x=r.x.v=r.y.x=r.y.v=r.driftX=r.driftY=0;else if(r.by||r.x.x!==0||r.y.x!==0||r.x.v!==0||r.y.v!==0||r.driftX!==0||r.driftY!==0){let z=Math.max(o.offsetWidth,1),D=Math.max(o.offsetHeight,1),F=Math.max(z,D),A=F<=k.smallUntil,$=0,fe=0,w=r.by;if(w){let G=Ft(o,r),Me=A?w.nowX-w.x-(G.x-w.cx):w.nowX-x(w.nowX,G.x-z/2,G.x+z/2),B=A?w.nowY-w.y-(G.y-w.cy):w.nowY-x(w.nowY,G.y-D/2,G.y+D/2),Y=A?k.smallReach+k.smallReachPerPx*F:Math.min(k.reachMax,k.reach+k.reachPerPx*F);$=Jt(Me,Y,k.resistance),fe=Jt(B,Y,k.resistance),t>0&&(r.driftX+=((G.x-w.lastX)/t-r.driftX)*Math.min(1,t*k.driftIn),r.driftY+=((G.y-w.lastY)/t-r.driftY)*Math.min(1,t*k.driftIn)),w.lastX=G.x,w.lastY=G.y}else r.driftX=Math.abs(r.driftX)<1?0:r.driftX*Math.exp(-t*k.driftOut),r.driftY=Math.abs(r.driftY)<1?0:r.driftY*Math.exp(-t*k.driftOut);let j=w?{omega:2*Math.PI/(k.follow+k.followPerPx*w.size),zeta:1}:{omega:2*Math.PI/k.release,zeta:1-k.releaseBounce},Qe=Pe(r.x,$,j,t),pe=Pe(r.y,fe,j,t),Ze=A?k.smallStretchMax:k.stretchMax,Fe=(G,Me,B)=>Math.min(Ze,k.stretch*Math.abs(G.x)/Me+k.stretchPerSpeed*Math.abs(G.v)+k.stretchPerDrift*Math.abs(B)),Ne=Fe(r.x,z,r.driftX),Ae=Fe(r.y,D,r.driftY);i=(1+Ne)/Math.sqrt(1+Ae),d=(1+Ae)/Math.sqrt(1+Ne),u=!!w||Qe||pe||r.driftX!==0||r.driftY!==0}let f=Math.abs(r.x.x)>.01||Math.abs(r.y.x)>.01,l=`${r.x.x.toFixed(3)}px`,g=`${r.y.x.toFixed(3)}px`,p=f?r.own?`calc(${r.own[0]} + ${l}) calc(${r.own[1]??"0px"} + ${g})`:`${l} ${g}`:"",m=e.grow??1,y=Math.abs(i-1)<1e-4&&Math.abs(d-1)<1e-4,C=y?m===1?"":m.toFixed(4):`${(m*i).toFixed(5)} ${(m*d).toFixed(5)}`;(p!==r.moved||C!==r.scaled)&&(u=!0),p!==r.moved&&(o.style.translate=r.moved=p),C!==r.scaled&&(o.style.scale=r.scaled=C);let S=e.pulled??(e.pulled={x:0,y:0,sx:1,sy:1});return S.x=f?r.x.x:0,S.y=f?r.y.x:0,S.sx=y?1:i,S.sy=y?1:d,u},At=e=>{let t=N.x-e.screenX,s=N.y-e.screenY,n=Math.hypot(t,s),o=e.cursorLight?N.mix:0;return{aim:o>0&&n>.5?Math.round(Math.atan2(s,t)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:o}},Gt=(e,t)=>{let s=_.on&&t.pointerLight!==!1?x(e.glow.x):0;if(s<=0)return null;let n=.2126*t.surface[0]+.7152*t.surface[1]+.0722*t.surface[2],o=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(t.hx,t.hy),r=x(_.size*2*o,_.sizeMin,Math.max(_.sizeMin,_.sizeMax));return[e.x,e.y,r,s*x(ze(_.strengthDark,_.strength,ot(.25,.6,n)))]},Ve=4,Pt=Array.from({length:Ve},(e,t)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(s=>`${s}[${t}]`)),po=Array.from({length:Ve},(e,t)=>`uNearPair[${t}]`),ye=Pt[0].length*4+2,dt=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*x((1-e.refraction.frost)/.4):0,go=e=>{let t=e.reflection?x(e.reflection.height*v.reach,v.reachMin,Math.max(v.reachMin,v.reachMax)):0;return{deep:Math.max(.01,v.depth)*Math.max(1,Math.min(e.hx,e.hy,t||1/0)),reach:dt(e)>0&&e.reflection?t:0,soft:Math.max(0,v.soft)*t}},Z=new Map,ht=new Set,Ye=!1,xo=(e,t)=>{let s=V(e);if(!s||!t||t.width<2||t.height<2)return null;let n=t.scale&&t.scale>0?t.scale:1,o=Math.max(0,Math.min(t.radius,t.hx-.5,t.hy-.5)),r=t.refraction?(t.band??0)*t.unit:0;return{v:e,m:t,host:s,g:n,sx:t.screenX,sy:t.screenY,x:t.screenX+t.bodyX*n,y:t.screenY,hx:Math.max(t.hx,.5*t.unit)*n,hy:Math.max(t.hy,.5*t.unit)*n,r:o*n,fr:Math.min(Math.max(o,r),Math.max(0,Math.min(t.hx,t.hy)-.5))*n,rest:Fo*t.unit*n,du:t.unit*n}},wo=(e,t,s,n,o)=>{let r=1/e.du,i=t.m,d=i.refraction,u=i.border?Math.max(0,i.borderWidth??1):0,f=i.border??i.color;o.push((t.x-e.sx)*r,(t.y-e.sy)*r,t.hx*r,t.hy*r),o.push(t.r*r,t.fr*r,Math.max(s*r,.001),Math.max(i.bevel,2)*t.du*r),o.push(i.color[0],i.color[1],i.color[2],d?x(d.frost):0),o.push(f[0],f[1],f[2],u>0?x(i.borderAlpha??1):0),o.push((d?.refract??0)*t.du*r,d?1:0,u*t.g*r,At(i).aim),o.push(i.shadow*i.strength,i.shadowSoftness*t.du*r,i.shadowOffset*t.du*r,t.du*r);let l=go(i),g=dt(e.m);o.push(l.deep*t.g*r,l.reach*t.g*r,l.soft*t.g*r,g>0?dt(i)/g:0);let p=i.glow??Lt(t.v);p?o.push((t.sx+p.x*t.g-e.sx)*r,(t.sy+p.y*t.g-e.sy)*r,p.r*t.g*r,Math.max(0,p.amount)):o.push(0,0,1,0);let m=Q.get(t.v),y=m?Gt(m,i):null;y?o.push((t.sx+y[0]*t.g-e.sx)*r,(t.sy+y[1]*t.g-e.sy)*r,y[2]*t.g*r,y[3]):o.push(0,0,1,0),o.push(e.host.compareDocumentPosition(t.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,n)},vo=e=>{let t=[],s=new Set;for(let i of ne){if(i.button!==!0||!i.visible)continue;s.add(i);let d=e.get(i);d===void 0&&e.set(i,d=i.lens(!1));let u=xo(i,d);u&&t.push(u)}ht=s;let n=new Set,o=new Set,r=new Set;for(let i of t){let d=[];for(let p of t){if(p===i||i.host.contains(p.host)||p.host.contains(i.host))continue;let m=Ro(Math.min(i.rest,p.rest));if(m<=0)continue;let y=Math.max(Math.abs(p.x-i.x)-i.hx-p.hx,Math.abs(p.y-i.y)-i.hy-p.hy),C=m*(1-ot(.5,1,y/m));C>.05&&d.push({b:p,gap:y,k:C,join:(1-ot(m/4,m/2,y))*x(oe.light)})}d.sort((p,m)=>p.gap-m.gap);let u=[],f=[];for(let{b:p,k:m,join:y}of d.slice(0,Ve))wo(i,p,m,y,u),f.push(p.host);let l=Z.get(i.v);((l?.length??0)!==u.length||u.some((p,m)=>p!==l[m]))&&n.add(i.v),u.length?(Z.set(i.v,u),r.add(i.v)):Z.delete(i.v);let g=i.v.near??[];(g.length!==f.length||f.some(p=>!g.includes(p)))&&(i.v.near=f.length?f:void 0,o.add(i.v))}for(let i of[...Z.keys()])r.has(i)||(Z.delete(i),n.add(i));return{changed:n,regrouped:o}},ct={grain:32,most:.85},yo=(e,t,s,n,o,r)=>{let i=t.refraction;if(!i?.part||r||(i.blur??0)>0||(i.radial??0)>0||i.bezel&&i.bezel.depth>0||i.magnify<=-1||t.blob||t.droplet&&t.droplet.r>0||t.droplets?.length||e.button===!0&&oe.on&&Z.get(e)?.length)return null;let d=t.unit,u=i.magnify>=0?1:1/(1+i.magnify),f=Math.max(t.hx,d/2)+2,l=Math.max(t.hy,d/2)+2,g=Math.abs(i.refract)*(1+.35*Math.abs(i.dispersion))*d,p=Math.max(i.blurCenter,i.blurEdge)+Math.log2(Math.max(d*s/2.27,.001)),m=2**(Math.ceil(Math.max(p,0))+2)+4,y=(F,A,$)=>{let fe=Math.max(0,Math.floor(x(F*s,0,$)-m)),w=Math.min($,Math.ceil(x(A*s,0,$)+m)),j=Math.min($,Math.ceil((w-fe)/ct.grain)*ct.grain);return[Math.max(0,Math.min(fe,$-j)),j]},[C,S]=y(t.cx+Math.min(0,u*(t.bodyX-f))-g,t.cx+Math.max(0,u*(t.bodyX+f))+g,n),[z,D]=y(t.cy-u*l-g,t.cy+u*l+g,o);return S*D<ct.most*n*o?{x:C,y:z,w:S,h:D}:null},Mo=(e,t)=>!e||!!t&&e.x<=t.x&&e.y<=t.y&&e.x+e.w>=t.x+t.w&&e.y+e.h>=t.y+t.h,Le={pad:3,most:.85},So=(e,t,s,n,o,r)=>{if(o||r||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let i=e.unit,d=Math.max(e.hx/i,.5),u=Math.max(e.hy/i,.5),f=d,l=u,g=u;if(e.shadow*e.strength>0){let F=e.shadowSoftness,A=e.shadowOffset;if(!(F>0)||!Number.isFinite(A))return null;f=d+1.5*F,l=u+Math.max(0,F-A,1.5*F-1.6*A),g=u+Math.max(0,F+A,1.5*F+1.6*A)}let p=i*t,m=(e.cx+e.bodyX)/i,y=e.cy/i,C=Math.max(0,Math.floor((m-f)*p)-Le.pad),S=Math.min(s,Math.ceil((m+f)*p)+Le.pad),z=Math.max(0,Math.floor((y-l)*p)-Le.pad),D=Math.min(n,Math.ceil((y+g)*p)+Le.pad);return S>C&&D>z&&(S-C)*(D-z)<Le.most*s*n?{x:C,y:z,w:S-C,h:D-z}:null},ft=(e,t,s,n)=>{let o=n!==void 0?n:e.lens(t),r=Et.get(e);if(r||Et.set(e,r={sent:[],box:""}),!o||o.width<2||o.height<2){e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height),r.sent.length=0;return}let i=`${o.left}|${o.top}|${o.width}|${o.height}`;if(i!==r.box){r.box=i;let c=e.canvas.style;c.left=`${o.left}px`,c.top=`${o.top}px`,c.width=`${o.width}px`,c.height=`${o.height}px`}let d=Math.min(window.devicePixelRatio||1,2),u=Math.max(2,Math.round(o.width*d)),f=Math.max(2,Math.round(o.height*d));(e.canvas.width!==u||e.canvas.height!==f)&&(e.canvas.width=u,e.canvas.height=f,r.sent.length=0);let l=o.unit,g=o.refraction,p=!0,m,y,C=!!g&&g.paint.length>1,S=ao(o,d),z=g?.part?yo(e,o,d,u,f,S):null;if(g){m=Ue.get(e),m||Ue.set(e,m={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let c=performance.now(),O=m.w===u&&m.h===f&&m.skip===S,U=Mo(m.held,z);if(p=!s&&O&&U&&c-m.at<no,!p){let H=S?Math.max(2,Math.ceil(u/2**S)):u,ue=S?Math.max(2,Math.ceil(f/2**S)):f,X=to(H,ue,C?u:0,C?f:0);X.back.ctx.setTransform(1,0,0,1,0,0),X.back.ctx.clearRect(0,0,H,ue),S?X.back.ctx.setTransform(H/o.width,0,0,ue/o.height,0,0):X.back.ctx.setTransform(d,0,0,d,0,0),C&&X.front&&(X.front.ctx.setTransform(1,0,0,1,0,0),X.front.ctx.clearRect(0,0,u,f),X.front.ctx.setTransform(d,0,0,d,0,0)),p=g.paint(X.back.ctx,(X.front??Ee).ctx)===!1&&O&&U,p||(y=X,m.w=u,m.h=f,m.skip=S,m.at=c)}}re.length=ve.length=ke.length=0;let D=g?x((1-g.frost)/.4):0,F=o.strength*Math.max(0,o.tune?.mirror??1)*D,A=F>.001?o.reflection:void 0;if(t&&o.reflection&&!A){let c=ce.get(e);c&&(c.due=!0)}let $;if(A){let c=ce.get(e);c||ce.set(e,c={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let O=c,U=x(A.height*v.reach,v.reachMin,Math.max(v.reachMin,v.reachMax)),H=Math.max(2,Math.ceil((o.width+2*U)*ae)),ue=Math.max(2,Math.ceil((o.height+2*U)*ae)),X=performance.now();if((t||A.live&&s||c.w!==H||c.h!==ue||c.reach!==U)&&(c.due=!0),c.due&&c.w&&Xe&&!A.live&&X-c.at<ro)c.busy=!0;else if(c.due&&c.w&&X-c.at<yt)c.timer||(c.timer=window.setTimeout(()=>{O.timer=0,ce.get(e)===O&&(e.repaint=!0,L())},yt-(X-c.at)));else if(c.due){c.due=!1,(be.canvas.width!==H||be.canvas.height!==ue)&&(be.canvas.width=H,be.canvas.height=ue);let tt=be.ctx;tt.setTransform(1,0,0,1,0,0),tt.clearRect(0,0,H,ue),tt.setTransform(ae,0,0,ae,U*ae,U*ae),A.paint(tt,U),$=c,c.w=H,c.h=ue,c.at=X,c.left=o.left,c.top=o.top,c.reach=U,rt.push(c),p=!1}h("uAroundBox",(c.left-o.left-c.reach)/l,(c.top-o.top-c.reach)/l,c.w/ae/l,c.h/ae/l),h("uAroundScale",ae*l),h("uReach",U/l)}else h("uAroundBox",0,0,1,1),h("uAroundScale",1),h("uReach",0);h("uTextured",g?1:0),h("uRefract",g?.refract??0),h("uMag",g?.magnify??0),h("uDisp",g?.dispersion??0),h("uBlurCenter",g?.blurCenter??0),h("uBlurEdge",g?.blurEdge??0),h("uBlurShift",Math.log2(Math.max(l*d/2.27,.001))),h("uFrost",g?.frost??0),h("uBackSkip",S),h("uFrostBlur",Math.max(0,g?.blur??0)/l),h("uFrostMix",x(g?.blurMix??1));let fe=Math.max(0,g?.radial??0);h("uRadial",fe*window.innerWidth/l,fe*window.innerHeight/l);let w=g?.bezel&&g.bezel.depth>0?g.bezel:void 0;h("uBezel",w?w.depth/l:0,w?w.bend/l:0,w?x(w.zoom??1,.25,8):1,w?Math.max(0,w.split??0):0),h("uBezelShine",w?x(w.shine??0):0),h("uCssPx",1/l),h("uSize",u,f),h("uUnit",l*d),h("uDevicePx",1/(l*d)),h("uCenter",o.cx/l,o.cy/l),h("uHalf",Math.max(o.hx/l,.5),Math.max(o.hy/l,.5));let j=Math.max(0,Math.min(o.radius,o.hx-.5,o.hy-.5)/l);h("uRadius",j);let Qe=g?w?w.depth/l:o.band??0:0;h("uBand",Qe);let pe=c=>Math.min(Math.max(c,Qe),Math.max(0,(Math.min(o.hx,o.hy)-.5)/l));h("uFieldRadius",pe(j));let[Ze,Fe,Ne,Ae]=o.corners?o.corners.map(c=>Math.max(0,Math.min(c,o.hx-.5,o.hy-.5)/l)):[j,j,j,j];h("uCorners",Ze,Fe,Ne,Ae),h("uFieldCorners",pe(Ze),pe(Fe),pe(Ne),pe(Ae)),h("uBodyX",o.bodyX/l),h("uDrop",(o.droplet?.x??0)/l,(o.droplet?.r??0)/l,(o.droplet?.k??0)/l);let G=o.droplets,Me=G?Math.min(Qt.length,G.length):0;h("uDropCount",Me);for(let c=0;c<Me;c++)h(Qt[c],G[c].x/l,G[c].y/l,G[c].r/l,G[c].k/l);let B=o.blob;h("uBlob",(B?.x??0)/l,(B?.y??0)/l,(B?.hx??0)/l,(B?.hy??0)/l),h("uBlobShape",(B?.r??0)/l,(B?.k??0)/l),h("uBlobNeck",(B?.neck?.x??0)/l,(B?.neck?.w??0)/l),h("uBlobFade",B?.fade?.amount??0,B?.fade?.reach??.5);let Y=B?.material;h("uBlobMat",x(Y?.frost??0),Math.max(0,Y?.blur??0)/l,Math.max(.05,Y?.bendCurve??1.6),.35*Math.max(.05,Y?.bendDepth??1)),h("uBlobLine",Math.max(0,Y?.borderWidth??0)/l,x(Y?.borderAlpha??0),Y?1:0,x(Y?.borderShade??1));let bt=Y?.color??o.color;h("uBlobLook",bt[0],bt[1],bt[2],Math.max(0,Y?.saturation??o.tune?.saturation??1)),h("uBevel",Math.max(o.bevel,2));let K=o.tune??{};h("uRim",.55*o.strength*(K.rim??1)),h("uCaustic",.08*o.strength*(K.caustic??1)),h("uInner",.1*o.strength*(K.inner??1)),h("uTopRefl",.3*o.strength*(K.reflection??1)),h("uTopBase",.02*o.strength*(K.reflection??1)),h("uRimWidth",Math.max(.05,K.rimWidth??1)),h("uFresnel",.02*(K.fresnel??1));let Ht=o.reflection?x(o.reflection.height*v.reach,v.reachMin,Math.max(v.reachMin,v.reachMax)):0,To=Math.max(.01,v.depth)*Math.max(1,Math.min(o.hx,o.hy,Ht||1/0))/l;h("uMirror",x(v.line)*F,v.band*F,To,x(v.dim)),h("uSoft",Math.max(0,v.soft)*Ht/l);let pt=Math.max(v.near+v.mid+v.far,.001);h("uSeen",v.near/pt,v.mid/pt,v.far/pt,Math.max(0,v.gain)),h("uBounce",Math.max(0,v.bounce),x(v.tint)*D),h("uFall",Math.max(.05,v.fall)),h("uUnder",Math.max(0,v.under),Math.max(v.under+.001,v.underFull)),h("uBendCurve",Math.max(.05,K.bendCurve??1.6)),h("uEdgeBand",.35*Math.max(.05,K.bendDepth??1)),h("uSaturation",Math.max(0,K.saturation??1)),h("uFrostEdge",Math.max(.05,K.frostEdge??1)),h("uShadow",o.shadow*o.strength),h("uShadowSoft",o.shadowSoftness),h("uShadowOffset",o.shadowOffset),h("uShadowFlush",o.shadowFlush?1:0),h("uSurface",...o.surface),h("uColor",...o.color),h("uEdgeClear",o.edgeClear),h("uBorder",...o.border??o.color);let gt=o.outline&&o.outline.alpha>0?Math.max(0,o.outline.width):0;h("uBorderWidth",o.border?(Math.max(0,o.borderWidth??1)+gt)/l:0),h("uOutline",...o.outline?.color??o.color,gt?x(o.outline.alpha):0),h("uOutlineWidth",gt/l),h("uBorderAlpha",x(o.borderAlpha??1));let{aim:Vt,mix:ko}=At(o);h("uLightDir",Math.cos(Vt),Math.sin(Vt)),h("uLightMix",ko);let ie=o.glow??Lt(e);h("uGlow",(ie?.x??0)/l,(ie?.y??0)/l,(ie?.r??0)/l,Math.max(0,ie?.amount??0)),h("uGlowHalo",ie?.halo?ie.halo.around==="blob"&&B?2:1:0,x(ie?.halo?.amount??0)),h("uGlowBlob",x(ie?.blob??1));let E=Q.get(e),ge=o.lightOf&&o.lightOf!==e?Q.get(o.lightOf):void 0;if(ge)E={...ge,x:ge.x+ge.sx-ge.bodyX-o.screenX,y:ge.y+ge.sy-o.screenY};else if(_.on&&o.pointerLight!==!1){if(!E){let O=V(e);E={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!O&&getComputedStyle(O).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Q.set(e,E)}E.sx=o.screenX+o.bodyX,E.sy=o.screenY,E.hx=o.hx,E.hy=o.hy,E.bodyX=o.bodyX,E.blob=B?{x:B.x,y:B.y,hx:B.hx,hy:B.hy}:null;let c=E.press||R.id!==-1&&Bt(e,E)&&co(e);c!==E.press&&(ut=!0,c&&(E.x=R.x-o.screenX,E.y=R.y-o.screenY,E.onBlob=kt(E)&&(Math.abs(R.x-E.sx)>E.hx||Math.abs(R.y-E.sy)>E.hy))),E.press=c}let Ge=E?Gt(E,o):null;Ge?h("uLight",Ge[0]/l,Ge[1]/l,Ge[2]/l,Ge[3]):h("uLight",0,0,1,0);let me=e.button===!0&&oe.on?Z.get(e):void 0,et=me?Math.min(Ve,me.length/ye):0;h("uNearCount",et),et&&h("uNearFade",Math.max(.01,oe.lightFade));for(let c=0;c<et;c++){let O=Pt[c];for(let U=0;U<O.length;U++){let H=c*ye+U*4;h(O[U],me[H],me[H+1],me[H+2],me[H+3])}h(po[c],me[c*ye+ye-2],me[c*ye+ye-1])}if(p&&r.sent.length===re.length&&re.every((c,O)=>c===r.sent[O]))return;r.sent=re.slice(),(b.width<u||b.height<f)&&(b.width=Math.max(b.width,u),b.height=Math.max(b.height,f)),a.viewport(0,0,u,f),a.activeTexture(a.TEXTURE0),m&&y?m.held=xe(m.back,y.back.canvas,!0,z):a.bindTexture(a.TEXTURE_2D,m?.back.tex??Te.back),a.activeTexture(a.TEXTURE1),m&&y?.front&&C?xe(m.front,y.front.canvas,!1):a.bindTexture(a.TEXTURE_2D,C&&m?.front.tex||Te.front),a.activeTexture(a.TEXTURE2),$?xe($.pic,be.canvas,!0):a.bindTexture(a.TEXTURE_2D,A&&ce.get(e)?.pic.tex||Te.back),lo();let Yt=g&&!B?.material?Math.max(0,g.blur??0)*Math.min(1,Math.max(.05,K.frostEdge??1))*d:0,le=Yt>=_e.sigma&&4*o.hx*o.hy*d*d>=_e.area?Math.min(_e.most,Math.floor(Yt/_e.texel)):0,qt=le>=2?Math.ceil(u/le)+1:0,$t=le>=2?Math.ceil(f/le)+1:0;if(le>=2&&so(qt,$t)){let c=1/(le*T.w),O=1/(le*T.h);a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,Te.front),a.bindFramebuffer(a.FRAMEBUFFER,T.fbo),a.invalidateFramebuffer(a.FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),a.viewport(0,0,qt,$t),a.uniform4f(nt,1,le,c,O),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,u,f),a.bindTexture(a.TEXTURE_2D,T.tex),a.uniform4f(nt,2,le,c,O),st=2}else st&&(a.uniform4f(nt,0,1,0,0),st=0);let I=So(o,d,u,f,et,!!ie?.halo);I&&(a.enable(a.SCISSOR_TEST),a.scissor(I.x,f-I.y-I.h,I.w,I.h)),a.drawArrays(a.TRIANGLES,0,3),e.ctx.clearRect(0,0,u,f),I?(a.disable(a.SCISSOR_TEST),e.ctx.drawImage(b,I.x,b.height-f+I.y,I.w,I.h,I.x,I.y,I.w,I.h)):e.ctx.drawImage(b,0,b.height-f,u,f,0,0,u,f),e.drawn?.()},Ce=new Set,Dt=e=>{let t=!1;for(let s of[...Ce])s(e)?t=!0:Ce.delete(s);return t},qe=!1,$e=0,zt=e=>{let t=$e?Math.min((e-$e)/1e3,.03333333333333333):.016666666666666666;$e=e,qe=Dt(t),qe?requestAnimationFrame(zt):$e=0},Ot=()=>{qe||!Ce.size||(qe=!0,requestAnimationFrame(zt))},je=0,Ke=0,Eo=e=>{if(je=0,Ie)return;let t=Ke?Math.min((e-Ke)/1e3,1/30):1/60;Ke=e;let s=Tt.matches,n=N.active&&!s?1:0,o=N.mix;N.mix+=(n-N.mix)*Math.min(1,t*6),Math.abs(N.mix-n)<.002&&(N.mix=n);let r=N.moved||N.mix!==o;N.moved=!1;let i=N.mix!==n;Xe=Mt||i,Dt(t)&&(i=Xe=!0);let d=oe.on;if(!d&&Z.size){for(let l of Z.keys())l.near=void 0,l.dirty=!0;Z.clear()}let u=[],f=Ye;Ye=!1;for(let l of ne){let g=l.step(t,s),p=bo(l,t,s),m=g||p,y=fo(l,t,s),C=mo(l,t,s),S=y||C;(m||S)&&(i=Xe=!0);let z=d&&l.button===!0;if(z&&l.visible!==ht.has(l)&&(f=!0),!l.visible)continue;let D=l.repaint===!0;if(m||S||l.dirty||D||r){let F=l.dirty;l.dirty=!1,l.repaint=!1,z?u.push({v:l,refresh:F,repaint:m||F||D}):ft(l,F,m||F||D)}}if(d&&(u.length||f)){let l=new Map;for(let m of u)l.set(m.v,m.v.lens(m.refresh));let{changed:g,regrouped:p}=vo(l);for(let m of u)ft(m.v,m.refresh,m.repaint||p.has(m.v),l.get(m.v));for(let m of g)m.visible&&!u.some(y=>y.v===m)&&ft(m,!1,p.has(m),l.get(m))}if(ut&&(i=!0),ut=!1,i)for(let l of rt)l.busy=!0;if(rt.length=0,Mt=i,i)L();else{je||(Ke=0);let l=!1;for(let[g,p]of ce)p.busy&&(p.busy=!1,p.due=!0,p.at=0,g.repaint=!0,l=!0);l&&L()}},L=()=>{!je&&!Ie&&(je=requestAnimationFrame(Eo))},Je=()=>{for(let e of ne)e.dirty=!0;L()};window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(N.x=e.clientX,N.y=e.clientY,N.active=!0,N.moved=!0,L())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{N.active=!1,N.moved=!0,L()}),window.addEventListener("pointerdown",e=>{if(!k.on||e.button!==0||Tt.matches||!(e.target instanceof Node)||xt.has(e))return;let t=null,s=null;for(let r of ne){let i=V(r);if(!(r.pull!==!0||!i||!i.contains(e.target)||i.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(te.get(r)?.by)return;(!s||s.contains(i))&&(t=r,s=i)}}if(!t||!s)return;let n=Ct(t);if(!n.moved){let r=getComputedStyle(s).translate;n.own=!r||r==="none"?null:r.split(" ")}let o=Ft(s,n);n.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:o.x,cy:o.y,lastX:o.x,lastY:o.y,size:Math.max(s.offsetWidth,s.offsetHeight)},n.driftX=n.driftY=0,t.held=!0,L()},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{for(let t of te.values())t.by?.id===e.pointerId&&(t.by.nowX=e.clientX,t.by.nowY=e.clientY,L())},{passive:!0,capture:!0});let Ut=e=>{for(let[t,s]of te)s.by?.id===e.pointerId&&(Nt(t,s),L())};window.addEventListener("pointerup",Ut,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ut,{passive:!0,capture:!0});let mt=()=>{N.moved=!0,L()};window.addEventListener("pointermove",e=>{!_.on||e.pointerId!==R.id||(R.x=e.clientX,R.y=e.clientY,R.over=e.target,mt())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{!_.on||e.button!==0||xt.has(e)||(R.x=e.clientX,R.y=e.clientY,R.over=e.target,R.id=e.pointerId,mt())},{passive:!0,capture:!0});let Xt=e=>{if(e.pointerId===R.id){R.id=-1;for(let t of Q.values())t.press=!1;mt()}};window.addEventListener("pointerup",Xt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Xt,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{if(e.button!==0||xt.has(e)||!(e.target instanceof Node))return;let t=e.target instanceof Element?e.target.closest(Rt):null,s=t&&!t.matches('[data-disabled], [aria-disabled="true"]')?t:null,n=null,o=null;for(let i of ne){let d=V(i);!d||d.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(i.button===!0?!(i.pressArea??d).contains(e.target):!s||i.choices===!1||!i.visible||!d.contains(s))||(!o||o.contains(d))&&(n=i,o=d)}let r=n&&Re(n,e.clientX,e.clientY,n.button===!0?void 0:s??void 0);r&&(r.by=e.pointerId)},{passive:!0,capture:!0});let _t=e=>{for(let t of se.values())t.by===e.pointerId&&(t.by=-1,L())};window.addEventListener("pointerup",_t,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_t,{passive:!0,capture:!0});let It=e=>{if(e.key!==" "&&e.key!=="Enter")return;let t=e.type==="keydown";if(t&&e.repeat)return;if(!t){for(let d of se.values())d.key=!1;return L()}let s=document.activeElement;if(!s)return;let n=s.closest(Rt),o=n&&!n.matches('[data-disabled], [aria-disabled="true"]')?n:null,r=null,i=null;for(let d of ne){let u=V(d);if(!(!u||u.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(d.button===!0){if(!s.contains(d.canvas))continue;let f=Re(d);f&&(f.key=!0)}else o&&d.choices!==!1&&d.visible&&u.contains(o)&&(!i||i.contains(u))&&(r=d,i=u)}if(r&&o){let d=o.getBoundingClientRect(),u=Re(r,d.left+d.width/2,d.top+d.height/2,o);u&&(u.key=!0)}L()};window.addEventListener("keydown",It,!0),window.addEventListener("keyup",It,!0),window.addEventListener("focusout",()=>{for(let e of se.values())e.key=!1;L()},!0);let Wt=e=>{if(e.key!==" "&&e.key!=="Enter")return;let t=e.type==="keydown";if(t&&(!_.on||e.repeat))return;let s=document.activeElement;for(let[n,o]of Q){let r=t&&!o.free&&!!s&&s.contains(n.canvas);r&&!o.key&&!o.press&&(o.x=o.bodyX,o.y=0),o.key=r}L()};return window.addEventListener("keydown",Wt,!0),window.addEventListener("keyup",Wt,!0),window.addEventListener("focusout",()=>{for(let e of Q.values())e.key=!1;L()},!0),new MutationObserver(Je).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Je).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Je),window.addEventListener("resize",Je,{passive:!0}),b.addEventListener("webglcontextlost",()=>{Ie=!0;for(let e of ne)e.lost(),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height);for(let[e,t]of te){let s=V(e);e.held=!1,s&&t.moved&&(s.style.translate=""),s&&t.scaled&&(s.style.scale="")}te.clear(),Ot(),at=void 0}),{add:e=>{ne.add(e),Ye=!0,L()},remove:e=>{ne.delete(e),Q.delete(e),se.delete(e),e.button===!0&&(Ye=!0,L()),Z.delete(e),ht.delete(e),e.near=void 0;let t=te.get(e);if(t){te.delete(e),e.held=!1;let o=V(e);o&&t.moved&&(o.style.translate=""),o&&t.scaled&&(o.style.scale="")}let s=ce.get(e);s&&(ce.delete(e),clearTimeout(s.timer),a.deleteTexture(s.pic.tex));let n=Ue.get(e);n&&(Ue.delete(e),a.deleteTexture(n.back.tex),a.deleteTexture(n.front.tex))},wake:L,light:(e,t)=>{e.button===!0||t?.press?Re(e,void 0,void 0,void 0,t?.on,t?.press===!0&&e.button!==!0,t?.brief):Re(e,void 0,void 0,t?.on??V(e)??void 0,void 0,!1,t?.brief)},lit:e=>(se.get(e)?.glow.x??0)>.004||(Q.get(e)?.glow.x??0)>.004,drive:e=>(Ce.add(e),Ie?Ot():L(),()=>void Ce.delete(e)),resolveColor:ho}}var at;function $o(){return typeof window>"u"?null:(at===void 0&&(at=Go()),at)}export{Pe as a,De as b,wt as c,jt as d,Po as e,_ as f,Do as g,k as h,Ro as i,zo as j,xt as k,Oo as l,Uo as m,Xo as n,_o as o,Jt as p,Io as q,Wo as r,Ho as s,ze as t,x as u,ot as v,Vo as w,Yo as x,qo as y,Fo as z,$o as A};
