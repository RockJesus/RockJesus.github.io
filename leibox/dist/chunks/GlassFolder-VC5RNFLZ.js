"use client";import{a as Ve,b as We}from"./chunk-Y47UWM6P.js";import{c as _e}from"./chunk-D4VQSCNX.js";var ve=_e(Ve(),1);var $e=new Map;function Ye(re,F,_={}){let x={..._},I=!1,L=1,S=re.ownerDocument,M=S.defaultView,H=S.createElement("div");H.dataset.motionSurface="",H.style.cssText="display:block;position:relative;width:100%;min-width:0;overflow:hidden;isolation:isolate;",re.appendChild(H);let oe=H.attachShadow({mode:"open"}),Ne=S.createElement("style");Ne.textContent=":host{display:block}[hidden]{display:none!important}*{box-sizing:border-box}.motion-frame{position:relative;transform-origin:top left;overflow:hidden}.motion-body{position:relative;width:100%;min-height:100%;margin:0}.motion-body>.leibox-otp.otp-stage{height:var(--motion-height)}.motion-body>.leibox-share.share-stage{min-height:var(--motion-height)}:host([data-reduced-motion=true]) *{animation-duration:0s!important;animation-iteration-count:1!important;transition-duration:0s!important}"+F.css.replace(/(^|[,\s}>+~])(?:html|body)(?=[\s,{.#:[>])/g,"$1.motion-body").replace(/:root\b/g,".motion-body").replace(/100(?:s|d|l)?vh/g,"var(--motion-height)").replace(/position\s*:\s*fixed/g,"position:absolute");let R=S.createElement("div");R.className="motion-frame";let J=S.createElement("div");J.className="motion-body",J.innerHTML=F.markup,R.appendChild(J),oe.append(Ne,R);let pe=new Set,he=new Set,Fe=!1,Q=new Set,le=new Set,ye=new Set,we=[];for(let n of F.css.matchAll(/@font-face\s*\{([^}]+)\}/g)){let e=n[1].match(/font-family:\s*["']?([^;"']+)/)?.[1]?.trim(),r=n[1].match(/src:\s*(url\([^)]*\))/)?.[1];if(!e||!r)continue;let t=`${e}:${r}`,l=$e.get(t);if(!l){let o=new FontFace(e,r,{weight:"100 900"});S.fonts.add(o),o.load().catch(()=>{}),l={face:o,users:0},$e.set(t,l)}l.users++,we.push(()=>{let o=$e.get(t);o&&--o.users===0&&(S.fonts.delete(o.face),$e.delete(t))})}let Oe=[],ke=[],V=(n,e,r,t)=>{n.addEventListener(e,r,t),ke.push({target:n,type:e,listener:r,options:t})},me=n=>{if(I)return 0;if(S.hidden||Fe&&ae())return he.add(n),0;let e=M.requestAnimationFrame(r=>{pe.delete(e),Fe=!0,I||n(r)});return pe.add(e),e},Pe=n=>{M.cancelAnimationFrame(n),pe.delete(n)},fe=(n,e)=>{let r=M.setTimeout(()=>{Q.delete(r),I||n()},e);return Q.add(r),r},Ce=(n,e)=>{let r=M.setInterval(()=>{I||n()},e);return le.add(r),r},Se=n=>{M.clearTimeout(n),Q.delete(n)},Ee=n=>{M.clearInterval(n),le.delete(n)},Te=n=>n==="body"||n==="html"?J:oe.querySelector(n),Me=new Proxy(S,{get(n,e){if(e==="body"||e==="documentElement")return J;if(e==="activeElement")return oe.activeElement;if(e==="getElementById")return t=>oe.getElementById(t);if(e==="querySelector")return Te;if(e==="querySelectorAll")return t=>oe.querySelectorAll(t);if(e==="addEventListener")return(t,l,o)=>{t==="DOMContentLoaded"?Oe.push(l):V(S,t,l,o)};if(e==="removeEventListener")return S.removeEventListener.bind(S);let r=Reflect.get(n,e,n);return typeof r=="function"?r.bind(n):r}}),ae=()=>x.reducedMotion??M.matchMedia("(prefers-reduced-motion: reduce)").matches,ze=()=>{if(!S.hidden&&!ae()){let n=[...he];he.clear(),n.forEach(me)}};V(S,"visibilitychange",ze);let ue=n=>{let e=M.matchMedia(n);return new Proxy(e,{get(r,t){if(t==="matches"&&n.includes("prefers-reduced-motion"))return ae();if(t==="addEventListener")return(o,g)=>V(e,o,g);let l=Reflect.get(r,t,r);return typeof l=="function"?l.bind(r):l}})},Z=new Proxy(M,{get(n,e){if(e==="document")return Me;if(e==="innerWidth")return R.offsetWidth;if(e==="innerHeight")return F.height;if(e==="requestAnimationFrame")return me;if(e==="cancelAnimationFrame")return Pe;if(e==="setTimeout")return fe;if(e==="clearTimeout")return Se;if(e==="setInterval")return Ce;if(e==="clearInterval")return Ee;if(e==="matchMedia")return ue;if(e==="addEventListener")return(t,l,o)=>V(M,t,l,o);let r=Reflect.get(n,e,n);return typeof r=="function"?r.bind(n):r}}),ce=()=>{let n=H.clientWidth||F.width;L=F.responsive?1:Math.min(1,n/F.width);let e=x.height??F.height;H.style.setProperty("--motion-height",`${e}px`),R.style.width=`${F.responsive?n:Math.max(F.width,n)}px`,R.style.height=F.responsive?"auto":`${e}px`,R.style.minHeight=F.responsive?`${e}px`:"0",R.style.transform=`scale(${L})`,J.style.minHeight=`${e}px`,H.style.height=F.responsive?"auto":`${e*L}px`,H.dataset.reducedMotion=String(ae())},Ie=new M.ResizeObserver(ce);Ie.observe(H),ce();let de=class extends M.ResizeObserver{constructor(n){super(n),ye.add(this)}},qe=class extends M.IntersectionObserver{constructor(n,e){super(n,e),ye.add(this)}},Ae={element:H,root:oe,update(n){I||(x={...x,...n},ce(),ze())},destroy(){I||(I=!0,pe.forEach(n=>M.cancelAnimationFrame(n)),Q.forEach(n=>M.clearTimeout(n)),le.forEach(n=>M.clearInterval(n)),Ie.disconnect(),ye.forEach(n=>n.disconnect()),ke.forEach(({target:n,type:e,listener:r,options:t})=>n.removeEventListener(e,r,t)),we.reverse().forEach(n=>n()),oe.querySelectorAll("dialog[open]").forEach(n=>n.close()),H.remove(),pe.clear(),he.clear(),Q.clear(),le.clear())}};return{...Ae,controller:Ae,body:J,frame:R,document:Me,window:Z,on:V,reduced:ae,requestAnimationFrame:me,cancelAnimationFrame:Pe,setTimeout:fe,clearTimeout:Se,setInterval:Ce,clearInterval:Ee,ResizeObserver:de,IntersectionObserver:qe,matchMedia:ue,addCleanup(n){we.push(n)},ready(){Oe.splice(0).forEach(n=>{let e=new Event("DOMContentLoaded");typeof n=="function"?n.call(Me,e):n.handleEvent(e)})},point(n){let e=R.getBoundingClientRect();return{x:(n.clientX-e.x)/L,y:(n.clientY-e.y)/L}},rect(n){let e=n.getBoundingClientRect(),r=R.getBoundingClientRect();return{x:(e.x-r.x)/L,y:(e.y-r.y)/L,left:(e.left-r.left)/L,top:(e.top-r.top)/L,right:(e.right-r.left)/L,bottom:(e.bottom-r.top)/L,width:e.width/L,height:e.height/L}}}}function Xe(re,F={}){let _=Ye(re,{markup:'<main class="glass-folder-demo" aria-label="Glass folder cards"><div class="gf-demo-slot"></div><div class="gf-demo-slot"></div><div class="gf-demo-slot"></div></main>',css:`html,body{margin:0;min-height:100%;background:#ececee}body{font-family:Arial,sans-serif}.glass-folder-demo{box-sizing:border-box;min-height:600px;width:100%;padding:95px 45px 65px;background:#ececee;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;align-items:center;justify-items:center;overflow:hidden}.gf-demo-slot{position:relative;width:340px;min-width:0;max-width:100%;padding-top:30px}.gf-feedback{position:absolute;top:100%;left:0;right:0;margin-top:24px;font-size:12px;line-height:1.6;text-align:center;color:#53535c;min-height:20px}.gf-root .gf-sheet:disabled{cursor:default}@media(max-width:800px){.glass-folder-demo{grid-template-columns:1fr;padding:50px 24px 85px;gap:45px}.gf-demo-slot{padding-top:25px}}\r
\r
.gf-root {\r
  --gf-px: 0;\r
  --gf-py: 0;\r
  --gf-ease: cubic-bezier(.2, .8, .2, 1);\r
  --gf-spring: cubic-bezier(.34, 1.36, .5, 1);\r
  --gf-hinge: 0deg;\r
  --gf-lift: 42px;\r
  --gf-spread: 0px;\r
  --gf-fan: 0deg;\r
  --gf-stack: 15px;\r
  --gf-ink: #141416;\r
  --gf-ink-soft: rgba(20, 20, 22, .55);\r
  position: relative;\r
  display: inline-block;\r
  flex: none;\r
  vertical-align: top;\r
  font-family: ui-sans-serif, system-ui, -apple-system, "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;\r
  -webkit-font-smoothing: antialiased;\r
  -webkit-tap-highlight-color: transparent;\r
  isolation: isolate;\r
}\r
.gf-root[data-tone="dark"] { --gf-ink: #f5f5f7; --gf-ink-soft: rgba(245, 245, 247, .58); }\r
.gf-root:hover, .gf-root:focus-within { --gf-hinge: -11deg; --gf-lift: -34px; --gf-spread: 8px; --gf-fan: 1.4deg; --gf-stack: 10px; }\r
.gf-root[data-open] { --gf-hinge: -24deg; --gf-lift: -96px; --gf-spread: 40px; --gf-fan: 5deg; --gf-stack: 30px; }\r
\r
.gf-stage {\r
  position: absolute;\r
  left: 0;\r
  top: 0;\r
  width: 340px;\r
  height: 272px;\r
  transform-origin: 0 0;\r
}\r
.gf-tilt {\r
  position: absolute;\r
  inset: 0;\r
  transform: perspective(1400px) rotateX(calc(var(--gf-py) * -3deg)) rotateY(calc(var(--gf-px) * 4deg));\r
  transition: transform .9s var(--gf-ease);\r
}\r
\r
.gf-shadow {\r
  position: absolute;\r
  left: 18px;\r
  right: 18px;\r
  bottom: -6px;\r
  height: 60px;\r
  border-radius: 40px;\r
  background: rgba(16, 18, 24, .34);\r
  filter: blur(22px);\r
  transform: translateX(calc(var(--gf-px) * -8px));\r
  transition: transform .9s var(--gf-ease), opacity .9s var(--gf-ease);\r
}\r
.gf-root[data-tone="dark"] .gf-shadow { background: rgba(0, 0, 0, .62); }\r
\r
.gf-back {\r
  position: absolute;\r
  inset: 0;\r
  overflow: hidden;\r
  background: linear-gradient(180deg, #f3f3f4 0%, #e3e3e6 100%);\r
}\r
.gf-root[data-tone="dark"] .gf-back { background: linear-gradient(180deg, #2a2a2e 0%, #121214 100%); }\r
.gf-art {\r
  position: absolute;\r
  left: -12px;\r
  top: -12px;\r
  max-width: none;\r
  object-fit: cover;\r
  transform: translate(calc(var(--gf-px) * -7px), calc(var(--gf-py) * -6px)) scale(1.02);\r
  transition: transform 1.1s var(--gf-ease), opacity 1.2s var(--gf-ease), filter 1.2s var(--gf-ease);\r
}\r
canvas.gf-art { opacity: 0; filter: blur(14px) saturate(.6); }\r
canvas.gf-art[data-ready] { opacity: 1; filter: none; }\r
.gf-back-sheen {\r
  position: absolute;\r
  inset: 0;\r
  background:\r
    linear-gradient(180deg, rgba(255, 255, 255, .22) 0%, rgba(255, 255, 255, 0) 22%),\r
    radial-gradient(120% 80% at 80% 0%, rgba(255, 255, 255, .16), rgba(255, 255, 255, 0) 60%);\r
  pointer-events: none;\r
}\r
\r
.gf-rim {\r
  position: absolute;\r
  left: 0;\r
  top: 0;\r
  max-width: none;\r
  overflow: visible;\r
  pointer-events: none;\r
  fill: none;\r
}\r
.gf-back-rim { width: 340px; height: 272px; }\r
.gf-back-rim path { stroke: rgba(255, 255, 255, .45); stroke-width: 1; }\r
.gf-root[data-tone="dark"] .gf-back-rim path { stroke: rgba(255, 255, 255, .16); }\r
\r
/* ---- files ---------------------------------------------------------------- */\r
.gf-files {\r
  position: absolute;\r
  inset: 0;\r
  z-index: 5;\r
  pointer-events: none;\r
  /* nothing hangs out of the bottom of the pocket, however tall the stack */\r
  clip-path: inset(-400px -400px 10px -400px);\r
}\r
.gf-sheet-slot { display: contents; }\r
.gf-sheet {\r
  all: unset;\r
  box-sizing: border-box;\r
  position: absolute;\r
  left: 34px;\r
  top: 96px;\r
  width: 272px;\r
  height: 184px;\r
  border-radius: 16px;\r
  overflow: hidden;\r
  cursor: pointer;\r
  pointer-events: auto;\r
  background: linear-gradient(180deg, #ffffff 0%, #f2f2f0 100%);\r
  box-shadow:\r
    inset 0 1px 0 rgba(255, 255, 255, .9),\r
    0 0 0 .5px rgba(0, 0, 0, .1),\r
    0 10px 26px -8px rgba(10, 12, 20, .28);\r
  transform-origin: 50% 100%;\r
  transform:\r
    translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1))\r
    rotate(calc(var(--gf-jr) + var(--gf-slot) * var(--gf-fan)));\r
  transition:\r
    transform .75s var(--gf-spring) calc(var(--gf-depth) * 40ms),\r
    box-shadow .4s var(--gf-ease),\r
    translate .9s var(--gf-ease),\r
    opacity .9s var(--gf-ease);\r
}\r
.gf-root[data-tone="dark"] .gf-sheet { background: linear-gradient(180deg, #2c2c30 0%, #1c1c1f 100%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .14), 0 0 0 .5px rgba(255, 255, 255, .08), 0 12px 28px -8px rgba(0, 0, 0, .7); }\r
.gf-sheet--art { background: #1a1a1d; }\r
.gf-root[data-open] .gf-sheet:hover,\r
.gf-root[data-open] .gf-sheet:focus-visible {\r
  transform:\r
    translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1 - 18px))\r
    rotate(calc(var(--gf-slot) * var(--gf-fan) * .6));\r
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .9), 0 0 0 .5px rgba(0, 0, 0, .1), 0 22px 40px -12px rgba(10, 12, 20, .42);\r
  transition-delay: 0s;\r
}\r
.gf-sheet:focus-visible { outline: 2px solid #4c8dff; outline-offset: 2px; }\r
.gf-sheet-art {\r
  position: absolute;\r
  left: 0;\r
  top: 0;\r
  width: 272px;\r
  height: 184px;\r
  max-width: none;\r
  object-fit: cover;\r
  transition: opacity .9s var(--gf-ease), filter .9s var(--gf-ease);\r
}\r
canvas.gf-sheet-art { opacity: 0; filter: blur(10px); }\r
canvas.gf-sheet-art[data-ready] { opacity: 1; filter: none; }\r
.gf-sheet--art::after {\r
  content: "";\r
  position: absolute;\r
  inset: 0;\r
  border-radius: inherit;\r
  background: linear-gradient(180deg, rgba(0, 0, 0, .42) 0%, rgba(0, 0, 0, 0) 34%);\r
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .2);\r
  pointer-events: none;\r
}\r
.gf-sheet-head {\r
  position: absolute;\r
  left: 14px;\r
  right: 14px;\r
  top: 11px;\r
  z-index: 1;\r
  display: flex;\r
  align-items: baseline;\r
  justify-content: space-between;\r
  gap: 10px;\r
  white-space: nowrap;\r
}\r
.gf-sheet-name {\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  font-size: 12.5px;\r
  font-weight: 560;\r
  letter-spacing: -.005em;\r
  color: #18181b;\r
}\r
.gf-sheet-meta {\r
  flex: none;\r
  font-family: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 10px;\r
  letter-spacing: .02em;\r
  color: rgba(24, 24, 27, .5);\r
}\r
.gf-root[data-tone="dark"] .gf-sheet-name, .gf-sheet--art .gf-sheet-name { color: #fafafa; }\r
.gf-root[data-tone="dark"] .gf-sheet-meta, .gf-sheet--art .gf-sheet-meta { color: rgba(250, 250, 250, .66); }\r
.gf-lines {\r
  position: absolute;\r
  left: 14px;\r
  right: 14px;\r
  top: 40px;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 9px;\r
}\r
.gf-lines i {\r
  display: block;\r
  height: 5px;\r
  border-radius: 3px;\r
  background: rgba(24, 24, 27, .08);\r
}\r
.gf-lines i:first-child { height: 9px; margin-bottom: 4px; background: rgba(24, 24, 27, .14); }\r
.gf-root[data-tone="dark"] .gf-lines i { background: rgba(255, 255, 255, .08); }\r
.gf-root[data-tone="dark"] .gf-lines i:first-child { background: rgba(255, 255, 255, .16); }\r
\r
.gf-sheet--drop { animation: gf-drop .85s var(--gf-ease) both; }\r
@keyframes gf-drop {\r
  0% { translate: 0 -190px; rotate: -9deg; opacity: 0; }\r
  35% { opacity: 1; }\r
  72% { translate: 0 10px; rotate: 1deg; }\r
  100% { translate: 0 0; rotate: 0deg; opacity: 1; }\r
}\r
\r
/* ---- front glass ----------------------------------------------------------- */\r
.gf-front {\r
  position: absolute;\r
  left: 0;\r
  top: 74px;\r
  width: 340px;\r
  height: 198px;\r
  z-index: 10;\r
  -webkit-backdrop-filter: blur(22px) saturate(1.5);\r
  backdrop-filter: blur(22px) saturate(1.5);\r
  transform-origin: 50% 100%;\r
  transform: perspective(760px) rotateX(var(--gf-hinge));\r
  transition: transform .8s var(--gf-spring), translate 1s var(--gf-ease), opacity 1s var(--gf-ease);\r
}\r
.gf-front--bump { animation: gf-bump .7s var(--gf-ease) .38s both; }\r
@keyframes gf-bump {\r
  0% { scale: 1; }\r
  35% { scale: 1.018 .975; }\r
  70% { scale: .996 1.006; }\r
  100% { scale: 1; }\r
}\r
.gf-tint {\r
  position: absolute;\r
  inset: 0;\r
  background:\r
    linear-gradient(180deg, rgba(255, 255, 255, .16) 0%, rgba(255, 255, 255, .5) 42%, rgba(252, 252, 252, .93) 100%);\r
}\r
.gf-root[data-tone="dark"] .gf-tint {\r
  background: linear-gradient(180deg, rgba(18, 18, 20, .18) 0%, rgba(14, 14, 16, .62) 46%, rgba(8, 8, 10, .94) 100%);\r
}\r
.gf-spec {\r
  position: absolute;\r
  inset: 0;\r
  background: radial-gradient(260px 200px at calc(50% + var(--gf-px) * 46%) calc(30% + var(--gf-py) * 40%), rgba(255, 255, 255, .5), rgba(255, 255, 255, 0) 70%);\r
  mix-blend-mode: soft-light;\r
  opacity: .9;\r
  transition: background-position .6s var(--gf-ease);\r
  pointer-events: none;\r
}\r
.gf-root[data-tone="dark"] .gf-spec { mix-blend-mode: screen; opacity: .16; }\r
.gf-front-rim { width: 340px; height: 198px; }\r
.gf-front-rim path { stroke-width: 2.4; transition: stroke-width .3s var(--gf-ease); }\r
.gf-root[data-tone="dark"] .gf-front-rim { opacity: .55; }\r
\r
.gf-hit {\r
  all: unset;\r
  position: absolute;\r
  inset: 0;\r
  z-index: 1;\r
  cursor: pointer;\r
}\r
.gf-hit:focus-visible ~ .gf-label .gf-title { text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 4px; }\r
.gf-front:has(.gf-hit:focus-visible) .gf-front-rim path { stroke-width: 5; }\r
\r
.gf-label {\r
  position: absolute;\r
  z-index: 2;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 4px;\r
  max-width: 200px;\r
  pointer-events: none;\r
  color: var(--gf-ink);\r
}\r
.gf-root[data-place="bottom-left"] .gf-label { left: 28px; bottom: 32px; }\r
.gf-root[data-place="top-left"] .gf-label { left: 28px; top: 34px; }\r
.gf-root[data-place="top-right"] .gf-label { right: 32px; top: 52px; align-items: flex-start; }\r
.gf-title {\r
  font-size: 18px;\r
  font-weight: 500;\r
  line-height: 1.15;\r
  letter-spacing: -.012em;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
.gf-meta {\r
  font-family: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: .03em;\r
  color: var(--gf-ink-soft);\r
  white-space: nowrap;\r
  animation: gf-roll .5s var(--gf-ease) both;\r
}\r
@keyframes gf-roll {\r
  from { opacity: 0; translate: 0 7px; filter: blur(3px); }\r
  to { opacity: 1; translate: 0 0; filter: blur(0); }\r
}\r
\r
/* ---- the key: + or \xB7\xB7\xB7 ------------------------------------------------------ */\r
.gf-key {\r
  all: unset;\r
  box-sizing: border-box;\r
  position: absolute;\r
  right: 22px;\r
  bottom: 22px;\r
  z-index: 12;\r
  width: 58px;\r
  height: 58px;\r
  border-radius: 18px;\r
  display: grid;\r
  place-items: center;\r
  cursor: pointer;\r
  transition: transform .35s var(--gf-spring), box-shadow .35s var(--gf-ease), background .35s var(--gf-ease);\r
}\r
.gf-key:hover { transform: translateY(-2px); }\r
.gf-key:active { transform: translateY(0) scale(.93); transition-duration: .12s; }\r
.gf-key:focus-visible { outline: 2px solid #4c8dff; outline-offset: 3px; }\r
.gf-key--add {\r
  color: #fff;\r
  background: radial-gradient(120% 90% at 50% 0%, #3a3a3f 0%, #121214 55%, #050506 100%);\r
  box-shadow:\r
    inset 0 1px 0 rgba(255, 255, 255, .22),\r
    inset 0 -3px 8px rgba(0, 0, 0, .7),\r
    0 0 0 1px rgba(0, 0, 0, .75),\r
    0 14px 22px -8px rgba(0, 0, 0, .55),\r
    0 3px 6px -2px rgba(0, 0, 0, .35);\r
}\r
.gf-root[data-tone="dark"] .gf-key--add {\r
  color: #111113;\r
  background: radial-gradient(120% 90% at 50% 0%, #ffffff 0%, #ececee 55%, #d2d2d6 100%);\r
  box-shadow: inset 0 1px 0 #fff, inset 0 -3px 8px rgba(0, 0, 0, .14), 0 0 0 1px rgba(0, 0, 0, .4), 0 14px 22px -8px rgba(0, 0, 0, .7);\r
}\r
.gf-key--more {\r
  color: #111113;\r
  background: linear-gradient(180deg, rgba(255, 255, 255, .92) 0%, rgba(226, 226, 230, .82) 100%);\r
  -webkit-backdrop-filter: blur(10px);\r
  backdrop-filter: blur(10px);\r
  box-shadow:\r
    inset 0 1px 0 #fff,\r
    inset 0 -2px 4px rgba(0, 0, 0, .06),\r
    0 0 0 1px rgba(0, 0, 0, .16),\r
    0 10px 18px -8px rgba(0, 0, 0, .3);\r
}\r
.gf-root[data-tone="dark"] .gf-key--more {\r
  color: #f5f5f7;\r
  background: linear-gradient(180deg, rgba(255, 255, 255, .16) 0%, rgba(255, 255, 255, .06) 100%);\r
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), 0 0 0 1px rgba(255, 255, 255, .1), 0 10px 18px -8px rgba(0, 0, 0, .6);\r
}\r
.gf-key--more[aria-expanded="true"] { transform: scale(.96); }\r
.gf-glyph { display: block; max-width: none; fill: none; stroke: currentColor; stroke-linecap: round; }\r
.gf-glyph--plus { width: 26px; height: 26px; stroke-width: 1.6; animation: gf-turn .6s var(--gf-spring); }\r
.gf-glyph--more { width: 30px; height: 12px; stroke-width: 1.7; }\r
@keyframes gf-turn { from { rotate: -90deg; } to { rotate: 0deg; } }\r
\r
/* ---- menu ------------------------------------------------------------------- */\r
.gf-menu {\r
  position: absolute;\r
  right: 22px;\r
  bottom: 90px;\r
  z-index: 20;\r
  min-width: 176px;\r
  padding: 6px;\r
  border-radius: 16px;\r
  display: flex;\r
  flex-direction: column;\r
  background: rgba(252, 252, 253, .72);\r
  -webkit-backdrop-filter: blur(24px) saturate(1.6);\r
  backdrop-filter: blur(24px) saturate(1.6);\r
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .9), 0 0 0 .5px rgba(0, 0, 0, .14), 0 24px 48px -16px rgba(10, 12, 20, .4);\r
  transform-origin: 100% 100%;\r
  opacity: 0;\r
  visibility: hidden;\r
  transform: translateY(6px) scale(.94);\r
  transition: opacity .2s var(--gf-ease), transform .32s var(--gf-spring), visibility 0s .32s;\r
}\r
.gf-menu[data-open] { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }\r
.gf-root[data-tone="dark"] .gf-menu { background: rgba(30, 30, 34, .72); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .1), 0 0 0 .5px rgba(255, 255, 255, .1), 0 24px 48px -16px rgba(0, 0, 0, .8); }\r
.gf-menu-item {\r
  all: unset;\r
  box-sizing: border-box;\r
  padding: 9px 12px;\r
  border-radius: 10px;\r
  font-size: 13.5px;\r
  font-weight: 450;\r
  color: #18181b;\r
  cursor: pointer;\r
}\r
.gf-root[data-tone="dark"] .gf-menu-item { color: #f4f4f5; }\r
.gf-menu-item:hover, .gf-menu-item:focus-visible { background: rgba(24, 24, 27, .07); }\r
.gf-root[data-tone="dark"] .gf-menu-item:hover, .gf-root[data-tone="dark"] .gf-menu-item:focus-visible { background: rgba(255, 255, 255, .09); }\r
.gf-menu-item--danger { color: #d92d20; }\r
.gf-root[data-tone="dark"] .gf-menu-item--danger { color: #ff6b5e; }\r
\r
/* ---- entrance: the folder assembles itself ---------------------------------- */\r
.gf-root:not([data-entered]) .gf-back,\r
.gf-root:not([data-entered]) .gf-back-rim { translate: 0 22px; opacity: 0; }\r
.gf-root:not([data-entered]) .gf-sheet { translate: 0 -120px; opacity: 0; }\r
.gf-root:not([data-entered]) .gf-front { translate: 0 46px; opacity: 0; }\r
.gf-root:not([data-entered]) .gf-key { opacity: 0; scale: .6; }\r
.gf-root:not([data-entered]) .gf-shadow { opacity: 0; }\r
.gf-back, .gf-back-rim { transition: translate 1s var(--gf-ease), opacity .9s var(--gf-ease); }\r
.gf-root[data-entered] .gf-sheet { transition-delay: calc(var(--gf-depth) * 40ms), 0s, calc(.18s + var(--gf-depth) * 90ms), calc(.18s + var(--gf-depth) * 90ms); }\r
.gf-root[data-entered] .gf-front { transition-delay: 0s, .42s, .42s; }\r
.gf-key { transition: transform .35s var(--gf-spring), box-shadow .35s var(--gf-ease), opacity .6s var(--gf-ease) .7s, scale .7s var(--gf-spring) .7s; }\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .gf-root *, .gf-root *::before, .gf-root *::after {\r
    transition-duration: 0s !important;\r
    transition-delay: 0s !important;\r
    animation: none !important;\r
  }\r
  .gf-tilt { transform: none; }\r
}\r
`,width:1200,height:600,responsive:!0},F),{document:x,window:I,requestAnimationFrame:L,cancelAnimationFrame:S,setTimeout:M,clearTimeout:H,setInterval:oe,clearInterval:Ne,ResizeObserver:R,IntersectionObserver:J,matchMedia:pe}=_,he={aurora:{style:"streak",colors:["#f4efe9","#e9c2b8","#c2433f","#2a1e2a","#22395e","#6f97c2","#e5edf4"],scale:.7,warp:1.4,angle:-.62,gloss:.18,veins:0},ember:{style:"marble",colors:["#07090c","#16252c","#3d5f68","#1a1416","#a3201a","#ef4a2b","#ff8a5c"],scale:.62,warp:3.2,angle:-.5,gloss:.55,veins:.6},dusk:{style:"marble",colors:["#120c18","#3e2850","#8f6c9c","#2b1a24","#b3502f","#eab08a","#fbe7d2"],scale:.75,warp:3.6,angle:.8,gloss:.5,veins:.5},glacier:{style:"streak",colors:["#f7f8fa","#d9e2ea","#9fb4c7","#e8edf2","#bccbd8","#ffffff"],scale:.7,warp:1.6,angle:.35,gloss:.25,veins:0},verdant:{style:"marble",colors:["#070b08","#173024","#4f7a5a","#141812","#a7843a","#e9cf87","#fbf3d6"],scale:.7,warp:3.4,angle:2.1,gloss:.5,veins:.5}};function Fe(e){let r=e.trim().replace(/^#/,"");r.length===3&&(r=r[0]+r[0]+r[1]+r[1]+r[2]+r[2]);let t=/^[0-9a-f]{6}$/i.test(r)?parseInt(r,16):8421504;return[t>>16&255,t>>8&255,t&255]}function Q(e){let r=e>>>0;return()=>{r=r+1831565813>>>0;let t=r;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function le(e){let r=2166136261;for(let t=0;t<e.length;t++)r=Math.imul(r^e.charCodeAt(t),16777619);return r>>>0}function ye(e){let r=Q(e),t=new Uint8Array(512),l=new Float32Array(512),o=[];for(let a=0;a<256;a++)o.push(a);for(let a=255;a>0;a--){let v=Math.floor(r()*(a+1)),w=o[a];o[a]=o[v],o[v]=w}for(let a=0;a<512;a++)t[a]=o[a&255];for(let a=0;a<256;a++){let v=r()*Math.PI*2;l[a*2]=Math.cos(v),l[a*2+1]=Math.sin(v)}let g=(a,v)=>{let w=Math.floor(a),k=Math.floor(v),b=a-w,m=v-k,u=w&255,$=k&255,O=t[u+t[$]]*2,K=t[u+1+t[$]]*2,ee=t[u+t[$+1]]*2,B=t[u+1+t[$+1]]*2,D=l[O]*b+l[O+1]*m,G=l[K]*(b-1)+l[K+1]*m,te=l[ee]*b+l[ee+1]*(m-1),C=l[B]*(b-1)+l[B+1]*(m-1),N=b*b*b*(b*(b*6-15)+10),z=m*m*m*(m*(m*6-15)+10);return D+N*(G-D)+z*(te-D+N*(C-te-G+D))};return(a,v,w)=>{let k=0,b=.5;for(let m=0;m<w;m++){k+=b*g(a,v);let u=1.6*a+1.2*v+7.1;v=-1.2*a+1.6*v+3.3,a=u,b*=.5}return k}}function we(e,r,t,l){let o=Math.max(1,Math.round(e)),g=Math.max(1,Math.round(r)),a=t.colors.length>=2?t.colors:["#111111","#eeeeee"],v=a.map((i,y)=>({t:y/(a.length-1),c:Fe(i)})),w=t.scale??.7,k=t.warp??3,b=t.gloss??.4,m=t.veins??0,u=t.style==="streak",$=ye(l*977+13),O=Q(l+1),K=O()*50,ee=O()*50,B=(t.angle??0)+(O()-.5)*.5,D=Math.cos(B),G=Math.sin(B),te=Math.min(o,g),C=Math.ceil(o/2)+3,N=Math.ceil(g/2)+3,z=new Float32Array(C*N),X=new Float32Array(C*N),P=new Float32Array(o*g),be=new Float32Array(o*g),xe=new Uint8ClampedArray(o*g*4),se=0,s=i=>{for(let y=0;y<C;y++){let p=((y-1)*2-o/2)/te,h=((i-1)*2-g/2)/te,f=(p*D-h*G)*w,c=(p*G+h*D)*w;u&&(f*=.14,c*=2.2),f+=K,c+=ee;let q=$(f,c,3),j=$(f+5.2,c+1.3,3),U=$(f+k*q+1.7,c+k*j+9.2,3),E=$(f+k*q+8.3,c+k*j+2.8,3);z[i*C+y]=$(f+k*U,c+k*E,4),X[i*C+y]=Math.sqrt(q*q+j*j)}},d=()=>{let i=(p,h,f,c)=>(-p+9*h+9*f-c)/16,y=new Float32Array(o*N);for(let p=0;p<N;p++){let h=p*C;for(let f=0;f<o;f++){let c=(f>>1)+1;y[p*o+f]=f&1?i(z[h+c-1],z[h+c],z[h+c+1],z[h+c+2]):z[h+c]}}for(let p=0;p<g;p++){let h=(p>>1)+1;for(let f=0;f<o;f++){P[p*o+f]=p&1?i(y[(h-1)*o+f],y[h*o+f],y[(h+1)*o+f],y[(h+2)*o+f]):y[h*o+f];let c=(f>>1)+1,q=X[h*C+c],j=f&1?(q+X[h*C+c+1])/2:q,U=p&1?f&1?(X[(h+1)*C+c]+X[(h+1)*C+c+1])/2:X[(h+1)*C+c]:j;be[p*o+f]=(j+U)/2}}},W=()=>{let i=[],y=Math.max(1,Math.floor(P.length/4096));for(let E=0;E<P.length;E+=y)i.push(P[E]);i.sort((E,ne)=>E-ne);let p=i[Math.floor(i.length*.02)],f=1/(i[Math.floor(i.length*.98)]-p||1),c=-.55,q=-.65,j=.52,U=f*te*.012;for(let E=0;E<g;E++)for(let ne=0;ne<o;ne++){let T=E*o+ne,ge=(P[T]-p)*f;ge=ge<0?0:ge>1?1:ge;let Le=1;for(;Le<v.length-1&&v[Le].t<ge;)Le++;let ie=v[Le-1],Re=v[Le],Y=(ge-ie.t)/(Re.t-ie.t||1);Y=Y<0?0:Y>1?1:Y,Y=Y*Y*(3-2*Y);let je=(P[ne<o-1?T+1:T]-P[ne>0?T-1:T])*U,He=(P[E<g-1?T+o:T]-P[E>0?T-o:T])*U,Be=(-je*c-He*q+j)/Math.sqrt(je*je+He*He+1),De=Math.pow(Be>0?Be:0,24)*b*255,Je=1+.035*Math.sin(ge*150+be[T]*24),Qe=m*Math.max(0,1-Math.abs(be[T]-.42)*14)*.6,Ge=(.82+.28*Be)*Je*(1-Qe);xe[T*4]=(ie.c[0]+(Re.c[0]-ie.c[0])*Y)*Ge+De,xe[T*4+1]=(ie.c[1]+(Re.c[1]-ie.c[1])*Y)*Ge+De,xe[T*4+2]=(ie.c[2]+(Re.c[2]-ie.c[2])*Y)*Ge+De,xe[T*4+3]=255}};return{width:o,height:g,pixels:xe,step:i=>{if(se>=N)return!0;let y=Math.min(N,se+Math.max(1,i));for(;se<y;)s(se++);return se<N?!1:(d(),W(),!0)}}}function Oe(e,r){return r<=1?0:e/(r-1)*2-1}let ke=340,V=272,me=54,fe=V-74,Ce=272,Se=184,Ee="M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z",Te="M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 "+(fe-22)+"A22 22 0 0 1 318 "+fe+"L22 "+fe+"A22 22 0 0 1 0 "+(fe-22)+"Z",Me=4,ae=[{name:"Cover \u2014 final",meta:"PNG \xB7 4.8 MB",art:"ember"},{name:"Moodboard",meta:"24 images",art:"dusk"},{name:"Brief.pdf",meta:"PDF \xB7 1.2 MB"}],ze=e=>typeof e=="string"?he[e]:e,ue=new Map,Z=[],ce=!1,Ie=0,de=()=>I.matchMedia("(prefers-reduced-motion: reduce)").matches;function qe(e,r,t,l,o=0){let g=JSON.stringify([e,r,t,l]);if(ue.has(g))return ue.get(g);let a=new Promise(v=>{let w=Z.length;for(;w>1&&Z[w-1].priority>o;)w--;if(Z.splice(w,0,{job:we(t,l,e,r),priority:o,done:v}),ce)return;ce=!0;function k(){let b=performance.now()+7;for(;Z.length&&performance.now()<b;){let m=Z[0];if(!m.job.step(4))continue;Z.shift();let u=x.createElement("canvas");u.width=m.job.width,u.height=m.job.height,u.getContext("2d").putImageData(new ImageData(m.job.pixels,u.width,u.height),0,0),m.done(u)}Z.length?de()?M(k,0):L(k):ce=!1}de()?M(k,0):L(k)});return ue.set(g,a),a}function Ae(e,r,t,l,o,g){let a=x.createElement("canvas");a.className=e,a.setAttribute("aria-hidden","true"),a.style.cssText=`width:${l}px;height:${o}px;max-width:none`;let v=Math.min(1.5,I.devicePixelRatio||1);return qe(ze(r),t,Math.round(l*v),Math.round(o*v),g).then(w=>{a.isConnected&&(a.width=w.width,a.height=w.height,a.getContext("2d").drawImage(w,0,0),a.dataset.ready="",e==="gf-art"&&++Ie===3&&(x.body.dataset.motionReady="true"))}),a}function n(e,r,t){let l="gf-port-"+r,o=x.createElement("div");o.className="gf-root",o.dataset.tone=t.tone,o.dataset.place="bottom-left",o.dataset.folder=String(r),o.innerHTML=`<div class="gf-stage"><div class="gf-tilt"><div class="gf-shadow" aria-hidden="true"></div><div class="gf-back" aria-hidden="true"><div class="gf-back-sheen"></div></div><svg class="gf-rim gf-back-rim" viewBox="0 0 340 272" aria-hidden="true"><path d="${Ee}"/></svg><div class="gf-front"><div class="gf-tint" aria-hidden="true"></div><div class="gf-spec" aria-hidden="true"></div><svg class="gf-rim gf-front-rim" viewBox="0 0 340 198" aria-hidden="true"><defs><linearGradient id="${l}-rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient></defs><path d="${Te}" stroke="url(#${l}-rim)"/></svg><button class="gf-hit" type="button" aria-expanded="false"></button><div class="gf-label"><span class="gf-title"></span><span class="gf-meta"></span></div></div><div class="gf-files" role="list" inert></div><button class="gf-key gf-key--${t.action}" type="button">${t.action==="add"?'<svg class="gf-glyph gf-glyph--plus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5v15M4.5 12h15"/></svg>':'<svg class="gf-glyph gf-glyph--more" viewBox="0 0 30 12" aria-hidden="true"><rect x="1" y="1.5" width="8" height="9" rx="3.4"/><rect x="11" y="1.5" width="8" height="9" rx="3.4"/><rect x="21" y="1.5" width="8" height="9" rx="3.4"/></svg>'}</button><div class="gf-menu" role="menu" aria-label="Folder options" inert></div></div></div>`;let g=s=>o.querySelector(s),a=g(".gf-front"),v=g(".gf-back"),w=g(".gf-files"),k=g(".gf-hit"),b=g(".gf-key"),m=g(".gf-menu");a.style.clipPath=`path('${Te}')`,v.style.clipPath=`path('${Ee}')`,v.prepend(Ae("gf-art",t.art,t.seed,ke+24,V+24,0)),g(".gf-title").textContent=t.label,w.setAttribute("aria-label",t.label+" contents");let u=ae.map((s,d)=>({...s,id:d})),$=u.length,O=!1,K=!1,ee=new Map,B=x.createElement("output");B.className="gf-feedback",B.setAttribute("aria-live","polite"),e.append(o,B);function D(s){O=s,o.toggleAttribute("data-open",O),k.setAttribute("aria-expanded",String(O)),w.inert=!O,G(!1),te()}function G(s){K=s,m.toggleAttribute("data-open",s),m.inert=!s,b.setAttribute("aria-expanded",String(s)),s&&(m.firstElementChild.textContent=O?"Close folder":"Open folder",m.firstElementChild.focus())}function te(){k.setAttribute("aria-label",`${O?"Close":"Open"} ${t.label}, ${u.length} ${u.length===1?"item":"items"}`);let s=x.createElement("span");s.className="gf-meta",s.textContent=u.length+(u.length===1?" item":" items"),g(".gf-meta").replaceWith(s)}function C(s){let d=Math.max(0,u.length-Me),W=u.slice(d),A=new Set(W.map(i=>i.id));for(let[i,y]of ee)A.has(i)||(y.remove(),ee.delete(i));W.forEach((i,y)=>{let p=ee.get(i.id);if(!p){p=x.createElement("div"),p.className="gf-sheet-slot",p.setAttribute("role","listitem");let c=x.createElement("button");if(c.type="button",c.className="gf-sheet"+(i.art?" gf-sheet--art":""),i.art)c.append(Ae("gf-sheet-art",i.art,le(i.name)%997,Ce,Se,1));else{let E=x.createElement("span");E.className="gf-lines",E.setAttribute("aria-hidden","true"),E.innerHTML=[86,92,64,88,42].map(ne=>`<i style="width:${ne}%"></i>`).join(""),c.append(E)}let q=x.createElement("span");q.className="gf-sheet-head";let j=x.createElement("span");j.className="gf-sheet-name",j.textContent=i.name;let U=x.createElement("span");U.className="gf-sheet-meta",U.textContent=i.meta||"",q.append(j,U),c.append(q),c.addEventListener("click",()=>{B.textContent="Selected: "+i.name}),c.addEventListener("animationend",E=>{E.target===c&&E.animationName==="gf-drop"&&c.classList.remove("gf-sheet--drop")}),p.append(c),ee.set(i.id,p)}let h=p.firstElementChild,f=Q(le(i.name)+i.id);h.style.setProperty("--gf-slot",Oe(y,W.length)),h.style.setProperty("--gf-depth",W.length-1-y),h.style.setProperty("--gf-jx",((f()-.5)*10).toFixed(2)+"px"),h.style.setProperty("--gf-jr",((f()-.5)*3.2).toFixed(2)+"deg"),h.style.zIndex=y+1,h.classList.toggle("gf-sheet--drop",i.id===s&&!de()),p.parentNode!==w&&w.append(p)}),te()}function N(){let s=$++;u.push({id:s,name:"Untitled "+(u.length+1),meta:"Just now"}),C(s),a.classList.remove("gf-front--bump"),de()||(a.offsetWidth,a.classList.add("gf-front--bump"));let d=b.querySelector(".gf-glyph--plus");d&&d.replaceWith(d.cloneNode(!0)),B.textContent="Added a file \xB7 "+u.length+" items"}if(a.addEventListener("animationend",s=>{s.target===a&&s.animationName==="gf-bump"&&a.classList.remove("gf-front--bump")}),k.addEventListener("click",()=>D(!O)),t.action==="add")b.setAttribute("aria-label","Add a file to "+t.label),b.addEventListener("click",N);else{b.setAttribute("aria-label","More options for "+t.label),b.setAttribute("aria-haspopup","menu"),b.setAttribute("aria-expanded","false"),b.addEventListener("click",()=>G(!K));for(let[s,d,W]of[["Open folder",()=>D(!O),!1],["Add a file",N,!1],["Reset contents",()=>{u=ae.map((A,i)=>({...A,id:i})),$=u.length,C(),B.textContent="Contents reset"},!1]]){let A=x.createElement("button");A.type="button",A.className="gf-menu-item"+(W?" gf-menu-item--danger":""),A.setAttribute("role","menuitem"),A.tabIndex=-1,A.textContent=s,A.addEventListener("click",()=>{G(!1),d(),b.focus()}),m.append(A)}}m.addEventListener("keydown",s=>{let d=[...m.children],W=d.indexOf(x.activeElement),A;s.key==="ArrowDown"?A=(W+1)%d.length:s.key==="ArrowUp"?A=(W+d.length-1)%d.length:s.key==="Home"?A=0:s.key==="End"&&(A=d.length-1),A!==void 0?(s.preventDefault(),d[A].focus()):s.key==="Tab"&&G(!1)}),x.addEventListener("keydown",s=>{s.key==="Escape"&&(K?(G(!1),b.focus()):O&&o.contains(s.composedPath()[0])&&(D(!1),k.focus()))}),x.addEventListener("pointerdown",s=>{let d=s.composedPath()[0];o.contains(d)||(K?G(!1):O&&D(!1))});let z=0,X=0,P=0;function be(){z=0,o.style.setProperty("--gf-px",X.toFixed(3)),o.style.setProperty("--gf-py",P.toFixed(3))}o.addEventListener("pointermove",s=>{if(s.pointerType==="touch"||de())return;let d=_.rect(o);X=(_.point(s).x-d.left)/d.width*2-1,P=(_.point(s).y-d.top)/d.height*2-1,z||(z=L(be))}),o.addEventListener("pointerleave",()=>{X=P=0,z||(z=L(be))}),new R(()=>{let s=Math.min(340,e.clientWidth),d=s/ke;o.style.width=s+"px",o.style.height=(V+me)*d+"px",g(".gf-stage").style.transform=`translateY(${me*d}px) scale(${d})`}).observe(e);let se=new J(s=>{s.some(d=>d.isIntersecting)&&(se.disconnect(),M(()=>{o.dataset.entered=""},r*100))},{threshold:.25});se.observe(o),C()}return x.querySelectorAll(".gf-demo-slot").forEach((e,r)=>n(e,r,[{label:"My Files",tone:"light",art:"aurora",seed:3,action:"add"},{label:"Studio",tone:"dark",art:"ember",seed:7,action:"more"},{label:"References",tone:"light",art:"glacier",seed:11,action:"add"}][r])),_.ready(),_.controller}var Ue=_e(We(),1);function ot({options:re,className:F}){let _=(0,ve.useRef)(null),x=(0,ve.useRef)(null);return(0,ve.useEffect)(()=>{let I=Xe(_.current,re);return x.current=I,()=>{I.destroy(),x.current=null}},[]),(0,ve.useEffect)(()=>{x.current?.update(re??{})},[re]),(0,Ue.jsx)("div",{ref:_,className:F,"data-motion-component":"glass-folder"})}export{ot as GlassFolder};
