"use client";import{a as ge,b as oe}from"./chunk-Y47UWM6P.js";import{c as te}from"./chunk-D4VQSCNX.js";var G=te(ge(),1);var K=new Map;function se(l,s,R={}){let T={...R},E=!1,f=1,d=l.ownerDocument,c=d.defaultView,m=d.createElement("div");m.dataset.motionSurface="",m.style.cssText="display:block;position:relative;width:100%;min-width:0;overflow:hidden;isolation:isolate;",l.appendChild(m);let A=m.attachShadow({mode:"open"}),_=d.createElement("style");_.textContent=":host{display:block}[hidden]{display:none!important}*{box-sizing:border-box}.motion-frame{position:relative;transform-origin:top left;overflow:hidden}.motion-body{position:relative;width:100%;min-height:100%;margin:0}.motion-body>.leibox-otp.otp-stage{height:var(--motion-height)}.motion-body>.leibox-share.share-stage{min-height:var(--motion-height)}:host([data-reduced-motion=true]) *{animation-duration:0s!important;animation-iteration-count:1!important;transition-duration:0s!important}"+s.css.replace(/(^|[,\s}>+~])(?:html|body)(?=[\s,{.#:[>])/g,"$1.motion-body").replace(/:root\b/g,".motion-body").replace(/100(?:s|d|l)?vh/g,"var(--motion-height)").replace(/position\s*:\s*fixed/g,"position:absolute");let v=d.createElement("div");v.className="motion-frame";let h=d.createElement("div");h.className="motion-body",h.innerHTML=s.markup,v.appendChild(h),A.append(_,v);let z=new Set,H=new Set,I=!1,y=new Set,D=new Set,U=new Set,F=[];for(let e of s.css.matchAll(/@font-face\s*\{([^}]+)\}/g)){let t=e[1].match(/font-family:\s*["']?([^;"']+)/)?.[1]?.trim(),n=e[1].match(/src:\s*(url\([^)]*\))/)?.[1];if(!t||!n)continue;let i=`${t}:${n}`,o=K.get(i);if(!o){let a=new FontFace(t,n,{weight:"100 900"});d.fonts.add(a),a.load().catch(()=>{}),o={face:a,users:0},K.set(i,o)}o.users++,F.push(()=>{let a=K.get(i);a&&--a.users===0&&(d.fonts.delete(a.face),K.delete(i))})}let Q=[],q=[],x=(e,t,n,i)=>{e.addEventListener(t,n,i),q.push({target:e,type:t,listener:n,options:i})},B=e=>{if(E)return 0;if(d.hidden||I&&L())return H.add(e),0;let t=c.requestAnimationFrame(n=>{z.delete(t),I=!0,E||e(n)});return z.add(t),t},g=e=>{c.cancelAnimationFrame(e),z.delete(e)},b=(e,t)=>{let n=c.setTimeout(()=>{y.delete(n),E||e()},t);return y.add(n),n},u=(e,t)=>{let n=c.setInterval(()=>{E||e()},t);return D.add(n),n},p=e=>{c.clearTimeout(e),y.delete(e)},O=e=>{c.clearInterval(e),D.delete(e)},Y=e=>e==="body"||e==="html"?h:A.querySelector(e),M=new Proxy(d,{get(e,t){if(t==="body"||t==="documentElement")return h;if(t==="activeElement")return A.activeElement;if(t==="getElementById")return i=>A.getElementById(i);if(t==="querySelector")return Y;if(t==="querySelectorAll")return i=>A.querySelectorAll(i);if(t==="addEventListener")return(i,o,a)=>{i==="DOMContentLoaded"?Q.push(o):x(d,i,o,a)};if(t==="removeEventListener")return d.removeEventListener.bind(d);let n=Reflect.get(e,t,e);return typeof n=="function"?n.bind(e):n}}),L=()=>T.reducedMotion??c.matchMedia("(prefers-reduced-motion: reduce)").matches,V=()=>{if(!d.hidden&&!L()){let e=[...H];H.clear(),e.forEach(B)}};x(d,"visibilitychange",V);let j=e=>{let t=c.matchMedia(e);return new Proxy(t,{get(n,i){if(i==="matches"&&e.includes("prefers-reduced-motion"))return L();if(i==="addEventListener")return(a,S)=>x(t,a,S);let o=Reflect.get(n,i,n);return typeof o=="function"?o.bind(n):o}})},N=new Proxy(c,{get(e,t){if(t==="document")return M;if(t==="innerWidth")return v.offsetWidth;if(t==="innerHeight")return s.height;if(t==="requestAnimationFrame")return B;if(t==="cancelAnimationFrame")return g;if(t==="setTimeout")return b;if(t==="clearTimeout")return p;if(t==="setInterval")return u;if(t==="clearInterval")return O;if(t==="matchMedia")return j;if(t==="addEventListener")return(i,o,a)=>x(c,i,o,a);let n=Reflect.get(e,t,e);return typeof n=="function"?n.bind(e):n}}),k=()=>{let e=m.clientWidth||s.width;f=s.responsive?1:Math.min(1,e/s.width);let t=T.height??s.height;m.style.setProperty("--motion-height",`${t}px`),v.style.width=`${s.responsive?e:Math.max(s.width,e)}px`,v.style.height=s.responsive?"auto":`${t}px`,v.style.minHeight=s.responsive?`${t}px`:"0",v.style.transform=`scale(${f})`,h.style.minHeight=`${t}px`,m.style.height=s.responsive?"auto":`${t*f}px`,m.dataset.reducedMotion=String(L())},$=new c.ResizeObserver(k);$.observe(m),k();let Z=class extends c.ResizeObserver{constructor(e){super(e),U.add(this)}},J=class extends c.IntersectionObserver{constructor(e,t){super(e,t),U.add(this)}},r={element:m,root:A,update(e){E||(T={...T,...e},k(),V())},destroy(){E||(E=!0,z.forEach(e=>c.cancelAnimationFrame(e)),y.forEach(e=>c.clearTimeout(e)),D.forEach(e=>c.clearInterval(e)),$.disconnect(),U.forEach(e=>e.disconnect()),q.forEach(({target:e,type:t,listener:n,options:i})=>e.removeEventListener(t,n,i)),F.reverse().forEach(e=>e()),A.querySelectorAll("dialog[open]").forEach(e=>e.close()),m.remove(),z.clear(),H.clear(),y.clear(),D.clear())}};return{...r,controller:r,body:h,frame:v,document:M,window:N,on:x,reduced:L,requestAnimationFrame:B,cancelAnimationFrame:g,setTimeout:b,clearTimeout:p,setInterval:u,clearInterval:O,ResizeObserver:Z,IntersectionObserver:J,matchMedia:j,addCleanup(e){F.push(e)},ready(){Q.splice(0).forEach(e=>{let t=new Event("DOMContentLoaded");typeof e=="function"?e.call(M,t):e.handleEvent(t)})},point(e){let t=v.getBoundingClientRect();return{x:(e.clientX-t.x)/f,y:(e.clientY-t.y)/f}},rect(e){let t=e.getBoundingClientRect(),n=v.getBoundingClientRect();return{x:(t.x-n.x)/f,y:(t.y-n.y)/f,left:(t.left-n.left)/f,top:(t.top-n.top)/f,right:(t.right-n.left)/f,bottom:(t.bottom-n.top)/f,width:t.width/f,height:t.height/f}}}}var ne=["all","open","closed"],ve={all:7,open:4,closed:3},ye={all:"#1a56ff",open:"#eba428",closed:"#769a66"},ae=(l,s,R)=>Math.min(R,Math.max(s,l)),we=l=>1+2.70158*(l-1)**3+1.70158*(l-1)**2,Ee=l=>l<.5?4*l**3:1-(-2*l+2)**3/2,le=(l,s=!1)=>`<span class="blister-pocket" aria-hidden="true">
  <span class="blister-rim"></span><span class="blister-pill" data-value="${l}"></span>
  <span class="blister-dome"></span>${s?'<span class="blister-cavity"></span>':""}
</span>`,$e=l=>`<div class="blister-stage">
  <div class="blister-assembly">
    <button type="button" class="blister-trigger blister-foil" aria-haspopup="listbox" aria-controls="blister-options" aria-expanded="true">
      ${le("all")}<span class="blister-label" data-current>show all</span>
      ${l}
    </button>
    <div class="blister-clip">
      <div id="blister-options" class="blister-panel blister-foil" role="listbox" aria-label="Status">
        ${ne.map(s=>`<div class="blister-row" role="option" data-value="${s}" aria-selected="${s==="all"}" tabindex="-1">
          ${le(s,!0)}<span class="blister-selection blister-label">${s}</span><span class="blister-count"></span>
        </div>`).join("")}
      </div>
    </div>
  </div>
  <span class="blister-pill blister-flight" aria-hidden="true" hidden></span>
</div>`;function Me(l,s,R,T,E=!1){let f=se(l,{width:560,height:448,css:R,markup:$e(T)},s),{root:d,on:c,reduced:m,rect:A,setTimeout:_,clearTimeout:v}=f,h=l.ownerDocument,z=h.defaultView,H=d.querySelector(".blister-stage"),I=d.querySelector(".blister-assembly"),y=d.querySelector(".blister-trigger"),D=d.querySelector(".blister-panel"),U=y.querySelector(".blister-pocket"),F=y.querySelector(".blister-pill"),Q=d.querySelector("[data-current]"),q=d.querySelector(".blister-flight"),x=[...D.querySelectorAll(".blister-row")],B=new Set,g={expanded:!0,autoClose:!0,sound:!0,...s},b=ne.includes(g.value)?g.value:"all",u=!!g.expanded,p,O,Y;E&&(H.dataset.preview="");function M(r,e,t){let n=r.animate(e,t);return B.add(n),n.finished.then(()=>B.delete(n),()=>B.delete(n)),n}function L(r,e){if(!(!e||!g.sound||!z.AudioContext))try{p??(p=new z.AudioContext),p.state==="suspended"&&p.resume().catch(()=>{});let t=p.currentTime,n=p.createOscillator(),i=p.createGain(),o=r==="pop";if(n.type=r==="land"?"sine":"triangle",n.frequency.setValueAtTime(o?425:r==="land"?180:u?190:245,t),n.frequency.exponentialRampToValueAtTime(o?78:u?290:140,t+.045),i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(o?.2:.072,t+.005),i.gain.exponentialRampToValueAtTime(1e-4,t+.06),n.connect(i).connect(p.destination),n.onended=()=>{n.disconnect(),i.disconnect()},n.start(t),n.stop(t+.065),!o)return;let a=p.createBufferSource();a.buffer=p.createBuffer(1,Math.ceil(p.sampleRate*.09),p.sampleRate);let S=a.buffer.getChannelData(0);for(let W=0;W<S.length;W++)S[W]=(Math.random()*2-1)*(1-W/S.length)**1.6;let w=p.createBiquadFilter();w.type="bandpass",w.frequency.value=3800,w.Q.value=1.8;let C=p.createGain();C.gain.value=.15,a.connect(w).connect(C).connect(p.destination),a.onended=()=>{a.disconnect(),w.disconnect(),C.disconnect()},a.start(t+.006)}catch{}}function V(){x.forEach(r=>{let e=r.dataset.value;r.setAttribute("aria-selected",String(e===b)),r.tabIndex=u&&e===b?0:-1;let t=g.counts?.[e]??ve[e];r.querySelector(".blister-count").textContent=String(t)})}function j(){F.dataset.value=b,F.style.visibility="",Q.textContent=`show ${b}`,y.setAttribute("aria-label",`Show ${b}`)}function N(){Y!==void 0&&v(Y),Y=void 0}function k(){O&&O.cancel(),O=void 0,q.hidden=!0,j()}function $(r,e=!1,t=!0){N(),!r&&D.contains(d.activeElement)&&y.focus(),!r&&O&&k(),u=r,y.setAttribute("aria-expanded",String(u)),D.inert=!u,V(),u&&t&&!m()&&x.forEach((n,i)=>{n.dataset.value!==b&&M(n.querySelector(".blister-pill"),[{transform:"translateY(-5px) scale(.82)"},{transform:"translateY(1px) scale(1.06)",offset:.65},{transform:"none"}],{duration:380,delay:i*45,easing:"cubic-bezier(.22,1,.36,1)",fill:"backwards"})}),t&&L("slide",e)}function Z(r){let e=h.createElement("span");e.className="blister-burst",e.setAttribute("aria-hidden","true"),e.style.left=`${r.left+r.width/2}px`,e.style.top=`${r.top+r.height/2}px`,e.style.setProperty("--burst-color",ye[b]),H.append(e);let t=h.createElement("span");t.className="blister-ring",e.append(t);let n=[M(t,[{opacity:.7,transform:"scale(.8)"},{opacity:0,transform:"scale(3.7)"}],{duration:280,easing:"ease-out",fill:"forwards"})];for(let i=0;i<14;i++){let o=h.createElement("span"),a=i/14*Math.PI*2+(Math.random()-.5)*.3,S=22+Math.random()*32,w=Math.cos(a)*S,C=Math.sin(a)*S;o.style.width=`${3+i%4}px`,o.style.height=`${1.5+i%3}px`,e.append(o),n.push(M(o,[{opacity:.92,transform:`translate(${w*.16}px,${C*.12}px) rotate(${i*26}deg)`},{opacity:.48,transform:`translate(${w*.66}px,${C*.72-10}px) rotate(${i*34+45}deg)`,offset:.56},{opacity:0,transform:`translate(${w}px,${C+13}px) rotate(${i*40+95}deg)`}],{duration:290+i%4*32,fill:"forwards"}))}Promise.allSettled(n.map(i=>i.finished)).then(()=>e.remove())}function J(r,e){if(!u)return;N(),k();let t=r.dataset.value,n=t!==b,i=A(r.querySelector(".blister-pocket")),o=A(U);if(b=t,V(),L("pop",e),m()||h.hidden){j(),g.autoClose&&$(!1,!1,!1),n&&g.onValueChange?.(b);return}Z(i),M(r.querySelector(".blister-cavity"),[{transform:"scale(.84)",filter:"brightness(1.35)"},{transform:"scale(1.05)",filter:"brightness(.92)",offset:.45},{transform:"none",filter:"none"}],{duration:260,easing:"cubic-bezier(.22,1,.36,1)"}),F.style.visibility="hidden",q.dataset.value=b,q.hidden=!1;let a=q.offsetWidth/2,S=q.offsetHeight/2,w=i.left+i.width/2-a,C=i.top+i.height/2-S,W=o.left+o.width/2-a,pe=o.top+o.height/2-S,fe=Array.from({length:23},(Te,ue)=>{let ee=ue/22,X=ee<=.36,P=X?we(ee/.36):Ee((ee-.36)/.64),ie=X?0:Math.sin(Math.PI*P),be=X?w:w+(W-w)*P-6*ie,he=X?C-12*P:C-12+(pe-C+12)*P,me=X?1+.36*P:1.36-.36*P+.08*ie,xe=-5.5*(X?P:1-P);return{transform:`translate3d(${be}px,${he}px,0) rotate(${xe}deg) scale(${me})`}}),re=O=M(q,fe,{duration:430,fill:"forwards"});re.finished.then(()=>{O===re&&(k(),M(F,[{transform:"translateY(-3px) scale(1.24)"},{transform:"translateY(1px) scale(.92)",offset:.55},{transform:"none"}],{duration:340,easing:"cubic-bezier(.22,1,.36,1)"}),M(Q,[{opacity:.15,transform:"translateY(4px)"},{opacity:1,transform:"none"}],{duration:160}),L("land",e),g.autoClose&&u&&(Y=_(()=>$(!1,e),160)))},()=>{}),n&&g.onValueChange?.(b)}return c(y,"click",r=>$(!u,r.isTrusted)),c(y,"keydown",r=>{if(["ArrowDown","ArrowUp","Escape"].includes(r.key)){if(r.preventDefault(),r.key==="Escape"){u&&$(!1,r.isTrusted);return}u||$(!0,r.isTrusted),x[r.key==="ArrowDown"?0:x.length-1].focus()}}),x.forEach((r,e)=>{c(r,"click",t=>J(r,t.isTrusted)),c(r,"keydown",t=>{let{key:n,isTrusted:i}=t;if(!["Enter"," ","Escape","ArrowUp","ArrowDown","Home","End"].includes(n))return;if(t.preventDefault(),n==="Enter"||n===" "){J(r,i);return}if(n==="Escape"){$(!1,i);return}let o=n==="Home"?0:n==="End"?x.length-1:(e+(n==="ArrowDown"?1:-1)+x.length)%x.length;x[o].focus()})}),c(I,"pointermove",r=>{if(r.pointerType==="touch")return;let e=I.getBoundingClientRect();I.style.setProperty("--sheen-x",`${ae((r.clientX-e.left)/e.width*100,-20,120)}%`),I.style.setProperty("--sheen-y",`${ae((r.clientY-e.top)/e.height*100,-20,120)}%`)}),c(h,"pointerdown",r=>{u&&!r.composedPath().includes(I)&&$(!1,!1)}),c(h,"visibilitychange",()=>{h.hidden&&k()}),f.addCleanup(()=>{B.forEach(r=>r.cancel()),p&&p.close().catch(()=>{})}),j(),$(u,!1,!1),{...f.controller,update(r){g={...g,...r},f.controller.update(r),ne.includes(r.value)&&r.value!==b&&(b=r.value,N(),k()),typeof r.expanded=="boolean"&&r.expanded!==u?$(r.expanded,!1,!1):V(),g.autoClose||N(),m()&&O&&k()}}}var Se=`.blister-stage {\r
  position: relative;\r
  display: grid;\r
  min-height: var(--motion-height, 448px);\r
  place-items: center;\r
  overflow: hidden;\r
  background: radial-gradient(ellipse at 50% 40%, #242831 0, #101115 53%, #08080a 100%);\r
  color: #25282c;\r
  user-select: none;\r
}\r
\r
.blister-stage[data-preview] { background: #f4f4f4; }\r
.blister-stage [hidden] { display: none !important; }\r
.blister-assembly {\r
  position: relative;\r
  width: 396px;\r
  height: 391px;\r
  font: 500 19px/1.15 "IBM Plex Mono", "Cascadia Mono", ui-monospace, Menlo, Consolas, monospace;\r
  letter-spacing: -.045em;\r
  --sheen-x: 38%;\r
  --sheen-y: 28%;\r
}\r
\r
.blister-foil {\r
  border: 1px solid #ffffff69;\r
  border-radius: 13px;\r
  background:\r
    radial-gradient(320px circle at var(--sheen-x) var(--sheen-y), #ffffff85 0, #ffffff24 38%, transparent 72%),\r
    repeating-linear-gradient(45deg, #ffffff3b 0 1px, transparent 1px 3.5px),\r
    repeating-linear-gradient(-45deg, #373c461f 0 1px, transparent 1px 3.5px),\r
    repeating-linear-gradient(0deg, #ffffff25 0, #0000000a 1px, #ffffff1c 2px),\r
    linear-gradient(165deg, #eceef1, #d8dade 36%, #c5c9d0 74%, #d4d7dc);\r
  box-shadow: inset 0 1.5px 1px #ffffffe8, inset 1px 0 1px #ffffffa6,\r
    inset 0 -2px 3px #484c568c, inset -1px 0 2px #52566061,\r
    0 20px 42px -8px #000a, 0 6px 16px #0007;\r
}\r
\r
.blister-trigger {\r
  position: relative;\r
  z-index: 2;\r
  display: grid;\r
  grid-template-columns: 112px 1fr 28px;\r
  align-items: center;\r
  gap: 12px;\r
  width: 356px;\r
  height: 84px;\r
  margin: 0 auto;\r
  padding: 0 18px;\r
  color: inherit;\r
  font: inherit;\r
  letter-spacing: inherit;\r
  text-align: left;\r
  cursor: pointer;\r
  transition: transform 180ms cubic-bezier(.22,1,.36,1);\r
}\r
\r
.blister-trigger:active { transform: translateY(1px) scale(.993); }\r
.blister-trigger:focus-visible { outline: 2px solid #4675ff; outline-offset: 4px; }\r
.blister-chevron { width: 16px; height: 16px; justify-self: center; transition: transform 360ms cubic-bezier(.22,1,.36,1); }\r
.blister-trigger[aria-expanded=false] .blister-chevron { transform: rotate(180deg); }\r
.blister-label { text-shadow: 0 1px #fffa; }\r
\r
.blister-clip {\r
  position: absolute;\r
  top: 82px;\r
  width: 100%;\r
  overflow: hidden;\r
  padding: 10px 20px 44px;\r
  pointer-events: none;\r
}\r
\r
.blister-panel {\r
  overflow: hidden;\r
  pointer-events: auto;\r
  transition: transform 460ms cubic-bezier(.22,1.06,.36,1), opacity 320ms cubic-bezier(.22,1,.36,1);\r
}\r
\r
.blister-panel[inert] { transform: translateY(calc(-100% - 18px)); opacity: 0; pointer-events: none; }\r
.blister-row {\r
  display: grid;\r
  grid-template-columns: 112px auto 1fr;\r
  gap: 12px;\r
  align-items: center;\r
  height: 88px;\r
  padding: 0 26px 0 18px;\r
  cursor: pointer;\r
  outline-offset: -3px;\r
}\r
\r
.blister-row:hover { background: #ffffff25; }\r
.blister-row:active { background: #0000000d; }\r
.blister-row:focus-visible { outline: 2px solid #194cef; }\r
.blister-row + .blister-row { border-top: 2px dotted #54596488; }\r
.blister-count { justify-self: end; color: #333840; text-shadow: 0 1px #fffa; }\r
.blister-selection { display: flex; align-items: center; }\r
.blister-selection::before {\r
  content: "";\r
  width: 0;\r
  height: 8.5px;\r
  border-radius: 50%;\r
  opacity: 0;\r
  background: radial-gradient(circle at 35% 35%, #5986ff, #1a56ff 55%, #1036ac);\r
  box-shadow: 0 0 8px #1a56ff85, 0 1px #fffb;\r
  transition: width 220ms, margin-right 220ms, opacity 160ms;\r
}\r
\r
.blister-row[aria-selected=true] .blister-selection::before { width: 8.5px; margin-right: 10px; opacity: 1; }\r
.blister-pocket {\r
  position: relative;\r
  display: grid;\r
  place-items: center;\r
  width: 112px;\r
  height: 64px;\r
  isolation: isolate;\r
  pointer-events: none;\r
}\r
\r
.blister-rim {\r
  position: absolute;\r
  inset: 2px 3px;\r
  border-radius: 999px;\r
  background: linear-gradient(162deg, #fbfcff9c 2%, #73798677 24%, #f4f5f852 49%, #4c525e54 66%, #fff 96%);\r
  box-shadow: 0 2px 3px #0004, inset 0 0 0 1px #fafcffbe, inset 0 0 0 3px #8288958c,\r
    inset 0 0 0 5px #e9edf29c, inset 0 1px 8px #333946c4;\r
}\r
\r
.blister-rim::after {\r
  position: absolute;\r
  inset: 9px;\r
  content: "";\r
  border-radius: inherit;\r
  background: #b8bbc65c;\r
  box-shadow: inset 0 2px 4px #34384255, inset 0 -1px 1px #fff;\r
}\r
\r
.blister-dome {\r
  position: absolute;\r
  z-index: 2;\r
  inset: 7px 11px;\r
  border-radius: 999px;\r
  background: linear-gradient(145deg, #fff5, #fff1 32%, transparent 56%, #fff2);\r
  box-shadow: inset 0 1px 1.5px #fff9;\r
  pointer-events: none;\r
}\r
\r
.blister-pill {\r
  position: relative;\r
  width: 81px;\r
  height: 33px;\r
  border-radius: 999px;\r
  background: linear-gradient(90deg, #0645c5 0 49%, #e8e8e8 50%);\r
  box-shadow: 0 3px 5px #11182266, inset 0 1px 1px #0006;\r
}\r
\r
.blister-pill::after {\r
  content: "";\r
  position: absolute;\r
  inset: 0;\r
  border-radius: inherit;\r
  background: linear-gradient(180deg, #0007, transparent 33%, #fff5 68%, #0004);\r
  box-shadow: inset 0 -1px 1px #0005;\r
}\r
\r
.blister-pill[data-value=all]::before {\r
  content: "";\r
  position: absolute;\r
  inset: 4px 50% 5px 5px;\r
  border: 2px solid #6099fc55;\r
  border-right: 0;\r
  border-radius: 999px 0 0 999px;\r
}\r
\r
.blister-pill[data-value=open] {\r
  width: 84px;\r
  height: 35px;\r
  background: radial-gradient(ellipse at 46% 51%, #63320c 0 25%, #ac570c 40%, transparent 65%),\r
    linear-gradient(156deg, #783a09 12%, #ffa226 28%, #d07516 44%, #4c200a 68%, #ffc25b 83%, #7e4109 94%);\r
  box-shadow: 0 3px 5px #1d0c0160, inset 0 0 0 1px #6d300a, inset 0 0 6px #ee9f40;\r
}\r
\r
.blister-pill[data-value=open]::after {\r
  inset: 5px 11px;\r
  background: linear-gradient(178deg, #ffe6ad 0, transparent 25%, #3313058c 53%, #ffd486 92%);\r
  box-shadow: -8px 5px 0 -4px #fff5dc, inset 0 0 1px #fff3cf;\r
}\r
\r
.blister-pill[data-value=closed] {\r
  width: 82px;\r
  background: linear-gradient(90deg, #778b70 0 51%, #58674f 52%, #83927a 55%, #65785e 96%);\r
  box-shadow: 0 3px 5px #111d1477, inset 0 1px 1px #252c226e;\r
}\r
\r
.blister-pill[data-value=closed]::after {\r
  background: radial-gradient(ellipse at 23% 74%, #e6ebd48c, transparent 45%),\r
    linear-gradient(180deg, #222c21a8, transparent 32%, #ced4be5c 70%, #303c2e70);\r
}\r
\r
.blister-cavity {\r
  position: absolute;\r
  inset: 2px 3px;\r
  display: none;\r
  border-radius: 999px;\r
  background: conic-gradient(from 12deg, #f5f5f5, #666970 10%, #e4e6e8 17%, #b8bbc2 29%, #f5f5f5 37%,\r
    #484b50 48%, #d6d8db 59%, #878b91 66%, #f6f6f6 78%, #4a4c50 89%, #efeff0);\r
  box-shadow: inset 0 0 0 1px #fff, inset 0 0 0 3px #7a7d82, inset 0 0 0 5px #e4e6ea, 0 3px 5px #0005;\r
}\r
\r
.blister-cavity::before,\r
.blister-cavity::after { content: ""; position: absolute; }\r
.blister-cavity::before {\r
  inset: 7px 9px;\r
  clip-path: polygon(0 34%, 9% 10%, 25% 18%, 38% 0, 52% 14%, 72% 0, 89% 15%, 100% 36%, 97% 77%, 87% 95%, 69% 86%, 56% 100%, 38% 82%, 24% 92%, 20% 64%, 4% 63%);\r
  background: repeating-linear-gradient(4deg, #ffffff10 0 1px, transparent 1px 3px),\r
    radial-gradient(ellipse at 50% 78%, #4d4f51, #252729 62%, #111214 83%);\r
  box-shadow: inset 0 4px 12px #000;\r
}\r
\r
.blister-cavity::after {\r
  width: 37%;\r
  height: 61%;\r
  left: 8%;\r
  bottom: 9%;\r
  clip-path: polygon(0 3%, 38% 14%, 52% 30%, 85% 42%, 74% 64%, 99% 90%, 51% 100%, 11% 75%);\r
  background: conic-gradient(from 31deg at 46% 49%, #fffb, #8c8f95, #fff, #53565e, #f9fafc, #bcbec3, #fffb);\r
}\r
\r
.blister-row[aria-selected=true] .blister-cavity { display: block; }\r
.blister-row[aria-selected=true] :is(.blister-rim, .blister-dome, .blister-pill) { visibility: hidden; }\r
.blister-stage > .blister-flight {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  z-index: 4;\r
  pointer-events: none;\r
}\r
\r
.blister-burst { position: absolute; z-index: 3; pointer-events: none; }\r
.blister-burst > span { position: absolute; background: #f4f6f9; box-shadow: 0 0 1px #51535f; }\r
.blister-burst > .blister-ring {\r
  width: 28px;\r
  height: 16px;\r
  margin: -8px -14px;\r
  background: transparent;\r
  border: 1px solid var(--burst-color);\r
  border-radius: 50%;\r
}\r
`,Ce='<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-up blister-chevron" aria-hidden="true"><path d="m18 15-6-6-6 6"></path></svg>';function ce(l,s={}){return Me(l,s,Se,Ce)}var de=te(oe(),1);function ze({options:l,className:s}){let R=(0,G.useRef)(null),T=(0,G.useRef)(null);return(0,G.useEffect)(()=>{let E=ce(R.current,l);return T.current=E,()=>{E.destroy(),T.current=null}},[]),(0,G.useEffect)(()=>{T.current?.update(l??{})},[l]),(0,de.jsx)("div",{ref:R,className:s,"data-motion-component":"blister-dropdown"})}export{ze as BlisterDropdown};
/*!
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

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
