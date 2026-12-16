"use client";import{A as $t,B as Zt,C as W,F as Ie,M as jt,N as at,P as Kt,c as It,d as Et,e as wt,f as Mt,i as Tt,k as Ut,l as Gt,m as Yt,n as Rt,o as Y,p as Wt,q as Xt,r as qt,v as F,w as $,x as _t,z as St}from"./chunk-QOBLORMO.js";import{a as xr,b as Nt}from"./chunk-Y47UWM6P.js";import{c as yt}from"./chunk-D4VQSCNX.js";var Se=yt(xr(),1);var nt=new Map;function Qt(V,E,ue={}){let A={...ue},M=!1,v=1,d=V.ownerDocument,w=d.defaultView,f=d.createElement("div");f.dataset.motionSurface="",f.style.cssText="display:block;position:relative;width:100%;min-width:0;overflow:hidden;isolation:isolate;",V.appendChild(f);let X=f.attachShadow({mode:"open"}),O=d.createElement("style");O.textContent=":host{display:block}[hidden]{display:none!important}*{box-sizing:border-box}.motion-frame{position:relative;transform-origin:top left;overflow:hidden}.motion-body{position:relative;width:100%;min-height:100%;margin:0}.motion-body>.leibox-otp.otp-stage{height:var(--motion-height)}.motion-body>.leibox-share.share-stage{min-height:var(--motion-height)}:host([data-reduced-motion=true]) *{animation-duration:0s!important;animation-iteration-count:1!important;transition-duration:0s!important}"+E.css.replace(/(^|[,\s}>+~])(?:html|body)(?=[\s,{.#:[>])/g,"$1.motion-body").replace(/:root\b/g,".motion-body").replace(/100(?:s|d|l)?vh/g,"var(--motion-height)").replace(/position\s*:\s*fixed/g,"position:absolute");let P=d.createElement("div");P.className="motion-frame";let B=d.createElement("div");B.className="motion-body",B.innerHTML=E.markup,P.appendChild(B),X.append(O,P);let oe=new Set,pe=new Set,N=!1,m=new Set,y=new Set,H=new Set,ae=[];for(let o of E.css.matchAll(/@font-face\s*\{([^}]+)\}/g)){let a=o[1].match(/font-family:\s*["']?([^;"']+)/)?.[1]?.trim(),s=o[1].match(/src:\s*(url\([^)]*\))/)?.[1];if(!a||!s)continue;let i=`${a}:${s}`,g=nt.get(i);if(!g){let x=new FontFace(a,s,{weight:"100 900"});d.fonts.add(x),x.load().catch(()=>{}),g={face:x,users:0},nt.set(i,g)}g.users++,ae.push(()=>{let x=nt.get(i);x&&--x.users===0&&(d.fonts.delete(x.face),nt.delete(i))})}let k=[],Be=[],ne=(o,a,s,i)=>{o.addEventListener(a,s,i),Be.push({target:o,type:a,listener:s,options:i})},Z=o=>{if(M)return 0;if(d.hidden||N&&K())return pe.add(o),0;let a=w.requestAnimationFrame(s=>{oe.delete(a),N=!0,M||o(s)});return oe.add(a),a},D=o=>{w.cancelAnimationFrame(o),oe.delete(o)},ke=(o,a)=>{let s=w.setTimeout(()=>{m.delete(s),M||o()},a);return m.add(s),s},T=(o,a)=>{let s=w.setInterval(()=>{M||o()},a);return y.add(s),s},ie=o=>{w.clearTimeout(o),m.delete(o)},b=o=>{w.clearInterval(o),y.delete(o)},se=o=>o==="body"||o==="html"?B:X.querySelector(o),j=new Proxy(d,{get(o,a){if(a==="body"||a==="documentElement")return B;if(a==="activeElement")return X.activeElement;if(a==="getElementById")return i=>X.getElementById(i);if(a==="querySelector")return se;if(a==="querySelectorAll")return i=>X.querySelectorAll(i);if(a==="addEventListener")return(i,g,x)=>{i==="DOMContentLoaded"?k.push(g):ne(d,i,g,x)};if(a==="removeEventListener")return d.removeEventListener.bind(d);let s=Reflect.get(o,a,o);return typeof s=="function"?s.bind(o):s}}),K=()=>A.reducedMotion??w.matchMedia("(prefers-reduced-motion: reduce)").matches,Pe=()=>{if(!d.hidden&&!K()){let o=[...pe];pe.clear(),o.forEach(Z)}};ne(d,"visibilitychange",Pe);let Le=o=>{let a=w.matchMedia(o);return new Proxy(a,{get(s,i){if(i==="matches"&&o.includes("prefers-reduced-motion"))return K();if(i==="addEventListener")return(x,Ue)=>ne(a,x,Ue);let g=Reflect.get(s,i,s);return typeof g=="function"?g.bind(s):g}})},me=new Proxy(w,{get(o,a){if(a==="document")return j;if(a==="innerWidth")return P.offsetWidth;if(a==="innerHeight")return E.height;if(a==="requestAnimationFrame")return Z;if(a==="cancelAnimationFrame")return D;if(a==="setTimeout")return ke;if(a==="clearTimeout")return ie;if(a==="setInterval")return T;if(a==="clearInterval")return b;if(a==="matchMedia")return Le;if(a==="addEventListener")return(i,g,x)=>ne(w,i,g,x);let s=Reflect.get(o,a,o);return typeof s=="function"?s.bind(o):s}}),fe=()=>{let o=f.clientWidth||E.width;v=E.responsive?1:Math.min(1,o/E.width);let a=A.height??E.height;f.style.setProperty("--motion-height",`${a}px`),P.style.width=`${E.responsive?o:Math.max(E.width,o)}px`,P.style.height=E.responsive?"auto":`${a}px`,P.style.minHeight=E.responsive?`${a}px`:"0",P.style.transform=`scale(${v})`,B.style.minHeight=`${a}px`,f.style.height=E.responsive?"auto":`${a*v}px`,f.dataset.reducedMotion=String(K())},ve=new w.ResizeObserver(fe);ve.observe(f),fe();let Q=class extends w.ResizeObserver{constructor(o){super(o),H.add(this)}},ze=class extends w.IntersectionObserver{constructor(o,a){super(o,a),H.add(this)}},he={element:f,root:X,update(o){M||(A={...A,...o},fe(),Pe())},destroy(){M||(M=!0,oe.forEach(o=>w.cancelAnimationFrame(o)),m.forEach(o=>w.clearTimeout(o)),y.forEach(o=>w.clearInterval(o)),ve.disconnect(),H.forEach(o=>o.disconnect()),Be.forEach(({target:o,type:a,listener:s,options:i})=>o.removeEventListener(a,s,i)),ae.reverse().forEach(o=>o()),X.querySelectorAll("dialog[open]").forEach(o=>o.close()),f.remove(),oe.clear(),pe.clear(),m.clear(),y.clear())}};return{...he,controller:he,body:B,frame:P,document:j,window:me,on:ne,reduced:K,requestAnimationFrame:Z,cancelAnimationFrame:D,setTimeout:ke,clearTimeout:ie,setInterval:T,clearInterval:b,ResizeObserver:Q,IntersectionObserver:ze,matchMedia:Le,addCleanup(o){ae.push(o)},ready(){k.splice(0).forEach(o=>{let a=new Event("DOMContentLoaded");typeof o=="function"?o.call(j,a):o.handleEvent(a)})},point(o){let a=P.getBoundingClientRect();return{x:(o.clientX-a.x)/v,y:(o.clientY-a.y)/v}},rect(o){let a=o.getBoundingClientRect(),s=P.getBoundingClientRect();return{x:(a.x-s.x)/v,y:(a.y-s.y)/v,left:(a.left-s.left)/v,top:(a.top-s.top)/v,right:(a.right-s.left)/v,bottom:(a.bottom-s.top)/v,width:a.width/v,height:a.height/v}}}}function yr(V,E,ue,A){let M=Qt(V,{markup:A,css:ue,width:640,height:640,responsive:!0},E),{element:v,document:d,window:w,on:f,ResizeObserver:X}=M,O=V.ownerDocument.defaultView,P=O.requestAnimationFrame.bind(O),B=O.cancelAnimationFrame.bind(O),{setTimeout:oe,clearTimeout:pe}=M,N=O.performance,m={...E},y=d.getElementById("modalCard"),H=d.getElementById("heroWrap"),ae=d.getElementById("hero-canvas"),k=d.getElementById("upgradeBtn"),Be=d.getElementById("upgradeShader"),ne=d.getElementById("upgradeLabel"),Z=d.getElementById("notNowBtn"),D=d.getElementById("replayBtn"),ke=O.matchMedia("(prefers-reduced-motion: reduce)"),T={get matches(){return m.reducedMotion??ke.matches}},ie=new Set,b=!1,se=!1,j=!0,K=!1,Pe=()=>{},Le=()=>{},me=()=>{},fe=()=>{};function ve(e,t){let n=oe(()=>{ie.delete(n),e()},t);ie.add(n)}function Q(){ie.forEach(pe),ie.clear()}function ze(e=!1){Q(),b=!0,D.hidden=!0,D.classList.remove("is-visible"),y.inert=!1,y.removeAttribute("aria-hidden"),y.classList.remove("is-dismissing"),y.classList.add("is-visible"),(m.autoFocus||e===!0)&&y.focus({preventScroll:!0}),v.dataset.open="true",e===!0&&m.onOpenChange?.(!0),me()}function he(e=!0){b&&(Q(),K=y.contains(d.activeElement),b=!1,v.dataset.open="false",e===!0&&m.onOpenChange?.(!1),y.inert=!0,y.setAttribute("aria-hidden","true"),y.classList.remove("is-visible"),y.classList.add("is-dismissing"),fe(),ve(()=>{D.hidden=!1,D.classList.add("is-visible"),K&&D.focus({preventScroll:!0})},T.matches?0:260))}f(Z,"click",()=>he(!0)),f(D,"click",()=>ze(!0)),f(y,"keydown",e=>{if(!b||(e.key==="Escape"&&(e.preventDefault(),he()),e.key!=="Tab"))return;let t=d.activeElement;e.shiftKey&&(t===k||t===y)?(e.preventDefault(),Z.focus()):!e.shiftKey&&t===Z&&(e.preventDefault(),k.focus())}),f(k,"click",()=>{m.onUpgrade?.(),k.dispatchEvent(new O.CustomEvent("pro-upgrade-request",{bubbles:!0,composed:!0}))});function o(){let e=m.locale==="zh";y.setAttribute("lang",e?"zh-CN":"en"),d.getElementById("modalTitle").textContent=m.title??(e?"\u4F7F\u7528 Pro \u7EE7\u7EED\u5199\u4F5C":"Keep writing with Pro"),d.getElementById("modalDescription").textContent=m.description??(e?"\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002\u4F60\u7684 40 \u6B21\u5199\u4F5C\u8BB0\u5F55\u4ECD\u53EF\u968F\u65F6\u9605\u8BFB\u4E0E\u5BFC\u51FA\u3002":`Your free trial is over. Your 40 sessions
stay yours to read and export anytime.`),ne.textContent=m.primaryLabel??(e?"\u5347\u7EA7\u5230 Pro":"Upgrade to Pro"),Z.textContent=m.secondaryLabel??(e?"\u6682\u65F6\u4E0D\u7528":"Not now"),D.textContent=e?"\u91CD\u65B0\u64AD\u653E\u5F39\u7A97":"Replay modal",M.body.style.setProperty("--gbu-background",m.background??"#f1f1f1")}function a(){v.dataset.ready!=="true"&&(v.dataset.ready="true",v.dispatchEvent(new O.CustomEvent("leibox-motion-ready")))}o();let s={element:v,root:M.root,update(e={}){se||(m={...m,...e},M.controller.update(e),o(),"open"in e&&!!e.open!==b&&(e.open?ze(!1):he(!1)),Pe(e))},getState:()=>({open:b,paused:!!m.paused,ready:v.dataset.ready==="true",time:Number(v.dataset.time??0),renderer:v.dataset.renderer??"fallback"}),destroy(){se||(se=!0,Q(),Le(),M.controller.destroy())}};ve(()=>{m.open!==!1?ze(!1):(D.hidden=!1,D.classList.add("is-visible"),a())},100);let i;try{i=new Zt({canvas:ae,antialias:!0,alpha:!0,powerPreference:"default"})}catch{return H.classList.add("is-fallback"),v.dataset.renderer="fallback",a(),s}v.dataset.renderer="webgl",i.setPixelRatio(Math.min(w.devicePixelRatio||1,2)),i.autoClear=!1,i.outputEncoding=Yt;let g=H.clientWidth||440,x=H.clientHeight||248;i.setSize(g,x,!1);function Ue(){return Rt.radToDeg(2*Math.atan(Math.tan(Rt.degToRad(31)/2)*(440/248)/(g/x)))}let le=new _t(Ue(),g/x,.1,50);le.position.set(0,0,8.6),le.lookAt(0,0,0);let it=new W,st=new W,lt=new W,Ge=new W,ct=new W,J=new Kt(-1,1,1,-1,0,1),Ye=new St(2,2),tr={minFilter:Tt,magFilter:Tt,format:Gt,type:Ut,depthBuffer:!0,stencilBuffer:!1};function S(e){let t=Math.min(w.devicePixelRatio||1,2),n=Math.max(2,Math.floor(g*t*e)),l=Math.max(2,Math.floor(x*t*e));return new Wt(n,l,tr)}let Fe=S(.55),We=S(.55),He=S(.65),Xe=S(.65),De=S(.9),qe=S(.9),Ce=S(.38),_e=S(.38),dt=new $({depthTest:!1,depthWrite:!1,uniforms:{uHoverMix:{value:0},uTime:{value:0}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }
        `,fragmentShader:`
          varying vec2 vUv;
          uniform float uHoverMix;
          uniform float uTime;

          void main() {
            vec3 topLeft  = vec3(0.58, 0.79, 1.00);
            vec3 topMid   = vec3(0.81, 0.91, 1.00);
            vec3 topRight = vec3(0.66, 0.83, 1.00);
            vec3 midLeft  = vec3(0.75, 0.89, 1.00);
            vec3 midRight = vec3(0.87, 0.86, 1.00);

            vec3 topColor = mix(topLeft, topMid, smoothstep(0.0, 0.50, vUv.x));
            topColor = mix(topColor, topRight, smoothstep(0.50, 1.0, vUv.x));
            vec3 midColor = mix(midLeft, midRight, smoothstep(0.15, 0.95, vUv.x));

            float centerGlow = exp(-pow((vUv.x - 0.5) * 2.1, 2.0) - pow((vUv.y - 0.55) * 2.4, 2.0));
            midColor = mix(midColor, vec3(0.93, 0.87, 0.99), uHoverMix * 0.24 * centerGlow);

            vec3 col = mix(midColor, topColor, smoothstep(0.36, 1.0, vUv.y));
            float whiteFade = smoothstep(0.06, 0.42, vUv.y);
            col = mix(vec3(1.0), col, whiteFade);

            float cloud1 = exp(-pow((vUv.x - 0.46) * 2.5, 2.0) - pow((vUv.y - 0.57) * 2.9, 2.0));
            col = mix(col, vec3(0.975, 0.988, 1.0), cloud1 * 0.30);

            gl_FragColor = vec4(col, 1.0);
          }
        `}),ut=new W;ut.add(new F(Ye,dt));let rr=new $({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }
        `,fragmentShader:`
          varying vec2 vUv;
          void main() {
            float a = 1.0 - smoothstep(0.0, 0.16, vUv.y);
            gl_FragColor = vec4(1.0, 1.0, 1.0, a * a);
          }
        `}),pt=new W;pt.add(new F(Ye,rr));let be=new $({transparent:!1,depthTest:!1,depthWrite:!1,uniforms:{tDiffuse:{value:null},uResolution:{value:new Y(1,1)},uDirection:{value:new Y(1,0)}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }
        `,fragmentShader:`
          uniform sampler2D tDiffuse;
          uniform vec2 uResolution;
          uniform vec2 uDirection;
          varying vec2 vUv;

          void main() {
            vec2 off1 = (vec2(1.3846153846) * uDirection) / uResolution;
            vec2 off2 = (vec2(3.2307692308) * uDirection) / uResolution;
            vec4 sum = texture2D(tDiffuse, vUv) * 0.2270270270;
            sum += texture2D(tDiffuse, vUv + off1) * 0.3162162162;
            sum += texture2D(tDiffuse, vUv - off1) * 0.3162162162;
            sum += texture2D(tDiffuse, vUv + off2) * 0.0702702703;
            sum += texture2D(tDiffuse, vUv - off2) * 0.0702702703;
            gl_FragColor = sum;
          }
        `}),$e=new W;$e.add(new F(Ye,be));let q=new $({transparent:!0,depthTest:!1,depthWrite:!1,blending:It,blendEquation:Et,blendSrc:wt,blendDst:Mt,blendEquationAlpha:Et,blendSrcAlpha:wt,blendDstAlpha:Mt,uniforms:{tDiffuse:{value:null},uOpacity:{value:1}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }
        `,fragmentShader:`
          uniform sampler2D tDiffuse;
          uniform float uOpacity;
          varying vec2 vUv;
          void main() {
            vec4 c = texture2D(tDiffuse, vUv);
            gl_FragColor = c * uOpacity;
          }
        `}),ge=new W;ge.add(new F(Ye,q));function Bt(e,t,n,l){let u=Math.abs(e)-(n-l),h=Math.abs(t)-(n-l),p=Math.hypot(Math.max(u,0),Math.max(h,0)),r=Math.min(Math.max(u,h),0);return p+r-l}function or(e,t,n){let l=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-l*l*n*.25}function ar(e,t,n,l,u){let h=Bt(e,t,n,l),p=Math.SQRT1_2,r=(e-t)*p,c=(e+t)*p,L=Bt(r,c,n,l);return or(h,L,u)}function mt(e,t){let n=[],l=.72*t,u=.178*t,h=.128*t;for(let p=0;p<e;p++){let r=p/e*Math.PI*2,c=Math.cos(r),L=Math.sin(r),z=.15*t,te=1.45*t;for(let re=0;re<20;re++){let G=.5*(z+te);ar(G*c,G*L,l,u,h)<0?z=G:te=G}let Te=.5*(z+te);n.push(new Y(Te*c,Te*L))}return n}function nr(){let e=mt(128,1),t=new at(e),n=new Ie(t,{depth:.25,bevelEnabled:!0,bevelThickness:.115,bevelSize:.088,bevelOffset:0,bevelSegments:8,curveSegments:1});return n.translate(0,0,-.125),n.computeVertexNormals(),n}function ir(){let e=mt(128,.942),t=mt(128,.92).reverse(),n=new at(e),l=new jt(t);n.holes.push(l);let u=new Ie(n,{depth:.008,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelSegments:4,curveSegments:1});return u.translate(0,0,-.004),u.computeVertexNormals(),u}function kt(e){let t=new Y(-.245,.022),n=new Y(-.065,-.158),l=new Y(.245,.152),u=n.clone().sub(t).normalize(),h=new Y(-u.y,u.x),p=l.clone().sub(n).normalize(),r=new Y(-p.y,p.x),c=[],L=(Ne,Re)=>{(c.length===0||Math.hypot(Ne-c[c.length-1].x,Re-c[c.length-1].y)>.002)&&c.push(new Y(Ne,Re))},z=(Ne,Re,gr,Ot)=>{let gt=gr;for(;gt<=Re;)gt+=Math.PI*2;for(let xt=0;xt<=Ot;xt++){let At=Re+(gt-Re)*(xt/Ot);L(Ne.x+Math.cos(At)*e,Ne.y+Math.sin(At)*e)}},te=Math.atan2(h.y,h.x);z(t,te,te+Math.PI,14);let Te=Math.atan2(-h.y,-h.x),re=Math.atan2(-r.y,-r.x);z(n,Te,re,12),z(l,re,re+Math.PI,14);let G=t.clone().addScaledVector(h,e),tt=n.clone().addScaledVector(r,e),hr=u.x*p.y-u.y*p.x,br=((tt.x-G.x)*p.y-(tt.y-G.y)*p.x)/hr,rt=G.clone().addScaledVector(u,br),ot=.014;return L(rt.x+p.x*ot,rt.y+p.y*ot),L(rt.x-u.x*ot,rt.y-u.y*ot),c.length>2&&Math.hypot(c[c.length-1].x-c[0].x,c[c.length-1].y-c[0].y)<.002&&c.pop(),new at(c)}function sr(){let e=kt(.056),t=new Ie(e,{depth:.036,bevelEnabled:!0,bevelThickness:.018,bevelSize:.014,bevelSegments:4,curveSegments:1});return t.translate(0,0,-.018),t.computeVertexNormals(),t}function lr(){let e=kt(.083),t=new Ie(e,{depth:.008,bevelEnabled:!0,bevelThickness:.01,bevelSize:.008,bevelSegments:4,curveSegments:1});return t.translate(0,0,-.004),t.computeVertexNormals(),t}let cr=nr(),Pt=ir(),Lt=sr(),zt=lr(),ft=`
        varying vec3 vWorldNormal;
        varying vec3 vLocalNormal;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;

        void main() {
          vLocalNormal = normalize(normal);
          vLocalPos = position;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          vWorldNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPos;
        }
      `,dr=`
        varying vec3 vWorldNormal;
        varying vec3 vLocalNormal;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;

        uniform float uPinkMix;
        uniform float uWarmAccent;
        uniform float uPhase;
        uniform float uOpacity;

        // Procedural Studio HDRI Environment Sampler (softbox + cool sky + rose bounce)
        vec3 sampleStudioEnv(vec3 dir) {
          vec3 d = normalize(dir);
          // Base studio cyclorama: cool sky-blue left/top -> lavender/rose right/bottom
          vec3 skyTop    = vec3(0.76, 0.90, 1.00);
          vec3 leftWall  = vec3(0.45, 0.74, 1.00);
          vec3 rightWall = vec3(0.98, 0.72, 0.89);
          vec3 floorCol  = vec3(0.94, 0.95, 1.00);

          vec3 env = mix(leftWall, rightWall, smoothstep(-0.75, 0.75, d.x));
          env = mix(floorCol, env, smoothstep(-0.65, 0.25, d.y));
          env = mix(env, skyTop, smoothstep(0.15, 0.85, d.y));

          // Crisp overhead key softbox strip
          float softbox1 = smoothstep(0.62, 0.93, dot(d, normalize(vec3(-0.35, 0.78, 0.52))));
          // Secondary right-side rose-white rim strip
          float softbox2 = smoothstep(0.72, 0.96, dot(d, normalize(vec3(0.75, -0.35, 0.56))));
          // Deep refractive cobalt studio negative fill for glass contrast
          float negFill  = smoothstep(0.55, 0.92, dot(d, normalize(vec3(-0.82, -0.25, 0.45))));

          env += vec3(1.0, 1.0, 1.0) * softbox1 * 0.65;
          env += vec3(1.0, 0.85, 0.96) * softbox2 * 0.45;
          env = mix(env, vec3(0.18, 0.40, 0.86), negFill * 0.42);
          return env;
        }

        vec3 thinFilmColor(float t) {
          vec3 skyBlue  = vec3(0.47, 0.76, 1.00);
          vec3 iceCyan  = vec3(0.76, 0.92, 1.00);
          vec3 pearl    = vec3(0.96, 0.96, 1.00);
          vec3 rosePink = vec3(1.00, 0.67, 0.84);
          vec3 lavender = vec3(0.77, 0.64, 0.99);
          vec3 peach    = vec3(1.00, 0.77, 0.73);

          float p = fract(t);
          vec3 c = mix(skyBlue, iceCyan, smoothstep(0.0, 0.22, p));
          c = mix(c, pearl, smoothstep(0.18, 0.42, p));
          c = mix(c, rosePink, smoothstep(0.38, 0.68, p));
          c = mix(c, lavender, smoothstep(0.66, 0.88, p));
          c = mix(c, skyBlue, smoothstep(0.84, 1.0, p));

          c = mix(c, mix(lavender, peach, smoothstep(0.22, 0.82, p)), uWarmAccent * 0.58);
          return c;
        }

        void main() {
          vec3 N = normalize(vWorldNormal);
          vec3 V = normalize(vViewPos);
          float NdotV = clamp(dot(N, V), 0.0, 1.0);
          float fresnel = pow(1.0 - NdotV, 2.35);

          float zAbs = abs(vLocalNormal.z);
          float bevelFactor = 1.0 - smoothstep(0.42, 0.97, zAbs);
          float sideFactor = 1.0 - smoothstep(0.04, 0.28, zAbs);

          // View-dependent blue/rose reflection keeps the face legible without clipping to white.
          float diagGrad = clamp(0.48 + vLocalPos.x * 0.42 - vLocalPos.y * 0.48, 0.0, 1.0);
          float roseMask = smoothstep(0.26, 0.87, diagGrad + uPinkMix * 0.24);
          vec3 baseFace = mix(vec3(0.24, 0.58, 0.88), vec3(1.0, 0.60, 0.78), roseMask);
          float pearl = exp(-pow((diagGrad - 0.50) * 4.5, 2.0));
          baseFace = mix(baseFace, vec3(0.78, 0.91, 1.0), pearl * 0.46);
          float roseWash = smoothstep(0.35, 0.95, uPinkMix);
          baseFace = mix(baseFace, mix(vec3(0.88, 0.48, 0.73), vec3(1.0, 0.76, 0.81), diagGrad), roseWash * 0.64);
          float softReflection = exp(-pow((vLocalPos.y - 0.36 - vLocalPos.x * 0.32 + V.y * 0.5) * 6.0, 2.0));
          baseFace = mix(baseFace, vec3(0.83, 0.95, 1.0), softReflection * 0.35);
          float glassBand = exp(-pow((diagGrad - 0.46 + V.x * 0.12 - V.y * 0.45) * 13.0, 2.0));
          baseFace = mix(baseFace, vec3(0.94, 0.98, 1.0), glassBand * 0.36);
          vec3 sunset = mix(vec3(0.50, 0.31, 0.88), vec3(1.0, 0.69, 0.47), smoothstep(0.18, 0.84, diagGrad));
          baseFace = mix(baseFace, sunset, uWarmAccent * 0.72);

          // Chromatic dispersion studio HDRI reflection on bevels & sides
          vec3 R = reflect(-V, N);
          vec3 envR = sampleStudioEnv(R + N * 0.055);
          vec3 envG = sampleStudioEnv(R);
          vec3 envB = sampleStudioEnv(R - N * 0.055);
          vec3 dispEnv = vec3(envR.r, envG.g, envB.b);

          // Combine frosted pearlescent interior with crystal clearcoat reflections
          vec3 col = mix(baseFace, dispEnv, 0.08 + bevelFactor * 0.48 + sideFactor * 0.26);

          // Rich cobalt-blue & magenta-violet refractive glass edge absorption
          vec3 cobaltAbs = vec3(0.19, 0.44, 0.88);
          vec3 magentaAbs = vec3(0.84, 0.46, 0.82);
          vec3 absTint = mix(cobaltAbs, magentaAbs, smoothstep(-0.35, 0.55, vLocalNormal.x - vLocalNormal.y * 0.65));

          float edgeBand = smoothstep(0.14, 0.62, bevelFactor) * (1.0 - smoothstep(0.68, 0.96, fresnel));
          col = mix(col, absTint, edgeBand * 0.61);

          // Crisp icy-white & rose crystal Fresnel edge glint
          vec3 rimLight = mix(vec3(0.95, 0.985, 1.0), vec3(1.0, 0.86, 0.96), smoothstep(-0.2, 0.65, vLocalNormal.x - vLocalNormal.y));
          col = mix(col, rimLight, fresnel * 0.62);

          // Razor-sharp studio clearcoat specular highlights
          vec3 L1 = normalize(vec3(-0.55, 0.82, 0.88));
          vec3 L2 = normalize(vec3(0.75, -0.50, 0.68));
          float spec1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 64.0);
          float spec2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 28.0);
          col += vec3(1.0, 1.0, 1.0) * spec1 * (0.05 + 0.40 * bevelFactor);
          col += vec3(1.0, 0.84, 0.96) * spec2 * (0.03 + 0.27 * bevelFactor);

          // Clean refractive silhouette contour so crystal glass pops against light sky
          float contour = smoothstep(0.76, 0.97, 1.0 - NdotV);
          col = mix(col, absTint * 0.94, contour * 0.34);

          gl_FragColor = vec4(clamp(col, 0.0, 1.0), uOpacity);
        }
      `,ur=`
        varying vec3 vWorldNormal;
        varying vec3 vLocalNormal;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;

        uniform float uPinkMix;
        uniform float uOpacity;

        void main() {
          vec3 N = normalize(vWorldNormal);
          vec3 V = normalize(vViewPos);
          float NdotV = clamp(dot(N, V), 0.0, 1.0);
          float fresnel = pow(1.0 - NdotV, 1.85);

          vec3 L1 = normalize(vec3(-0.55, 0.85, 0.85));
          vec3 L2 = normalize(vec3(0.72, -0.55, 0.65));
          float spec1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 48.0);
          float spec2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 22.0);

          vec3 coolGlass = vec3(0.78, 0.91, 1.00);
          vec3 roseGlass = vec3(1.00, 0.83, 0.94);
          vec3 base = mix(coolGlass, roseGlass, clamp(0.35 + vLocalPos.x * 0.55 - vLocalPos.y * 0.45 + uPinkMix * 0.32, 0.0, 1.0));

          // Crisp refractive dark-blue inner edge crease + pure white specular ridge
          vec3 edgeBlue = mix(vec3(0.28, 0.52, 0.90), vec3(0.80, 0.48, 0.82), smoothstep(-0.3, 0.5, vLocalPos.x - vLocalPos.y));
          vec3 col = mix(edgeBlue * 0.70, base, smoothstep(0.12, 0.95, abs(vLocalNormal.z)));
          col = mix(col, vec3(0.99, 0.995, 1.0), fresnel * 0.72);
          col += vec3(1.0) * spec1 * 0.78;
          col += vec3(1.0, 0.88, 0.97) * spec2 * 0.38;

          gl_FragColor = vec4(clamp(col, 0.0, 1.0), uOpacity);
        }
      `,pr=`
        varying vec3 vWorldNormal;
        varying vec3 vLocalNormal;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;

        uniform float uPinkMix;
        uniform float uOpacity;

        void main() {
          vec3 N = normalize(vWorldNormal);
          vec3 V = normalize(vViewPos);
          float NdotV = clamp(dot(N, V), 0.0, 1.0);
          float fresnel = pow(1.0 - NdotV, 2.3);

          vec3 L1 = normalize(vec3(-0.55, 0.82, 0.92));
          float spec = pow(max(dot(N, normalize(L1 + V)), 0.0), 48.0);

          vec3 cobalt = vec3(0.13, 0.24, 0.64);
          vec3 indigo = vec3(0.22, 0.20, 0.52);
          vec3 plum   = vec3(0.38, 0.17, 0.40);

          vec3 base = mix(cobalt, indigo, clamp(0.45 + vLocalPos.x * 1.3, 0.0, 1.0));
          base = mix(base, plum, uPinkMix * 0.52);

          float diff = 0.66 + 0.38 * clamp(dot(N, L1), 0.0, 1.0);
          vec3 col = base * diff;

          // Glossy sky-white rim and clearcoat highlight on the plump 3D checkmark
          col += vec3(0.80, 0.90, 1.0) * fresnel * 0.58;
          col += vec3(0.97, 0.99, 1.0) * spec * 0.20;

          gl_FragColor = vec4(clamp(col, 0.0, 1.0), uOpacity);
        }
      `;function Ve(e){let t=new $t,n=new $({vertexShader:ft,fragmentShader:dr,transparent:!0,uniforms:{uPinkMix:{value:e.pinkMix},uWarmAccent:{value:e.warmAccent||0},uPhase:{value:e.phase||0},uOpacity:{value:1}}}),l=new $({vertexShader:ft,fragmentShader:ur,transparent:!0,uniforms:{uPinkMix:{value:e.pinkMix},uOpacity:{value:.72}}}),u=new $({vertexShader:ft,fragmentShader:pr,transparent:!0,uniforms:{uPinkMix:{value:e.pinkMix},uOpacity:{value:1}}});t.add(new F(cr,n));let h=new F(Pt,l);h.position.z=.258,t.add(h);let p=new F(Pt,l);p.position.z=-.258,t.add(p);let r=new F(zt,l);r.position.z=.266,t.add(r);let c=new F(zt,l);c.position.z=-.266,c.rotation.y=Math.PI,t.add(c);let L=new F(Lt,u);L.position.z=.288,t.add(L);let z=new F(Lt,u);return z.position.z=-.288,z.rotation.y=Math.PI,t.add(z),t.position.set(e.x,e.y,e.z),t.scale.setScalar(1e-4),{group:t,bodyMat:n,lipMat:l,checkMat:u,basePos:new Xt(e.x,e.y,e.z),baseRot:new qt(e.rx||0,e.ry||0,e.rz||0),targetScale:e.scale,basePinkMix:e.pinkMix,scale:0,scaleVel:0,spinY:0,spinYVel:0,spinYTarget:0,flipX:0,flipXVel:0,flipXTarget:0,bounceY:0,bounceYVel:0,wobbleZ:0,wobbleZVel:0,floatOffset:e.floatOffset||0,floatSpeed:e.floatSpeed||1.35,floatAmp:e.floatAmp||.06,parallax:e.parallax||.08,popDelay:e.popDelay||0,spinDelay:e.spinDelay||0,hoverBounceDelay:e.hoverBounceDelay||0,hoverBounceImpulse:e.hoverBounceImpulse||2.2,popped:!1,spun:!1}}let Ft=new $({transparent:!0,depthWrite:!1,uniforms:{uOpacity:{value:0}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          varying vec2 vUv;
          uniform float uOpacity;
          void main() {
            vec2 p = (vUv - 0.5) * 2.0;
            float d = length(vec2(p.x * 1.0, p.y * 2.1));
            float a = exp(-d * d * 2.8) * uOpacity;
            gl_FragColor = vec4(0.42, 0.67, 0.96, a);
          }
        `}),vt=new F(new St(2.6,1.1),Ft);vt.position.set(0,-1.24,-.4),Ge.add(vt);let ee=Ve({x:0,y:.15,z:0,rx:.12,ry:-.12,rz:-.025,scale:1.3,pinkMix:.1,warmAccent:0,phase:0,floatOffset:0,floatSpeed:1.5,floatAmp:.025,parallax:.04,popDelay:.34,spinDelay:.86,hoverBounceDelay:0,hoverBounceImpulse:2.8});Ge.add(ee.group);let Ht=Ve({x:-3.02,y:.98,z:-.55,rx:.08,ry:.18,rz:.12,scale:.63,pinkMix:.9,warmAccent:.16,phase:1.2,floatOffset:1.4,floatSpeed:1.28,floatAmp:.068,parallax:.11,popDelay:.42,spinDelay:1.02,hoverBounceDelay:55,hoverBounceImpulse:2.85});lt.add(Ht.group);let Dt=Ve({x:1.94,y:1.46,z:-1.35,rx:.14,ry:-.22,rz:-.18,scale:.48,pinkMix:.72,warmAccent:.88,phase:3.1,floatOffset:4.1,floatSpeed:1.22,floatAmp:.062,parallax:.14,popDelay:.46,spinDelay:.98,hoverBounceDelay:95,hoverBounceImpulse:2.55});st.add(Dt.group);let Ct=Ve({x:-2.1,y:-1.14,z:-1.15,rx:-.06,ry:.18,rz:-.14,scale:.43,pinkMix:.68,warmAccent:.12,phase:2.3,floatOffset:2.7,floatSpeed:1.38,floatAmp:.058,parallax:.17,popDelay:.48,spinDelay:.94,hoverBounceDelay:75,hoverBounceImpulse:2.7});it.add(Ct.group);let Vt=Ve({x:3.6,y:.2,z:1.05,rx:-.08,ry:-.24,rz:.16,scale:1.18,pinkMix:.8,warmAccent:.76,phase:4.5,floatOffset:5.2,floatSpeed:1.08,floatAmp:.082,parallax:-.2,popDelay:.4,spinDelay:1.08,hoverBounceDelay:120,hoverBounceImpulse:3.1});ct.add(Vt.group);let Ze=[ee,Ht,Dt,Ct,Vt],je=0,_=0,I=!1,U=0,Ke=.5,Oe=.5,Qe=0,xe=0,ye=0,ce=0,Ee=0,Ae=.1,we=.1,ht=-10,R=0,Je=!1;function Me(e,t,n,l,u,h){let p=Math.max(1,Math.ceil(h*120)),r=h/p;for(let c=0;c<p;c++)t+=(n-e)*l*r,t*=Math.exp(-u*r),e+=t*r;return[e,t]}function C(){!se&&!R&&b&&!d.hidden&&j&&!Je&&(R=P(vr))}function et(e,t,n,l,u){i.setRenderTarget(t),i.setClearColor(0,0),i.clear(),i.render(e,le),be.uniforms.uResolution.value.set(t.width,t.height);for(let h=0;h<l;h++){let p=u*(1+h*.42);be.uniforms.tDiffuse.value=t.texture,be.uniforms.uDirection.value.set(p,0),i.setRenderTarget(n),i.clear(),i.render($e,J),be.uniforms.tDiffuse.value=n.texture,be.uniforms.uDirection.value.set(0,p),i.setRenderTarget(t),i.clear(),i.render($e,J)}}function mr(){Be.style.opacity=U.toFixed(4),!(U<=.002)&&Be.style.setProperty("--cursor-x",`${(Oe*100).toFixed(2)}%`)}me=()=>{je=T.matches||m.paused?2:0,_=0,I=!1,U=0,Ke=Oe=.5,Qe=0,xe=ye=ce=Ee=0,Ae=we=.1,ht=-10;for(let e of Ze)e.scale=T.matches||m.paused?e.targetScale:0,e.scaleVel=e.spinY=e.spinYVel=e.spinYTarget=0,e.flipX=e.flipXVel=e.flipXTarget=0,e.bounceY=T.matches||m.paused?0:-.2,e.bounceYVel=e.wobbleZ=e.wobbleZVel=0,e.popped=e.spun=T.matches||!!m.paused,e.group.scale.setScalar(Math.max(1e-4,e.scale));de=N.now(),C()},fe=()=>{B(R),R=0,I=!1};function bt(){if(T.matches||m.paused)return;let e=N.now()/1e3;e-ht<.52||(ht=e,ee.flipXTarget-=Math.PI*2,ee.bounceYVel+=ee.hoverBounceImpulse,Ae=.86,C(),Ze.slice(1).forEach((t,n)=>{ve(()=>{b&&(t.bounceYVel+=t.hoverBounceImpulse,t.wobbleZVel+=(n%2===0?1:-1)*1.9,t.flipXVel-=2.2)},t.hoverBounceDelay)}))}f(k,"pointerenter",e=>{if(!b)return;I=!0;let t=k.getBoundingClientRect(),n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width));Ke=n,U<.1&&(Oe=n,Qe=0),bt(),C()}),f(k,"pointermove",e=>{if(!b)return;let t=k.getBoundingClientRect(),n=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width));Ke=n,xe=(n-.5)*2,ye=-.35}),f(k,"pointerleave",()=>{I=!1,Ae=.1,C(),xe=0,ye=0}),f(k,"focus",()=>{b&&(I=!0,bt(),T.matches&&(U=1),C())}),f(k,"blur",()=>{I=!1,Ae=.1,T.matches&&(U=0),C()}),f(k,"click",()=>{b&&(d.getElementById("previewStatus").textContent=m.locale==="zh"?"\u5DF2\u64AD\u653E\u5FBD\u7AE0\u52A8\u753B":"Animation preview replayed",bt())}),f(y,"pointermove",e=>{if(!b||I)return;let t=y.getBoundingClientRect();xe=((e.clientX-t.left)/t.width-.5)*1.4,ye=((e.clientY-t.top)/t.height-.5)*1.4}),f(y,"pointerleave",()=>{I||(xe=0,ye=0)});function fr(){let e=H.clientWidth||440,t=H.clientHeight||228;e===g&&t===x||(g=e,x=t,i.setSize(g,x,!1),le.aspect=g/x,le.fov=Ue(),le.updateProjectionMatrix(),[Fe,We,He,Xe,De,qe,Ce,_e].forEach(n=>n.dispose()),Fe=S(.55),We=S(.55),He=S(.65),Xe=S(.65),De=S(.9),qe=S(.9),Ce=S(.38),_e=S(.38),C())}new X(fr).observe(H),f(d,"visibilitychange",()=>{d.hidden?(B(R),R=0):(de=N.now(),C())}),f(ke,"change",()=>{B(R),R=0,b&&(Q(),me())}),f(ae,"webglcontextlost",e=>{e.preventDefault(),Je=!0,B(R),R=0,H.classList.add("is-fallback")}),f(ae,"webglcontextrestored",()=>{Je=!1,H.classList.remove("is-fallback"),de=N.now(),C()});let de=N.now();function vr(e){if(R=0,se||!b||d.hidden||!j||Je)return;let t=m.paused?0:Math.max(0,Math.min((e-de)/1e3,.05));de=e,!T.matches&&!m.paused&&(_+=t),v.dataset.time=_.toFixed(4),b&&(je+=t);let n=I?1:0;T.matches&&(U=n);let l=I?7.5:4.2;U+=(n-U)*(1-Math.exp(-l*t)),[Oe,Qe]=Me(Oe,Qe,Ke,110,18,t),mr(),ce+=(xe-ce)*(1-Math.exp(-6.5*t)),Ee+=(ye-Ee)*(1-Math.exp(-6.5*t)),we+=(Ae-we)*(1-Math.exp(-2.8*t));for(let p=0;p<Ze.length;p++){let r=Ze[p],c=p===0;b&&!r.popped&&je>=r.popDelay&&(r.popped=!0,r.bounceYVel+=c?3.2:2.4),b&&!r.spun&&je>=r.spinDelay&&(r.spun=!0,r.spinYTarget+=Math.PI*2,r.bounceYVel+=c?2.4:1.7);let L=r.popped?r.targetScale:0;[r.scale,r.scaleVel]=Me(r.scale,r.scaleVel,L,165,11.8,t),[r.spinY,r.spinYVel]=Me(r.spinY,r.spinYVel,r.spinYTarget,58,10.8,t),[r.flipX,r.flipXVel]=Me(r.flipX,r.flipXVel,r.flipXTarget,56,10.2,t),[r.bounceY,r.bounceYVel]=Me(r.bounceY,r.bounceYVel,0,92,7.6,t),[r.wobbleZ,r.wobbleZVel]=Me(r.wobbleZ,r.wobbleZVel,0,85,7.2,t);let z=Math.max(1e-4,r.scale);r.group.scale.setScalar(z);let te=T.matches?0:Math.sin(_*r.floatSpeed+r.floatOffset)*r.floatAmp,Te=T.matches?0:Math.cos(_*(r.floatSpeed*.72)+r.floatOffset)*.035,re=T.matches?0:Math.sin(_*(r.floatSpeed*.65)+r.floatOffset*1.3)*.045;r.group.position.set(r.basePos.x+ce*r.parallax,r.basePos.y+te+r.bounceY-Ee*r.parallax*.45,r.basePos.z);let G=c?ce*.22:ce*.09,tt=c?Ee*.14:Ee*.05;r.group.rotation.set(r.baseRot.x+r.flipX+Te+tt,r.baseRot.y+r.spinY+re+G,r.baseRot.z+r.wobbleZ+Math.sin(_*.8+r.floatOffset)*.03),c?(r.bodyMat.uniforms.uPinkMix.value=we,r.lipMat.uniforms.uPinkMix.value=we,r.checkMat.uniforms.uPinkMix.value=we,r.bodyMat.uniforms.uPhase.value=ce*.15):r.bodyMat.uniforms.uPhase.value=r.floatOffset+_*.18}let u=Math.max(0,ee.bounceY),h=ee.scale/ee.targetScale;vt.scale.setScalar(Math.max(.001,h*(1-u*.34))),Ft.uniforms.uOpacity.value=Math.max(0,h*(.48-u*.3)),dt.uniforms.uHoverMix.value=U,dt.uniforms.uTime.value=_,et(it,Fe,We,1,.95),et(st,He,Xe,1,.8),et(lt,De,qe,1,.48),et(ct,Ce,_e,2,.88),i.setRenderTarget(null),i.setClearColor(16777215,1),i.clear(),i.render(ut,J),q.uniforms.tDiffuse.value=Fe.texture,q.uniforms.uOpacity.value=1,i.render(ge,J),q.uniforms.tDiffuse.value=He.texture,q.uniforms.uOpacity.value=1,i.render(ge,J),q.uniforms.tDiffuse.value=De.texture,q.uniforms.uOpacity.value=1,i.render(ge,J),i.clearDepth(),i.render(Ge,le),q.uniforms.tDiffuse.value=Ce.texture,q.uniforms.uOpacity.value=.94,i.render(ge,J),i.render(pt,J),a(),!T.matches&&!m.paused&&C()}return Pe=e=>{B(R),R=0,e.paused&&b&&Q(),"reducedMotion"in e&&b?(Q(),me()):(de=N.now(),C())},new M.IntersectionObserver(([e])=>{j=e.isIntersecting,j?(de=N.now(),C()):(B(R),R=0)}).observe(v),Le=()=>{B(R),R=0;let e=new Set,t=new Set;[it,st,lt,Ge,ct,ut,pt,$e,ge].forEach(n=>n.traverse(l=>{l.geometry&&e.add(l.geometry),l.material&&(Array.isArray(l.material)?l.material:[l.material]).forEach(u=>t.add(u))})),[Fe,We,He,Xe,De,qe,Ce,_e].forEach(n=>n.dispose()),e.forEach(n=>n.dispose()),t.forEach(n=>n.dispose()),i.dispose(),i.forceContextLoss()},s}function Jt(V,E={}){return yr(V,E,`\r
    *, *::before, *::after {\r
      box-sizing: border-box;\r
      margin: 0;\r
      padding: 0;\r
    }\r
\r
    html, body {\r
      width: 100%;\r
      height: 100%;\r
      background-color: var(--gbu-background, #f1f1f1);\r
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif;\r
      -webkit-font-smoothing: antialiased;\r
      -moz-osx-font-smoothing: grayscale;\r
      overflow-x: hidden;\r
      overflow-y: auto;\r
    }\r
\r
    .stage {\r
      width: 100%;\r
      min-height: 100%;\r
      min-height: 100svh;\r
      display: flex;\r
      align-items: center;\r
      justify-content: center;\r
      padding: 24px;\r
      position: relative;\r
    }\r
\r
    .modal-card {\r
      width: 440px;\r
      max-width: 100%;\r
      background: #ffffff;\r
      border-radius: 27px;\r
      overflow: hidden;\r
      box-shadow:\r
        0 26px 64px -16px rgba(0, 0, 0, 0.11),\r
        0 10px 26px -8px rgba(0, 0, 0, 0.06),\r
        0 0 0 1px rgba(0, 0, 0, 0.032);\r
      transform-origin: center center;\r
      opacity: 0;\r
      transform: scale(0.955) translateY(6px);\r
      transition:\r
        opacity 360ms cubic-bezier(0.22, 1, 0.36, 1),\r
        transform 420ms cubic-bezier(0.22, 1, 0.36, 1);\r
      will-change: transform, opacity;\r
      position: relative;\r
    }\r
\r
    .modal-card.is-visible {\r
      opacity: 1;\r
      transform: scale(1) translateY(0);\r
    }\r
\r
    .modal-card.is-dismissing {\r
      opacity: 0;\r
      transform: scale(0.955) translateY(4px);\r
      transition:\r
        opacity 220ms cubic-bezier(0.4, 0, 1, 1),\r
        transform 240ms cubic-bezier(0.4, 0, 1, 1);\r
      pointer-events: none;\r
    }\r
\r
    .hero-wrap {\r
      position: relative;\r
      width: 100%;\r
      height: 248px;\r
      overflow: hidden;\r
      background: #ffffff;\r
    }\r
\r
    #hero-canvas {\r
      display: block;\r
      width: 100%;\r
      height: 100%;\r
    }\r
\r
    .modal-body {\r
      padding: 10px 26px 33px;\r
      background: #ffffff;\r
      text-align: center;\r
      position: relative;\r
      z-index: 2;\r
    }\r
\r
    .modal-title {\r
      font-size: 20.5px;\r
      font-weight: 600;\r
      line-height: 26px;\r
      letter-spacing: -0.022em;\r
      color: #0a0a0a;\r
      margin-bottom: 9px;\r
    }\r
\r
    .modal-subtitle {\r
      font-size: 14.5px;\r
      font-weight: 400;\r
      line-height: 21.5px;\r
      letter-spacing: -0.008em;\r
      color: #606060;\r
      margin-bottom: 30px;\r
    }\r
\r
    .actions {\r
      display: flex;\r
      flex-direction: column;\r
      gap: 8px;\r
      width: 100%;\r
    }\r
\r
    .btn {\r
      position: relative;\r
      width: 100%;\r
      height: 40px;\r
      border-radius: 10px;\r
      font-family: inherit;\r
      font-size: 14px;\r
      font-weight: 400;\r
      letter-spacing: -0.01em;\r
      cursor: pointer;\r
      display: inline-flex;\r
      align-items: center;\r
      justify-content: center;\r
      outline: none;\r
      -webkit-tap-highlight-color: transparent;\r
      transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1);\r
    }\r
\r
    .btn:active {\r
      transform: scale(0.986);\r
    }\r
\r
    .btn-primary {\r
      border: none;\r
      background-color: #131313;\r
      color: #ffffff;\r
      overflow: hidden;\r
      isolation: isolate;\r
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);\r
    }\r
\r
    .btn-primary-shader {\r
      position: absolute;\r
      inset: 0;\r
      border-radius: inherit;\r
      pointer-events: none;\r
      z-index: 0;\r
      opacity: 0;\r
      background: radial-gradient(ellipse 95% 250% at var(--cursor-x, 50%) 50%, #12161e 0%, #162b49 16%, #335e9b 37%, #8f659c 65%, #754669 80%, #131313 100%);\r
      will-change: opacity;\r
    }\r
\r
    .btn-primary-label {\r
      position: relative;\r
      z-index: 1;\r
      pointer-events: none;\r
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);\r
    }\r
\r
    .btn-secondary {\r
      background-color: #ffffff;\r
      color: #111111;\r
      border: 1px solid #e1e1e1;\r
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);\r
      transition:\r
        background-color 160ms ease,\r
        border-color 160ms ease,\r
        transform 140ms cubic-bezier(0.22, 1, 0.36, 1);\r
    }\r
\r
    .btn-secondary:hover {\r
      background-color: #fafafa;\r
      border-color: #d6d6d6;\r
    }\r
\r
    .btn-secondary:active {\r
      background-color: #f4f4f4;\r
    }\r
\r
    .replay-btn {\r
      position: absolute;\r
      padding: 9px 18px;\r
      border-radius: 999px;\r
      border: 1px solid #dddddd;\r
      background: #ffffff;\r
      color: #222222;\r
      font-family: inherit;\r
      font-size: 13.5px;\r
      font-weight: 500;\r
      letter-spacing: -0.01em;\r
      cursor: pointer;\r
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);\r
      opacity: 0;\r
      pointer-events: none;\r
      transform: scale(0.94);\r
      transition:\r
        opacity 280ms ease,\r
        transform 280ms cubic-bezier(0.22, 1, 0.36, 1),\r
        background-color 150ms ease;\r
    }\r
\r
    .replay-btn.is-visible {\r
      opacity: 1;\r
      pointer-events: auto;\r
      transform: scale(1);\r
    }\r
\r
    .replay-btn:hover {\r
      background: #fafafa;\r
    }\r
\r
    .replay-btn:active {\r
      transform: scale(0.97);\r
    }\r
\r
    @container (max-width: 480px) {\r
      .stage {\r
        padding: 16px;\r
      }\r
      .modal-body {\r
        padding: 10px 22px 28px;\r
      }\r
      .hero-wrap { height: 228px; }\r
      .btn { height: 44px; }\r
    }\r
    [hidden] { display: none !important; }\r
    .btn:focus-visible, .replay-btn:focus-visible {\r
      outline: 3px solid #376cbd;\r
      outline-offset: 4px;\r
    }\r
    .replay-btn { min-height: 44px; }\r
    .sr-only {\r
      position: absolute; width: 1px; height: 1px;\r
      padding: 0; margin: -1px; overflow: hidden;\r
      clip-path: inset(50%); white-space: nowrap;\r
    }\r
    .hero-wrap {\r
      background: radial-gradient(ellipse at 45% 0%, #d2eaff, transparent 65%),\r
        linear-gradient(#a6d2ff, #e7edff 60%, #fff);\r
    }\r
    .hero-fallback { display: none; position: absolute; inset: 0; }\r
    .hero-wrap.is-fallback .hero-fallback { display: block; }\r
    .hero-wrap.is-fallback canvas { visibility: hidden; }\r
    .fallback-seal {\r
      position: absolute; width: 122px; height: 122px;\r
      left: calc(50% - 61px); top: 56px;\r
      background: linear-gradient(135deg, #4e9bdf, #cdefff 40%, #f2b1d4 78%, #996bbb);\r
      clip-path: polygon(50% 0%, 63% 9%, 79% 7%, 85% 23%, 100% 36%, 93% 51%, 97% 68%, 81% 77%, 71% 94%, 54% 91%, 38% 100%, 27% 86%, 10% 82%, 10% 65%, 0% 50%, 9% 36%, 7% 18%, 24% 14%, 36% 1%);\r
    }\r
    .fallback-seal::after {\r
      content: ''; position: absolute; width: 37px; height: 21px;\r
      left: 43px; top: 44px; border-left: 7px solid #344d8b;\r
      border-bottom: 7px solid #344d8b; transform: rotate(-45deg);\r
    }\r
\r
\r
\r
.motion-frame{container-type:inline-size;}\r
:host([data-reduced-motion=true]) :is(.modal-card,.btn:active,.replay-btn:active){transition:none!important;transform:none}\r
\r
.modal-subtitle{white-space:pre-line}.stage{overflow:auto;max-height:var(--motion-height);min-height:var(--motion-height);align-items:safe center}.modal-card{flex-shrink:0}\r
`,`<main class="stage">\r
    <section class="modal-card" id="modalCard" role="dialog" aria-labelledby="modalTitle" aria-describedby="modalDescription" tabindex="-1" inert>\r
      <div class="hero-wrap" id="heroWrap" aria-hidden="true">\r
        <div class="hero-fallback"><div class="fallback-seal"></div></div>\r
        <canvas id="hero-canvas"></canvas>\r
      </div>\r
      <div class="modal-body">\r
        <h1 class="modal-title" id="modalTitle">Keep writing with Pro</h1>\r
        <p class="modal-subtitle" id="modalDescription">Your free trial is over. Your 40 sessions<br />stay yours to read and export anytime.</p>\r
        <div class="actions">\r
          <button type="button" class="btn btn-primary" id="upgradeBtn">\r
            <span class="btn-primary-shader" id="upgradeShader"></span>\r
            <span class="btn-primary-label" id="upgradeLabel">Upgrade to Pro</span>\r
          </button>\r
          <button type="button" class="btn btn-secondary" id="notNowBtn">Not now</button>\r
        </div>\r
      </div>\r
    </section>\r
\r
    <p class="sr-only" id="previewStatus" role="status"></p>\r
    <button type="button" class="replay-btn" id="replayBtn" hidden>Replay modal</button>\r
  </main>`)}var er=yt(Nt(),1);function Pr({options:V,className:E}){let ue=(0,Se.useRef)(null),A=(0,Se.useRef)(null);return(0,Se.useEffect)(()=>{let M=Jt(ue.current,V);return A.current=M,()=>{M.destroy(),A.current=null}},[]),(0,Se.useEffect)(()=>{A.current?.update(V??{})},[V]),(0,er.jsx)("div",{ref:ue,className:E,"data-motion-component":"glass-badge-upgrade"})}export{Pr as GlassBadgeUpgrade};
/*! Three.js r128, MIT License
The MIT License

Copyright © 2010-2021 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
