"use client";import{a as ee,b as Y}from"./chunk-Y47UWM6P.js";import{c as F}from"./chunk-D4VQSCNX.js";var x=F(ee(),1);var M=new Map;function V(p,o,h={}){let b={...h},d=!1,a=1,s=p.ownerDocument,i=s.defaultView,m=s.createElement("div");m.dataset.motionSurface="",m.style.cssText="display:block;position:relative;width:100%;min-width:0;overflow:hidden;isolation:isolate;",p.appendChild(m);let f=m.attachShadow({mode:"open"}),T=s.createElement("style");T.textContent=":host{display:block}[hidden]{display:none!important}*{box-sizing:border-box}.motion-frame{position:relative;transform-origin:top left;overflow:hidden}.motion-body{position:relative;width:100%;min-height:100%;margin:0}.motion-body>.leibox-otp.otp-stage{height:var(--motion-height)}.motion-body>.leibox-share.share-stage{min-height:var(--motion-height)}:host([data-reduced-motion=true]) *{animation-duration:0s!important;animation-iteration-count:1!important;transition-duration:0s!important}"+o.css.replace(/(^|[,\s}>+~])(?:html|body)(?=[\s,{.#:[>])/g,"$1.motion-body").replace(/:root\b/g,".motion-body").replace(/100(?:s|d|l)?vh/g,"var(--motion-height)").replace(/position\s*:\s*fixed/g,"position:absolute");let u=s.createElement("div");u.className="motion-frame";let v=s.createElement("div");v.className="motion-body",v.innerHTML=o.markup,u.appendChild(v),f.append(T,u);let g=new Set,O=new Set,R=!1,w=new Set,L=new Set,S=new Set,C=[];for(let e of o.css.matchAll(/@font-face\s*\{([^}]+)\}/g)){let n=e[1].match(/font-family:\s*["']?([^;"']+)/)?.[1]?.trim(),t=e[1].match(/src:\s*(url\([^)]*\))/)?.[1];if(!n||!t)continue;let r=`${n}:${t}`,c=M.get(r);if(!c){let l=new FontFace(n,t,{weight:"100 900"});s.fonts.add(l),l.load().catch(()=>{}),c={face:l,users:0},M.set(r,c)}c.users++,C.push(()=>{let l=M.get(r);l&&--l.users===0&&(s.fonts.delete(l.face),M.delete(r))})}let q=[],B=[],y=(e,n,t,r)=>{e.addEventListener(n,t,r),B.push({target:e,type:n,listener:t,options:r})},I=e=>{if(d)return 0;if(s.hidden||R&&E())return O.add(e),0;let n=i.requestAnimationFrame(t=>{g.delete(n),R=!0,d||e(t)});return g.add(n),n},P=e=>{i.cancelAnimationFrame(e),g.delete(e)},$=(e,n)=>{let t=i.setTimeout(()=>{w.delete(t),d||e()},n);return w.add(t),t},H=(e,n)=>{let t=i.setInterval(()=>{d||e()},n);return L.add(t),t},k=e=>{i.clearTimeout(e),w.delete(e)},D=e=>{i.clearInterval(e),L.delete(e)},K=e=>e==="body"||e==="html"?v:f.querySelector(e),z=new Proxy(s,{get(e,n){if(n==="body"||n==="documentElement")return v;if(n==="activeElement")return f.activeElement;if(n==="getElementById")return r=>f.getElementById(r);if(n==="querySelector")return K;if(n==="querySelectorAll")return r=>f.querySelectorAll(r);if(n==="addEventListener")return(r,c,l)=>{r==="DOMContentLoaded"?q.push(c):y(s,r,c,l)};if(n==="removeEventListener")return s.removeEventListener.bind(s);let t=Reflect.get(e,n,e);return typeof t=="function"?t.bind(e):t}}),E=()=>b.reducedMotion??i.matchMedia("(prefers-reduced-motion: reduce)").matches,j=()=>{if(!s.hidden&&!E()){let e=[...O];O.clear(),e.forEach(I)}};y(s,"visibilitychange",j);let N=e=>{let n=i.matchMedia(e);return new Proxy(n,{get(t,r){if(r==="matches"&&e.includes("prefers-reduced-motion"))return E();if(r==="addEventListener")return(l,_)=>y(n,l,_);let c=Reflect.get(t,r,t);return typeof c=="function"?c.bind(t):c}})},Q=new Proxy(i,{get(e,n){if(n==="document")return z;if(n==="innerWidth")return u.offsetWidth;if(n==="innerHeight")return o.height;if(n==="requestAnimationFrame")return I;if(n==="cancelAnimationFrame")return P;if(n==="setTimeout")return $;if(n==="clearTimeout")return k;if(n==="setInterval")return H;if(n==="clearInterval")return D;if(n==="matchMedia")return N;if(n==="addEventListener")return(r,c,l)=>y(i,r,c,l);let t=Reflect.get(e,n,e);return typeof t=="function"?t.bind(e):t}}),A=()=>{let e=m.clientWidth||o.width;a=o.responsive?1:Math.min(1,e/o.width);let n=b.height??o.height;m.style.setProperty("--motion-height",`${n}px`),u.style.width=`${o.responsive?e:Math.max(o.width,e)}px`,u.style.height=o.responsive?"auto":`${n}px`,u.style.minHeight=o.responsive?`${n}px`:"0",u.style.transform=`scale(${a})`,v.style.minHeight=`${n}px`,m.style.height=o.responsive?"auto":`${n*a}px`,m.dataset.reducedMotion=String(E())},W=new i.ResizeObserver(A);W.observe(m),A();let U=class extends i.ResizeObserver{constructor(e){super(e),S.add(this)}},Z=class extends i.IntersectionObserver{constructor(e,n){super(e,n),S.add(this)}},X={element:m,root:f,update(e){d||(b={...b,...e},A(),j())},destroy(){d||(d=!0,g.forEach(e=>i.cancelAnimationFrame(e)),w.forEach(e=>i.clearTimeout(e)),L.forEach(e=>i.clearInterval(e)),W.disconnect(),S.forEach(e=>e.disconnect()),B.forEach(({target:e,type:n,listener:t,options:r})=>e.removeEventListener(n,t,r)),C.reverse().forEach(e=>e()),f.querySelectorAll("dialog[open]").forEach(e=>e.close()),m.remove(),g.clear(),O.clear(),w.clear(),L.clear())}};return{...X,controller:X,body:v,frame:u,document:z,window:Q,on:y,reduced:E,requestAnimationFrame:I,cancelAnimationFrame:P,setTimeout:$,clearTimeout:k,setInterval:H,clearInterval:D,ResizeObserver:U,IntersectionObserver:Z,matchMedia:N,addCleanup(e){C.push(e)},ready(){q.splice(0).forEach(e=>{let n=new Event("DOMContentLoaded");typeof e=="function"?e.call(z,n):e.handleEvent(n)})},point(e){let n=u.getBoundingClientRect();return{x:(e.clientX-n.x)/a,y:(e.clientY-n.y)/a}},rect(e){let n=e.getBoundingClientRect(),t=u.getBoundingClientRect();return{x:(n.x-t.x)/a,y:(n.y-t.y)/a,left:(n.left-t.left)/a,top:(n.top-t.top)/a,right:(n.right-t.left)/a,bottom:(n.bottom-t.top)/a,width:n.width/a,height:n.height/a}}}}function G(p,o={}){let h=V(p,{markup:`\r
<!-- \u6309\u94AE\u6839\u5143\u7D20\uFF1Atype="button" \u7528\u4E8E\u666E\u901A\u70B9\u51FB\u64CD\u4F5C\uFF1BCSS \u53D8\u91CF\u53EF\u5728\u6B64\u5143\u7D20\u4E0A\u8986\u76D6\u3002 -->\r
<button type="button" class="tactile-button">\r
  <!-- \u5916\u5C42\u8D1F\u8D23\u8868\u9762\u6295\u5F71\uFF0C\u60AC\u505C\u65F6\u6536\u8D77\u6295\u5F71\u3002 -->\r
  <span class="button-outer">\r
    <!-- \u5185\u5C42\u8D1F\u8D23\u8868\u9762\u6E10\u53D8\u3001\u5185\u9634\u5F71\u548C\u6309\u4E0B\u7F29\u653E\u3002 -->\r
    <span class="button-inner">\r
      <!-- \u4FEE\u6539\u4E0B\u65B9\u6587\u5B57\u5373\u53EF\uFF1B\u591A\u884C\u5185\u5BB9\u53EF\u76F4\u63A5\u6362\u884C\uFF0C\u4E5F\u53EF\u63D2\u5165 <br>\u3002 -->\r
      <span>button</span>\r
    </span>\r
  </span>\r
</button>\r
`,css:`\r
/*! Tactile Push Button \xB7 Community submission by \u5C11\u8343 (Douyin: \u5B9D\u9F99\u4F53\u80B2\u4F18\u54C1\u5C0F\u94FA). */\r
/*\r
 * body\u5F00\u5934\u7684\u90E8\u5206\u662F\u6F14\u793A\u9875\u5E03\u5C40\uFF1A\u6309\u94AE\u5728\u6D45\u7070\u8272\u9875\u9762\u4E2D\u6C34\u5E73\u3001\u5782\u76F4\u5C45\u4E2D\u3002\r
 * \u590D\u5236\u5230\u5176\u4ED6\u9875\u9762\u65F6\uFF0C\u7EC4\u4EF6\u6837\u5F0F\u4ECE\u4E0B\u65B9\u7684 .tactile-button \u5F00\u59CB\u3002\r
 */\r
body {\r
  width: 100%;\r
  height: var(--motion-height, 100vh);\r
  margin: 0;\r
  padding: 0;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  font-size: 3rem;\r
  background-color: rgba(225, 225, 225, 1);\r
  font-family: "Inter", sans-serif;\r
  -webkit-font-smoothing: antialiased;\r
  -moz-osx-font-smoothing: grayscale;\r
  overflow: hidden;\r
}\r
\r
/*\r
 * \u6309\u94AE\u6839\u5143\u7D20\uFF1A\u53EF\u914D\u7F6E\u53D8\u91CF\u3001\u80F6\u56CA\u5F62\u5E95\u5EA7\u4E0E\u5E95\u5EA7\u6295\u5F71\u3002\r
 * \u53D8\u91CF\u53EF\u901A\u8FC7\u6309\u94AE\u7684 style \u5C5E\u6027\uFF0C\u6216\u5199\u5728\u672C\u6587\u4EF6\u4E4B\u540E\u7684\u4E13\u5C5E\u7C7B\u8986\u76D6\u3002\r
 * \u5185\u8FB9\u8DDD\u3001\u9634\u5F71\u7B49\u4F7F\u7528 em \u5355\u4F4D\uFF0C\u968F\u6309\u94AE\u5B57\u53F7\u6309\u6BD4\u4F8B\u53D8\u5316\u3002\r
 */\r
.tactile-button {\r
  /* \u5916\u89C2\u53C2\u6570\uFF1A\u5B57\u53F7\u548C\u5185\u8FB9\u8DDD\u4F7F\u7528\u6709\u6548 CSS \u5C3A\u5BF8\uFF0C\u989C\u8272\u4F7F\u7528\u6709\u6548 CSS \u989C\u8272\u503C\u3002 */\r
  --button-font-size: 48px; /* \u6309\u94AE\u5B57\u53F7\uFF0C\u4E5F\u662F em \u5C3A\u5BF8\u7684\u7F29\u653E\u57FA\u51C6 */\r
  --button-padding-x: 1.5em; /* \u6587\u5B57\u5DE6\u53F3\u4E24\u4FA7\u7684\u7559\u767D */\r
  --button-padding-y: 1em; /* \u6587\u5B57\u4E0A\u4E0B\u4E24\u4FA7\u7684\u7559\u767D */\r
  --button-surface-start: #e6e6e6; /* \u6309\u94AE\u8868\u9762\u6E10\u53D8\u7684\u8D77\u59CB\u8272\uFF0C\u4F4D\u4E8E\u5DE6\u4E0A\u65B9\u5411 */\r
  --button-surface-end: #b4b4b4; /* \u6309\u94AE\u8868\u9762\u6E10\u53D8\u7684\u7ED3\u675F\u8272\uFF0C\u4F4D\u4E8E\u53F3\u4E0B\u65B9\u5411 */\r
  --button-text-start: #191919; /* \u6587\u5B57\u6E10\u53D8\u7684\u8D77\u59CB\u8272 */\r
  --button-text-end: #4b4b4b; /* \u6587\u5B57\u6E10\u53D8\u7684\u7ED3\u675F\u8272 */\r
\r
  /*\r
   * \u52A8\u753B\u53C2\u6570\uFF1A\u4E24\u9879\u7F29\u653E\u500D\u7387\u5747\u9650\u5236\u5728 0.8\uFF5E1.05\uFF0C\u901F\u5EA6\u500D\u7387\u9650\u5236\u5728 0.25\uFF5E3\u3002\r
   * \u4F7F\u7528\u53C2\u6570\u65F6\u7531 clamp() \u5C06\u8D8A\u754C\u6570\u503C\u9650\u5236\u5230\u6700\u8FD1\u7684\u7AEF\u70B9\u3002\r
   * \u901F\u5EA6\u4E3A 1 \u65F6\uFF0C\u9634\u5F71\u8FC7\u6E21\u4E3A 300ms\uFF0C\u88C1\u526A\u4E0E\u7F29\u653E\u8FC7\u6E21\u4E3A 250ms\u3002\r
   */\r
  --button-press-scale: 0.93; /* \u6309\u4E0B\u65F6\u6574\u4E2A\u8868\u9762\u5C42\u7684\u7F29\u653E\u500D\u7387\uFF0C\u5305\u542B\u6587\u5B57 */\r
  --button-hover-text-scale: 0.975; /* \u60AC\u505C\u65F6\u4EC5\u6587\u5B57\u5C42\u7684\u7F29\u653E\u500D\u7387 */\r
  --button-motion-speed: 1; /* \u52A8\u753B\u901F\u5EA6\u500D\u7387\uFF1B\u6570\u503C\u8D8A\u5927\uFF0C\u8FC7\u6E21\u65F6\u95F4\u8D8A\u77ED */\r
\r
  /* \u6E05\u9664\u539F\u751F\u6309\u94AE\u5916\u89C2\uFF0C\u518D\u8BBE\u7F6E\u672C\u7EC4\u4EF6\u7684\u5B57\u4F53\u3001\u5F62\u72B6\u4E0E\u6307\u9488\u6837\u5F0F\u3002 */\r
  all: unset;\r
  font-size: var(--button-font-size);\r
  font-family: "Inter", sans-serif;\r
  cursor: pointer;\r
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);\r
  position: relative;\r
  border-radius: 999vw;\r
  background-color: rgba(0, 0, 0, 0.75);\r
  box-shadow: -0.15em -0.15em 0.15em -0.075em rgba(5, 5, 5, 0.25),\r
    0.0375em 0.0375em 0.0675em 0 rgba(5, 5, 5, 0.1);\r
}\r
\r
/*\r
 * \u5E95\u5EA7\u5468\u56F4\u7684\u67D4\u5316\u6697\u8FB9\uFF1A\u5411\u56DB\u5468\u6269\u5C55 0.15em\uFF0C\u5E76\u7528\u6B63\u7247\u53E0\u5E95\u878D\u5165\u9875\u9762\u80CC\u666F\u3002\r
 * \u6B64\u5C42\u4EC5\u8D1F\u8D23\u88C5\u9970\uFF0C\u9F20\u6807\u4E0E\u89E6\u6478\u4E8B\u4EF6\u4EA4\u7531\u6309\u94AE\u63A5\u6536\u3002\r
 */\r
.tactile-button::after {\r
  pointer-events: none;\r
  content: "";\r
  position: absolute;\r
  z-index: 0;\r
  width: calc(100% + 0.3em);\r
  height: calc(100% + 0.3em);\r
  top: -0.15em;\r
  left: -0.15em;\r
  border-radius: inherit;\r
  background: linear-gradient(\r
    -135deg,\r
    rgba(5, 5, 5, 0.5),\r
    transparent 20%,\r
    transparent 100%\r
  );\r
  filter: blur(0.0125em);\r
  opacity: 0.25;\r
  mix-blend-mode: multiply;\r
}\r
\r
/* \u5916\u5C42\uFF1A\u7528\u8D34\u8FD1\u5E95\u90E8\u7684\u7EC6\u9634\u5F71\u4E0E\u53F3\u4E0B\u65B9\u6295\u5F71\uFF0C\u8868\u73B0\u6309\u94AE\u8868\u9762\u7684\u62AC\u8D77\u9AD8\u5EA6\u3002 */\r
.tactile-button .button-outer {\r
  display: block;\r
  position: relative;\r
  z-index: 1;\r
  border-radius: inherit;\r
  transition: box-shadow calc(300ms / clamp(0.25, var(--button-motion-speed), 3)) ease;\r
  will-change: box-shadow;\r
  box-shadow: 0 0.05em 0.05em -0.01em rgba(5, 5, 5, 1),\r
    0 0.01em 0.01em -0.01em rgba(5, 5, 5, 0.5),\r
    0.15em 0.3em 0.1em -0.01em rgba(5, 5, 5, 0.25);\r
}\r
\r
/* \u60AC\u505C\u65F6\u5C06\u5916\u5C42\u6295\u5F71\u6536\u81F3\u96F6\uFF0C\u914D\u5408\u5185\u5C42\u6697\u90E8\u5F62\u6210\u4E0B\u6C89\u6548\u679C\u3002 */\r
.tactile-button:hover .button-outer {\r
  box-shadow: 0 0 0 0 rgba(5, 5, 5, 1), 0 0 0 0 rgba(5, 5, 5, 0.5),\r
    0 0 0 0 rgba(5, 5, 5, 0.25);\r
}\r
\r
/* \u5185\u5C42\uFF1A\u627F\u8F7D\u8868\u9762\u6E10\u53D8\u3001\u6587\u5B57\u7559\u767D\u3001\u5185\u9634\u5F71\uFF0C\u4EE5\u53CA\u6309\u4E0B\u65F6\u7684\u6574\u4F53\u7F29\u653E\u3002 */\r
.tactile-button .button-inner {\r
  display: block;\r
  position: relative;\r
  z-index: 1;\r
  border-radius: inherit;\r
  padding: var(--button-padding-y) var(--button-padding-x);\r
  background-image: linear-gradient(\r
    135deg,\r
    var(--button-surface-start),\r
    var(--button-surface-end)\r
  );\r
  transition: box-shadow calc(300ms / clamp(0.25, var(--button-motion-speed), 3)) ease, clip-path calc(250ms / clamp(0.25, var(--button-motion-speed), 3)) ease,\r
    background-image calc(250ms / clamp(0.25, var(--button-motion-speed), 3)) ease, transform calc(250ms / clamp(0.25, var(--button-motion-speed), 3)) ease;\r
  will-change: box-shadow, clip-path, background-image, transform;\r
  overflow: clip;\r
  /* \u521D\u59CB\u88C1\u526A\u6CBF\u80F6\u56CA\u5916\u7F18\u5C55\u5F00\uFF1B\u60AC\u505C\u65F6\u4ECE\u56DB\u8FB9\u5411\u5185\u6536\u7F29\u3002 */\r
  clip-path: inset(0 0 0 0 round 999vw);\r
  /*\r
   * \u4E03\u5C42\u5185\u9634\u5F71\u5171\u540C\u6784\u6210\u8868\u9762\u8D28\u611F\uFF1B\u60AC\u505C\u524D\u540E\u4FDD\u6301\u76F8\u540C\u7684\u5C42\u6570\u3001\u987A\u5E8F\u548C inset \u7C7B\u578B\uFF0C\r
   * \u8BA9\u6D4F\u89C8\u5668\u9010\u5C42\u8BA1\u7B97\u9634\u5F71\u8FC7\u6E21\u3002\u521D\u59CB\u5C3A\u5BF8\u4E3A\u96F6\u7684\u5C42\u7528\u4E8E\u8854\u63A5\u60AC\u505C\u65F6\u51FA\u73B0\u7684\u6697\u90E8\u3002\r
   */\r
  box-shadow:\r
        /* \u7B2C\u4E00\u5C42\uFF1A\u5DE6\u4E0A\u8FD1\u7F18\u6697\u90E8\u7684\u521D\u59CB\u96F6\u5C3A\u5BF8 */ 0 0 0 0 inset rgba(5, 5, 5, 0.1),\r
    /* \u7B2C\u4E8C\u5C42\uFF1A\u53F3\u4E0B\u8FB9\u7F18\u7684\u7EC6\u7A84\u6697\u90E8 */ -0.05em -0.05em 0.05em 0 inset rgba(5, 5, 5, 0.25),\r
    /* \u7B2C\u4E09\u5C42\uFF1A\u5DE6\u4E0A\u5BBD\u6697\u90E8\u7684\u521D\u59CB\u96F6\u5C3A\u5BF8 */ 0 0 0 0 inset rgba(5, 5, 5, 0.1),\r
    /* \u7B2C\u56DB\u5C42\uFF1A\u6CBF\u5185\u7F18\u6269\u6563\u7684\u67D4\u548C\u4EAE\u8FB9 */ 0 0 0.05em 0.2em inset rgba(255, 255, 255, 0.25),\r
    /* \u7B2C\u4E94\u5C42\uFF1A\u5DE6\u4E0A\u8FB9\u7F18\u7684\u660E\u4EAE\u9AD8\u5149 */ 0.025em 0.05em 0.1em 0 inset rgba(255, 255, 255, 1),\r
    /* \u7B2C\u516D\u5C42\uFF1A\u5DE6\u4E0A\u533A\u57DF\u7684\u67D4\u548C\u8865\u5149 */ 0.12em 0.12em 0.12em inset rgba(255, 255, 255, 0.25),\r
    /* \u7B2C\u4E03\u5C42\uFF1A\u53F3\u4E0B\u533A\u57DF\u7684\u5BBD\u6697\u90E8 */ -0.075em -0.25em 0.25em 0.1em inset rgba(5, 5, 5, 0.25);\r
}\r
\r
/* \u60AC\u505C\u65F6\u56DB\u8FB9\u5404\u5411\u5185\u88C1\u526A 1\uFF5E2px\uFF0C\u540C\u65F6\u8C03\u6574\u5185\u9634\u5F71\uFF0C\u9732\u51FA\u6DF1\u8272\u5E95\u5EA7\u3002 */\r
.tactile-button:hover .button-inner {\r
  clip-path: inset(\r
    clamp(1px, 0.0625em, 2px) clamp(1px, 0.0625em, 2px)\r
    clamp(1px, 0.0625em, 2px) clamp(1px, 0.0625em, 2px) round 999vw\r
  );\r
\r
  box-shadow:\r
    /* \u7B2C\u4E00\u5C42\uFF1A\u589E\u5F3A\u5DE6\u4E0A\u8FD1\u7F18\u6697\u90E8 */ 0.1em 0.15em 0.05em 0 inset rgba(5, 5, 5, 0.75),\r
    /* \u7B2C\u4E8C\u5C42\uFF1A\u8C03\u6574\u53F3\u4E0B\u7EC6\u6697\u8FB9\u7684\u504F\u79FB\u4E0E\u5BBD\u5EA6 */ -0.025em -0.03em 0.05em 0.025em inset rgba(5, 5, 5, 0.5),\r
    /* \u7B2C\u4E09\u5C42\uFF1A\u5C55\u5F00\u5DE6\u4E0A\u5BBD\u6697\u90E8\uFF0C\u5F62\u6210\u51F9\u9677\u611F */ 0.25em 0.25em 0.2em 0 inset rgba(5, 5, 5, 0.5),\r
    /* \u7B2C\u56DB\u5C42\uFF1A\u6269\u5927\u5185\u7F18\u4EAE\u8FB9\u5E76\u964D\u4F4E\u4E0D\u900F\u660E\u5EA6 */ 0 0 0.05em 0.5em inset rgba(255, 255, 255, 0.15),\r
    /* \u7B2C\u4E94\u5C42\uFF1A\u5C06\u5DE6\u4E0A\u660E\u4EAE\u9AD8\u5149\u6536\u81F3\u96F6 */ 0 0 0 0 inset rgba(255, 255, 255, 1),\r
    /* \u7B2C\u516D\u5C42\uFF1A\u4FDD\u7559\u5DE6\u4E0A\u67D4\u548C\u8865\u5149 */ 0.12em 0.12em 0.12em inset rgba(255, 255, 255, 0.25),\r
    /* \u7B2C\u4E03\u5C42\uFF1A\u6536\u7D27\u53F3\u4E0B\u5BBD\u6697\u90E8 */ -0.075em -0.12em 0.2em 0.1em inset rgba(5, 5, 5, 0.25);\r
}\r
\r
/* \u6587\u5B57\u5C42\uFF1A\u5C45\u4E2D\u663E\u793A\u591A\u884C\u5185\u5BB9\uFF0C\u5E76\u5C06\u6E10\u53D8\u80CC\u666F\u88C1\u526A\u6210\u6587\u5B57\u5F62\u72B6\u3002 */\r
.tactile-button .button-inner span {\r
  /* \u4FDD\u7559\u6587\u672C\u4E2D\u7684\u6362\u884C\u4E0E\u7A7A\u683C\uFF1B\u53EF\u5728\u6700\u5185\u5C42 span \u4E2D\u76F4\u63A5\u6362\u884C\u6216\u63D2\u5165 <br>\u3002 */\r
  white-space: pre-wrap;\r
  text-align: center;\r
  position: relative;\r
  z-index: 4;\r
  font-family: "Inter", sans-serif;\r
  letter-spacing: -0.05em;\r
  font-weight: 500;\r
  /* \u5C06\u5B57\u8272\u8BBE\u4E3A\u900F\u660E\uFF0C\u4F7F\u4E0B\u65B9\u7684\u6587\u5B57\u6E10\u53D8\u53EF\u89C1\u3002 */\r
  color: rgba(0, 0, 0, 0);\r
  background-image: linear-gradient(\r
    135deg,\r
    var(--button-text-start),\r
    var(--button-text-end)\r
  );\r
  -webkit-background-clip: text;\r
  background-clip: text;\r
  transition: transform calc(250ms / clamp(0.25, var(--button-motion-speed), 3)) ease;\r
  display: block;\r
  will-change: transform;\r
  text-shadow: rgba(0, 0, 0, 0.1) 0 0 0.1em;\r
  -webkit-user-select: none;\r
  -moz-user-select: none;\r
  -ms-user-select: none;\r
  user-select: none;\r
}\r
\r
/* \u60AC\u505C\u65F6\u7F29\u653E\u6587\u5B57\uFF0C\u8868\u9762\u5C42\u7EE7\u7EED\u7531\u5185\u9634\u5F71\u548C\u88C1\u526A\u8868\u73B0\u4E0B\u6C89\u3002 */\r
.tactile-button:hover .button-inner span {\r
  transform: scale(clamp(0.8, var(--button-hover-text-scale), 1.05));\r
}\r
\r
/*\r
 * \u6FC0\u6D3B\u671F\u95F4\u7F29\u653E\u6574\u4E2A\u8868\u9762\u5C42\uFF0C\u9ED8\u8BA4\u500D\u7387\u4E3A 0.93\u3002\r
 * \u9F20\u6807\u540C\u65F6\u5904\u4E8E\u60AC\u505C\u72B6\u6001\u65F6\uFF0C\u6587\u5B57\u5C42\u8FD8\u4F1A\u53E0\u52A0\u81EA\u8EAB\u7684\u60AC\u505C\u7F29\u653E\u3002\r
 */\r
.tactile-button:active .button-inner {\r
  transform: scale(clamp(0.8, var(--button-press-scale), 1.05));\r
}\r
\r
/* \u663E\u793A\u952E\u76D8\u64CD\u4F5C\u6240\u9700\u7684\u7126\u70B9\u8F6E\u5ED3\uFF0C\u4FBF\u4E8E\u5B9A\u4F4D\u5F53\u524D\u6309\u94AE\u3002 */\r
.tactile-button:focus-visible {\r
  outline: 3px solid #23785c;\r
  outline-offset: 0.2em;\r
}\r
\r
/* \u7CFB\u7EDF\u542F\u7528\u201C\u51CF\u5C11\u52A8\u6001\u6548\u679C\u201D\u65F6\uFF0C\u72B6\u6001\u6837\u5F0F\u7ACB\u5373\u5207\u6362\uFF0C\u5173\u95ED\u8FC7\u6E21\u52A8\u753B\u3002 */\r
@media (prefers-reduced-motion: reduce) {\r
  .tactile-button .button-outer,\r
  .tactile-button .button-inner,\r
  .tactile-button .button-inner span {\r
    transition: none;\r
  }\r
}\r
  `,width:720,height:540,responsive:!1},o),{document:b,window:d,requestAnimationFrame:a,cancelAnimationFrame:s,setTimeout:i,clearTimeout:m,setInterval:f,clearInterval:T,ResizeObserver:u,IntersectionObserver:v,matchMedia:g}=h;return h.ready(),h.controller}var J=F(Y(),1);function ae({options:p,className:o}){let h=(0,x.useRef)(null),b=(0,x.useRef)(null);return(0,x.useEffect)(()=>{let d=G(h.current,p);return b.current=d,()=>{d.destroy(),b.current=null}},[]),(0,x.useEffect)(()=>{b.current?.update(p??{})},[p]),(0,J.jsx)("div",{ref:h,className:o,"data-motion-component":"tactile-push-button"})}export{ae as TactilePushButton};
