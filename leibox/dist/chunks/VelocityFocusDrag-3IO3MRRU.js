"use client";import{a as me,b as ce}from"./chunk-Y47UWM6P.js";import{c as ie}from"./chunk-D4VQSCNX.js";var Z=ie(me(),1);var ee=new Map;function he(S,l,d={}){let s={...d},m=!1,c=1,f=S.ownerDocument,h=f.defaultView,w=f.createElement("div");w.dataset.motionSurface="",w.style.cssText="display:block;position:relative;width:100%;min-width:0;overflow:hidden;isolation:isolate;",S.appendChild(w);let B=w.attachShadow({mode:"open"}),te=f.createElement("style");te.textContent=":host{display:block}[hidden]{display:none!important}*{box-sizing:border-box}.motion-frame{position:relative;transform-origin:top left;overflow:hidden}.motion-body{position:relative;width:100%;min-height:100%;margin:0}.motion-body>.leibox-otp.otp-stage{height:var(--motion-height)}.motion-body>.leibox-share.share-stage{min-height:var(--motion-height)}:host([data-reduced-motion=true]) *{animation-duration:0s!important;animation-iteration-count:1!important;transition-duration:0s!important}"+l.css.replace(/(^|[,\s}>+~])(?:html|body)(?=[\s,{.#:[>])/g,"$1.motion-body").replace(/:root\b/g,".motion-body").replace(/100(?:s|d|l)?vh/g,"var(--motion-height)").replace(/position\s*:\s*fixed/g,"position:absolute");let E=f.createElement("div");E.className="motion-frame";let R=f.createElement("div");R.className="motion-body",R.innerHTML=l.markup,E.appendChild(R),B.append(te,E);let j=new Set,H=new Set,K=!1,D=new Set,I=new Set,V=new Set,C=[];for(let e of l.css.matchAll(/@font-face\s*\{([^}]+)\}/g)){let t=e[1].match(/font-family:\s*["']?([^;"']+)/)?.[1]?.trim(),r=e[1].match(/src:\s*(url\([^)]*\))/)?.[1];if(!t||!r)continue;let i=`${t}:${r}`,p=ee.get(i);if(!p){let u=new FontFace(t,r,{weight:"100 900"});f.fonts.add(u),u.load().catch(()=>{}),p={face:u,users:0},ee.set(i,p)}p.users++,C.push(()=>{let u=ee.get(i);u&&--u.users===0&&(f.fonts.delete(u.face),ee.delete(i))})}let k=[],L=[],y=(e,t,r,i)=>{e.addEventListener(t,r,i),L.push({target:e,type:t,listener:r,options:i})},M=e=>{if(m)return 0;if(f.hidden||K&&g())return H.add(e),0;let t=h.requestAnimationFrame(r=>{j.delete(t),K=!0,m||e(r)});return j.add(t),t},U=e=>{h.cancelAnimationFrame(e),j.delete(e)},a=(e,t)=>{let r=h.setTimeout(()=>{D.delete(r),m||e()},t);return D.add(r),r},N=(e,t)=>{let r=h.setInterval(()=>{m||e()},t);return I.add(r),r},P=e=>{h.clearTimeout(e),D.delete(e)},O=e=>{h.clearInterval(e),I.delete(e)},Y=e=>e==="body"||e==="html"?R:B.querySelector(e),A=new Proxy(f,{get(e,t){if(t==="body"||t==="documentElement")return R;if(t==="activeElement")return B.activeElement;if(t==="getElementById")return i=>B.getElementById(i);if(t==="querySelector")return Y;if(t==="querySelectorAll")return i=>B.querySelectorAll(i);if(t==="addEventListener")return(i,p,u)=>{i==="DOMContentLoaded"?k.push(p):y(f,i,p,u)};if(t==="removeEventListener")return f.removeEventListener.bind(f);let r=Reflect.get(e,t,e);return typeof r=="function"?r.bind(e):r}}),g=()=>s.reducedMotion??h.matchMedia("(prefers-reduced-motion: reduce)").matches,x=()=>{if(!f.hidden&&!g()){let e=[...H];H.clear(),e.forEach(M)}};y(f,"visibilitychange",x);let W=e=>{let t=h.matchMedia(e);return new Proxy(t,{get(r,i){if(i==="matches"&&e.includes("prefers-reduced-motion"))return g();if(i==="addEventListener")return(u,Q)=>y(t,u,Q);let p=Reflect.get(r,i,r);return typeof p=="function"?p.bind(r):p}})},G=new Proxy(h,{get(e,t){if(t==="document")return A;if(t==="innerWidth")return E.offsetWidth;if(t==="innerHeight")return l.height;if(t==="requestAnimationFrame")return M;if(t==="cancelAnimationFrame")return U;if(t==="setTimeout")return a;if(t==="clearTimeout")return P;if(t==="setInterval")return N;if(t==="clearInterval")return O;if(t==="matchMedia")return W;if(t==="addEventListener")return(i,p,u)=>y(h,i,p,u);let r=Reflect.get(e,t,e);return typeof r=="function"?r.bind(e):r}}),J=()=>{let e=w.clientWidth||l.width;c=l.responsive?1:Math.min(1,e/l.width);let t=s.height??l.height;w.style.setProperty("--motion-height",`${t}px`),E.style.width=`${l.responsive?e:Math.max(l.width,e)}px`,E.style.height=l.responsive?"auto":`${t}px`,E.style.minHeight=l.responsive?`${t}px`:"0",E.style.transform=`scale(${c})`,R.style.minHeight=`${t}px`,w.style.height=l.responsive?"auto":`${t*c}px`,w.dataset.reducedMotion=String(g())},_=new h.ResizeObserver(J);_.observe(w),J();let T=class extends h.ResizeObserver{constructor(e){super(e),V.add(this)}},z=class extends h.IntersectionObserver{constructor(e,t){super(e,t),V.add(this)}},X={element:w,root:B,update(e){m||(s={...s,...e},J(),x())},destroy(){m||(m=!0,j.forEach(e=>h.cancelAnimationFrame(e)),D.forEach(e=>h.clearTimeout(e)),I.forEach(e=>h.clearInterval(e)),_.disconnect(),V.forEach(e=>e.disconnect()),L.forEach(({target:e,type:t,listener:r,options:i})=>e.removeEventListener(t,r,i)),C.reverse().forEach(e=>e()),B.querySelectorAll("dialog[open]").forEach(e=>e.close()),w.remove(),j.clear(),H.clear(),D.clear(),I.clear())}};return{...X,controller:X,body:R,frame:E,document:A,window:G,on:y,reduced:g,requestAnimationFrame:M,cancelAnimationFrame:U,setTimeout:a,clearTimeout:P,setInterval:N,clearInterval:O,ResizeObserver:T,IntersectionObserver:z,matchMedia:W,addCleanup(e){C.push(e)},ready(){k.splice(0).forEach(e=>{let t=new Event("DOMContentLoaded");typeof e=="function"?e.call(A,t):e.handleEvent(t)})},point(e){let t=E.getBoundingClientRect();return{x:(e.clientX-t.x)/c,y:(e.clientY-t.y)/c}},rect(e){let t=e.getBoundingClientRect(),r=E.getBoundingClientRect();return{x:(t.x-r.x)/c,y:(t.y-r.y)/c,left:(t.left-r.left)/c,top:(t.top-r.top)/c,right:(t.right-r.left)/c,bottom:(t.bottom-r.top)/c,width:t.width/c,height:t.height/c}}}}function pe(S,l={}){let d=he(S,{markup:`\r
\r
<div class="mac-window">\r
  <div class="toolbar">\r
    <div class="window-controls"><div class="dot red"></div><div class="dot yellow"></div><div class="dot green"></div></div>\r
    <div class="address-bar"><div class="address-input">app.io</div></div>\r
    <div class="window-controls"></div>\r
  </div>\r
  <div class="calendar-header">\r
    <button class="btn">Today</button><div class="month-title">Aug 2026</div>\r
  </div>\r
  <div class="calendar-body" id="calendar-body">\r
    <div class="grid-container" id="grid"></div>\r
    <div class="events-layer" id="events-layer"></div>\r
    <div class="drag-placeholder" id="placeholder"></div>\r
  </div>\r
</div>\r
\r
<div class="drag-ghost" id="ghost">\r
  <div class="ghost-layer-original" id="ghost-original"></div>\r
  <div class="ghost-layer-new" id="ghost-new"></div>\r
</div>\r
\r
\r
`,css:`\r
  *, *::before, *::after { box-sizing: border-box; }\r
\r
  :root {\r
    --bg-window: #ffffff; --bg-toolbar: #f9f9fa; --border-subtle: #e5e7eb;\r
    --text-primary: #111827; --text-secondary: #6b7280;\r
    --col-time-width: 65px; --row-header-height: 60px; --row-hour-height: 90px;\r
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;\r
  }\r
\r
  body {\r
    margin: 0; height: 100vh; overflow: hidden;\r
    background: radial-gradient(circle at 30% 70%, #355f3a, transparent 70%),\r
                radial-gradient(circle at 70% 30%, #588f62, transparent 70%), #85a98d;\r
    display: flex; align-items: center; justify-content: center;\r
    user-select: none; -webkit-user-select: none;\r
  }\r
\r
  body.is-dragging * { cursor: grabbing !important; }\r
\r
  .mac-window {\r
    width: 92vw; height: 88vh; background: var(--bg-window); border-radius: 12px;\r
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255,255,255,0.2);\r
    display: flex; flex-direction: column; overflow: hidden; position: relative;\r
  }\r
  \r
  .toolbar { height: 52px; background: var(--bg-toolbar); border-bottom: 1px solid var(--border-subtle); display: flex; align-items: center; padding: 0 16px; }\r
  .window-controls { display: flex; gap: 8px; width: 200px; }\r
  .dot { width: 12px; height: 12px; border-radius: 50%; }\r
  .dot.red { background: #ff5f56; } .dot.yellow { background: #ffbd2e; } .dot.green { background: #27c93f; }\r
  .address-bar { flex: 1; display: flex; justify-content: center; }\r
  .address-input { background: #ebebeb; padding: 6px 12px; border-radius: 6px; font-size: 13px; color: #555; width: 300px; text-align: center; }\r
  .calendar-header { height: 60px; display: flex; align-items: center; padding: 0 24px; border-bottom: 1px solid var(--border-subtle); }\r
  .btn { padding: 6px 12px; border-radius: 6px; border: 1px solid var(--border-subtle); background: white; font-size: 13px; cursor: pointer; }\r
  .month-title { font-size: 16px; font-weight: 500; margin-left: 16px; }\r
  .calendar-body { flex: 1; position: relative; overflow-y: auto; overflow-x: hidden; }\r
  .grid-container { display: grid; grid-template-columns: var(--col-time-width) repeat(7, 1fr); min-width: 800px; }\r
  \r
  .header-cell { height: var(--row-header-height); display: flex; flex-direction: column; align-items: center; justify-content: center; border-bottom: 1px solid var(--border-subtle); border-right: 1px solid var(--border-subtle); font-size: 12px; color: var(--text-secondary); }\r
  .header-cell .day-num { font-size: 18px; font-weight: 500; color: var(--text-primary); margin-top: 2px; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; border-radius: 50%; }\r
  .header-cell.today .day-num { background: #ef4444; color: white; }\r
  .time-cell { height: var(--row-hour-height); border-right: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle); display: flex; align-items: flex-start; justify-content: center; font-size: 11px; color: var(--text-secondary); }\r
  .time-label { transform: translateY(-50%); background: white; padding: 0 4px; }\r
  .grid-cell { height: var(--row-hour-height); border-right: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle); }\r
  .events-layer { position: absolute; top: 0; left: 0; right: 0; bottom: 0; pointer-events: none; }\r
  \r
  .event-card {\r
    position: absolute; border-radius: 8px; cursor: grab; pointer-events: auto;\r
    box-shadow: 0 1px 3px rgba(0,0,0,0.05); transition: box-shadow 0.2s, opacity 0.2s;\r
    overflow: hidden;\r
  }\r
  .event-content { padding: 8px 10px; display: flex; flex-direction: column; width: 100%; height: 100%; }\r
  .event-time { font-size: 11px; font-weight: 600; margin-bottom: 4px; opacity: 0.8; }\r
  .event-title { font-size: 12px; font-weight: 500; line-height: 1.3; }\r
\r
  .drag-placeholder {\r
    position: absolute; border-radius: 8px; border: 2px dashed #94a3b8; background: rgba(241, 245, 249, 0.5);\r
    pointer-events: none; z-index: 5; display: none;\r
  }\r
\r
  .drag-ghost {\r
    position: fixed; top: 0; left: 0; pointer-events: none; z-index: 9999; \r
    border-radius: 8px; overflow: hidden;\r
    transform-origin: center center;\r
    will-change: transform, background, backdrop-filter;\r
    transition: background 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), \r
                backdrop-filter 0.6s cubic-bezier(0.2, 0.8, 0.2, 1),\r
                box-shadow 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);\r
    opacity: 0;\r
  }\r
\r
  .drag-ghost.is-morphing {\r
    backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);\r
    box-shadow: 0 30px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.4) inset;\r
  }\r
\r
  .ghost-layer-original, .ghost-layer-new {\r
    position: absolute; top: 0; left: 0; right: 0; bottom: 0;\r
    will-change: opacity, filter, transform;\r
  }\r
  \r
  .ghost-layer-original {\r
    opacity: 1; filter: blur(0px); transform: scale(1);\r
    transition: opacity 0.5s ease, filter 0.6s ease, transform 0.6s ease;\r
  }\r
  .drag-ghost.is-morphing .ghost-layer-original {\r
    opacity: 0; filter: blur(12px); transform: scale(0.9);\r
  }\r
\r
  .ghost-layer-new {\r
    display: flex; align-items: center; justify-content: center;\r
    font-size: 15px; font-weight: 600; \r
    opacity: 0; filter: blur(10px); transform: scale(1.05);\r
    transition: opacity 0.5s ease 0.1s, filter 0.5s ease 0.1s, transform 0.5s ease 0.1s;\r
  }\r
  .drag-ghost.is-morphing .ghost-layer-new {\r
    opacity: 1; filter: blur(0px); transform: scale(1);\r
  }\r
\r
  .avatars-mock { margin-top: auto; display: flex; gap: -4px; opacity: 0.9;}\r
  .avatar-circle { width: 18px; height: 18px; border-radius: 50%; background: #3b82f6; display: flex; align-items: center; justify-content: center; border: 1px solid rgba(0,0,0,0.1); margin-left:-4px;}\r
  .avatar-circle:first-child { margin-left: 0; background: #fff;}\r
  .avatar-circle svg { width: 10px; height: 10px; fill: white;}\r
`,width:1040,height:720,responsive:!1},l),{document:s,window:m,requestAnimationFrame:c,cancelAnimationFrame:f,setTimeout:h,clearTimeout:w,setInterval:B,clearInterval:te,ResizeObserver:E,IntersectionObserver:R,matchMedia:j}=d,H=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],K={pink:{bg:"#fce7f3",ghostBg:"rgba(252, 231, 243, 0.7)",text:"#9f1239"},green:{bg:"#dcfce7",ghostBg:"rgba(220, 252, 231, 0.7)",text:"#166534"},yellow:{bg:"#fef08a",ghostBg:"rgba(254, 240, 138, 0.7)",text:"#854d0e"},purple:{bg:"#f3e8ff",ghostBg:"rgba(243, 232, 255, 0.7)",text:"#6b21a8"},blue:{bg:"#dbeafe",ghostBg:"rgba(219, 234, 254, 0.7)",text:"#1e3a8a"},gray:{bg:"#f3f4f6",ghostBg:"rgba(243, 244, 246, 0.7)",text:"#374151"}},D=[{id:1,day:1,hour:9,duration:1.5,theme:"pink",title:"Review Recent Work And Discuss Improvements."},{id:2,day:1,hour:12,duration:1.5,theme:"blue",title:"Quick Sync On Progress, Blockers, And Priorities."},{id:3,day:2,hour:10,duration:1.5,theme:"green",title:"Pack Bags And Leave For The Mountains."},{id:4,day:3,hour:8,duration:1,theme:"gray",title:"Pick Up Vegetables, Milk, Coffee..."},{id:5,day:3,hour:9,duration:1.5,theme:"yellow",title:"30-Minute Jog Around The Neighborhood."},{id:6,day:4,hour:11,duration:1.5,theme:"purple",title:"Final Launch Checklist, Announcements, And Deployment."}],I=s.getElementById("grid");I.innerHTML+='<div class="header-cell" style="border:none;"></div>',H.forEach((n,o)=>I.innerHTML+=`<div class="header-cell ${o===1?"today":""}"><div>${n}</div><div class="day-num">${o+9}</div></div>`);for(let n=8;n<=14;n++){I.innerHTML+=`<div class="time-cell"><span class="time-label">${n>12?n-12+" PM":n===12?"12 PM":n+" AM"}</span></div>`;for(let o=0;o<7;o++)I.innerHTML+='<div class="grid-cell"></div>'}let V=s.getElementById("events-layer");function C(){V.innerHTML="",D.forEach(n=>{let o=s.createElement("div");o.className="event-card",o.id=`event-${n.id}`,o.style.left=`calc(var(--col-time-width) + ${n.day} * ((100% - var(--col-time-width)) / 7) + 4px)`,o.style.width="calc(((100% - var(--col-time-width)) / 7) - 8px)",o.style.top=`calc(var(--row-header-height) + ${n.hour-8} * 90px + 4px)`,o.style.height=`calc(${n.duration} * 90px - 8px)`;let b=K[n.theme];o.style.background=b.bg,o.style.color=b.text,(k||L)&&y&&n.id===y.id&&(o.style.opacity="0",o.style.pointerEvents="none"),o.innerHTML=`
        <div class="event-content">
          <div class="event-time">${n.hour>12?n.hour-12:n.hour}:00 ${n.hour>=12?"PM":"AM"} - Once</div>
          <div class="event-title">${n.title}</div>
          <div class="avatars-mock">
            <div class="avatar-circle"></div><div class="avatar-circle"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/></svg></div>
          </div>
        </div>
      `,o.addEventListener("mousedown",v=>ge(v,n,o,b)),V.appendChild(o)})}let k=!1,L=!1,y=null,M=null,U=null,a=s.getElementById("ghost"),N=s.getElementById("ghost-original"),P=s.getElementById("ghost-new"),O=s.getElementById("placeholder"),Y=0,A=0,g=0,x=0,W=0,G=0,J=0,_=0,T=0,z=0,X=0,e=0,t=0,r=1,i=1,p=0,u=0,Q=-1,re=-1;function ge(n,o,b,v){if(n.button!==0||k)return;L&&(L=!1,a.style.opacity="0",O.style.display="none",C()),k=!0,y=o,M=b,U=v,s.body.classList.add("is-dragging"),M.style.opacity="0",Y=g=d.point(n).x,A=x=d.point(n).y,J=g,_=x,T=z=X=e=t=0,r=i=1;let $=d.rect(M);p=d.point(n).x-$.left,u=d.point(n).y-$.top,O.style.left=M.style.left,O.style.top=M.style.top,O.style.width=M.style.width,O.style.height=M.style.height,O.style.display="block",a.style.width=`${$.width}px`,a.style.height=`${$.height}px`,a.style.transition="none",N.style.transition="none",P.style.transition="none",a.classList.remove("is-morphing"),a.style.background=v.bg,N.innerHTML=M.innerHTML,P.style.color=v.text,a.style.opacity="1",a.offsetWidth,a.style.transition="",N.style.transition="",P.style.transition="",c(()=>{a.classList.add("is-morphing"),a.style.background=v.ghostBg}),ae(Y,A),m.addEventListener("mousemove",se),m.addEventListener("mouseup",le)}function se(n){Y=d.point(n).x,A=d.point(n).y,ae(Y,A)}function ae(n,o){let b=s.getElementById("calendar-body"),v=d.rect(b),$=n-v.left+b.scrollLeft-65,oe=o-v.top+b.scrollTop-60,q=Math.floor($/((v.width-65)/7)),F=Math.floor(oe/90)+8;q=Math.max(0,Math.min(6,q)),F=Math.max(8,Math.min(14,F)),(q!==Q||F!==re)&&(Q=q,re=F,P.innerText=`${H[q]} ${F>12?F-12+":00 PM":F+":00 AM"}`)}function le(){k=!1,s.body.classList.remove("is-dragging"),m.removeEventListener("mousemove",se),m.removeEventListener("mouseup",le),L=!0,y&&(y.day=Q,y.hour=re),C(),a.classList.remove("is-morphing"),a.style.background=U.bg}function ne(){if(k||L){let n=0,o=0,b=0;if(k){let v=g,$=x;g+=(Y-g)*.45,x+=(A-x)*.45,T=g-v,z=x-$,n=T*.8,o=-z*.8,b=T*.08,i=1.02,n=Math.max(-25,Math.min(25,n)),o=Math.max(-25,Math.min(25,o)),b=Math.max(-8,Math.min(8,b))}else if(L){let v=s.getElementById(`event-${y.id}`);if(v){let de=d.rect(v);W=de.left+p,G=de.top+u}let $=(W-g)*.35,oe=(G-x)*.35;T=(T+$)*.58,z=(z+oe)*.58,g+=T,x+=z,n=0,o=0,b=0,i=1;let q=Math.abs(W-g)+Math.abs(G-x),F=Math.abs(T)+Math.abs(z);if(q<.5&&F<.5)return L=!1,a.style.opacity="0",O.style.display="none",C(),c(ne)}X+=(o-X)*.2,e+=(n-e)*.2,t+=(b-t)*.2,r+=(i-r)*.2,a.style.transform=`
        translate(${g}px, ${x}px)
        translate(-${p}px, -${u}px)
        perspective(1200px)
        rotateX(${X}deg)
        rotateY(${e}deg)
        rotateZ(${t}deg)
        scale(${r})
      `}c(ne)}return C(),ne(),d.ready(),d.controller}var ue=ie(ce(),1);function Ee({options:S,className:l}){let d=(0,Z.useRef)(null),s=(0,Z.useRef)(null);return(0,Z.useEffect)(()=>{let m=pe(d.current,S);return s.current=m,()=>{m.destroy(),s.current=null}},[]),(0,Z.useEffect)(()=>{s.current?.update(S??{})},[S]),(0,ue.jsx)("div",{ref:d,className:l,"data-motion-component":"velocity-drag"})}export{Ee as VelocityFocusDrag};
