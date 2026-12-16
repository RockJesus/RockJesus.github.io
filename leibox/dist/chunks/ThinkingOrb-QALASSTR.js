"use client";import{a as Re,b as xe}from"./chunk-Y47UWM6P.js";import{c as ye}from"./chunk-D4VQSCNX.js";var ie=ye(Re(),1);var fe=new Map;function Ae(t,i,s={}){let r={...s},e=!1,l=1,u=t.ownerDocument,d=u.defaultView,p=u.createElement("div");p.dataset.motionSurface="",p.style.cssText="display:block;position:relative;width:100%;min-width:0;overflow:hidden;isolation:isolate;",t.appendChild(p);let E=p.attachShadow({mode:"open"}),F=u.createElement("style");F.textContent=":host{display:block}[hidden]{display:none!important}*{box-sizing:border-box}.motion-frame{position:relative;transform-origin:top left;overflow:hidden}.motion-body{position:relative;width:100%;min-height:100%;margin:0}.motion-body>.leibox-otp.otp-stage{height:var(--motion-height)}.motion-body>.leibox-share.share-stage{min-height:var(--motion-height)}:host([data-reduced-motion=true]) *{animation-duration:0s!important;animation-iteration-count:1!important;transition-duration:0s!important}"+i.css.replace(/(^|[,\s}>+~])(?:html|body)(?=[\s,{.#:[>])/g,"$1.motion-body").replace(/:root\b/g,".motion-body").replace(/100(?:s|d|l)?vh/g,"var(--motion-height)").replace(/position\s*:\s*fixed/g,"position:absolute");let c=u.createElement("div");c.className="motion-frame";let O=u.createElement("div");O.className="motion-body",O.innerHTML=i.markup,c.appendChild(O),E.append(F,c);let b=new Set,v=new Set,M=!1,g=new Set,C=new Set,y=new Set,N=[];for(let n of i.css.matchAll(/@font-face\s*\{([^}]+)\}/g)){let o=n[1].match(/font-family:\s*["']?([^;"']+)/)?.[1]?.trim(),h=n[1].match(/src:\s*(url\([^)]*\))/)?.[1];if(!o||!h)continue;let x=`${o}:${h}`,R=fe.get(x);if(!R){let T=new FontFace(o,h,{weight:"100 900"});u.fonts.add(T),T.load().catch(()=>{}),R={face:T,users:0},fe.set(x,R)}R.users++,N.push(()=>{let T=fe.get(x);T&&--T.users===0&&(u.fonts.delete(T.face),fe.delete(x))})}let k=[],H=[],I=(n,o,h,x)=>{n.addEventListener(o,h,x),H.push({target:n,type:o,listener:h,options:x})},G=n=>{if(e)return 0;if(u.hidden||M&&_())return v.add(n),0;let o=d.requestAnimationFrame(h=>{b.delete(o),M=!0,e||n(h)});return b.add(o),o},P=n=>{d.cancelAnimationFrame(n),b.delete(n)},j=(n,o)=>{let h=d.setTimeout(()=>{g.delete(h),e||n()},o);return g.add(h),h},$=(n,o)=>{let h=d.setInterval(()=>{e||n()},o);return C.add(h),h},W=n=>{d.clearTimeout(n),g.delete(n)},Q=n=>{d.clearInterval(n),C.delete(n)},ae=n=>n==="body"||n==="html"?O:E.querySelector(n),se=new Proxy(u,{get(n,o){if(o==="body"||o==="documentElement")return O;if(o==="activeElement")return E.activeElement;if(o==="getElementById")return x=>E.getElementById(x);if(o==="querySelector")return ae;if(o==="querySelectorAll")return x=>E.querySelectorAll(x);if(o==="addEventListener")return(x,R,T)=>{x==="DOMContentLoaded"?k.push(R):I(u,x,R,T)};if(o==="removeEventListener")return u.removeEventListener.bind(u);let h=Reflect.get(n,o,n);return typeof h=="function"?h.bind(n):h}}),_=()=>r.reducedMotion??d.matchMedia("(prefers-reduced-motion: reduce)").matches,ne=()=>{if(!u.hidden&&!_()){let n=[...v];v.clear(),n.forEach(G)}};I(u,"visibilitychange",ne);let Y=n=>{let o=d.matchMedia(n);return new Proxy(o,{get(h,x){if(x==="matches"&&n.includes("prefers-reduced-motion"))return _();if(x==="addEventListener")return(T,he)=>I(o,T,he);let R=Reflect.get(h,x,h);return typeof R=="function"?R.bind(h):R}})},pe=new Proxy(d,{get(n,o){if(o==="document")return se;if(o==="innerWidth")return c.offsetWidth;if(o==="innerHeight")return i.height;if(o==="requestAnimationFrame")return G;if(o==="cancelAnimationFrame")return P;if(o==="setTimeout")return j;if(o==="clearTimeout")return W;if(o==="setInterval")return $;if(o==="clearInterval")return Q;if(o==="matchMedia")return Y;if(o==="addEventListener")return(x,R,T)=>I(d,x,R,T);let h=Reflect.get(n,o,n);return typeof h=="function"?h.bind(n):h}}),re=()=>{let n=p.clientWidth||i.width;l=i.responsive?1:Math.min(1,n/i.width);let o=r.height??i.height;p.style.setProperty("--motion-height",`${o}px`),c.style.width=`${i.responsive?n:Math.max(i.width,n)}px`,c.style.height=i.responsive?"auto":`${o}px`,c.style.minHeight=i.responsive?`${o}px`:"0",c.style.transform=`scale(${l})`,O.style.minHeight=`${o}px`,p.style.height=i.responsive?"auto":`${o*l}px`,p.dataset.reducedMotion=String(_())},me=new d.ResizeObserver(re);me.observe(p),re();let le=class extends d.ResizeObserver{constructor(n){super(n),y.add(this)}},ge=class extends d.IntersectionObserver{constructor(n,o){super(n,o),y.add(this)}},ue={element:p,root:E,update(n){e||(r={...r,...n},re(),ne())},destroy(){e||(e=!0,b.forEach(n=>d.cancelAnimationFrame(n)),g.forEach(n=>d.clearTimeout(n)),C.forEach(n=>d.clearInterval(n)),me.disconnect(),y.forEach(n=>n.disconnect()),H.forEach(({target:n,type:o,listener:h,options:x})=>n.removeEventListener(o,h,x)),N.reverse().forEach(n=>n()),E.querySelectorAll("dialog[open]").forEach(n=>n.close()),p.remove(),b.clear(),v.clear(),g.clear(),C.clear())}};return{...ue,controller:ue,body:O,frame:c,document:se,window:pe,on:I,reduced:_,requestAnimationFrame:G,cancelAnimationFrame:P,setTimeout:j,clearTimeout:W,setInterval:$,clearInterval:Q,ResizeObserver:le,IntersectionObserver:ge,matchMedia:Y,addCleanup(n){N.push(n)},ready(){k.splice(0).forEach(n=>{let o=new Event("DOMContentLoaded");typeof n=="function"?n.call(se,o):n.handleEvent(o)})},point(n){let o=c.getBoundingClientRect();return{x:(n.clientX-o.x)/l,y:(n.clientY-o.y)/l}},rect(n){let o=n.getBoundingClientRect(),h=c.getBoundingClientRect();return{x:(o.x-h.x)/l,y:(o.y-h.y)/l,left:(o.left-h.left)/l,top:(o.top-h.top)/l,right:(o.right-h.left)/l,bottom:(o.bottom-h.top)/l,width:o.width/l,height:o.height/l}}}}var qe=()=>typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function Me(t){typeof navigator>"u"||!navigator.userActivation?.hasBeenActive||navigator.vibrate?.(t)}function je(t,i,s){if(typeof document>"u"||(s??document).getElementById(t))return;let r=document.createElement("style");r.id=t,r.textContent=i,(s??document.head).appendChild(r)}function Fe(t,i,s){return getComputedStyle(t).getPropertyValue(`--dissolve-${i}`).trim()||s}function Ne(t,i){let s=new MutationObserver(i);s.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]});let r=matchMedia("(prefers-color-scheme: dark)");r.addEventListener("change",i),t.onDispose(()=>{s.disconnect(),r.removeEventListener("change",i)})}var te=null;function Pe(t){te??(te=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d",{willReadFrequently:!0})),te.clearRect(0,0,1,1),te.fillStyle="#000",te.fillStyle=t,te.fillRect(0,0,1,1);let[i,s,r,e]=te.getImageData(0,0,1,1).data;return[i,s,r,e/255]}function He(t,i){let s={...i},r=()=>{let l={...t};for(let[u,d]of Object.entries(s))d!==void 0&&(l[u]=d);return l},e={current:r(),update(l){s={...s,...l};let u=e.current;e.current=r();let d=e.current;return new Set([...Object.keys(u),...Object.keys(d)].filter(p=>u[p]!==d[p]))}};return e}function Te(t,i,s,r){let e=3*t,l=3*(s-t)-e,u=1-e-l,d=3*i,p=3*(r-i)-d,E=1-d-p,F=b=>((u*b+l)*b+e)*b,c=b=>(3*u*b+2*l)*b+e,O=b=>((E*b+p)*b+d)*b;return b=>{if(b<=0)return 0;if(b>=1)return 1;let v=b;for(let M=0;M<8;M++){let g=F(v)-b,C=c(v);if(Math.abs(g)<1e-6||Math.abs(C)<1e-6)break;v-=g/C}if(v<0||v>1||Math.abs(F(v)-b)>1e-4){let M=0,g=1;v=b;for(let C=0;C<40;C++)F(v)<b?M=v:g=v,v=(M+g)/2}return O(v)}}var de=Te(.32,.72,0,1),ut=Te(.45,0,.2,1),be=(t,i=0,s=1)=>t<i?i:t>s?s:t;function $e(){let t=new Set,i=new Set,s=[],r={alive:!0,wait:e=>new Promise(l=>{let u=setTimeout(()=>{t.delete(u),r.alive&&l()},e);t.add(u)}),track(e){return i.add(e),e.done.then(()=>i.delete(e)),e},onDispose(e){s.push(e)},dispose(){r.alive&&(r.alive=!1,t.forEach(clearTimeout),i.forEach(e=>e.cancel()),s.forEach(e=>e()))}};return r}function Ce(t,i,s){let r=0,e={v:i,vel:0,set(l){r++,e.v=l,e.vel=0,s()},to(l,u,d=de,p=0){let E=++r,F=e.v;return new Promise(c=>{let O=performance.now()+p,b=O,v=M=>{if(E!==r)return c(!1);if(!t.alive)return;if(M<O)return void requestAnimationFrame(v);let g=u>0?Math.min(1,(M-O)/u):1,C=e.v;e.v=F+(l-F)*d(g);let y=(M-b)/1e3;e.vel=y>0?(e.v-C)/y:0,b=M,s(),g<1?requestAnimationFrame(v):(e.vel=0,c(!0))};requestAnimationFrame(v)})},spring(l,{stiffness:u=260,damping:d=31,mass:p=1,eps:E=.02}={}){let F=++r;return new Promise(c=>{let O=performance.now(),b=v=>{if(F!==r)return c(!1);if(!t.alive)return;let M=Math.min(.064,(v-O)/1e3);for(O=v;M>0;){let g=Math.min(.0020833333333333333,M);e.vel+=(-u*(e.v-l)-d*e.vel)/p*g,e.v+=e.vel*g,M-=g}if(Math.abs(e.v-l)<E&&Math.abs(e.vel)<E*10)return e.v=l,e.vel=0,s(),c(!0);s(),requestAnimationFrame(b)};requestAnimationFrame(b)})}};return e}function Ve(t,i="",s=""){let r=document.createElement(t);return i&&(r.className=i),s&&(r.innerHTML=s),r}function Ge(t,i,s){let r=[],e={on:!0,shown:()=>e.on?Promise.resolve():new Promise(u=>r.push(u))},l=new IntersectionObserver(([u])=>{e.on=u.isIntersecting,e.on&&(r.forEach(d=>d()),r=[]),s?.(e.on)});return l.observe(i),t.onDispose(()=>l.disconnect()),e}function _e(t,i,s,r=()=>!0){let e=0,l=p=>{e=0,t.alive&&(s(p),d.on&&r()&&(e=requestAnimationFrame(l)))},u=()=>{!e&&t.alive&&(e=requestAnimationFrame(l))},d=Ge(t,i,p=>p&&u());return u(),t.onDispose(()=>cancelAnimationFrame(e)),{kick:u}}var Ke={state:"idle",size:64,dots:180,interactive:!1,haptics:!0},oe=Math.PI*2,Se=Math.PI*(3-Math.sqrt(5)),Oe=600,Xe=1.5,Ue=900,we=40,We=[.0021,-.0016,.0012],Be=[0,1.05,-1.05],ke=[[-.52,.02],[-.16,.38],[.56,-.36]],Ye=`
:where([data-dissolve="thinking-orb"]) { position: relative; display: block; flex: none; -webkit-tap-highlight-color: transparent; }
:where(.dissolve-orb-canvas) { display: block; }
`,Le=(t,i,s)=>[t[0]+(i[0]-t[0])*s,t[1]+(i[1]-t[1])*s,t[2]+(i[2]-t[2])*s],Ee=t=>{let[i,s,r]=Pe(t);return[i/255,s/255,r/255]};function Ze(t,i={}){let s=t.getRootNode();je("dissolve-thinking-orb",Ye,s instanceof ShadowRoot?s:void 0);let r=He(Ke,i),e=()=>r.current,l=()=>e().reducedMotion??qe(),u=Math.min(2,window.devicePixelRatio||1),d=$e();t.dataset.dissolve="thinking-orb",t.setAttribute("role","img");let p=Ve("canvas","dissolve-orb-canvas");t.append(p);let E=p.getContext("2d"),F=0,c=0,O=0,b=0,v=new Float32Array(0),M=new Float32Array(0),g=new Float32Array(0),C=new Float32Array(0),y=new Float32Array(0),N=new Float32Array(0),k=new Float32Array(0),H=new Float32Array(0),I=new Float32Array(0),G=new Float32Array(4),P=null,j="idle",$=-1e9,W=0,Q=0,ae=performance.now(),se=performance.now(),_=Ce(d,0,()=>{}),ne=Ce(d,0,()=>{}),Y=null;function pe(){F=e().size,O=F*.4,b=e().dotSize!=null?e().dotSize/2:Math.max(1.25,F*.0105),p.width=Math.round(F*u),p.height=Math.round(F*u),p.style.width=p.style.height=F+"px",t.style.width=t.style.height=F+"px"}function re(){c=Math.max(1,Math.round(e().dots)),v=new Float32Array(c),M=new Float32Array(c),g=new Float32Array(c*3),C=new Float32Array(c*3);for(let a=0;a<c;a++){v[a]=Math.random(),M[a]=Math.random();let D=1-(a+.5)/c*2,S=Math.sqrt(1-D*D),A=a*Se;g[a*3]=Math.cos(A)*S,g[a*3+1]=D,g[a*3+2]=Math.sin(A)*S}let f=[],m=0;for(let a=0;a<2;a++){let D=ke[a],S=ke[a+1],A=Math.hypot(S[0]-D[0],S[1]-D[1]);f.push([D,S,A]),m+=A}for(let a=0;a<c;a++){let D=(a+.5)/c*m,S=0;for(;S<1&&D>f[S][2];)D-=f[S][2],S++;let[A,q,K]=f[S],L=D/K,w=-(q[1]-A[1])/K,B=(q[0]-A[0])/K,V=(v[a]-.5)*.11;C[a*3]=A[0]+(q[0]-A[0])*L+w*V,C[a*3+1]=A[1]+(q[1]-A[1])*L+B*V,C[a*3+2]=(M[a]-.5)*.5}y=new Float32Array(c*4),N=new Float32Array(c*4),k=new Float32Array(c*2),H=new Float32Array(c*2),I=new Float32Array(c*2);for(let a=0;a<c;a++)y[a*4]=g[a*3],y[a*4+1]=g[a*3+1],y[a*4+2]=g[a*3+2],y[a*4+3]=1;N.set(y)}function me(f,m,a,D){let S,A,q,K=1;if(f==="thinking"){let L=m%3,w=(m/3|0)/(c/3)*oe+a*We[L],B=Math.cos(w)*.95,V=Math.sin(w)*.95,X=-V*Math.sin(.45),ee=V*Math.cos(.45),Z=Math.cos(Be[L]),ce=Math.sin(Be[L]);S=B*Z-X*ce,A=B*ce+X*Z,q=ee}else if(f==="searching"){let L=.95*Math.sqrt((m+.5)/c),w=m*Se;S=Math.cos(w)*L,A=Math.sin(w)*L;let B=(a/1e3*oe-w)%oe;B<0&&(B+=oe),K=.3+.7*Math.exp(-B*1.4),q=K*.6-.3}else if(f==="done")S=C[m*3],A=C[m*3+1],q=C[m*3+2];else{S=g[m*3],A=g[m*3+1],q=g[m*3+2];let L=.98+.02*Math.sin(a/2400*oe);f==="listening"&&(L=(.84+Q*.2)*(1+.06*Q*Math.sin(A*5-a*.012))),S*=L,A*=L,q*=L}if(f!=="done"&&f!=="searching"&&f!=="thinking"){let L=a*4e-4,w=Math.cos(L),B=Math.sin(L),V=S*w+q*B,X=-S*B+q*w,ee=Math.cos(.3),Z=Math.sin(.3);S=V,q=A*Z+X*ee,A=A*ee-X*Z}D[0]=S,D[1]=A,D[2]=q,D[3]=K}function le(f){if(!(f===j&&f!=="error"))if(N.set(y),j=f,$=performance.now(),_.to(f==="done"?1:0,600,de),f==="error"){ne.to(1,150,de);for(let m=0;m<c;m++)k[m*2]=(v[m]-.5)*.7,k[m*2+1]=-M[m]*.6;W=$+(l()?0:Ue)}else ne.to(0,500,de)}function ge(f){let m=e().level;return m==null?be(.3+.35*Math.sin(f*.0047)*Math.sin(f*.0013+1)+.3*Math.abs(Math.sin(f*.011))):be(typeof m=="number"?m:m.value)}function ue(f){let m=Math.min(.05,(f-ae)/1e3);ae=f;let a=l(),D=a?0:f-se,S=a?150:Oe,A=a?0:Xe;Q+=(ge(D)-Q)*(a?1:.15),j==="error"&&W&&(a||f>=W)&&(W=0,le("idle")),P||(P={fg:Ee(e().color??Fe(t,"foreground","rgb(28 28 30)")),ok:Ee(Fe(t,"success","rgb(52 199 89)")),bad:Ee(Fe(t,"danger","rgb(255 59 48)"))});let q=Le(Le(P.fg,P.ok,_.v),P.bad,ne.v);E.setTransform(u,0,0,u,0,0),E.clearRect(0,0,F,F),E.fillStyle=`rgb(${q.map(w=>Math.round(w*255)).join(",")})`;let K=j==="error"&&W,L=Y&&!a&&e().interactive?Y:null;for(let w=0;w<c;w++){let B=w*4;if(K)k[w*2+1]+=4.2*m,y[B]+=k[w*2]*m,y[B+1]+=k[w*2+1]*m,y[B+1]>1.05&&(y[B+1]=1.05,k[w*2+1]*=-.28,k[w*2]*=.7);else{me(j,w,D,G);let U=de(be((f-$-w*A)/S));for(let z=0;z<4;z++)y[B+z]=N[B+z]+(G[z]-N[B+z])*U}let V=F/2+y[B]*O,X=F/2+y[B+1]*O,ee=0,Z=0;if(L){let U=V-L.x,z=X-L.y,J=Math.hypot(U,z);J<we&&J>.01&&(ee=U/J*(we-J)*.8,Z=z/J*(we-J)*.8)}for(let U=0;U<2;U++){let z=w*2+U,J=U?Z:ee;a?I[z]=H[z]=0:(I[z]+=(260*(J-H[z])-22*I[z])*m,H[z]+=I[z]*m)}V+=H[w*2],X+=H[w*2+1];let ce=be((y[B+2]+1)/2);E.globalAlpha=(.38+.62*ce)*y[B+3],E.beginPath(),E.arc(V,X,b*(.8+.4*ce),0,oe),E.fill()}E.globalAlpha=1}let n=f=>{let m=p.getBoundingClientRect(),a=m.width/F||1;return{x:(f.clientX-m.left)/a,y:(f.clientY-m.top)/a}},o=f=>{Y=n(f)},h=()=>{Y=null},x=f=>{f.pointerType!=="mouse"&&(Y=null)};t.addEventListener("pointermove",o),t.addEventListener("pointerdown",o),t.addEventListener("pointerleave",h),t.addEventListener("pointerup",x),t.addEventListener("pointercancel",h);function R(){t.setAttribute("aria-label",`Assistant ${e().state}`),t.style.touchAction=e().interactive?"pan-y":""}pe(),re(),R(),j=e().state==="error"?"idle":e().state,j==="done"&&_.set(1),ue(performance.now()),e().state==="error"&&le("error");let T=_e(d,p,ue,()=>!l()||ae<$+Oe);Ne(d,()=>{P=null,T.kick()});let he=matchMedia("(prefers-reduced-motion: reduce)");return he.addEventListener("change",T.kick),d.onDispose(()=>he.removeEventListener("change",T.kick)),{update(f){let m=r.update(f);if(m.size){if((m.has("size")||m.has("dotSize"))&&pe(),m.has("dots")&&(re(),$=-1e9),m.has("color")&&(P=null),m.has("state")){let a=e().state;e().haptics&&a==="done"&&Me(10),e().haptics&&a==="error"&&Me([20,60,20]),le(a)}R(),T.kick()}},destroy(){d.dispose(),t.removeEventListener("pointermove",o),t.removeEventListener("pointerdown",o),t.removeEventListener("pointerleave",h),t.removeEventListener("pointerup",x),t.removeEventListener("pointercancel",h),p.remove(),delete t.dataset.dissolve,t.removeAttribute("role"),t.removeAttribute("aria-label");for(let f of["width","height","touch-action"])t.style.removeProperty(f)}}}var Je=820,De=390,Qe="Dissolve Thinking Orb",et="A 180-dot orb morphs between six agent states and responds to the pointer.",tt="Switch the agent state, drag across the orb, or adjust the simulated voice level while listening.",nt=[{key:"state",type:'"idle" | "thinking" | "searching" | "listening" | "done" | "error"',defaultValue:'"idle"',en:"Set the agent state. The dots morph from their current positions.",zh:"\u8BBE\u7F6E\u667A\u80FD\u4F53\u72B6\u6001\uFF0C\u7C92\u5B50\u4ECE\u5F53\u524D\u4F4D\u7F6E\u5F00\u59CB\u53D8\u5F62\u3002"},{key:"size",type:"number",defaultValue:"96",en:"Orb width and height in CSS pixels.",zh:"\u8BBE\u7F6E\u7C92\u5B50\u7403\u7684\u5BBD\u9AD8\uFF0C\u5355\u4F4D\u4E3A CSS \u50CF\u7D20\u3002"},{key:"level",type:"number | { value: number }",en:"Normalized voice level from 0 to 1. The orb reads a level object on each frame.",zh:"\u4F20\u5165 0 \u5230 1 \u7684\u97F3\u91CF\u3002\u4F20\u5165\u5BF9\u8C61\u65F6\uFF0C\u7C92\u5B50\u7403\u9010\u5E27\u8BFB\u53D6\u5176\u503C\u3002"},{key:"interactive",type:"boolean",defaultValue:"false",en:"Let dots repel the pointer and spring back on release.",zh:"\u542F\u7528\u7C92\u5B50\u907F\u8BA9\u9F20\u6807\u6216\u624B\u6307\uFF0C\u677E\u5F00\u540E\u5F39\u56DE\u3002"},{key:"color",type:"string",en:"Override the base dot color. Done and error use the dissolve success and danger tokens.",zh:"\u8986\u76D6\u9ED8\u8BA4\u7C92\u5B50\u989C\u8272\u3002\u5B8C\u6210\u548C\u9519\u8BEF\u8BFB\u53D6 Dissolve \u7684\u6210\u529F\u4E0E\u9519\u8BEF\u8272\u4EE4\u724C\u3002"},{key:"dots",type:"number",defaultValue:"180",en:"Number of dots in the orb.",zh:"\u7C92\u5B50\u7403\u7684\u70B9\u6570\u3002"},{key:"dotSize",type:"number",en:"Set the dot diameter in CSS pixels.",zh:"\u8BBE\u7F6E\u7C92\u5B50\u76F4\u5F84\uFF0C\u5355\u4F4D\u4E3A CSS \u50CF\u7D20\u3002"},{key:"haptics",type:"boolean",defaultValue:"false",en:"Vibrate on done and error when the browser supports it.",zh:"\u6D4F\u89C8\u5668\u652F\u6301\u65F6\uFF0C\u5728\u5B8C\u6210\u548C\u9519\u8BEF\u72B6\u6001\u89E6\u53D1\u632F\u52A8\u3002"},{key:"showControls",type:"boolean",defaultValue:"false",en:"Show state and voice level controls for a demo.",zh:"\u5728\u6F14\u793A\u4E2D\u663E\u793A\u72B6\u6001\u548C\u97F3\u91CF\u63A7\u4EF6\u3002"},{key:"locale",type:'"en" | "zh"',defaultValue:'"en"',en:"Set the language of the demo controls.",zh:"\u8BBE\u7F6E\u6F14\u793A\u63A7\u4EF6\u8BED\u8A00\u3002"}],dt=Object.fromEntries([[Qe,"Dissolve \u72B6\u6001\u7C92\u5B50\u7403"],[et,"\u7531 180 \u4E2A\u7C92\u5B50\u7EC4\u6210\u7684\u72B6\u6001\u7403\uFF0C\u5728\u516D\u79CD\u667A\u80FD\u4F53\u72B6\u6001\u95F4\u53D8\u5F62\uFF0C\u4E5F\u4F1A\u907F\u8BA9\u6307\u9488\u3002"],[tt,"\u5207\u6362\u667A\u80FD\u4F53\u72B6\u6001\uFF0C\u5212\u8FC7\u7C92\u5B50\u7403\uFF0C\u6216\u5728\u8046\u542C\u65F6\u62D6\u52A8\u6ED1\u6746\u6A21\u62DF\u97F3\u91CF\u3002"],...nt.map(({en:t,zh:i})=>[t,i])]),ve={idle:["Idle","\u5F85\u673A"],thinking:["Thinking","\u601D\u8003"],searching:["Searching","\u641C\u7D22"],listening:["Listening","\u8046\u542C"],done:["Done","\u5B8C\u6210"],error:["Error","\u9519\u8BEF"]},rt=`
<div class="orb-stage">
  <div class="orb-asset"></div>
  <div class="library-controls" hidden>
    <fieldset class="library-field">
      <legend data-orb-state-label></legend>
      <div class="library-segments">${Object.keys(ve).map(t=>`
        <label><input type="radio" name="orb-state" value="${t}"><span></span></label>`).join("")}</div>
    </fieldset>
    <label class="library-field library-range">
      <span data-orb-level-label></span>
      <span class="library-range-row">
        <input type="range" min="0" max="100" value="45">
        <output class="library-range-value" aria-hidden="true"></output>
      </span>
    </label>
  </div>
</div>`,ot=`
.orb-stage { display: grid; }
.orb-stage.library-demo { display: flex; }
.orb-stage .library-controls { padding-bottom: 3px; }
.orb-stage .library-range { margin-inline-start: auto; }
.orb-stage .library-range:has(input:disabled) { opacity: .72; }
@media (max-width: 540px) {
  .orb-stage .library-range { margin-inline-start: 0; }
}
`;function it(t,i,s){let r={size:96,haptics:!1,...i},e="idle",l=.45,u=!1,d=()=>({height:r.height??(r.showControls?De:r.size),reducedMotion:r.reducedMotion}),p=Ae(t,{markup:rt,css:s+ot,width:Je,height:De,responsive:!0},d()),E=p.root.querySelector(".orb-stage"),F=p.root.querySelector(".orb-asset"),c=p.root.querySelector(".library-controls"),O=[...c.querySelectorAll('input[type="radio"]')],b=c.querySelector('input[type="range"]'),v=c.querySelector("output"),M=c.querySelector("[data-orb-state-label]"),g=c.querySelector("[data-orb-level-label]"),C=()=>({state:r.state??e,size:r.size,level:r.level??(r.showControls?l:void 0),interactive:r.interactive,color:r.color,dots:r.dots,dotSize:r.dotSize,haptics:r.haptics,reducedMotion:r.reducedMotion}),y=Ze(F,C());function N(){let k=r.locale==="zh",H=k?1:0,I=r.state??e,G=r.level??l,P=Math.round((typeof G=="number"?G:G.value)*100);c.hidden=!r.showControls,E.classList.toggle("library-demo",!!r.showControls),E.lang=k?"zh":"en",M.textContent=k?"\u72B6\u6001":"State",g.textContent=k?"\u6A21\u62DF\u97F3\u91CF":"Simulated level";for(let j of O){let $=j.value;j.checked=$===I,j.disabled=r.state!==void 0,j.nextElementSibling.textContent=ve[$][H]}b.disabled=I!=="listening"||r.level!==void 0,b.value=String(P),v.value=P+"%",F.setAttribute("aria-label",k?`\u667A\u80FD\u4F53\u72B6\u6001\uFF0C${ve[I][1]}`:`Agent status, ${ve[I][0]}`)}for(let k of O)p.on(k,"change",()=>{e=k.value,y.update(C()),N()});return p.on(b,"input",()=>{l=b.valueAsNumber/100,y.update({level:l}),N()}),p.addCleanup(()=>{u=!0,y.destroy()}),N(),{...p.controller,update(k){u||(r={...r,...k},p.controller.update(d()),y.update(C()),N())}}}function ze(t,i={}){return it(t,i,`.library-demo {\r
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
`)}var Ie=ye(xe(),1);function ht({options:t,className:i}){let s=(0,ie.useRef)(null),r=(0,ie.useRef)(null);return(0,ie.useEffect)(()=>{let e=ze(s.current,t);return r.current=e,()=>{e.destroy(),r.current=null}},[]),(0,ie.useEffect)(()=>{r.current?.update(t??{})},[t]),(0,Ie.jsx)("div",{ref:s,className:i,"data-motion-component":"thinking-orb"})}export{ht as ThinkingOrb};
/*! dissolve-ui@0.0.6 · ThinkingOrb
MIT License

Copyright (c) 2026 Rayan Selmi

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
