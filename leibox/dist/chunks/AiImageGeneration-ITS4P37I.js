"use client";import{a as ee,b as Y}from"./chunk-Y47UWM6P.js";import{c as Z}from"./chunk-D4VQSCNX.js";var z=Z(ee(),1);var N=new Map;function U(w,i,M={}){let m={...M},f=!1,a=1,c=w.ownerDocument,s=c.defaultView,u=c.createElement("div");u.dataset.motionSurface="",u.style.cssText="display:block;position:relative;width:100%;min-width:0;overflow:hidden;isolation:isolate;",w.appendChild(u);let O=u.attachShadow({mode:"open"}),P=c.createElement("style");P.textContent=":host{display:block}[hidden]{display:none!important}*{box-sizing:border-box}.motion-frame{position:relative;transform-origin:top left;overflow:hidden}.motion-body{position:relative;width:100%;min-height:100%;margin:0}.motion-body>.leibox-otp.otp-stage{height:var(--motion-height)}.motion-body>.leibox-share.share-stage{min-height:var(--motion-height)}:host([data-reduced-motion=true]) *{animation-duration:0s!important;animation-iteration-count:1!important;transition-duration:0s!important}"+i.css.replace(/(^|[,\s}>+~])(?:html|body)(?=[\s,{.#:[>])/g,"$1.motion-body").replace(/:root\b/g,".motion-body").replace(/100(?:s|d|l)?vh/g,"var(--motion-height)").replace(/position\s*:\s*fixed/g,"position:absolute");let p=c.createElement("div");p.className="motion-frame";let L=c.createElement("div");L.className="motion-body",L.innerHTML=i.markup,p.appendChild(L),O.append(P,p);let T=new Set,$=new Set,S=!1,I=new Set,A=new Set,q=new Set,C=[];for(let e of i.css.matchAll(/@font-face\s*\{([^}]+)\}/g)){let t=e[1].match(/font-family:\s*["']?([^;"']+)/)?.[1]?.trim(),n=e[1].match(/src:\s*(url\([^)]*\))/)?.[1];if(!t||!n)continue;let r=`${t}:${n}`,l=N.get(r);if(!l){let d=new FontFace(t,n,{weight:"100 900"});c.fonts.add(d),d.load().catch(()=>{}),l={face:d,users:0},N.set(r,l)}l.users++,C.push(()=>{let d=N.get(r);d&&--d.users===0&&(c.fonts.delete(d.face),N.delete(r))})}let G=[],b=[],y=(e,t,n,r)=>{e.addEventListener(t,n,r),b.push({target:e,type:t,listener:n,options:r})},B=e=>{if(f)return 0;if(c.hidden||S&&g())return $.add(e),0;let t=s.requestAnimationFrame(n=>{T.delete(t),S=!0,f||e(n)});return T.add(t),t},H=e=>{s.cancelAnimationFrame(e),T.delete(e)},x=(e,t)=>{let n=s.setTimeout(()=>{I.delete(n),f||e()},t);return I.add(n),n},v=(e,t)=>{let n=s.setInterval(()=>{f||e()},t);return A.add(n),n},j=e=>{s.clearTimeout(e),I.delete(e)},o=e=>{s.clearInterval(e),A.delete(e)},h=e=>e==="body"||e==="html"?L:O.querySelector(e),E=new Proxy(c,{get(e,t){if(t==="body"||t==="documentElement")return L;if(t==="activeElement")return O.activeElement;if(t==="getElementById")return r=>O.getElementById(r);if(t==="querySelector")return h;if(t==="querySelectorAll")return r=>O.querySelectorAll(r);if(t==="addEventListener")return(r,l,d)=>{r==="DOMContentLoaded"?G.push(l):y(c,r,l,d)};if(t==="removeEventListener")return c.removeEventListener.bind(c);let n=Reflect.get(e,t,e);return typeof n=="function"?n.bind(e):n}}),g=()=>m.reducedMotion??s.matchMedia("(prefers-reduced-motion: reduce)").matches,F=()=>{if(!c.hidden&&!g()){let e=[...$];$.clear(),e.forEach(B)}};y(c,"visibilitychange",F);let R=e=>{let t=s.matchMedia(e);return new Proxy(t,{get(n,r){if(r==="matches"&&e.includes("prefers-reduced-motion"))return g();if(r==="addEventListener")return(d,_)=>y(t,d,_);let l=Reflect.get(n,r,n);return typeof l=="function"?l.bind(n):l}})},D=new Proxy(s,{get(e,t){if(t==="document")return E;if(t==="innerWidth")return p.offsetWidth;if(t==="innerHeight")return i.height;if(t==="requestAnimationFrame")return B;if(t==="cancelAnimationFrame")return H;if(t==="setTimeout")return x;if(t==="clearTimeout")return j;if(t==="setInterval")return v;if(t==="clearInterval")return o;if(t==="matchMedia")return R;if(t==="addEventListener")return(r,l,d)=>y(s,r,l,d);let n=Reflect.get(e,t,e);return typeof n=="function"?n.bind(e):n}}),W=()=>{let e=u.clientWidth||i.width;a=i.responsive?1:Math.min(1,e/i.width);let t=m.height??i.height;u.style.setProperty("--motion-height",`${t}px`),p.style.width=`${i.responsive?e:Math.max(i.width,e)}px`,p.style.height=i.responsive?"auto":`${t}px`,p.style.minHeight=i.responsive?`${t}px`:"0",p.style.transform=`scale(${a})`,L.style.minHeight=`${t}px`,u.style.height=i.responsive?"auto":`${t*a}px`,u.dataset.reducedMotion=String(g())},k=new s.ResizeObserver(W);k.observe(u),W();let K=class extends s.ResizeObserver{constructor(e){super(e),q.add(this)}},Q=class extends s.IntersectionObserver{constructor(e,t){super(e,t),q.add(this)}},X={element:u,root:O,update(e){f||(m={...m,...e},W(),F())},destroy(){f||(f=!0,T.forEach(e=>s.cancelAnimationFrame(e)),I.forEach(e=>s.clearTimeout(e)),A.forEach(e=>s.clearInterval(e)),k.disconnect(),q.forEach(e=>e.disconnect()),b.forEach(({target:e,type:t,listener:n,options:r})=>e.removeEventListener(t,n,r)),C.reverse().forEach(e=>e()),O.querySelectorAll("dialog[open]").forEach(e=>e.close()),u.remove(),T.clear(),$.clear(),I.clear(),A.clear())}};return{...X,controller:X,body:L,frame:p,document:E,window:D,on:y,reduced:g,requestAnimationFrame:B,cancelAnimationFrame:H,setTimeout:x,clearTimeout:j,setInterval:v,clearInterval:o,ResizeObserver:K,IntersectionObserver:Q,matchMedia:R,addCleanup(e){C.push(e)},ready(){G.splice(0).forEach(e=>{let t=new Event("DOMContentLoaded");typeof e=="function"?e.call(E,t):e.handleEvent(t)})},point(e){let t=p.getBoundingClientRect();return{x:(e.clientX-t.x)/a,y:(e.clientY-t.y)/a}},rect(e){let t=e.getBoundingClientRect(),n=p.getBoundingClientRect();return{x:(t.x-n.x)/a,y:(t.y-n.y)/a,left:(t.left-n.left)/a,top:(t.top-n.top)/a,right:(t.right-n.left)/a,bottom:(t.bottom-n.top)/a,width:t.width/a,height:t.height/a}}}}function V(w,i={}){let M=U(w,{markup:`\r
    <div class="container">\r
        <div class="title">AI is designing the poster</div>\r
        <div class="card" id="interactive-card">\r
            <div class="grid" id="dot-grid"></div>\r
        </div>\r
    </div>\r
\r
    \r
`,css:`\r
        :root {\r
            --bg-primary: #ffffff;\r
            --text-secondary: #a1a1aa;\r
            --surface-01: #f4f4f5;\r
            \r
            --dot-base: #e4e4e7; \r
            --dot-active-rgb: 152, 152, 152; \r
            --dot-base-rgb: 228, 228, 231;\r
        }\r
\r
        body {\r
            margin: 0;\r
            padding: 0;\r
            min-height: 100vh;\r
            display: flex;\r
            align-items: center;\r
            justify-content: center;\r
            background-color: var(--bg-primary);\r
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;\r
            -webkit-font-smoothing: antialiased;\r
            -moz-osx-font-smoothing: grayscale;\r
        }\r
\r
        .container {\r
            display: flex;\r
            flex-direction: column;\r
            gap: 20px;\r
        }\r
\r
        .title {\r
            color: var(--text-secondary);\r
            font-size: 15px;\r
            font-weight: 400;\r
            padding-left: 4px;\r
            letter-spacing: 0.3px;\r
            display: flex;\r
            align-items: center;\r
            gap: 8px;\r
        }\r
\r
        .title::after {\r
            content: '';\r
            display: inline-block;\r
            width: 4px;\r
            height: 4px;\r
            background-color: var(--text-secondary);\r
            border-radius: 50%;\r
            animation: pulse 1.5s infinite opacity;\r
        }\r
\r
        @keyframes pulse {\r
            0%, 100% { opacity: 0.3; }\r
            50% { opacity: 1; }\r
        }\r
\r
        .card {\r
            width: 420px;\r
            height: 420px;\r
            background-color: var(--surface-01);\r
            border-radius: 24px;\r
            position: relative;\r
            display: flex;\r
            align-items: center;\r
            justify-content: center;\r
            overflow: hidden;\r
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.01), 0 2px 4px -1px rgba(0, 0, 0, 0.01);\r
        }\r
\r
        .grid {\r
            display: grid;\r
            grid-template-columns: repeat(20, 18px);\r
            grid-template-rows: repeat(20, 18px);\r
            place-items: center; \r
        }\r
\r
        .dot {\r
            width: 12px;\r
            height: 12px;\r
            background-color: var(--dot-base);\r
            border-radius: 50%;\r
            will-change: transform, background-color;\r
            backface-visibility: hidden;\r
            transform: translateZ(0) scale(0.333);\r
        }\r
    `,width:520,height:560,responsive:!1},i),{document:m,window:f,requestAnimationFrame:a,cancelAnimationFrame:c,setTimeout:s,clearTimeout:u,setInterval:O,clearInterval:P,ResizeObserver:p,IntersectionObserver:L,matchMedia:T}=M;return m.addEventListener("DOMContentLoaded",()=>{let $=m.getElementById("dot-grid"),S=20,I=20,A=[],q=110,C=.333,G=.65,b=[228,228,231],y=[152,152,152];for(let x=0;x<I*S;x++){let v=m.createElement("div");v.className="dot",$.appendChild(v),A.push({el:v,x:(x%S-S/2)*18,y:(Math.floor(x/S)-I/2)*18})}let B=[{rx:90,ry:70,sx:.7,sy:1.1,px:0,py:0,pulseSpeed:0},{rx:70,ry:95,sx:-1.2,sy:.8,px:2,py:1.5,pulseSpeed:.35}],H=x=>{let v=x*.0012,j=B.map(o=>{let h=o.pulseSpeed>0?(Math.sin(v*o.pulseSpeed)+1)/2:1;return{x:Math.sin(v*o.sx+o.px)*o.rx,y:Math.cos(v*o.sy+o.py)*o.ry,weight:h}});A.forEach(o=>{let h=0;if(j.forEach(E=>{let g=E.x-o.x,F=E.y-o.y,R=Math.sqrt(g*g+F*F);if(R<q){let D=1-R/q;D=Math.pow(D,1.4)*E.weight,h+=D}}),h=Math.min(1,h),h>.01){let E=C+(G-C)*h,g=Math.round(b[0]+(y[0]-b[0])*h),F=Math.round(b[1]+(y[1]-b[1])*h),R=Math.round(b[2]+(y[2]-b[2])*h);o.el.style.transform=`translateZ(0) scale(${E})`,o.el.style.backgroundColor=`rgb(${g}, ${F}, ${R})`}else o.el.style.transform=`translateZ(0) scale(${C})`,o.el.style.backgroundColor="var(--dot-base)"}),a(H)};a(H)}),M.ready(),M.controller}var J=Z(Y(),1);function ae({options:w,className:i}){let M=(0,z.useRef)(null),m=(0,z.useRef)(null);return(0,z.useEffect)(()=>{let f=V(M.current,w);return m.current=f,()=>{f.destroy(),m.current=null}},[]),(0,z.useEffect)(()=>{m.current?.update(w??{})},[w]),(0,J.jsx)("div",{ref:M,className:i,"data-motion-component":"ai-generating"})}export{ae as AiImageGeneration};
