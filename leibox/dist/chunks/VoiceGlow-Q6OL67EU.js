"use client";import{a as se}from"./chunk-RNA6ZO66.js";import{b as pa,c as ma}from"./chunk-A7FRIJO7.js";import"./chunk-6SZ35M2B.js";import{a as dr}from"./chunk-NFV3FAGK.js";import"./chunk-XWW6IREO.js";import{a as Se,b as ye}from"./chunk-Y47UWM6P.js";import{c as Q}from"./chunk-D4VQSCNX.js";var Ee=Q(Se(),1);var ct=Q(Se(),1);var _=Q(ye(),1),Aa=Q(Se(),1),te=Q(ye(),1),ge=Q(Se(),1);var H=Q(ye(),1),M=Q(Se(),1);function Sa(t){let e=t.trim(),a=e.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(a){let n=a[1].length===3?a[1].split("").map(s=>s+s).join(""):a[1];return[parseInt(n.slice(0,2),16),parseInt(n.slice(2,4),16),parseInt(n.slice(4,6),16)]}let o=e.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);return o?[Math.round(+o[1]),Math.round(+o[2]),Math.round(+o[3])]:null}function hr(t){let e=Sa(t);return e?`rgb(${e[0]}, ${e[1]}, ${e[2]})`:null}function at(t){let e=Sa(t);return e?`${e[0]}, ${e[1]}, ${e[2]}`:null}var br={dark:{strokeOpacity:1.16,innerOpacity:.47,bloomOpacity:.89,innerShadow:"rgba(255, 255, 255, 0.1)",saturation:1.2,brightness:1.1},light:{strokeOpacity:1.2,innerOpacity:.85,bloomOpacity:.5,innerShadow:"rgba(0, 0, 0, 0.08)",saturation:1.6,brightness:.95,hueRange:40,hueDuration:8.5,hueBase:5,strength:.8,bandStrength:1.7}},me=[{x:0,w:74,h:46,band:0},{x:-36,w:54,h:40,band:1},{x:36,w:54,h:40,band:1},{x:-72,w:48,h:32,band:2},{x:72,w:48,h:32,band:2},{x:-108,w:42,h:26,band:1},{x:108,w:42,h:26,band:1}],ur=36,pr=ur*me.length,mr={colorful:{dark:["rgb(255, 70, 120)","rgb(60, 190, 255)","rgb(175, 70, 255)","rgb(60, 220, 130)","rgb(255, 150, 40)","rgb(90, 100, 255)","rgb(40, 200, 190)"],light:["rgb(255, 201, 21)","rgb(126, 196, 255)","rgb(180, 40, 230)","rgb(235, 100, 160)","rgb(255, 176, 122)","rgb(154, 160, 255)","rgb(127, 217, 238)"]},mono:{dark:["rgb(215, 215, 215)","rgb(180, 180, 180)","rgb(190, 190, 190)","rgb(160, 160, 160)","rgb(170, 170, 170)","rgb(150, 150, 150)","rgb(155, 155, 155)"],light:["rgb(60, 60, 60)","rgb(90, 90, 90)","rgb(85, 85, 85)","rgb(110, 110, 110)","rgb(105, 105, 105)","rgb(125, 125, 125)","rgb(120, 120, 120)"]},ocean:{dark:["rgb(80, 140, 255)","rgb(40, 200, 230)","rgb(120, 90, 255)","rgb(30, 170, 210)","rgb(160, 80, 240)","rgb(60, 110, 255)","rgb(40, 190, 180)"],light:["rgb(40, 100, 240)","rgb(20, 160, 200)","rgb(90, 60, 230)","rgb(20, 130, 180)","rgb(130, 50, 220)","rgb(40, 80, 230)","rgb(20, 150, 150)"]},sunset:{dark:["rgb(255, 110, 60)","rgb(255, 180, 40)","rgb(255, 60, 90)","rgb(255, 210, 80)","rgb(240, 70, 140)","rgb(255, 140, 50)","rgb(230, 50, 110)"],light:["rgb(235, 80, 30)","rgb(230, 150, 10)","rgb(230, 30, 70)","rgb(225, 175, 30)","rgb(215, 40, 110)","rgb(235, 110, 20)","rgb(205, 30, 90)"]},forest:{dark:["rgb(70, 220, 120)","rgb(40, 200, 180)","rgb(140, 230, 80)","rgb(30, 170, 140)","rgb(190, 235, 70)","rgb(50, 190, 110)","rgb(30, 150, 120)"],light:["rgb(30, 170, 80)","rgb(20, 150, 130)","rgb(90, 180, 30)","rgb(20, 130, 100)","rgb(130, 180, 20)","rgb(30, 150, 80)","rgb(20, 120, 90)"]},candy:{dark:["rgb(255, 90, 170)","rgb(255, 120, 220)","rgb(210, 80, 255)","rgb(255, 150, 190)","rgb(180, 110, 255)","rgb(255, 70, 140)","rgb(230, 100, 240)"],light:["rgb(235, 40, 140)","rgb(230, 70, 190)","rgb(180, 40, 230)","rgb(235, 100, 160)","rgb(150, 70, 230)","rgb(230, 30, 110)","rgb(200, 60, 210)"]},ice:{dark:["rgb(150, 230, 255)","rgb(90, 200, 255)","rgb(190, 240, 255)","rgb(120, 190, 255)","rgb(160, 220, 250)","rgb(80, 170, 255)","rgb(200, 235, 255)"],light:["rgb(30, 160, 220)","rgb(20, 130, 210)","rgb(60, 180, 230)","rgb(40, 120, 220)","rgb(50, 160, 220)","rgb(20, 110, 220)","rgb(70, 170, 230)"]},gold:{dark:["rgb(255, 200, 70)","rgb(255, 170, 40)","rgb(255, 220, 110)","rgb(240, 150, 30)","rgb(255, 235, 140)","rgb(230, 160, 40)","rgb(250, 210, 90)"],light:["rgb(200, 140, 10)","rgb(190, 120, 0)","rgb(210, 160, 30)","rgb(180, 110, 0)","rgb(205, 170, 40)","rgb(175, 115, 5)","rgb(195, 150, 20)"]}};function gr(t,e){let a=t.match(/^rgb\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);return a?`rgba(${a[1]}, ${a[2]}, ${a[3]}, ${e.toFixed(2)})`:t}function Et(t,e=1){return Math.max(.5,Math.round(t*e*100)/100)}function fr(t,e){return`calc(50% + (var(--vb-cx-${e}) + var(--vb-x${t}-${e})) * var(--vb-w-${e}) * var(--vb-z-${e}, 1))`}function Lt({id:t,colors:e,alpha:a,sw:o,sh:n,y:s,fade:r,count:d}){return(d?me.slice(0,d):me).map((c,u)=>{let v=a>=1?e[u%e.length]:gr(e[u%e.length],a),h=`calc(${Math.round(c.w*o)}px * var(--vb-w-${t}) * var(--vb-z-${t}, 1))`,f=`calc(${Math.round(c.h*n)}px * var(--vb-h-${t}) * var(--vb-l${u}-${t}) * var(--vb-z-${t}, 1))`,b=`calc(100% + (${s}px + var(--vb-y${u}-${t})) * var(--vb-z-${t}, 1))`;return`radial-gradient(ellipse ${h} ${f} at ${fr(u,t)} ${b}, ${v} 0%, transparent ${r}%)`}).join(`,
    `)}function vr(t){let{id:e,borderRadius:a,borderWidth:o,strokeOpacity:n,innerOpacity:s,bloomOpacity:r,innerShadow:d,colorVariant:c,colors:u,brightness:v,saturation:h,theme:f,hueBase:b=0,glowSize:$=1,glowWidth:y=1,glowHeight:w=1,strokeScale:x=1,innerScale:T=1,innerHeight:L=1,bloomScale:S=1,bloomHeight:C=1,coreSize:D=1,coreLight:Y=0,coreLightWidth:Z=1,coreLightHeight:re=1,rangeWidth:A=1,rangeHeight:ae=1,softness:ne=1,distortion:j=!1,scale:X=1}=t,P=Math.round(28*X*10)/10,J=Math.round(9*X*10)/10,I=Math.max(0,a-o),m=Math.round(Math.max(40,Math.min(95,70*ne))),B=z=>y*z,F=z=>w*z,W=z=>Math.round(z*10)/10,k=`var(--vb-z-${e}, 1)`,O=z=>`calc(${W(z)}px * ${k})`,i=f==="dark",l=mr[c][i?"dark":"light"].map((z,U)=>{let ee=u?.[U];return ee&&hr(ee)||z}),p=c==="mono"?.6:1,E=(n*p).toFixed(2),N=(s*p).toFixed(2),G=(r*p).toFixed(2),le=v.toFixed(2),he=h.toFixed(2),be=`hue-rotate(calc(var(--voice-hue-base, ${b}deg) + var(--vb-hue-${e})))`,Pe=j?` url(#vb-distort-${e})`:"",We=`filter: ${be} brightness(${le}) saturate(${he});`,dt=`filter: ${be} brightness(${le}) saturate(${he})${Pe};`,ht=`filter: blur(${O(Et(10,$))}) ${be} brightness(${le}) saturate(${he});`,bt=`filter: blur(${O(Et(10,$))}) ${be} brightness(${le}) saturate(${he})${Pe};`,xe=`calc(50% + var(--vb-cx-${e}) * var(--vb-w-${e}) * ${k})`,He=`calc(100% + (2px + var(--vb-cy-${e})) * ${k})`,ut=i?`radial-gradient(ellipse calc(${W(30*D)}px * var(--vb-w-${e}) * ${k}) calc(${W(30*D)}px * var(--vb-h-${e}) * ${k}) at ${xe} ${He}, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.14) 30%, transparent 65%)`:`radial-gradient(ellipse calc(${W(40*D)}px * var(--vb-w-${e}) * ${k}) calc(${W(30*D)}px * var(--vb-h-${e}) * ${k}) at ${xe} ${He}, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.22) 35%, transparent 70%)`,pt=Lt({id:e,colors:l,alpha:1,sw:B(x),sh:F(x),y:2,fade:m}),mt=Lt({id:e,colors:l,alpha:.46,sw:B(.9*T),sh:F(.9*T*L),y:0,fade:m}),gt=Lt({id:e,colors:l,alpha:i?.9:.7,sw:B(1.15*S),sh:F(1.5*S*C),y:0,fade:Math.min(95,m+2)}),ue=(z,U,ee,de=0)=>`radial-gradient(ellipse calc(${W(z*A)}px * var(--vb-w-${e}) * var(--vb-mw-${e}) * ${k}) calc((${W(U*ae)}px * var(--vb-h-${e}) + var(--vb-bh-${e})) * ${k}) at ${xe} calc(100% + var(--vb-cy-${e}) * ${k}), white 0%, rgba(255, 255, 255, 0.5) ${ee}%${de>0?`, rgba(255, 255, 255, ${de}) 85%`:""}, transparent 100%)`,$e=(z,U)=>`opacity: calc(var(--vb-opacity-${e}, 1) * var(--vb-glow-${e}) * ${U} * var(--voice-${z}-opacity, 1) * var(--voice-strength, 1));`,De=(z,U,ee,de)=>`${z} {
  ${U}
  position: absolute;
  inset: 0;
  border-radius: ${O(a)};
  background: ${mt};
  box-shadow: inset 0 0 ${O(J)} 1px ${d};
  -webkit-mask-image:
    ${ue(170,64,45,.3)},
    linear-gradient(white, transparent ${O(P)}, transparent calc(100% - ${P}px * ${k}), white),
    linear-gradient(to right, white, transparent ${O(P)}, transparent calc(100% - ${P}px * ${k}), white);
  -webkit-mask-composite: source-in, source-over;
  mask-image:
    ${ue(170,64,45,.3)},
    linear-gradient(white, transparent ${O(P)}, transparent calc(100% - ${P}px * ${k}), white),
    linear-gradient(to right, white, transparent ${O(P)}, transparent calc(100% - ${P}px * ${k}), white);
  mask-composite: intersect, add;
  pointer-events: none;
  /* Its own compositing layer: WebKit otherwise re-rasterizes the
     filtered layer into the parent every frame on the CPU (a phone-sized
     host runs at a sixth of the frame rate without this). */
  will-change: transform;
  z-index: 1;
  ${ee}
  ${$e("inner",N)}
  ${de}
}`;return`
@property --vb-opacity-${e} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-voice-beam="${e}"] {
  position: relative;
  border-radius: ${a}px;
  overflow: hidden;
  --vb-h-${e}: 0.8;
  --vb-w-${e}: 1;
${me.map((z,U)=>`  --vb-x${U}-${e}: ${z.x}px;
  --vb-l${U}-${e}: 1;
  --vb-y${U}-${e}: 0px;`).join(`
`)}
  --vb-glow-${e}: 0.4;
  --vb-z-${e}: 1;
  --vb-cx-${e}: 0px;
  --vb-cy-${e}: 0px;
  --vb-bh-${e}: 0px;
  --vb-bendA-${e}: 0;
  --vb-mw-${e}: 1;
  --vb-hue-${e}: 0deg;
  --vb-level-${e}: 0;
}

[data-voice-beam="${e}"][data-active] {
  animation: vb-fade-in-${e} 0.6s ease forwards;
}

[data-voice-beam="${e}"][data-fading] {
  animation: vb-fade-out-${e} 0.5s ease forwards;
}

/* Stroke \u2014 the colours painted into the 1px edge ring, masked to the centred ellipse. */
[data-voice-beam="${e}"][data-active]::after,
[data-voice-beam="${e}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${O(I)};
  padding: ${O(o)};
  clip-path: inset(0 round ${O(a)});
  background:
    ${ut},
    ${pt};
  -webkit-mask:
    ${ue(170,64,45)},
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    ${ue(170,64,45)},
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  /* Its own compositing layer: WebKit otherwise re-rasterizes the
     filtered layer into the parent every frame on the CPU (a phone-sized
     host runs at a sixth of the frame rate without this). */
  will-change: transform;
  z-index: 2;
  ${$e("stroke",E)}
  ${We}
}

/* Inner glow \u2014 soft light inside the element, faded off at the corners.
   With distortion on, this copy is clipped to ABOVE the band line (the
   polygon the driver writes each frame) and a mirror layer below carries
   the displacement filter, so only the glow under the line warps. */
${De(`[data-voice-beam="${e}"][data-active]::before,
[data-voice-beam="${e}"][data-fading]::before`,'content: "";',j?`clip-path: var(--vb-clip-above-${e}, inset(0 round ${a}px));`:`clip-path: inset(0 round ${a}px);`,We)}
${j?De(`[data-voice-beam="${e}"][data-active] [data-voice-beam-warp="inner"],
[data-voice-beam="${e}"][data-fading] [data-voice-beam-warp="inner"]`,"display: block;",`clip-path: var(--vb-clip-below-${e}, inset(0 round ${a}px));`,dt):""}

/* Bloom \u2014 the blurred halo, tallest of the three, above the content. */
[data-voice-beam="${e}"] [data-voice-beam-bloom],
[data-voice-beam="${e}"] [data-voice-beam-warp] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${O(I)};
  pointer-events: none;
  /* Its own compositing layer: WebKit otherwise re-rasterizes the
     filtered layer into the parent every frame on the CPU (a phone-sized
     host runs at a sixth of the frame rate without this). */
  will-change: transform;
  opacity: 0;
}

[data-voice-beam="${e}"] [data-voice-beam-bloom],
[data-voice-beam="${e}"] [data-voice-beam-warp="bloom"] {
  -webkit-mask: ${ue(200,130,35)};
  mask: ${ue(200,130,35)};
  background: ${gt};
  z-index: 3;
}

[data-voice-beam="${e}"][data-active] [data-voice-beam-bloom],
[data-voice-beam="${e}"][data-fading] [data-voice-beam-bloom] {
  display: block;
  clip-path: ${j?`var(--vb-clip-above-${e}, inset(0 round ${a}px))`:`inset(0 round ${a}px)`};
  ${$e("bloom",G)}
  ${ht}
}
${j?`
[data-voice-beam="${e}"][data-active] [data-voice-beam-warp="bloom"],
[data-voice-beam="${e}"][data-fading] [data-voice-beam-warp="bloom"] {
  display: block;
  clip-path: var(--vb-clip-below-${e}, inset(0 round ${a}px));
  ${$e("bloom",G)}
  ${bt}
}

/* Processing drops the distortion: the driver marks the wrapper once the
   warp has faded out, the warp layers leave the paint and the base layers
   give up their split at the band line. */
[data-voice-beam="${e}"][data-voice-warp="off"]::before,
[data-voice-beam="${e}"][data-voice-warp="off"] [data-voice-beam-bloom] {
  clip-path: inset(0 round ${a}px);
}

[data-voice-beam="${e}"][data-voice-warp="off"] [data-voice-beam-warp] {
  display: none;
}`:""}

/* Epicentre \u2014 a soft white wash at the source, under the band line (the
   driver's clip; unclipped when no line is drawn), sitting above every
   glow layer and the band's halo so the centre reads lighter than the
   band (same z as the band canvases, painted after them). Sized by the voice like the
   other layers; off unless \`coreLight\` is set (the light theme sets it).
   Up to 1 it is the wash's opacity; past 1 the solid white core widens
   too, for a centre that stays lighter than a strong band. It follows the
   glow's presence but not \`strength\`, which would only dim it. */
${Y>0?(()=>{let z=Math.max(0,Math.min(2,Y-1)),U=Math.min(1,z),ee=Math.max(0,z-1),de=1+.3*z,ft=W(45*U+27*ee),vt=W(40+25*U+15*ee),yt=Math.min(1,.55+.35*U+.1*ee).toFixed(2),wt=W(72+14*U+8*ee);return`[data-voice-beam="${e}"] [data-voice-beam-core] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${O(I)};
  overflow: hidden;
  pointer-events: none;
  /* Its own compositing layer: WebKit otherwise re-rasterizes the
     filtered layer into the parent every frame on the CPU (a phone-sized
     host runs at a sixth of the frame rate without this). */
  will-change: transform;
  /* The blur sits on this wrapper and the band-line clip on the child,
     so the cut edge is blurred too rather than left hard. */
  filter: blur(${O(Et(8,$))});
  z-index: 4;
}

[data-voice-beam="${e}"] [data-voice-beam-core] > div {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse calc(${W(120*Z*de*X)}px * var(--vb-w-${e}) * ${k}) calc((${W(70*re*de*X)}px * var(--vb-h-${e}) + var(--vb-bh-${e})) * ${k}) at ${xe} calc(100% + var(--vb-cy-${e}) * ${k}), white 0%, white ${ft}%, rgba(255, 255, 255, ${yt}) ${vt}%, transparent ${wt}%);
  clip-path: var(--vb-clip-below-${e}, none);
}

[data-voice-beam="${e}"][data-active] [data-voice-beam-core],
[data-voice-beam="${e}"][data-fading] [data-voice-beam-core] {
  display: block;
  opacity: calc(var(--vb-opacity-${e}, 1) * min(1, var(--vb-glow-${e}) * ${Math.min(1,Y).toFixed(2)} * ${(1.6+1.4*z).toFixed(2)}) * var(--voice-core-light-opacity, 1));
}
`})():""}
/* Band \u2014 the canvas the driver draws the bend's contour on: an organic
   bell with chromatic fringes. Fades with the root, follows the strength
   and turns with the hue drift like the other layers. */
[data-voice-beam="${e}"] [data-voice-beam-band],
[data-voice-beam="${e}"] [data-voice-beam-band-halo] {
  display: none;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  /* Its own compositing layer: WebKit otherwise re-rasterizes the
     filtered layer into the parent every frame on the CPU (a phone-sized
     host runs at a sixth of the frame rate without this). */
  will-change: transform;
  z-index: 4;
}

[data-voice-beam="${e}"][data-active] [data-voice-beam-band],
[data-voice-beam="${e}"][data-fading] [data-voice-beam-band],
[data-voice-beam="${e}"][data-active] [data-voice-beam-band-halo],
[data-voice-beam="${e}"][data-fading] [data-voice-beam-band-halo] {
  display: block;
  opacity: calc(var(--vb-opacity-${e}, 1) * var(--voice-band-opacity, 1) * var(--voice-strength, 1));
  /* The blur vars are 0 where the canvas blurs its own strokes; where the
     2D context has no filter (WebKit) the driver sets them and the layers
     are blurred here instead \u2014 the ridge on the band canvas, its wider
     halo on the canvas beneath. */
  filter: blur(var(--vb-band-blur-${e}, 0px)) ${be} brightness(${le}) saturate(${he});
}

[data-voice-beam="${e}"][data-active] [data-voice-beam-band-halo],
[data-voice-beam="${e}"][data-fading] [data-voice-beam-band-halo] {
  filter: blur(var(--vb-band-halo-blur-${e}, 0px)) ${be} brightness(${le}) saturate(${he});
}

/* Resolution. The soft layers \u2014 inner light and its warp mirror, bloom and
   its mirror, the epicentre \u2014 are rastered at half size and scaled back
   up by the compositor: the box is halved, every length inside rides the
   layer's factor \`--vb-z\` at 0.5 (the driver also writes the band-line
   clips at half scale), and the will-change transform is rastered
   pre-scale where the engine does that (Chromium, Safari 18). For blurred
   gradients that is the same picture at a quarter of the raster and
   filter work, which is what a phone at 3x runs out of. The 1px stroke
   stays full-res on every screen: at half size it is half a CSS pixel,
   which a 3x phone rasters into a faint smear instead of the hairline,
   and the layer is cheap (no blur). The component sets
   \`data-voice-halfres\`. */
[data-voice-beam="${e}"][data-voice-halfres]::before,
[data-voice-beam="${e}"][data-voice-halfres] [data-voice-beam-warp],
[data-voice-beam="${e}"][data-voice-halfres] [data-voice-beam-bloom],
[data-voice-beam="${e}"][data-voice-halfres] [data-voice-beam-core] {
  --vb-z-${e}: 0.5;
  inset: auto;
  left: 0;
  top: 0;
  width: 50%;
  height: 50%;
  transform: translateZ(0) scale(2);
  transform-origin: 0 0;
}
${j?`[data-voice-beam="${e}"][data-voice-halfres][data-active]::before,
[data-voice-beam="${e}"][data-voice-halfres][data-fading]::before,
[data-voice-beam="${e}"][data-voice-halfres][data-active] [data-voice-beam-bloom],
[data-voice-beam="${e}"][data-voice-halfres][data-fading] [data-voice-beam-bloom] {
  clip-path: var(--vb-clip-above-z-${e}, inset(0 round ${O(a)}));
}
[data-voice-beam="${e}"][data-voice-halfres][data-active] [data-voice-beam-warp],
[data-voice-beam="${e}"][data-voice-halfres][data-fading] [data-voice-beam-warp] {
  clip-path: var(--vb-clip-below-z-${e}, inset(0 round ${O(a)}));
}
/* Processing (warp off): the mirrors are gone, so the base layers paint
   the whole box again \u2014 this must outweigh the split above. */
[data-voice-beam="${e}"][data-voice-halfres][data-voice-warp="off"]::before,
[data-voice-beam="${e}"][data-voice-halfres][data-voice-warp="off"] [data-voice-beam-bloom] {
  clip-path: inset(0 round ${O(a)});
}`:`[data-voice-beam="${e}"][data-voice-halfres][data-active]::before,
[data-voice-beam="${e}"][data-voice-halfres][data-fading]::before,
[data-voice-beam="${e}"][data-voice-halfres][data-active] [data-voice-beam-bloom],
[data-voice-beam="${e}"][data-voice-halfres][data-fading] [data-voice-beam-bloom] {
  clip-path: inset(0 round ${O(a)});
}`}
[data-voice-beam="${e}"][data-voice-halfres] [data-voice-beam-core] > div {
  clip-path: var(--vb-clip-below-z-${e}, none);
}
@keyframes vb-fade-in-${e} {
  to { --vb-opacity-${e}: 1; }
}

@keyframes vb-fade-out-${e} {
  from { --vb-opacity-${e}: 1; }
  to { --vb-opacity-${e}: 0; }
}

[data-voice-beam="${e}"][data-paused],
[data-voice-beam="${e}"][data-paused]::after,
[data-voice-beam="${e}"][data-paused]::before,
[data-voice-beam="${e}"][data-paused] [data-voice-beam-bloom] {
  animation-play-state: paused !important;
}
`}var ze=null;function yr(){if(typeof window>"u")return null;let t=window;return t.AudioContext??t.webkitAudioContext??null}function wr(){let t=yr();return t?(ze||(ze=new t),ze.state==="suspended"&&ze.resume().catch(()=>{}),ze):null}var Ft=new WeakMap;function xr(t){let e=wr();if(!e||t.getAudioTracks().length===0)return null;let a=Ft.get(t);a||(a={node:e.createMediaStreamSource(t),refs:0},Ft.set(t,a)),a.refs+=1;let o=e.createAnalyser();o.fftSize=1024,o.smoothingTimeConstant=.5,a.node.connect(o);let n=!1;return{analyser:o,release:()=>{if(!n){n=!0;try{a.node.disconnect(o)}catch{}if(a.refs-=1,a.refs<=0){try{a.node.disconnect()}catch{}Ft.delete(t)}}}}}var Ca={gather:0,offset:0,stretch:0,heldLevel:0,cornerFollow:0},ga=new WeakMap;function $r(t){let e=ga.get(t);return e||(e={level:0,bands:[0,0,0],phase:0,motion:{...Ca},t:0,lastTs:0,warp:1,drift:0,fast:0,fastBands:[0,0,0]},ga.set(t,e)),e}var ot=new Set;new Float32Array(me.length);new Float32Array(me.length);var Oe=null,zt=0,Mr=1e3/60-2,Sr=22,Cr=500,kr=4e3,it=0,Tt=!1,rt=!1,Ce=0,fa=0,ka=Math.PI*2,Or=5,Er=1.7,Lr=[[80,300],[300,2e3],[2e3,6e3]];function ke(t){return t<0?0:t>1?1:t}function Fr(t,e){let a=e/2;return((t+a)%e+e)%e-a}function Tr(t,e){let a=t/(e/2+4);return Math.max(0,1-a*a)}function va(t,e){if(t<=e)return 0;let a=(t-e)/Math.max(.001,1-e);return ke((1-Math.exp(-3*a))/(1-Math.exp(-3)))}function Ae(t,e,a,o,n){let s=e>t?o:n,r=1-Math.exp(-a/Math.max(.001,s));return t+(e-t)*r}var zr=2,Ar=.06,Pr=.35,Wr=.03,ya=.03,Hr=!(typeof navigator<"u"&&/AppleWebKit/.test(navigator.userAgent)&&!/Chrome\/|Chromium\/|Edg\/|OPR\//.test(navigator.userAgent)),wa=.05,Dr=6,Ir=12,Rr=.1,xa=.1,qr=170,Br=64,$a=56;function jr(t,e,a,o){let n=t<0?1-o:1+o,s=Math.max(.05,a*n),r=Math.exp(-Math.pow(Math.abs(t)/s,e)),d=Math.exp(-Math.pow(1/s,e));return Math.max(0,(r-d)/(1-d))}function Nr(t,e,a,o,n){if(a<=0||e<=0)return 0;let s=e*Math.max(0,Math.min(.98,o));if(t<=s)return 0;let r=Math.min(1,(t-s)/Math.max(1,e-s));return a*Math.pow(r,Math.max(.5,n))}function Oa(t,e,a){return Math.max(0,Math.min(t,e/2,a/2))}function At(t,e,a,o=0){if(a<=0)return 0;let n=Math.min(t,e-t)-o;if(n>=a)return 0;if(n<=0)return a;let s=a-n;return a-Math.sqrt(Math.max(0,a*a-s*s))}function Vr(t,e,a,o){let n=a/2+e.cx*e.w,s=qr*t.rangeWidth*e.w*e.mw,r=o*.82*Math.min(1,t.scale),d=Math.min(r,(Br*t.rangeHeight*e.h+e.lift)*t.bandPosition),c=o-t.bandOffset,u=Math.min(1,e.corner*4),v=t.bandTail*(1-u*u*(3-2*u)),h=v>.001,f=h?t.bandTailOverflow:0,b=h?-f:n-s,$=h?a+f:n+s,y=[];for(let w=0;w<=$a;w++){let x=b+($-b)*w/$a,T=Math.max(-1,Math.min(1,(x-n)/Math.max(1,s))),L=(x<n?n:a-n)+f,S=jr(T,t.bandCurve,t.bandSpread,t.bandSkew)+Nr(Math.abs(x-n),L,v,t.bandTailPosition,t.bandTailCurve),C=e.corner>0?At(x,a,Oa(t.radius,a,o))*e.corner:0;y.push([x,c-d*S-C])}return y}function Gr(t,e,a,o,n){for(let[s,r]of[["",1],["-z",.5]]){let d=h=>(h*r).toFixed(1)+"px",c=a.map(([h,f])=>`${d(h)} ${d(f)}`),u=`polygon(0 ${d(n)}, ${c.join(", ")}, ${d(o)} ${d(n)})`,v=`polygon(0 0, ${d(o)} 0, ${d(o)} ${d(n)}, ${c.slice().reverse().join(", ")}, 0 ${d(n)})`;t.style.setProperty(`--vb-clip-below${s}-${e}`,u),t.style.setProperty(`--vb-clip-above${s}-${e}`,v)}}function Ur(t,e,a){let o=a;for(let d=0;d<e.length;d++)e[d][1]<o&&(o=e[d][1]);let n=Math.max(0,Math.min(.9,Math.floor((o-Dr)/a/wa)*wa));if(n===t.filterTop)return;t.filterTop=n;let s=1+Math.max(Rr,Ir/a),r=t.filter;r.setAttribute("x",`${-xa*100}%`),r.setAttribute("width",`${(1+2*xa)*100}%`),r.setAttribute("y",`${(n*100).toFixed(0)}%`),r.setAttribute("height",`${((s-n)*100).toFixed(1)}%`)}function Kr(t,e,a){let{canvas:o,ctx:n,el:s,config:r}=t;if(!o||!n)return;let d=s.clientWidth,c=s.clientHeight;if(!d||!c)return;let u=Math.min(zr,typeof window<"u"&&window.devicePixelRatio||1),v=Math.round(d*u),h=Math.round(c*u);(o.width!==v||o.height!==h)&&(o.width=v,o.height=h),n.setTransform(u,0,0,u,0,0),n.clearRect(0,0,d,c);let f=t.haloCanvas,b=t.haloCtx;f&&b&&((f.width!==v||f.height!==h)&&(f.width=v,f.height=h),b.setTransform(u,0,0,u,0,0),b.clearRect(0,0,d,c));let $=Math.min(1,.6*r.bandStrength*e.strength);if($<.005||r.bandWidth<=0)return;let y=r.theme==="dark",w=r.bandWidth*(1+.35*e.level),x=r.bandAberration*(.35+.65*e.level),T=(4+12*x)*r.scale,L=4*x*r.scale,S=(m,B)=>{n.beginPath(),n.moveTo(a[0][0]+m,a[0][1]+B);for(let F=1;F<a.length;F++)n.lineTo(a[F][0]+m,a[F][1]+B)},C={r:r.bandColors.above,g:r.bandColors.mid,c:r.bandColors.core,b:r.bandColors.below},D=(y?.42:.4)*$,Y=14*w,Z=3.5*r.bandWidth/2,re=Z*u,A=typeof n.filter=="string",ae=A?"0px":`${Z.toFixed(2)}px`;t.cssBlur!==ae&&(s.style.setProperty(`--vb-band-blur-${r.id}`,ae),s.style.setProperty(`--vb-band-halo-blur-${r.id}`,A?"0px":`${(Z*3).toFixed(2)}px`),t.cssBlur=ae);let ne=[[1,.16],[.72,.2],[.46,.26],[.22,.34]],j=[{rgb:C.r,a:1,ox:L,oy:-T},{rgb:C.g,a:.55,ox:L*.35,oy:-T*.35},{rgb:C.b,a:1,ox:-L,oy:T},{rgb:C.c,a:.9,ox:0,oy:0}];n.lineCap="round",n.lineJoin="round",n.globalCompositeOperation="source-over";let X=a[0][0],P=a[a.length-1][0],J=(m,B)=>{let F=n.createLinearGradient(X,0,P,0),W=r.bandTail>0?.015:.18;return F.addColorStop(0,`rgba(${m}, 0)`),F.addColorStop(W,`rgba(${m}, ${B.toFixed(3)})`),F.addColorStop(1-W,`rgba(${m}, ${B.toFixed(3)})`),F.addColorStop(1,`rgba(${m}, 0)`),F},I=!A&&b?b:n;A&&(n.filter=`blur(${(re*3).toFixed(1)}px)`),I.lineCap="round",I.lineJoin="round",I.strokeStyle=J(C.c,D*.3),I.lineWidth=Y*2.2,I.beginPath(),I.moveTo(a[0][0],a[0][1]);for(let m=1;m<a.length;m++)I.lineTo(a[m][0],a[m][1]);I.stroke(),A&&(n.filter=`blur(${re.toFixed(1)}px)`);for(let m of j)for(let[B,F]of ne)n.strokeStyle=J(m.rgb,D*m.a*F),n.lineWidth=Math.max(.6,Y*B),S(m.ox,m.oy),n.stroke();A&&(n.filter="none"),n.globalCompositeOperation="source-over"}function _r(t){return(1-Math.cos(ka*t))/2}function Xr(t,e){let a=t.analyser,o=t.time,n=t.freq;a.getFloatTimeDomainData(o);let s=0;for(let d=0;d<o.length;d++)s+=o[d]*o[d];e.level=Math.sqrt(s/o.length)*Or*t.config.sensitivity,a.getByteFrequencyData(n);let r=a.context.sampleRate/a.fftSize;for(let d=0;d<3;d++){let[c,u]=Lr[d],v=Math.max(0,Math.floor(c/r)),h=Math.min(n.length-1,Math.ceil(u/r)),f=0;for(let $=v;$<=h;$++)f+=n[$];let b=h>=v?f/(h-v+1)/255:0;e.bands[d]=b*Er*t.config.sensitivity}}var we={level:0,bands:[0,0,0]};function Ea(t){Oe=requestAnimationFrame(Ea);let e=it?t-it:0;if(it=t,Tt){if(rt=!rt,rt)return;t>=fa&&(Tt=!1,Ce=0)}else e>Sr?Ce?t-Ce>Cr&&(Tt=!0,rt=!1,fa=t+kr):Ce=t:Ce=0;t-zt<Mr||(zt=t,ot.forEach(a=>{var o,n;let{el:s,config:r,source:d,s:c}=a,u=r.paused;if(u&&a.paintedConfig===r)return;let v=u?0:c.lastTs?Math.min(.05,(t-c.lastTs)/1e3):1/60;c.lastTs=t,c.t+=v;let h=c.t;if(!u)if(a.analyser)Xr(a,we);else{let i=d.getLevel?ke(d.getLevel()):0;we.level=i,we.bands[0]=i,we.bands[1]=i*(.72+.28*Math.sin(h*9.1)),we.bands[2]=i*(.6+.4*Math.sin(h*13.7+2))}let f=va(we.level,r.threshold);c.level=Ae(c.level,f,v,r.attack,r.release);for(let i=0;i<3;i++){let l=va(we.bands[i],r.threshold*.6);c.bands[i]=Ae(c.bands[i],l,v,r.attack,r.release*1.15),a.surface&&(c.fastBands[i]=Ae(c.fastBands[i],l,v,r.attack*.6,ya))}a.surface&&(c.fast=Ae(c.fast,f,v,r.attack*.6,ya));let b=pr*r.lobeSpacing;if(!u){let i=(o=d.getMotion)==null?void 0:o.call(d);c.motion=i?{gather:ke(i.gather),offset:i.offset??0,stretch:ke(i.stretch??0),heldLevel:ke(i.heldLevel??0),cornerFollow:ke(i.cornerFollow??0)}:Ca}let $=c.motion,y=$.gather,w=s.clientWidth,x=s.clientHeight,T=r.reducedMotion?0:$.offset*b/2,L=1-y*.6,S=1-y*.45,C=1+y*.3*$.stretch,D=r.reducedMotion?.5:.5+.5*Math.sin(ka*h/r.breatheDuration),Y=c.level+(1-c.level)*r.idle*D,Z=Math.max(0,Math.min(1,(y-.25)/.75)),re=Z*Z*(3-2*Z),A=Math.max(Y,$.heldLevel*re),ae=.15+.85*A,ne=.5+r.reach*A,j=(.85+r.spread*A)*C;r.flow!==0&&!r.reducedMotion&&(c.phase=((c.phase+r.flow*A*v)%b+b)%b,c.drift+=r.flow*A*v),s.style.setProperty(`--vb-level-${r.id}`,c.level.toFixed(3)),s.style.setProperty(`--vb-cx-${r.id}`,`${T.toFixed(1)}px`),s.style.setProperty(`--vb-mw-${r.id}`,S.toFixed(3));let X=r.bend*A;s.style.setProperty(`--vb-bh-${r.id}`,`${Math.max(0,X).toFixed(1)}px`);let P=r.bend>0?Math.min(1,X/r.bend):0;s.style.setProperty(`--vb-bendA-${r.id}`,P.toFixed(3));let J={cx:T,w:j,h:ne,mw:S,lift:X,strength:P,level:c.level,corner:y},I=w/2+T*j,m=30*r.scale*j,B=Oa(r.radius,w,x),F=y*$.cornerFollow;s.style.setProperty(`--vb-cy-${r.id}`,`${(-At(I,w,B,m*1.4)*F).toFixed(1)}px`),c.warp=Ae(c.warp,y>.02?0:1,v,Pr,Ar);let W=c.warp,k=a.displace!=null&&W<Wr;if(k!==a.warpOff&&(a.warpOff=k,k?s.setAttribute("data-voice-warp","off"):s.removeAttribute("data-voice-warp")),w&&x&&(a.ctx||a.displace)){let i=Vr(r,J,w,x);(a.displace&&!k||r.coreLight>0)&&Gr(s,r.id,i,w,x),a.filter&&!k&&Hr&&Ur(a,i,x),a.ctx&&Kr(a,J,i)}if(a.displace&&!k){let i=r.reducedMotion?0:r.distortion*120*r.scale*(.15+.85*A)*W;a.displace.scale.baseVal=i,a.noiseShift&&(a.noiseShift.dx.baseVal=8*r.scale*Math.sin(h*.9),a.noiseShift.dy.baseVal=4*r.scale*Math.sin(h*.6+1.3))}s.style.setProperty(`--vb-glow-${r.id}`,ae.toFixed(3)),s.style.setProperty(`--vb-h-${r.id}`,ne.toFixed(3)),s.style.setProperty(`--vb-w-${r.id}`,j.toFixed(3));for(let i=0;i<me.length;i++){let l=me[i],p=Fr(l.x*r.lobeSpacing+c.phase,b),E=r.bands?.6+.7*c.bands[l.band]:1;s.style.setProperty(`--vb-x${i}-${r.id}`,`${(p*L).toFixed(1)}px`),s.style.setProperty(`--vb-l${i}-${r.id}`,(E*Tr(p,b)).toFixed(3));let N=w/2+(T+p*L)*j;s.style.setProperty(`--vb-y${i}-${r.id}`,`${(-At(N,w,B,m)*F).toFixed(1)}px`)}let O=r.staticColors||r.reducedMotion||r.hueRange===0?0:-r.hueRange+2*r.hueRange*_r(h/r.hueDuration);s.style.setProperty(`--vb-hue-${r.id}`,`${O.toFixed(2)}deg`),(n=a.onLevel)==null||n.call(a,c.level),a.paintedConfig=r}))}function Yr(){Oe==null&&(zt=0,it=0,Ce=0,Oe=requestAnimationFrame(Ea))}function Zr(){ot.size===0&&Oe!=null&&(cancelAnimationFrame(Oe),Oe=null)}function Jr(t,e,a,o){let n={el:t,config:e,source:a,onLevel:o,analyser:null,releaseAnalyser:null,time:null,freq:null,canvas:null,ctx:null,haloCanvas:null,haloCtx:null,displace:null,noiseShift:null,filter:null,filterTop:-1,s:$r(t),paintedConfig:null,cssBlur:null,warpOff:t.hasAttribute("data-voice-warp"),surface:null};e.distortion>0&&(n.displace=t.querySelector(":scope > svg feDisplacementMap"),n.noiseShift=t.querySelector(":scope > svg feOffset"),n.filter=t.querySelector(":scope > svg filter"));let s=t.querySelector(":scope > [data-voice-beam-band]");if(s){n.canvas=s,n.ctx=s.getContext("2d");let r=t.querySelector(":scope > [data-voice-beam-band-halo]");r&&(n.haloCanvas=r,n.haloCtx=r.getContext("2d"))}if(n.s.lastTs=0,a.stream){let r=xr(a.stream);r&&(n.analyser=r.analyser,n.releaseAnalyser=r.release,n.time=new Float32Array(r.analyser.fftSize),n.freq=new Uint8Array(r.analyser.frequencyBinCount))}return ot.add(n),Yr(),()=>{var r;ot.delete(n),(r=n.releaseAnalyser)==null||r.call(n),Zr()}}var Qr={scale:1,glowSize:1,strokeOpacity:1,innerOpacity:1,bloomOpacity:1,idle:.18,reach:1.2,spread:1.05,flow:48,bend:60,bandStrength:1.55,bandWidth:2.15,bandPosition:.35,bandCurve:1.75,bandSpread:.87,bandSkew:.12,bandOffset:-27,bandTail:.59,bandTailPosition:.67,bandTailCurve:2.4,bandTailOverflow:15,bandAberration:.89,distortion:.62,distortionDetail:2.3,glowWidth:.65,glowHeight:1.25,lobeSpacing:.85,rangeWidth:.75,rangeHeight:1,softness:1.07,coreSize:1,coreLight:0,coreLightWidth:1,coreLightHeight:1,strokeScale:1,innerScale:1,innerHeight:1,bloomScale:1,bloomHeight:1},en={default:{},pill:{scale:.45,glowSize:.95,strokeOpacity:1.2,innerOpacity:.85,reach:1.35,spread:1.1,flow:0,bend:23,bandStrength:1.55,bandWidth:1.85,bandCurve:1.95,bandSpread:.38,bandOffset:-16,bandTail:0,distortion:.45,distortionDetail:3,glowWidth:.65,glowHeight:.95,lobeSpacing:.45,rangeWidth:.8,rangeHeight:.7,softness:.88,coreSize:.25,strokeScale:1.25,innerScale:.95,bloomScale:1.05,bloomHeight:2.25},mobile:{scale:1.25,spread:.45,reach:3,flow:60,bend:70,bandWidth:2.4,bandCurve:1.55,bandSpread:.9,bandOffset:-50,bandTail:.62,bandTailPosition:.42,bandTailCurve:2.7,bandTailOverflow:22,bandStrength:1.8,distortionDetail:2,glowWidth:1.15,glowHeight:2.1,lobeSpacing:1.35,rangeWidth:1.25,rangeHeight:1.2,softness:1.1}},tn={default:{brightness:1.15},pill:{brightness:1.35,saturation:1.5},mobile:{strength:1,brightness:1.2,saturation:1.5}},an={default:{},pill:{},mobile:{strength:1}};function rn(t="default",e="dark"){return(e==="light"?an[t]:void 0)??tn[t]}var nn={default:{bandStrength:1.7},pill:{bandStrength:2},mobile:{bandStrength:1.7}};function on(t="default",e="dark"){let a=en[t],o={};return e==="light"&&(a.reach===void 0&&(o.reach=1.8),a.spread===void 0&&(o.spread=.8),a.coreLight===void 0&&(o.coreLight=1.8)),{...Qr,...o,...a,...e==="light"?nn[t]:void 0}}var nt={dark:{core:"255, 255, 255",above:"255, 70, 80",mid:"90, 255, 150",below:"80, 140, 255"},light:{core:"197, 139, 255",above:"255, 122, 182",mid:"126, 196, 255",below:"45, 255, 171"}},sn=1,ln=16,cn=6e4,Ma=typeof navigator<"u"&&/AppleWebKit/.test(navigator.userAgent)&&!/Chrome\/|Chromium\/|Edg\/|OPR\//.test(navigator.userAgent),dn=(()=>{if(typeof document>"u")return!0;let t=document.createElement("canvas").getContext("2d");return!!t&&typeof t.filter=="string"})();function hn(){let[t,e]=(0,M.useState)(()=>typeof window>"u"||window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");return(0,M.useEffect)(()=>{if(typeof window>"u")return;let a=window.matchMedia("(prefers-color-scheme: dark)"),o=n=>e(n.matches?"dark":"light");return a.addEventListener("change",o),()=>a.removeEventListener("change",o)},[]),t}function bn(){let[t,e]=(0,M.useState)(()=>typeof window>"u"||!window.matchMedia?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches);return(0,M.useEffect)(()=>{if(typeof window>"u"||!window.matchMedia)return;let a=window.matchMedia("(prefers-reduced-motion: reduce)"),o=n=>e(n.matches);return a.addEventListener("change",o),()=>a.removeEventListener("change",o)},[]),t}function un(t,e){return t==="auto"?e:t}var La=(0,M.forwardRef)(function({children:t,type:e="default",look:a="glow",dotSize:o=1,dotGap:n=1,dotShape:s="round",lineWidth:r=1,lineGap:d=1,linePattern:c="rows",seeThrough:u=!1,texture:v=.6,gravity:h=1,surfaceHeight:f=1,surfaceCurve:b=1,surfaceTail:$=0,surfaceTailPosition:y=.6,surfaceTailCurve:w=2.4,surfaceFade:x=.2,scale:T,stream:L=null,level:S=0,sensitivity:C=3.1,threshold:D=.015,attack:Y=.325,release:Z=.86,idle:re,breatheDuration:A=5.2,reach:ae,spread:ne,bands:j=!0,flow:X,motion:P=null,colorVariant:J="colorful",colors:I,bandColors:m,theme:B="dark",staticColors:F=!1,hueRange:W,hueDuration:k,active:O=!0,paused:i=!1,borderRadius:l,brightness:p,saturation:E,glowSize:N,strokeOpacity:G,innerOpacity:le,bloomOpacity:he,bend:be,bandStrength:Pe,bandWidth:We,bandPosition:dt,bandCurve:ht,bandSpread:bt,bandSkew:xe,bandOffset:He,bandTail:ut,bandTailPosition:pt,bandTailCurve:mt,bandTailOverflow:gt,bandAberration:ue,distortion:$e,distortionDetail:De,glowWidth:z,glowHeight:U,lobeSpacing:ee,rangeWidth:de,rangeHeight:ft,softness:vt,coreSize:yt,coreLight:wt,coreLightWidth:Ia,coreLightHeight:Ra,strokeScale:qa,innerScale:Ba,innerHeight:ja,bloomScale:Na,bloomHeight:Va,strength:Ga,className:Ua,style:Ka,css:Pt,onLevel:Wt,onActivate:xt,onDeactivate:$t,onAnimationEnd:Mt,..._a},Le){let fe=(0,M.useId)().replace(/:/g,"-"),Xa=hn(),ie=un(B,Xa),Ya=I?I.join("|"):"",Za=m?[m.core,m.above,m.mid,m.below].join("|"):"",g=on(e,ie),K=Math.max(.05,T??g.scale),Ht=N??g.glowSize,Ie=G??g.strokeOpacity,Re=le??g.innerOpacity,qe=he??g.bloomOpacity,Dt=re??g.idle,It=ae??g.reach,Rt=ne??g.spread,qt=(X??g.flow)*K,Bt=(be??g.bend)*K,jt=Pe??g.bandStrength,Nt=(We??g.bandWidth)*K,Vt=dt??g.bandPosition,Gt=ht??g.bandCurve,Ut=bt??g.bandSpread,Kt=xe??g.bandSkew,_t=(He??g.bandOffset)*K,Xt=ut??g.bandTail,Yt=pt??g.bandTailPosition,Zt=mt??g.bandTailCurve,Jt=(gt??g.bandTailOverflow)*K,Qt=ue??g.bandAberration,Ja=$e??g.distortion,ea=(De??g.distortionDetail)/K,Be=(z??g.glowWidth)*K,je=(U??g.glowHeight)*K,ta=(ee??g.lobeSpacing)*K,Ne=(de??g.rangeWidth)*K,Ve=(ft??g.rangeHeight)*K,Ge=vt??g.softness,Ue=(yt??g.coreSize)*K,Fe=Math.max(0,Math.min(3,wt??g.coreLight)),aa=Ia??g.coreLightWidth,ra=Ra??g.coreLightHeight,Ke=qa??g.strokeScale,_e=Ba??g.innerScale,Xe=ja??g.innerHeight,Ye=Na??g.bloomScale,Ze=Va??g.bloomHeight,na=bn(),Te=(0,M.useRef)(null),[ve,ia]=(0,M.useState)(O),[pe,oa]=(0,M.useState)(!1),[St,Qa]=(0,M.useState)(!0),[er,tr]=(0,M.useState)(null),[ar,rr]=(0,M.useState)(0);(0,M.useEffect)(()=>{if(!Ma)return;let R=Te.current;if(!R)return;let q=()=>rr(R.clientWidth*R.clientHeight);if(q(),typeof ResizeObserver>"u")return;let ce=new ResizeObserver(q);return ce.observe(R),()=>ce.disconnect()},[]);let Je="glow",nr=!1,Me=Ma&&ar>cn?0:Ja;(0,M.useEffect)(()=>{if(l!=null)return;let R=Te.current;if(!R)return;let q=()=>{let tt=R.firstElementChild;if(!tt)return;let cr=getComputedStyle(tt),Ot=parseFloat(cr.borderTopLeftRadius);!isNaN(Ot)&&Ot>0&&tr(Ot)};q();let ce=new MutationObserver(q);return ce.observe(R,{childList:!0,subtree:!1}),()=>ce.disconnect()},[l,t]),(0,M.useEffect)(()=>{O&&!ve&&!pe?ia(!0):!O&&ve&&!pe&&oa(!0)},[O,ve,pe]),(0,M.useEffect)(()=>{let R=Te.current;if(!R||typeof IntersectionObserver>"u")return;let q=new IntersectionObserver(ce=>{for(let tt of ce)Qa(tt.isIntersecting)},{rootMargin:"256px"});return q.observe(R),()=>q.disconnect()},[]);let ir=(0,M.useCallback)(R=>{let q=R.animationName;q.includes("fade-out")?(ia(!1),oa(!1),$t?.()):q.includes("fade-in")&&xt?.(),Mt?.(R)},[xt,$t,Mt]),oe=br[ie],Qe=l??er??ln,Ct=rn(e,ie),or=Ga??Ct.strength??oe.strength??1,sa=W??oe.hueRange??24,la=k??oe.hueDuration??12,et=p??Ct.brightness??oe.brightness,ca=E??Ct.saturation??oe.saturation,da=(0,M.useMemo)(()=>vr({id:fe,borderRadius:Qe,borderWidth:sn,strokeOpacity:oe.strokeOpacity*Ie,innerOpacity:oe.innerOpacity*Re,bloomOpacity:oe.bloomOpacity*qe,innerShadow:oe.innerShadow,colorVariant:J,colors:I,brightness:et,saturation:ca,theme:ie,hueBase:oe.hueBase??0,glowSize:Ht*K,glowWidth:Be,glowHeight:je,strokeScale:Ke,innerScale:_e,innerHeight:Xe,bloomScale:Ye,bloomHeight:Ze,coreSize:Ue,coreLight:Fe,coreLightWidth:aa,coreLightHeight:ra,rangeWidth:Ne,rangeHeight:Ve,softness:Ge,distortion:Me>0,scale:K}),[fe,Qe,oe,J,Ya,et,ca,ie,g,Ht,Ie,Re,qe,K,Be,je,Ke,_e,Xe,Ye,Ze,Ue,Fe,aa,ra,Ne,Ve,Ge,Me>0,Je]),ha=(0,M.useMemo)(()=>({id:fe,sensitivity:Math.max(0,C),threshold:Math.max(0,Math.min(.95,D)),attack:Math.max(0,Y),release:Math.max(0,Z),idle:Math.max(0,Math.min(1,Dt)),breatheDuration:Math.max(.2,A),reach:Math.max(0,It),spread:Math.max(0,Rt),bands:j,flow:qt,lobeSpacing:Math.max(.1,ta),bend:Math.max(0,Bt),bandStrength:Math.max(0,jt),bandWidth:Math.max(0,Nt),bandPosition:Math.max(0,Vt),bandCurve:Math.max(.3,Gt),bandSpread:Math.max(.05,Ut),bandSkew:Math.max(-.9,Math.min(.9,Kt)),bandOffset:_t,bandTail:Math.max(0,Math.min(1.5,Xt)),bandTailPosition:Math.max(0,Math.min(.98,Yt)),bandTailCurve:Math.max(.5,Zt),bandTailOverflow:Math.max(0,Jt),bandAberration:Math.max(0,Math.min(1,Qt)),rangeWidth:Ne,rangeHeight:Ve,theme:ie,bandColors:{core:m?.core&&at(m.core)||nt[ie].core,above:m?.above&&at(m.above)||nt[ie].above,mid:m?.mid&&at(m.mid)||nt[ie].mid,below:m?.below&&at(m.below)||nt[ie].below},distortion:Math.max(0,Math.min(1,Me)),coreLight:Fe,scale:K,radius:Qe,hueRange:Math.max(0,sa),hueDuration:Math.max(.5,la),staticColors:J==="mono"?!0:F,reducedMotion:na,paused:i,look:Je,dotSize:Math.max(.1,o),dotGap:Math.max(.3,n),dotShape:s==="square"?"square":"round",lineWidth:Math.max(.05,r),lineGap:Math.max(.3,d),linePattern:c==="columns"||c==="grid"?c:"rows",seeThrough:u,texture:Math.max(0,Math.min(1,v)),gravity:Math.max(.05,h),surfaceHeight:Math.max(.1,f),surfaceCurve:Math.max(-3,Math.min(5,b)),surfaceTail:Math.max(-2,Math.min(3,$)),surfaceTailPosition:Math.max(0,Math.min(.98,y)),surfaceTailCurve:Math.max(.5,w),surfaceFade:Math.max(0,Math.min(1,x)),layers:{glowWidth:Be,glowHeight:je,innerScale:_e,innerHeight:Xe,bloomScale:Ye,bloomHeight:Ze,strokeScale:Ke,softness:Ge,coreSize:Ue,innerOpacity:Re,bloomOpacity:qe,strokeOpacity:Ie,brightness:et}}),[fe,C,D,Y,Z,Dt,A,It,Rt,j,qt,ta,Bt,jt,Nt,Vt,Gt,Ut,Kt,_t,Xt,Yt,Zt,Jt,Qt,Ne,Ve,ie,Za,Me,Fe,K,Qe,sa,la,F,J,na,i,Je,o,n,s,r,d,c,u,v,h,f,b,$,y,w,x,Be,je,_e,Xe,Ye,Ze,Ke,Ge,Ue,Re,qe,Ie,et]),ba=(0,M.useRef)(S);ba.current=S;let kt=(0,M.useRef)(Wt);kt.current=Wt;let ua=(0,M.useRef)(P);ua.current=P,(0,M.useEffect)(()=>{if(!(ve||pe)||!St)return;let R=Te.current;return R?Jr(R,ha,{stream:L,getLevel:()=>{let q=ba.current;return typeof q=="function"?q():q},getMotion:()=>{let q=ua.current;return typeof q=="function"?q():q}},q=>{var ce;return(ce=kt.current)==null?void 0:ce.call(kt,q)}):void 0},[ha,L,ve,pe,St]);let sr=(0,M.useCallback)(R=>{Te.current=R,typeof Le=="function"?Le(R):Le&&(Le.current=R)},[Le]),lr={...Ka??{},"--voice-strength":Math.max(0,Math.min(1,or))};return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)("style",{children:Pt?`${da}
${Pt.split("{id}").join(fe)}`:da}),(0,H.jsxs)("div",{..._a,ref:sr,"data-voice-beam":fe,"data-voice-type":e,"data-voice-look":Je,"data-voice-halfres":"","data-active":ve&&!pe?"":void 0,"data-fading":pe?"":void 0,"data-paused":ve&&!pe&&(!St||i)?"":void 0,"data-listening":L?"":void 0,className:Ua,style:lr,onAnimationEnd:ir,children:[t,nr,(0,H.jsx)("div",{"data-voice-beam-bloom":!0}),Me>0&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)("div",{"data-voice-beam-warp":"inner"}),(0,H.jsx)("div",{"data-voice-beam-warp":"bloom"})]}),!dn&&(0,H.jsx)("canvas",{"data-voice-beam-band-halo":!0,"aria-hidden":"true"}),(0,H.jsx)("canvas",{"data-voice-beam-band":!0,"aria-hidden":"true"}),Fe>0&&(0,H.jsx)("div",{"data-voice-beam-core":!0,children:(0,H.jsx)("div",{})}),Me>0&&(0,H.jsx)("svg",{"aria-hidden":"true",width:"0",height:"0",style:{position:"absolute",pointerEvents:"none"},children:(0,H.jsxs)("filter",{id:`vb-distort-${fe}`,x:"-20%",y:"-20%",width:"140%",height:"140%",colorInterpolationFilters:"sRGB",children:[(0,H.jsx)("feTurbulence",{type:"fractalNoise",baseFrequency:`${(.012*ea).toFixed(4)} ${(.05*ea).toFixed(4)}`,numOctaves:2,seed:7,result:"noise"}),(0,H.jsx)("feOffset",{in:"noise",dx:"0",dy:"0",result:"moved"}),(0,H.jsx)("feColorMatrix",{in:"moved",type:"matrix",values:"1 0 0 0 0  0 0 0 0 0.5  0 0 0 0 0  0 0 0 0 1",result:"map"}),(0,H.jsx)("feDisplacementMap",{in:"SourceGraphic",in2:"map",scale:0,xChannelSelector:"R",yChannelSelector:"G"})]})})]})]})});var V=Q(ye(),1),Pa=Q(Se(),1),Wa=Q(dr(),1);var st=new Map;function Fa(t,e,a={}){let o={...a},n=!1,s=1,r=t.ownerDocument,d=r.defaultView,c=r.createElement("div");c.dataset.motionSurface="",c.style.cssText="display:block;position:relative;width:100%;min-width:0;overflow:hidden;isolation:isolate;",t.appendChild(c);let u=c.attachShadow({mode:"open"}),v=r.createElement("style");v.textContent=":host{display:block}[hidden]{display:none!important}*{box-sizing:border-box}.motion-frame{position:relative;transform-origin:top left;overflow:hidden}.motion-body{position:relative;width:100%;min-height:100%;margin:0}.motion-body>.leibox-otp.otp-stage{height:var(--motion-height)}.motion-body>.leibox-share.share-stage{min-height:var(--motion-height)}:host([data-reduced-motion=true]) *{animation-duration:0s!important;animation-iteration-count:1!important;transition-duration:0s!important}"+e.css.replace(/(^|[,\s}>+~])(?:html|body)(?=[\s,{.#:[>])/g,"$1.motion-body").replace(/:root\b/g,".motion-body").replace(/100(?:s|d|l)?vh/g,"var(--motion-height)").replace(/position\s*:\s*fixed/g,"position:absolute");let h=r.createElement("div");h.className="motion-frame";let f=r.createElement("div");f.className="motion-body",f.innerHTML=e.markup,h.appendChild(f),u.append(v,h);let b=new Set,$=new Set,y=!1,w=new Set,x=new Set,T=new Set,L=[];for(let i of e.css.matchAll(/@font-face\s*\{([^}]+)\}/g)){let l=i[1].match(/font-family:\s*["']?([^;"']+)/)?.[1]?.trim(),p=i[1].match(/src:\s*(url\([^)]*\))/)?.[1];if(!l||!p)continue;let E=`${l}:${p}`,N=st.get(E);if(!N){let G=new FontFace(l,p,{weight:"100 900"});r.fonts.add(G),G.load().catch(()=>{}),N={face:G,users:0},st.set(E,N)}N.users++,L.push(()=>{let G=st.get(E);G&&--G.users===0&&(r.fonts.delete(G.face),st.delete(E))})}let S=[],C=[],D=(i,l,p,E)=>{i.addEventListener(l,p,E),C.push({target:i,type:l,listener:p,options:E})},Y=i=>{if(n)return 0;if(r.hidden||y&&P())return $.add(i),0;let l=d.requestAnimationFrame(p=>{b.delete(l),y=!0,n||i(p)});return b.add(l),l},Z=i=>{d.cancelAnimationFrame(i),b.delete(i)},re=(i,l)=>{let p=d.setTimeout(()=>{w.delete(p),n||i()},l);return w.add(p),p},A=(i,l)=>{let p=d.setInterval(()=>{n||i()},l);return x.add(p),p},ae=i=>{d.clearTimeout(i),w.delete(i)},ne=i=>{d.clearInterval(i),x.delete(i)},j=i=>i==="body"||i==="html"?f:u.querySelector(i),X=new Proxy(r,{get(i,l){if(l==="body"||l==="documentElement")return f;if(l==="activeElement")return u.activeElement;if(l==="getElementById")return E=>u.getElementById(E);if(l==="querySelector")return j;if(l==="querySelectorAll")return E=>u.querySelectorAll(E);if(l==="addEventListener")return(E,N,G)=>{E==="DOMContentLoaded"?S.push(N):D(r,E,N,G)};if(l==="removeEventListener")return r.removeEventListener.bind(r);let p=Reflect.get(i,l,i);return typeof p=="function"?p.bind(i):p}}),P=()=>o.reducedMotion??d.matchMedia("(prefers-reduced-motion: reduce)").matches,J=()=>{if(!r.hidden&&!P()){let i=[...$];$.clear(),i.forEach(Y)}};D(r,"visibilitychange",J);let I=i=>{let l=d.matchMedia(i);return new Proxy(l,{get(p,E){if(E==="matches"&&i.includes("prefers-reduced-motion"))return P();if(E==="addEventListener")return(G,le)=>D(l,G,le);let N=Reflect.get(p,E,p);return typeof N=="function"?N.bind(p):N}})},m=new Proxy(d,{get(i,l){if(l==="document")return X;if(l==="innerWidth")return h.offsetWidth;if(l==="innerHeight")return e.height;if(l==="requestAnimationFrame")return Y;if(l==="cancelAnimationFrame")return Z;if(l==="setTimeout")return re;if(l==="clearTimeout")return ae;if(l==="setInterval")return A;if(l==="clearInterval")return ne;if(l==="matchMedia")return I;if(l==="addEventListener")return(E,N,G)=>D(d,E,N,G);let p=Reflect.get(i,l,i);return typeof p=="function"?p.bind(i):p}}),B=()=>{let i=c.clientWidth||e.width;s=e.responsive?1:Math.min(1,i/e.width);let l=o.height??e.height;c.style.setProperty("--motion-height",`${l}px`),h.style.width=`${e.responsive?i:Math.max(e.width,i)}px`,h.style.height=e.responsive?"auto":`${l}px`,h.style.minHeight=e.responsive?`${l}px`:"0",h.style.transform=`scale(${s})`,f.style.minHeight=`${l}px`,c.style.height=e.responsive?"auto":`${l*s}px`,c.dataset.reducedMotion=String(P())},F=new d.ResizeObserver(B);F.observe(c),B();let W=class extends d.ResizeObserver{constructor(i){super(i),T.add(this)}},k=class extends d.IntersectionObserver{constructor(i,l){super(i,l),T.add(this)}},O={element:c,root:u,update(i){n||(o={...o,...i},B(),J())},destroy(){n||(n=!0,b.forEach(i=>d.cancelAnimationFrame(i)),w.forEach(i=>d.clearTimeout(i)),x.forEach(i=>d.clearInterval(i)),F.disconnect(),T.forEach(i=>i.disconnect()),C.forEach(({target:i,type:l,listener:p,options:E})=>i.removeEventListener(l,p,E)),L.reverse().forEach(i=>i()),u.querySelectorAll("dialog[open]").forEach(i=>i.close()),c.remove(),b.clear(),$.clear(),w.clear(),x.clear())}};return{...O,controller:O,body:f,frame:h,document:X,window:m,on:D,reduced:P,requestAnimationFrame:Y,cancelAnimationFrame:Z,setTimeout:re,clearTimeout:ae,setInterval:A,clearInterval:ne,ResizeObserver:W,IntersectionObserver:k,matchMedia:I,addCleanup(i){L.push(i)},ready(){S.splice(0).forEach(i=>{let l=new Event("DOMContentLoaded");typeof i=="function"?i.call(X,l):i.handleEvent(l)})},point(i){let l=h.getBoundingClientRect();return{x:(i.clientX-l.x)/s,y:(i.clientY-l.y)/s}},rect(i){let l=i.getBoundingClientRect(),p=h.getBoundingClientRect();return{x:(l.x-p.x)/s,y:(l.y-p.y)/s,left:(l.left-p.left)/s,top:(l.top-p.top)/s,right:(l.right-p.left)/s,bottom:(l.bottom-p.top)/s,width:l.width/s,height:l.height/s}}}}var lt=Q(ye(),1);function pn({label:t,value:e,items:a,onChange:o,disabled:n=!1}){let s=(0,ct.useId)(),r=(0,ct.useRef)(null),d=a.find(([c])=>c===e)?.[1];return(0,_.jsxs)("div",{className:"library-field",ref:r,children:[(0,_.jsx)("span",{id:s,children:t}),(0,_.jsxs)(se.Root,{value:e,onValueChange:c=>{c!=null&&o(c)},disabled:n,children:[(0,_.jsxs)(se.Trigger,{className:"library-select-trigger","aria-labelledby":s,children:[(0,_.jsx)("span",{children:d}),(0,_.jsx)(se.Icon,{children:(0,_.jsx)(ma,{"aria-hidden":"true",size:14})})]}),(0,_.jsx)(se.Portal,{container:r,children:(0,_.jsx)(se.Positioner,{className:"library-select-positioner",align:"start",side:"top",sideOffset:6,alignItemWithTrigger:!1,children:(0,_.jsx)(se.Popup,{className:"library-select-popup",children:(0,_.jsx)(se.List,{children:a.map(([c,u])=>(0,_.jsxs)(se.Item,{value:c,className:"library-select-item",children:[(0,_.jsx)(se.ItemText,{children:u}),(0,_.jsx)(se.ItemIndicator,{children:(0,_.jsx)(pa,{"aria-hidden":"true",size:14})})]},c))})})})})]})]})}function Ta({label:t,value:e,items:a,onChange:o,disabled:n=!1}){let s=(0,Aa.useId)();return(0,te.jsxs)("fieldset",{className:"library-field",disabled:n,children:[(0,te.jsx)("legend",{children:t}),(0,te.jsx)("div",{className:"library-segments",children:a.map(([r,d])=>(0,te.jsxs)("label",{children:[(0,te.jsx)("input",{type:"radio",name:s,value:r,checked:r===e,onChange:()=>o(r)}),(0,te.jsx)("span",{children:d})]},r))})]})}function mn({label:t,value:e,min:a=0,max:o=100,step:n=1,display:s=e,onChange:r,disabled:d=!1}){return(0,te.jsxs)("label",{className:"library-field library-range",children:[(0,te.jsx)("span",{children:t}),(0,te.jsxs)("span",{className:"library-range-row",children:[(0,te.jsx)("input",{"aria-label":t,type:"range",value:e,min:a,max:o,step:n,disabled:d,onChange:c=>r(c.target.valueAsNumber)}),(0,te.jsx)("span",{className:"library-range-value","aria-hidden":"true",children:s})]})]})}var gn=`
.voice-glow-scene {
  display:grid;
  place-items:center;
  width:min(100%,500px);
  min-height:236px;
  padding:18px;

}
.voice-glow-host {width:min(100%,390px);min-width:0}
.voice-glow-host[data-layout="pill"] {width:min(100%,194px)}
.voice-glow-host[data-layout="mobile"] {width:min(100%,272px)}
.voice-glow-device {
  position:relative;
  display:flex;
  align-items:center;
  gap:12px;
  padding:18px;
  min-height:86px;
  border-radius:19px;
  background:#f5f5f5;
  color:#111;
}
[data-layout="pill"] .voice-glow-device {min-height:54px;padding:12px 16px;border-radius:28px}
[data-layout="mobile"] .voice-glow-device {align-items:flex-end;min-height:186px;border-radius:24px}
.voice-glow-label {position:relative;z-index:1;display:grid;gap:3px;min-width:0;line-height:1.25}
.voice-glow-label strong {font-size:14px;font-weight:600;overflow-wrap:anywhere}
.voice-glow-label small {font-size:12px;color:#646464}
.voice-glow-indicator {
  position:relative;
  z-index:1;
  flex:0 0 auto;
  align-self:center;
  width:9px;
  height:9px;
  border-radius:50%;
  background:#87899c;
}
[data-layout="mobile"] .voice-glow-indicator {align-self:flex-end;margin-bottom:19px}
[data-voice-state="listening"] .voice-glow-indicator {background:#239364}
[data-voice-state="processing"] .voice-glow-indicator {background:#7754c6}
@media (max-width: 360px) {
  .voice-glow-scene { min-height: 200px; padding: 8px; }
}
`,fn={colorful:["Spectrum","\u5149\u8C31"],mono:["Mono","\u5355\u8272"],ocean:["Ocean","\u6D77\u6D0B"],sunset:["Sunset","\u843D\u65E5"],forest:["Forest","\u68EE\u6797"],candy:["Candy","\u7CD6\u679C"],ice:["Ice","\u51B0\u84DD"],gold:["Gold","\u91D1\u8272"]},vn={default:["Input","\u8F93\u5165\u6846"],pill:["Pill","\u80F6\u56CA"],mobile:["Mobile","\u79FB\u52A8\u7AEF"]},za={idle:["Ready","\u5C31\u7EEA"],listening:["Listening","\u8046\u542C\u4E2D"],processing:["Processing","\u5904\u7406\u4E2D"]};function yn({reducedMotion:t,preview:e,locale:a,options:o={}}){let n=a==="zh"?1:0,[s,r]=(0,ge.useState)("default"),[d,c]=(0,ge.useState)("colorful"),[u,v]=(0,ge.useState)("listening"),[h,f]=(0,ge.useState)(.74),b=o.type??s,$=o.colorVariant??d,y=o.state??u,{level:w}=o,x=y==="listening"?o.stream:null,T=(0,ge.useCallback)(()=>{if(y!=="listening")return 0;if(typeof w=="function")return w();if(typeof w=="number")return w;if(t)return h;let S=performance.now()/1e3,C=(.5+.5*Math.sin(S*7.4))**2;return h*(.28+.72*C)*(.82+.18*Math.sin(S*1.4))},[y,w,t,h]),L=(0,ge.useCallback)(()=>({gather:1,offset:t?0:.75*Math.sin(performance.now()/360),stretch:t?0:.5,heldLevel:.65}),[t]);return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)("div",{className:"library-visual voice-glow-scene","data-voice-state":y,children:[(0,V.jsx)("style",{children:gn}),(0,V.jsx)("div",{className:"voice-glow-host","data-layout":b,children:(0,V.jsx)(La,{type:b,colorVariant:$,theme:"light",level:T,stream:x,motion:y==="processing"?L:null,borderRadius:b==="mobile"?24:b==="pill"?28:19,idle:t?0:void 0,flow:t?0:void 0,distortion:t?0:void 0,staticColors:t,attack:t?0:void 0,release:t?0:void 0,children:(0,V.jsxs)("div",{className:"voice-glow-device",children:[(0,V.jsx)("span",{className:"voice-glow-indicator","aria-hidden":"true"}),(0,V.jsxs)("span",{className:"voice-glow-label",children:[(0,V.jsx)("strong",{children:n?"\u8BED\u97F3\u8F93\u5165":"Voice input"}),(0,V.jsx)("small",{"aria-live":e?"off":"polite",children:za[y][n]})]})]})})})]}),!e&&(0,V.jsxs)("div",{className:"library-controls",children:[(0,V.jsx)(Ta,{label:n?"\u5E03\u5C40":"Layout",value:b,onChange:r,disabled:o.type!=null,items:Object.entries(vn).map(([S,C])=>[S,C[n]])}),(0,V.jsx)(pn,{label:n?"\u8272\u677F":"Palette",value:$,onChange:c,disabled:o.colorVariant!=null,items:Object.entries(fn).map(([S,C])=>[S,C[n]])}),(0,V.jsx)(Ta,{label:n?"\u72B6\u6001":"State",value:y,onChange:v,disabled:o.state!=null,items:Object.entries(za).map(([S,C])=>[S,C[n]])}),(0,V.jsx)(mn,{label:n?"\u6A21\u62DF\u97F3\u91CF":"Simulated level",value:Math.round(h*100),onChange:S=>f(S/100),disabled:y!=="listening"||o.level!=null||!!x})]})]})}var wn={"liquid-metal":["metal-fx-styles","mfx-bare-style","mfx-bend-style"]};function xn({Scene:t,options:e,reducedMotion:a,preview:o,onReady:n}){let s=e.locale??"en";return(0,Pa.useEffect)(()=>{n?.()},[n]),(0,lt.jsx)("div",{className:"library-demo",lang:s,"data-preview":o,"data-controls":e.showControls!==!1,"data-reduced":a,children:(0,lt.jsx)(t,{options:e,reducedMotion:a,preview:o,locale:s})})}function $n(t,e,a,o={}){let{Scene:n,slug:s,width:r,height:d,css:c}=a,{preview:u=!1,onReady:v}=o,h={...e},f=!1,b=Fa(t,{markup:"",css:c,width:r,height:d,responsive:!0},h),$=(0,Wa.createRoot)(b.body),y=t.ownerDocument,w=y.defaultView.matchMedia("(prefers-reduced-motion: reduce)"),x=()=>$.render((0,lt.jsx)(xn,{Scene:n,options:h,reducedMotion:b.reduced()||y.hidden,preview:u,onReady:v})),T=wn[s];if(T){let L=()=>{for(let C of T){let D=y.getElementById(C);D&&!b.root.getElementById(C)&&b.root.append(D.cloneNode(!0))}},S=new y.defaultView.MutationObserver(L);S.observe(y.head,{childList:!0}),b.addCleanup(()=>S.disconnect()),L()}return b.on(w,"change",x),b.on(y,"visibilitychange",x),x(),{...b.controller,update(L){f||(h={...h,...L},b.controller.update(L),x())},destroy(){f||(f=!0,b.controller.destroy(),queueMicrotask(()=>$.unmount()))}}}var Mn={slug:"voice-glow",width:820,height:460,css:`.library-demo {\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: center;\r
  align-items: center;\r
  gap: 18px;\r
  padding: 20px 16px;\r
  min-height: var(--motion-height);\r
  background: #fff;\r
  color: #111;\r
  color-scheme: light;\r
  font: 14px/1.4 system-ui, sans-serif;\r
}\r
\r
.library-visual {\r
  display: grid;\r
  place-items: center;\r
  width: 100%;\r
  min-width: 0;\r
  flex: 1;\r
}\r
\r
.library-demo[data-preview=true] .library-controls,\r
.library-demo[data-controls=false] .library-controls {\r
  display: none;\r
}\r
\r
.library-controls {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: flex-start;\r
  align-items: end;\r
  gap: 12px 18px;\r
  width: min(100%, 560px);\r
  margin: 0;\r
  padding-top: 12px;\r
  border-top: 1px solid #ededed;\r
}\r
\r
.library-field {\r
  display: grid;\r
  min-width: 0;\r
  max-width: 100%;\r
  gap: 5px;\r
  padding: 0;\r
  margin: 0;\r
  border: 0;\r
  color: #646464;\r
  font: 500 12px/1.35 system-ui, sans-serif;\r
}\r
\r
.library-field legend { margin-bottom: 5px; padding: 0; }\r
.library-segments {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 3px;\r
}\r
.library-segments label { position: relative; display: grid; cursor: pointer; }\r
.library-segments input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; margin: 0; cursor: inherit; }\r
.library-segments span,\r
.library-controls > button,\r
.library-select-trigger {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  min-height: 32px;\r
  max-width: 100%;\r
  padding: 4px 8px;\r
  border: 0;\r
  border-radius: 6px;\r
  background: #f4f4f4;\r
  color: #111;\r
  font: 500 13px/1.35 system-ui, sans-serif;\r
}\r
.library-segments input:checked + span,\r
.library-controls > button[aria-pressed=true] { background: #111; color: #fff; }\r
.library-segments input:disabled + span { opacity: .55; }\r
.library-segments label:has(:disabled) { cursor: default; }\r
.library-controls > button, .library-select-trigger { cursor: pointer; }\r
.library-controls :is(button, input):disabled { cursor: default; }\r
.library-controls > button:disabled, .library-select-trigger:disabled { opacity: .55; }\r
.library-select-trigger {\r
  justify-content: space-between;\r
  gap: 10px;\r
  min-width: 88px;\r
  background: #fff;\r
  box-shadow: inset 0 0 0 1px #e5e5e5;\r
}\r
.library-select-trigger svg, .library-select-item svg { display: block; }\r
.library-select-positioner { z-index: 8; }\r
.library-select-popup {\r
  min-width: var(--anchor-width);\r
  max-height: min(248px, var(--available-height));\r
  overflow-y: auto;\r
  overscroll-behavior: contain;\r
  outline: none;\r
  padding: 4px;\r
  border-radius: 9px;\r
  background: #fff;\r
  box-shadow: 0 4px 16px #0002;\r
  color: #111;\r
  font: 500 13px/1.35 system-ui, sans-serif;\r
}\r
.library-select-item {\r
  display: flex;\r
  justify-content: space-between;\r
  align-items: center;\r
  gap: 12px;\r
  min-height: 32px;\r
  padding: 4px 8px;\r
  border-radius: 5px;\r
  cursor: pointer;\r
  outline: none;\r
}\r
.library-select-item[data-highlighted], .library-select-trigger[data-popup-open] { background: #f4f4f4; }\r
.library-range-row { display: flex; align-items: center; gap: 6px; }\r
.library-range-value { min-width: 3ch; color: #111; font-variant-numeric: tabular-nums; }\r
.library-controls input[type=range] { width: 86px; min-height: 32px; margin: 0; accent-color: #111; }\r
.library-demo :is(button, input):focus-visible,\r
.library-segments input:focus-visible + span {\r
  outline: 2px solid #2563eb;\r
  outline-offset: 2px;\r
}\r
.library-demo[data-reduced=true] :is(.library-visual, .library-visual *) {\r
  animation-play-state: paused !important;\r
  transition-duration: 0s !important;\r
}\r
\r
@media (max-width: 360px) {\r
  .library-demo { padding: 12px; gap: 12px; }\r
  .library-controls { gap: 8px 12px; }\r
}\r
`,Scene:yn};function Ha(t,e={}){return $n(t,e,Mn)}var Da=Q(ye(),1);function Pn({options:t,className:e}){let a=(0,Ee.useRef)(null),o=(0,Ee.useRef)(null);return(0,Ee.useEffect)(()=>{let n=Ha(a.current,t);return o.current=n,()=>{n.destroy(),o.current=null}},[]),(0,Ee.useEffect)(()=>{o.current?.update(t??{})},[t]),(0,Da.jsx)("div",{ref:a,className:e,"data-motion-component":"voice-glow"})}export{Pn as VoiceGlow};
/*!
voice-glow@0.3.0 · Jakub Antalik · https://libraries.dev/voice

MIT License

Copyright (c) 2026 Jakub Antalik

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
