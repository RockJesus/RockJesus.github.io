"use client";import{a as Jo,b as ts,c as es,d as os,e as ss,f as as}from"./chunk-H33BUKCZ.js";import{$ as qo,A as zo,D as De,E as Do,F as Oo,G as qt,H as ct,I as Fo,J as Oe,K as q,L as Fe,M as _t,P as Bo,Q as w0,R as k,S as ue,T as de,U as No,W as Be,X as Wo,Y as Tt,Z as x0,_ as Vo,a as Nt,aa as L0,b as Wt,ba as Go,c as g0,ca as oe,d as Ie,da as M0,e as Vt,fa as It,g as ze,ha as pe,ia as ht,ja as Uo,k as Co,ka as Yo,ma as jo,na as fe,o as Io,pa as Zo,s as E0,ua as R0,v as Mt,va as Ko,w as $,wa as $o,x as Rt,xa as Xo,y as R}from"./chunk-DB4NDKQT.js";import{a as js,b as ko}from"./chunk-Y47UWM6P.js";import{c as b0}from"./chunk-D4VQSCNX.js";var ae=b0(js(),1);var Ne=new Map;function is(Q,o,l={}){let v={...l},M=!1,_=1,P=Q.ownerDocument,y=P.defaultView,W=P.createElement("div");W.dataset.motionSurface="",W.style.cssText="display:block;position:relative;width:100%;min-width:0;overflow:hidden;isolation:isolate;",Q.appendChild(W);let Z=W.attachShadow({mode:"open"}),X=P.createElement("style");X.textContent=":host{display:block}[hidden]{display:none!important}*{box-sizing:border-box}.motion-frame{position:relative;transform-origin:top left;overflow:hidden}.motion-body{position:relative;width:100%;min-height:100%;margin:0}.motion-body>.leibox-otp.otp-stage{height:var(--motion-height)}.motion-body>.leibox-share.share-stage{min-height:var(--motion-height)}:host([data-reduced-motion=true]) *{animation-duration:0s!important;animation-iteration-count:1!important;transition-duration:0s!important}"+o.css.replace(/(^|[,\s}>+~])(?:html|body)(?=[\s,{.#:[>])/g,"$1.motion-body").replace(/:root\b/g,".motion-body").replace(/100(?:s|d|l)?vh/g,"var(--motion-height)").replace(/position\s*:\s*fixed/g,"position:absolute");let F=P.createElement("div");F.className="motion-frame";let J=P.createElement("div");J.className="motion-body",J.innerHTML=o.markup,F.appendChild(J),Z.append(X,F);let it=new Set,Gt=new Set,Ge=!1,V=new Set,xt=new Set,Ut=new Set,Lt=[];for(let f of o.css.matchAll(/@font-face\s*\{([^}]+)\}/g)){let u=f[1].match(/font-family:\s*["']?([^;"']+)/)?.[1]?.trim(),m=f[1].match(/src:\s*(url\([^)]*\))/)?.[1];if(!u||!m)continue;let D=`${u}:${m}`,K=Ne.get(D);if(!K){let Y=new FontFace(u,m,{weight:"100 900"});P.fonts.add(Y),Y.load().catch(()=>{}),K={face:Y,users:0},Ne.set(D,K)}K.users++,Lt.push(()=>{let Y=Ne.get(D);Y&&--Y.users===0&&(P.fonts.delete(Y.face),Ne.delete(D))})}let ut=[],Qt=[],et=(f,u,m,D)=>{f.addEventListener(u,m,D),Qt.push({target:f,type:u,listener:m,options:D})},me=f=>{if(M)return 0;if(P.hidden||Ge&&B())return Gt.add(f),0;let u=y.requestAnimationFrame(m=>{it.delete(u),Ge=!0,M||f(m)});return it.add(u),u},Ue=f=>{y.cancelAnimationFrame(f),it.delete(f)},yt=(f,u)=>{let m=y.setTimeout(()=>{V.delete(m),M||f()},u);return V.add(m),m},dt=(f,u)=>{let m=y.setInterval(()=>{M||f()},u);return xt.add(m),m},ve=f=>{y.clearTimeout(f),V.delete(f)},zt=f=>{y.clearInterval(f),xt.delete(f)},nt=f=>f==="body"||f==="html"?J:Z.querySelector(f),U=new Proxy(P,{get(f,u){if(u==="body"||u==="documentElement")return J;if(u==="activeElement")return Z.activeElement;if(u==="getElementById")return D=>Z.getElementById(D);if(u==="querySelector")return nt;if(u==="querySelectorAll")return D=>Z.querySelectorAll(D);if(u==="addEventListener")return(D,K,Y)=>{D==="DOMContentLoaded"?ut.push(K):et(P,D,K,Y)};if(u==="removeEventListener")return P.removeEventListener.bind(P);let m=Reflect.get(f,u,f);return typeof m=="function"?m.bind(f):m}}),B=()=>v.reducedMotion??y.matchMedia("(prefers-reduced-motion: reduce)").matches,ie=()=>{if(!P.hidden&&!B()){let f=[...Gt];Gt.clear(),f.forEach(me)}};et(P,"visibilitychange",ie);let Yt=f=>{let u=y.matchMedia(f);return new Proxy(u,{get(m,D){if(D==="matches"&&f.includes("prefers-reduced-motion"))return B();if(D==="addEventListener")return(Y,O)=>et(u,Y,O);let K=Reflect.get(m,D,m);return typeof K=="function"?K.bind(m):K}})},jt=new Proxy(y,{get(f,u){if(u==="document")return U;if(u==="innerWidth")return F.offsetWidth;if(u==="innerHeight")return o.height;if(u==="requestAnimationFrame")return me;if(u==="cancelAnimationFrame")return Ue;if(u==="setTimeout")return yt;if(u==="clearTimeout")return ve;if(u==="setInterval")return dt;if(u==="clearInterval")return zt;if(u==="matchMedia")return Yt;if(u==="addEventListener")return(D,K,Y)=>et(y,D,K,Y);let m=Reflect.get(f,u,f);return typeof m=="function"?m.bind(f):m}}),Zt=()=>{let f=W.clientWidth||o.width;_=o.responsive?1:Math.min(1,f/o.width);let u=v.height??o.height;W.style.setProperty("--motion-height",`${u}px`),F.style.width=`${o.responsive?f:Math.max(o.width,f)}px`,F.style.height=o.responsive?"auto":`${u}px`,F.style.minHeight=o.responsive?`${u}px`:"0",F.style.transform=`scale(${_})`,J.style.minHeight=`${u}px`,W.style.height=o.responsive?"auto":`${u*_}px`,W.dataset.reducedMotion=String(B())},Dt=new y.ResizeObserver(Zt);Dt.observe(W),Zt();let ne=class extends y.ResizeObserver{constructor(f){super(f),Ut.add(this)}},re=class extends y.IntersectionObserver{constructor(f,u){super(f,u),Ut.add(this)}},tt={element:W,root:Z,update(f){M||(v={...v,...f},Zt(),ie())},destroy(){M||(M=!0,it.forEach(f=>y.cancelAnimationFrame(f)),V.forEach(f=>y.clearTimeout(f)),xt.forEach(f=>y.clearInterval(f)),Dt.disconnect(),Ut.forEach(f=>f.disconnect()),Qt.forEach(({target:f,type:u,listener:m,options:D})=>f.removeEventListener(u,m,D)),Lt.reverse().forEach(f=>f()),Z.querySelectorAll("dialog[open]").forEach(f=>f.close()),W.remove(),it.clear(),Gt.clear(),V.clear(),xt.clear())}};return{...tt,controller:tt,body:J,frame:F,document:U,window:jt,on:et,reduced:B,requestAnimationFrame:me,cancelAnimationFrame:Ue,setTimeout:yt,clearTimeout:ve,setInterval:dt,clearInterval:zt,ResizeObserver:ne,IntersectionObserver:re,matchMedia:Yt,addCleanup(f){Lt.push(f)},ready(){ut.splice(0).forEach(f=>{let u=new Event("DOMContentLoaded");typeof f=="function"?f.call(U,u):f.handleEvent(u)})},point(f){let u=F.getBoundingClientRect();return{x:(f.clientX-u.x)/_,y:(f.clientY-u.y)/_}},rect(f){let u=f.getBoundingClientRect(),m=F.getBoundingClientRect();return{x:(u.x-m.x)/_,y:(u.y-m.y)/_,left:(u.left-m.left)/_,top:(u.top-m.top)/_,right:(u.right-m.left)/_,bottom:(u.bottom-m.top)/_,width:u.width/_,height:u.height/_}}}}var ns={type:"change"},T0={type:"start"},ls={type:"end"},We=new Bo,rs=new No,Zs=Math.cos(70*Mt.DEG2RAD),G=new R,ot=2*Math.PI,I={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_0=1e-6,Ve=class extends Ko{constructor(o,l=null){super(o,l),this.state=I.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Nt.ROTATE,MIDDLE:Nt.DOLLY,RIGHT:Nt.PAN},this.touches={ONE:Wt.ROTATE,TWO:Wt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Rt,this._lastTargetPosition=new R,this._quat=new Rt().setFromUnitVectors(o.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new R0,this._sphericalDelta=new R0,this._scale=1,this._panOffset=new R,this._rotateStart=new $,this._rotateEnd=new $,this._rotateDelta=new $,this._panStart=new $,this._panEnd=new $,this._panDelta=new $,this._dollyStart=new $,this._dollyEnd=new $,this._dollyDelta=new $,this._dollyDirection=new R,this._mouse=new $,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$s.bind(this),this._onPointerDown=Ks.bind(this),this._onPointerUp=Xs.bind(this),this._onContextMenu=i2.bind(this),this._onMouseWheel=e2.bind(this),this._onKeyDown=o2.bind(this),this._onTouchStart=s2.bind(this),this._onTouchMove=a2.bind(this),this._onMouseDown=Js.bind(this),this._onMouseMove=t2.bind(this),this._interceptControlDown=n2.bind(this),this._interceptControlUp=r2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(o){this._cursorStyle=o,o==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(o){super.connect(o),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(o){o.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=o}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ns),this.update(),this.state=I.NONE}pan(o,l){this._pan(o,l),this.update()}dollyIn(o){this._dollyIn(o),this.update()}dollyOut(o){this._dollyOut(o),this.update()}rotateLeft(o){this._rotateLeft(o),this.update()}rotateUp(o){this._rotateUp(o),this.update()}update(o=null){let l=this.object.position;G.copy(l).sub(this.target),G.applyQuaternion(this._quat),this._spherical.setFromVector3(G),this.autoRotate&&this.state===I.NONE&&this._rotateLeft(this._getAutoRotationAngle(o)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let v=this.minAzimuthAngle,M=this.maxAzimuthAngle;isFinite(v)&&isFinite(M)&&(v<-Math.PI?v+=ot:v>Math.PI&&(v-=ot),M<-Math.PI?M+=ot:M>Math.PI&&(M-=ot),v<=M?this._spherical.theta=Math.max(v,Math.min(M,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(v+M)/2?Math.max(v,this._spherical.theta):Math.min(M,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let _=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let P=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),_=P!=this._spherical.radius}if(G.setFromSpherical(this._spherical),G.applyQuaternion(this._quatInverse),l.copy(this.target).add(G),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let P=null;if(this.object.isPerspectiveCamera){let y=G.length();P=this._clampDistance(y*this._scale);let W=y-P;this.object.position.addScaledVector(this._dollyDirection,W),this.object.updateMatrixWorld(),_=!!W}else if(this.object.isOrthographicCamera){let y=new R(this._mouse.x,this._mouse.y,0);y.unproject(this.object);let W=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),_=W!==this.object.zoom;let Z=new R(this._mouse.x,this._mouse.y,0);Z.unproject(this.object),this.object.position.sub(Z).add(y),this.object.updateMatrixWorld(),P=G.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;P!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(P).add(this.object.position):(We.origin.copy(this.object.position),We.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(We.direction))<Zs?this.object.lookAt(this.target):(rs.setFromNormalAndCoplanarPoint(this.object.up,this.target),We.intersectPlane(rs,this.target))))}else if(this.object.isOrthographicCamera){let P=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),P!==this.object.zoom&&(this.object.updateProjectionMatrix(),_=!0)}return this._scale=1,this._performCursorZoom=!1,_||this._lastPosition.distanceToSquared(this.object.position)>_0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_0||this._lastTargetPosition.distanceToSquared(this.target)>_0?(this.dispatchEvent(ns),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(o){return o!==null?ot/60*this.autoRotateSpeed*o:ot/60/60*this.autoRotateSpeed}_getZoomScale(o){let l=Math.abs(o*.01);return Math.pow(.95,this.zoomSpeed*l)}_rotateLeft(o){this._sphericalDelta.theta-=o}_rotateUp(o){this._sphericalDelta.phi-=o}_panLeft(o,l){G.setFromMatrixColumn(l,0),G.multiplyScalar(-o),this._panOffset.add(G)}_panUp(o,l){this.screenSpacePanning===!0?G.setFromMatrixColumn(l,1):(G.setFromMatrixColumn(l,0),G.crossVectors(this.object.up,G)),G.multiplyScalar(o),this._panOffset.add(G)}_pan(o,l){let v=this.domElement;if(this.object.isPerspectiveCamera){let M=this.object.position;G.copy(M).sub(this.target);let _=G.length();_*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*o*_/v.clientHeight,this.object.matrix),this._panUp(2*l*_/v.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(o*(this.object.right-this.object.left)/this.object.zoom/v.clientWidth,this.object.matrix),this._panUp(l*(this.object.top-this.object.bottom)/this.object.zoom/v.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(o){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=o:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(o){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=o:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(o,l){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let v=this.domElement.getBoundingClientRect(),M=o-v.left,_=l-v.top,P=v.width,y=v.height;this._mouse.x=M/P*2-1,this._mouse.y=-(_/y)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(o){return Math.max(this.minDistance,Math.min(this.maxDistance,o))}_handleMouseDownRotate(o){this._rotateStart.set(o.clientX,o.clientY)}_handleMouseDownDolly(o){this._updateZoomParameters(o.clientX,o.clientX),this._dollyStart.set(o.clientX,o.clientY)}_handleMouseDownPan(o){this._panStart.set(o.clientX,o.clientY)}_handleMouseMoveRotate(o){this._rotateEnd.set(o.clientX,o.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let l=this.domElement;this._rotateLeft(ot*this._rotateDelta.x/l.clientHeight),this._rotateUp(ot*this._rotateDelta.y/l.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(o){this._dollyEnd.set(o.clientX,o.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(o){this._panEnd.set(o.clientX,o.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(o){this._updateZoomParameters(o.clientX,o.clientY),o.deltaY<0?this._dollyIn(this._getZoomScale(o.deltaY)):o.deltaY>0&&this._dollyOut(this._getZoomScale(o.deltaY)),this.update()}_handleKeyDown(o){let l=!1;switch(o.code){case this.keys.UP:o.ctrlKey||o.metaKey||o.shiftKey?this.enableRotate&&this._rotateUp(ot*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),l=!0;break;case this.keys.BOTTOM:o.ctrlKey||o.metaKey||o.shiftKey?this.enableRotate&&this._rotateUp(-ot*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),l=!0;break;case this.keys.LEFT:o.ctrlKey||o.metaKey||o.shiftKey?this.enableRotate&&this._rotateLeft(ot*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),l=!0;break;case this.keys.RIGHT:o.ctrlKey||o.metaKey||o.shiftKey?this.enableRotate&&this._rotateLeft(-ot*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),l=!0;break}l&&(o.preventDefault(),this.update())}_handleTouchStartRotate(o){if(this._pointers.length===1)this._rotateStart.set(o.pageX,o.pageY);else{let l=this._getSecondPointerPosition(o),v=.5*(o.pageX+l.x),M=.5*(o.pageY+l.y);this._rotateStart.set(v,M)}}_handleTouchStartPan(o){if(this._pointers.length===1)this._panStart.set(o.pageX,o.pageY);else{let l=this._getSecondPointerPosition(o),v=.5*(o.pageX+l.x),M=.5*(o.pageY+l.y);this._panStart.set(v,M)}}_handleTouchStartDolly(o){let l=this._getSecondPointerPosition(o),v=o.pageX-l.x,M=o.pageY-l.y,_=Math.sqrt(v*v+M*M);this._dollyStart.set(0,_)}_handleTouchStartDollyPan(o){this.enableZoom&&this._handleTouchStartDolly(o),this.enablePan&&this._handleTouchStartPan(o)}_handleTouchStartDollyRotate(o){this.enableZoom&&this._handleTouchStartDolly(o),this.enableRotate&&this._handleTouchStartRotate(o)}_handleTouchMoveRotate(o){if(this._pointers.length==1)this._rotateEnd.set(o.pageX,o.pageY);else{let v=this._getSecondPointerPosition(o),M=.5*(o.pageX+v.x),_=.5*(o.pageY+v.y);this._rotateEnd.set(M,_)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let l=this.domElement;this._rotateLeft(ot*this._rotateDelta.x/l.clientHeight),this._rotateUp(ot*this._rotateDelta.y/l.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(o){if(this._pointers.length===1)this._panEnd.set(o.pageX,o.pageY);else{let l=this._getSecondPointerPosition(o),v=.5*(o.pageX+l.x),M=.5*(o.pageY+l.y);this._panEnd.set(v,M)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(o){let l=this._getSecondPointerPosition(o),v=o.pageX-l.x,M=o.pageY-l.y,_=Math.sqrt(v*v+M*M);this._dollyEnd.set(0,_),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let P=(o.pageX+l.x)*.5,y=(o.pageY+l.y)*.5;this._updateZoomParameters(P,y)}_handleTouchMoveDollyPan(o){this.enableZoom&&this._handleTouchMoveDolly(o),this.enablePan&&this._handleTouchMovePan(o)}_handleTouchMoveDollyRotate(o){this.enableZoom&&this._handleTouchMoveDolly(o),this.enableRotate&&this._handleTouchMoveRotate(o)}_addPointer(o){this._pointers.push(o.pointerId)}_removePointer(o){delete this._pointerPositions[o.pointerId];for(let l=0;l<this._pointers.length;l++)if(this._pointers[l]==o.pointerId){this._pointers.splice(l,1);return}}_isTrackingPointer(o){for(let l=0;l<this._pointers.length;l++)if(this._pointers[l]==o.pointerId)return!0;return!1}_trackPointer(o){let l=this._pointerPositions[o.pointerId];l===void 0&&(l=new $,this._pointerPositions[o.pointerId]=l),l.set(o.pageX,o.pageY)}_getSecondPointerPosition(o){let l=o.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[l]}_customWheelEvent(o){let l=o.deltaMode,v={clientX:o.clientX,clientY:o.clientY,deltaY:o.deltaY};switch(l){case 1:v.deltaY*=16;break;case 2:v.deltaY*=100;break}return o.ctrlKey&&!this._controlActive&&(v.deltaY*=10),v}};function Ks(Q){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(Q.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(Q)&&(this._addPointer(Q),Q.pointerType==="touch"?this._onTouchStart(Q):this._onMouseDown(Q),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $s(Q){this.enabled!==!1&&(Q.pointerType==="touch"?this._onTouchMove(Q):this._onMouseMove(Q))}function Xs(Q){switch(this._removePointer(Q),this._pointers.length){case 0:this.domElement.releasePointerCapture(Q.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ls),this.state=I.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let o=this._pointers[0],l=this._pointerPositions[o];this._onTouchStart({pointerId:o,pageX:l.x,pageY:l.y});break}}function Js(Q){let o;switch(Q.button){case 0:o=this.mouseButtons.LEFT;break;case 1:o=this.mouseButtons.MIDDLE;break;case 2:o=this.mouseButtons.RIGHT;break;default:o=-1}switch(o){case Nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(Q),this.state=I.DOLLY;break;case Nt.ROTATE:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(Q),this.state=I.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(Q),this.state=I.ROTATE}break;case Nt.PAN:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(Q),this.state=I.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(Q),this.state=I.PAN}break;default:this.state=I.NONE}this.state!==I.NONE&&this.dispatchEvent(T0)}function t2(Q){switch(this.state){case I.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(Q);break;case I.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(Q);break;case I.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(Q);break}}function e2(Q){this.enabled===!1||this.enableZoom===!1||this.state!==I.NONE||(Q.preventDefault(),this.dispatchEvent(T0),this._handleMouseWheel(this._customWheelEvent(Q)),this.dispatchEvent(ls))}function o2(Q){this.enabled!==!1&&this._handleKeyDown(Q)}function s2(Q){switch(this._trackPointer(Q),this._pointers.length){case 1:switch(this.touches.ONE){case Wt.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(Q),this.state=I.TOUCH_ROTATE;break;case Wt.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(Q),this.state=I.TOUCH_PAN;break;default:this.state=I.NONE}break;case 2:switch(this.touches.TWO){case Wt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(Q),this.state=I.TOUCH_DOLLY_PAN;break;case Wt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(Q),this.state=I.TOUCH_DOLLY_ROTATE;break;default:this.state=I.NONE}break;default:this.state=I.NONE}this.state!==I.NONE&&this.dispatchEvent(T0)}function a2(Q){switch(this._trackPointer(Q),this.state){case I.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(Q),this.update();break;case I.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(Q),this.update();break;case I.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(Q),this.update();break;case I.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(Q),this.update();break;default:this.state=I.NONE}}function i2(Q){this.enabled!==!1&&Q.preventDefault()}function n2(Q){Q.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function r2(Q){Q.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var qe=class extends Oe{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let o=new Tt;o.deleteAttribute("uv");let l=new pe({side:Ie}),v=new pe,M=new fe(16777215,900,28,2);M.position.set(.418,16.199,.3),this.add(M);let _=new k(o,l);_.position.set(-.757,13.219,.717),_.scale.set(31.713,28.305,28.591),this.add(_);let P=new de(o,v,6),y=new Oo;y.position.set(-10.906,2.009,1.846),y.rotation.set(0,-.195,0),y.scale.set(2.328,7.905,4.651),y.updateMatrix(),P.setMatrixAt(0,y.matrix),y.position.set(-5.607,-.754,-.758),y.rotation.set(0,.994,0),y.scale.set(1.97,1.534,3.955),y.updateMatrix(),P.setMatrixAt(1,y.matrix),y.position.set(6.167,.857,7.803),y.rotation.set(0,.561,0),y.scale.set(3.927,6.285,3.687),y.updateMatrix(),P.setMatrixAt(2,y.matrix),y.position.set(-2.017,.018,6.124),y.rotation.set(0,.333,0),y.scale.set(2.002,4.566,2.064),y.updateMatrix(),P.setMatrixAt(3,y.matrix),y.position.set(2.291,-.756,-2.621),y.rotation.set(0,-.286,0),y.scale.set(1.546,1.552,1.496),y.updateMatrix(),P.setMatrixAt(4,y.matrix),y.position.set(-2.193,-.369,-5.547),y.rotation.set(0,.516,0),y.scale.set(3.875,3.487,2.986),y.updateMatrix(),P.setMatrixAt(5,y.matrix),this.add(P);let W=new k(o,se(50));W.position.set(-16.116,14.37,8.208),W.scale.set(.1,2.428,2.739),this.add(W);let Z=new k(o,se(50));Z.position.set(-16.109,18.021,-8.207),Z.scale.set(.1,2.425,2.751),this.add(Z);let X=new k(o,se(17));X.position.set(14.904,12.198,-1.832),X.scale.set(.15,4.265,6.331),this.add(X);let F=new k(o,se(43));F.position.set(-.462,8.89,14.52),F.scale.set(4.38,5.441,.088),this.add(F);let J=new k(o,se(20));J.position.set(3.235,11.486,-12.541),J.scale.set(2.5,2,.1),this.add(J);let it=new k(o,se(100));it.position.set(0,20,0),it.scale.set(1,.1,1),this.add(it)}dispose(){let o=new Set;this.traverse(l=>{l.isMesh&&(o.add(l.geometry),o.add(l.material))});for(let l of o)l.dispose()}};function se(Q){return new Uo({color:0,emissive:16777215,emissiveIntensity:Q})}function cs(Q,o={}){let l=is(Q,{markup:`\r
<canvas id="c" tabindex="0" role="img" aria-label="\u51AC\u591C\u6781\u5149\u7C92\u5B50\u5723\u8BDE\u6811\uFF0C\u62D6\u52A8\u65CB\u8F6C\uFF0C\u6EDA\u8F6E\u7F29\u653E"></canvas>\r
\r
<div id="code"><div class="bar"><i></i><i></i><i></i></div><div class="tab">aurora-tree.glsl.js \u2014 WebGL2</div><pre id="codePre"></pre></div>\r
\r
<svg id="sig" xmlns="http://www.w3.org/2000/svg" viewBox="0 -110 720 160">\r
  <defs>\r
    <radialGradient id="nibGrad">\r
      <stop offset="0" stop-color="#ffffff" stop-opacity="1"/>\r
      <stop offset=".35" stop-color="#cfe6ff" stop-opacity=".75"/>\r
      <stop offset="1" stop-color="#6fa8ff" stop-opacity="0"/>\r
    </radialGradient>\r
  </defs>\r
  <g id="sigStroke"></g>\r
  <g id="sigFill"></g>\r
  <g id="nib" style="opacity:0"><circle r="13" fill="url(#nibGrad)"/><circle r="2.6" fill="#fff"/></g>\r
</svg>\r
\r
<div id="hudZone">\r
  <div id="hud">\r
    <button id="bReplay" title="\u91CD\u64AD\u5F00\u573A">\u21BB \u91CD\u64AD</button>\r
    <button id="bPause" title="\u6682\u505C / \u7EE7\u7EED">\u275A\u275A \u6682\u505C</button>\r
    <button id="bQuality" title="\u753B\u8D28\u5207\u6362">\u753B\u8D28 \xB7 \u6807\u51C6 15\u4E07</button>\r
    <button id="bCode" title="\u4EE3\u7801\u6C1B\u56F4\u5C42">\u4EE3\u7801\u5C42 \xB7 \u5173</button>\r
  </div>\r
</div>\r
<div id="err" role="status" aria-live="polite"></div>\r
\r
`,css:`\r
  html,body{margin:0;height:100%;background:#02040b;overflow:hidden;}\r
  body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;}\r
  #c{position:fixed;inset:0;width:100cqw;height:100cqh;display:block;outline:none;}\r
\r
  /* ---------- code ambience layer ---------- */\r
  #code{position:fixed;left:0;top:0;bottom:0;width:50cqw;z-index:2;pointer-events:none;\r
    background:linear-gradient(90deg,rgba(4,7,16,.80) 0%,rgba(4,7,16,.55) 45%,rgba(4,7,16,0) 100%);\r
    -webkit-mask-image:linear-gradient(90deg,#000 0%,#000 50%,transparent 100%);\r
            mask-image:linear-gradient(90deg,#000 0%,#000 50%,transparent 100%);\r
    opacity:0;transition:opacity .8s ease;overflow:hidden;}\r
  #code.on{opacity:.92;}\r
  #code .bar{display:flex;gap:7px;padding:16px 22px 6px;}\r
  #code .bar i{width:10px;height:10px;border-radius:50%;display:block;opacity:.75}\r
  #code .bar i:nth-child(1){background:#ff5f57}#code .bar i:nth-child(2){background:#febc2e}#code .bar i:nth-child(3){background:#28c840}\r
  #code .tab{font:11px/1 Menlo,Consolas,monospace;color:#7f93b5;padding:4px 22px 10px;letter-spacing:.04em}\r
  #codePre{margin:0;padding:0 22px 40px;font:12.5px/1.6 "JetBrains Mono","Fira Code",Menlo,Consolas,monospace;\r
    color:#9fb3d6;white-space:pre;height:calc(100% - 70px);overflow:hidden;}\r
  #codePre .k{color:#c792ea}#codePre .s{color:#c3e88d}#codePre .n{color:#f78c6c}\r
  #codePre .c{color:#56688a;font-style:italic}#codePre .f{color:#82aaff}#codePre .t{color:#ffcb6b}\r
  #codePre .cur{display:inline-block;width:7px;height:14px;background:#9fd2ff;vertical-align:-2px;animation:blink 1s steps(1) infinite}\r
  @keyframes blink{50%{opacity:0}}\r
\r
  /* ---------- signature ---------- */\r
  #sig{position:fixed;left:50%;bottom:1.6cqh;transform:translateX(-50%);width:min(28cqw,560px);height:auto;\r
    z-index:3;pointer-events:none;overflow:visible;\r
    filter:drop-shadow(0 0 3px rgba(205,228,255,.95)) drop-shadow(0 0 12px rgba(120,170,255,.55));}\r
  #sig .st{fill:none;stroke:#eef6ff;stroke-width:1.15;stroke-linecap:round;stroke-linejoin:round;}\r
  #sig .fl{fill:#f2f8ff;fill-opacity:0;stroke:none;}\r
\r
  /* ---------- control capsule ---------- */\r
  #hudZone{position:fixed;right:0;bottom:0;width:470px;max-width:100cqw;height:130px;z-index:10;}\r
  #hud{position:absolute;right:22px;bottom:22px;display:flex;gap:2px;padding:5px;border-radius:999px;\r
    background:rgba(12,20,40,.42);border:1px solid rgba(170,205,255,.16);\r
    -webkit-backdrop-filter:blur(14px) saturate(1.3);backdrop-filter:blur(14px) saturate(1.3);\r
    box-shadow:0 8px 30px rgba(0,0,0,.35);opacity:0;transform:translateY(8px);\r
    transition:opacity .35s ease,transform .35s ease;}\r
  #hudZone:hover #hud,#hud:focus-within{opacity:1;transform:none;}\r
  #hud button{appearance:none;border:0;background:transparent;color:#dbe7ff;font-size:12px;letter-spacing:.02em;\r
    padding:8px 14px;border-radius:999px;cursor:pointer;white-space:nowrap;transition:background .2s,color .2s;}\r
  #hud button:hover{background:rgba(255,255,255,.09);}\r
  #hud button.on{color:#ffd796;}\r
  #err{position:fixed;left:12px;top:12px;z-index:20;color:#ff9b9b;font:12px/1.4 monospace;white-space:pre-wrap;max-width:80cqw;pointer-events:none}\r

    .motion-frame{container-type:size;height:var(--motion-height)!important}
    .motion-body{height:100%;background:#02040b}
    #c{width:100%;height:100%;touch-action:none}
    #hud{right:12px;bottom:12px;max-width:calc(100cqw - 24px);flex-wrap:wrap;justify-content:center}
    #hud button{min-height:40px;padding:8px 12px}
    #hud button:focus-visible{outline:2px solid #dbe7ff;outline-offset:1px}
    @media(hover:none){#hud{opacity:1;transform:none}}
    @container(max-width:500px){#sig{width:64cqw;bottom:85px}#code{width:90cqw}#hudZone{height:90px}}
  `,width:1200,height:750,responsive:!0},o),{document:v,window:M,requestAnimationFrame:_,cancelAnimationFrame:P,setTimeout:y,clearTimeout:W,ResizeObserver:Z}=l,X=l.frame.clientWidth,F=o.height??750,J,it=!1,Gt=!0,Ge=v.getElementById("err"),V=10.6,xt=4.2,Ut=9,Lt={std:15e4,ultra:3e5},ut=.6,Qt=2.85,et=3.2,me=3.55,Ue=4.8,yt=5.85,dt=8.4,ve=8.95,zt=2.8;function nt(t){return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}let U=(t,e,a)=>Math.min(a,Math.max(e,t)),B=(t,e,a)=>{let s=U((a-t)/(e-t),0,1);return s*s*(3-2*s)},ie=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,Yt=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;function jt(t){let e=U((t-.3)/(V-.3),0,1);return xt*(1-e)*.97+.1}function Zt(t,e=new R){let a=.4+t*10.2,s=jt(a)*1.2+.45+.15*(.5+.5*Math.sin(t*Math.PI*14)),i=t*4.5*Math.PI*2+.4;return e.set(Math.cos(i)*s,a,Math.sin(i)*s)}let Dt=new R(0,6,0);function ne(t,e=new R){let a=ie(U(t,0,1));return Zt(a,e),e.lerpVectors(Dt,e.clone(),B(0,.12,t))}let re=v.getElementById("c"),tt=new Xo({canvas:re,antialias:!1,powerPreference:"high-performance"}),f=Math.min(M.devicePixelRatio||1,2);tt.setPixelRatio(f),tt.setSize(X,F),tt.toneMapping=Co,tt.toneMappingExposure=1,tt.outputColorSpace=E0,tt.setClearColor(132107,1);let u=new Oe;u.fog=new Fo(1320006,.021);let m=new jo(38,X/F,.05,1200),D=new R(0,5.6,0);function K(t){let e=Math.tan(Mt.degToRad(19));return Math.max(15,12.8/t)/(2*e)}let Y=K(X/F);{let t=new R(0,-.062,1).normalize();m.position.copy(D).addScaledVector(t,Y)}m.lookAt(D);let O=new Ve(m,re);O.target.copy(D),O.enableDamping=!0,O.dampingFactor=.05,O.enablePan=!1,O.minDistance=7,O.maxDistance=48,O.maxPolarAngle=Math.PI*.56,O.minPolarAngle=Math.PI*.18,O.rotateSpeed=.55,O.zoomSpeed=.7,O.update();let pt=new ts(tt);pt.setPixelRatio(f),pt.setSize(X,F),pt.addPass(new es(u,m));let P0=new os(new $(X,F),.62,.5,.42);pt.addPass(P0);let us={uniforms:{tDiffuse:{value:null},uFlash:{value:0},uFlashY:{value:.6},uT:{value:0},uVig:{value:.95}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uFlash, uFlashY, uT, uVig; varying vec2 vUv;
    float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float band = exp(-pow((vUv.y - uFlashY)*7.5, 2.0));
      float thin = exp(-pow((vUv.y - uFlashY)*60.0, 2.0));
      c += uFlash * vec3(0.42, 0.66, 1.0) * (0.22 + 0.85*band + 1.6*thin);
      vec2 q = (vUv - 0.5)*vec2(1.0, 1.18);
      c *= clamp(1.0 - dot(q,q)*uVig, 0.0, 1.0);
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`},Qe=new Jo(us);pt.addPass(Qe),pt.addPass(new ss);let A={uT:{value:0},uPx:{value:1},uWaveY:{value:-10},uAspect:{value:X/F},uPR:{value:f},uFade:{value:0},uAur:{value:.3}};function S0(){let t=new $;tt.getDrawingBufferSize(t),A.uPx.value=t.y*.5/Math.tan(Mt.degToRad(m.fov/2))}S0();let A0=`
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float hash13(vec3 p3){ p3 = fract(p3*0.1031); p3 += dot(p3, p3.zyx+31.32); return fract((p3.x+p3.y)*p3.z); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash12(i), hash12(i+vec2(1.0,0.0)), u.x), mix(hash12(i+vec2(0.0,1.0)), hash12(i+vec2(1.0,1.0)), u.x), u.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for(int i=0;i<4;i++){ v += a*vnoise(p); p = m*p; a *= 0.5; } return v; }
`,H0=t=>`
float auroraR(float phi, float t, float base, float sd){
  vec2 cs = vec2(cos(phi), sin(phi));
  return base + 0.30*sin(2.0*phi + t*0.045 + sd) + 0.16*sin(5.0*phi - t*0.032 + 1.3 + sd) + 0.07*sin(11.0*phi + t*0.08 + sd)
              + (vnoise(cs*2.2 + vec2(t*0.02, sd*3.0)) - 0.5)*0.45;
}
vec2 cs2(float a){ return vec2(cos(a), sin(a)); }
vec3 aurora(vec3 dir, float t){
  vec3 acc = vec3(0.0);
  if(dir.y < 0.0) return acc;
  float phi = atan(dir.x, -dir.z);
  // vertical ray striations, seamless all the way round (noise sampled on circles)
  float r1 = vnoise(cs2(phi + t*0.0090)*36.0  + vec2(0.0, t*0.05));
  float r2 = vnoise(cs2(phi - t*0.0060)*92.0  + vec2(3.1, t*0.09));
  float r3 = vnoise(cs2(phi + t*0.0043)*210.0 + vec2(7.7, 0.0));
  float rays = 0.5*r1 + 0.32*r2 + 0.18*r3;
  float pulse = 0.62 + 0.38*sin(phi*5.0 - t*0.5) * sin(phi*2.0 + t*0.21);
  float gap2 = smoothstep(-0.4, 0.6, sin(phi*2.0 + 0.6 + t*0.01));
  float dither = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float rA = auroraR(phi, t, 1.72, 0.0), rB = auroraR(phi + 1.0, t*0.8, 2.5, 3.0);
  float hz = length(dir.xz)/(dir.y + 0.35);
  for(int i=0;i<${t};i++){
    float k = (float(i) + dither)/float(${t});
    float L = hz*(1.0 + k);
    float s1 = L - rA, s2 = L - rB;
    float line = exp(-s1*s1/0.009) + 0.5*exp(-s2*s2/0.006)*gap2;
    float band = line*(0.42 + 0.8*rays);
    float b = smoothstep(0.55, 0.95, band) + band*0.2;
    vec3 c = mix(vec3(0.10,0.85,0.62), vec3(0.45,0.35,0.95), smoothstep(0.06, 0.8, k));
    c += vec3(0.55, 0.12, 0.35)*exp(-k*40.0)*0.5;           // thin magenta fringe on the lower hem
    acc += c*b*pow(1.0 - k, 1.5);
  }
  acc /= float(${t});
  acc *= pulse;
  float hm = smoothstep(0.0, 0.12, dir.y);
  return acc*hm*3.0*uAur;
}
vec3 skyBase(vec3 d){
  float h = d.y;
  vec3 top = vec3(0.0016, 0.0034, 0.0105);
  vec3 hor = vec3(0.0070, 0.0180, 0.0580);
  vec3 col = mix(hor, top, smoothstep(0.0, 0.6, h));
  col = mix(col, hor*0.55, smoothstep(0.0, -0.25, h));
  col += vec3(0.006, 0.016, 0.045)*exp(-abs(h)*12.0);
  col += vec3(0.010, 0.020, 0.018)*exp(-max(h, 0.0)*7.0)*0.6;   // faint green airglow
  return col;
}`,Kt=`
varying vec3 vCol; varying float vA;
void main(){
  vec2 q = gl_PointCoord*2.0 - 1.0; float d2 = dot(q,q);
  if(d2 > 1.0) discard;
  float g = exp(-d2*6.0); float core = exp(-d2*22.0);
  gl_FragColor = vec4(vCol*(g*0.6 + core*0.85), vA);
}`,Ye=`
#ifdef MIRROR
  wp.y = -wp.y;
  wp.x += sin(wp.y*2.3 + uT*1.3)*0.03;
  a *= 0.55*exp(wp.y*0.10);
#endif`;function k0(t,e,a,s){return new It({uniforms:a,vertexShader:t,fragmentShader:e,defines:s?{MIRROR:1}:{},transparent:!0,depthWrite:!1,depthTest:!0,blending:ze})}function $t(t,e,a,s,i,r,n){let c=new Be(e,k0(a,s,i,!1));c.frustumCulled=!1,c.renderOrder=r,t.add(c);let h=null;return n&&(h=new Be(e,k0(a,s,i,!0)),h.frustumCulled=!1,h.renderOrder=1,t.add(h)),{main:c,mirror:h}}let le=new k(new oe(500,64,32),new It({uniforms:{uT:A.uT,uFade:A.uFade,uAur:A.uAur},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
      uniform float uT, uFade, uAur; varying vec3 vDir;
      ${A0}
      ${H0(22)}
      void main(){
        vec3 d = normalize(vDir); float h = d.y;
        vec3 col = skyBase(d);
        float phi = atan(d.x, -d.z), el = asin(clamp(h, -1.0, 1.0));
        float above = smoothstep(0.0, 0.08, h);
        // Milky Way: dusty band along a tilted great circle with dark lanes
        vec3 mwN = normalize(vec3(0.55, 0.32, 0.77));
        float mwd = dot(d, mwN);
        float mw = exp(-mwd*mwd/0.02);
        float dust = fbm(d.xy*5.0 + d.z*3.0);
        float lanes = smoothstep(0.5, 0.72, fbm(d.zx*11.0 + d.y*4.0));
        col += vec3(0.016, 0.018, 0.040)*mw*(0.35 + dust)*(1.0 - 0.7*lanes*mw)*above;
        // stars: fine field + bright stars with a tiny cross, colour temperature, twinkle
        float starA = 0.0; vec3 starC = vec3(0.0);
        {
          vec3 q = d*230.0; vec3 id = floor(q); float r = hash13(id);
          float th = 0.9965 - mw*0.004;
          if(r > th){ vec3 f = fract(q) - 0.5; float s = smoothstep(0.42, 0.0, length(f))*0.8;
            float tw = 0.75 + 0.25*sin(uT*(0.6 + r*6.0) + r*77.0);
            starC += mix(vec3(1.0, 0.85, 0.7), vec3(0.7, 0.82, 1.0), hash13(id + 3.1))*s*tw*0.55; }
        }
        {
          vec3 q = d*120.0; vec3 id = floor(q); float r = hash13(id);
          if(r > 0.9965){ vec3 f = fract(q) - 0.5; float l = length(f);
            float s = smoothstep(0.22, 0.0, l) + 0.35*smoothstep(0.03, 0.0, min(abs(f.x), abs(f.y)))*smoothstep(0.45, 0.0, l);
            float tw = 0.75 + 0.25*sin(uT*(0.5 + r*5.0) + r*53.0);
            starC += mix(vec3(1.0, 0.9, 0.78), vec3(0.75, 0.86, 1.0), hash13(id + 9.7))*s*tw*1.6; }
        }
        col += starC*above*smoothstep(0.01, 0.2, h);
        // shooting star every ~6.5 s once the celebration starts
        {
          float ms = floor(uT/6.5), mt = uT - ms*6.5 - 1.2;
          if(uT > 9.0 && mt > 0.0 && mt < 0.85){
            float a1 = hash12(vec2(ms, 1.7)), a2 = hash12(vec2(ms, 4.3));
            vec2 st = vec2(-0.55 + 1.1*a1, 0.36 + 0.2*a2);
            vec2 v = vec2(a1 < 0.5 ? 0.55 : -0.55, -0.2);
            vec2 head = st + v*mt, tail = head - v*0.3;
            vec2 qq = vec2(phi, el), pa = qq - tail, ba = head - tail;
            float hh = clamp(dot(pa, ba)/dot(ba, ba), 0.0, 1.0);
            float dd = length(pa - ba*hh);
            col += vec3(0.8, 0.9, 1.0)*exp(-dd*dd/0.0000028)*hh*hh*sin(3.14159*mt/0.85)*2.4;
          }
        }
        vec3 aur = aurora(d, uT);
        col += aur;
        // low drifting cloud wisps near the horizon, faintly lit by the aurora
        vec2 cp = d.xz/(h + 0.09);
        float cl = fbm(cp*0.55 + vec2(uT*0.012, uT*0.004));
        float cm = smoothstep(0.52, 0.78, cl)*smoothstep(0.01, 0.06, h)*(1.0 - smoothstep(0.14, 0.3, h));
        vec3 cloudC = vec3(0.008, 0.016, 0.040) + vec3(0.03, 0.12, 0.1)*uAur*0.35;
        col = mix(col, cloudC, cm*0.7);
        gl_FragColor = vec4(col*uFade, 1.0);
      }`,side:Ie,depthWrite:!1,depthTest:!1,fog:!1}));le.renderOrder=-10,le.frustumCulled=!1,u.add(le);function ds(){let t=nt(7741),e=[],a=[];for(let s=0;s<16;s++)a.push([(-1+2*(s+t()*.8)/16)*60,-30-t()*30]);for(let s=0;s<6;s++){let i=s%2?1:-1;a.push([i*(20+t()*18),-20-t()*10])}for(let s=0;s<70;s++){let i=(62+(s+t()*.85)/70*236)*Math.PI/180,r=31+t()*32;a.push([Math.sin(i)*r,-Math.cos(i)*r])}for(let[s,i]of a){let r=5+t()*7+(Math.hypot(s,i)>45?3:0),n=4+Math.floor(t()*3),c=new x0(.12*r/10,.18*r/10,r*.25,6).translate(s,r*.125,i);e.push(c);for(let h=0;h<n;h++){let d=h/n,g=r*.3*(1-d*.78),b=r*.36*(1-d*.25),L=r*.12+d*r*.62;e.push(new Vo(g,b,8,1).translate(s,L+b/2,i))}}return e.forEach(s=>{s.deleteAttribute("uv")}),as(e)}let C0=ds(),I0=new k(C0,new w0({color:396316,fog:!0}));u.add(I0);let je=new k(C0,new w0({color:330264,fog:!0,side:Vt}));je.scale.y=-1,u.add(je);let z0={uT:A.uT,uFade:A.uFade,uAur:A.uAur,uGlow:{value:0}},D0=new k(new L0(800,800,1,1).rotateX(-Math.PI/2),new It({uniforms:z0,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`
      uniform float uT, uFade, uGlow, uAur; varying vec3 vW;
      ${A0}
      ${H0(12)}
      float waves(vec2 p, float t){
        float h = 0.0;
        h += sin(dot(p, vec2(0.8, 0.6))*1.3 + t*0.9)*0.5;
        h += sin(dot(p, vec2(-0.5, 0.85))*2.1 + t*1.3)*0.25;
        h += sin(dot(p, vec2(0.95, -0.3))*3.7 - t*1.7)*0.12;
        h += sin(dot(p, vec2(-0.2, -1.0))*6.3 + t*2.2)*0.06;
        h += (fbm(p*0.9 + vec2(t*0.08, -t*0.05)) - 0.5)*0.55;
        float r = length(p);
        h += sin(r*2.4 - t*1.4)*0.22*exp(-r*0.06)*smoothstep(1.5, 4.5, r);   // rings spreading from the tree
        return h;
      }
      void main(){
        vec2 uv = vW.xz; float t = uT;
        float dist = length(vW - cameraPosition);
        float e = 0.08 + dist*0.01;
        float h0 = waves(uv, t), hx = waves(uv + vec2(e, 0.0), t), hz = waves(uv + vec2(0.0, e), t);
        float amp = 0.07*mix(1.0, 0.12, smoothstep(10.0, 45.0, dist));
        vec3 N = normalize(vec3(-(hx - h0)/e*amp, 1.0, -(hz - h0)/e*amp));
        vec3 V = normalize(vW - cameraPosition);
        vec3 Rf = reflect(V, N); Rf.y = max(Rf.y, 0.002);
        vec3 skyR = skyBase(Rf) + aurora(Rf, t)*2.2;
        float fres = 0.02 + 0.98*pow(1.0 - max(dot(-V, N), 0.0), 5.0);
        float d = length(uv);
        vec3 deep = vec3(0.0015, 0.0055, 0.011) + vec3(0.0, 0.03, 0.026)*(0.3 + uAur)*smoothstep(40.0, 5.0, dist)*(0.5 + 0.5*h0);
        vec3 col = mix(deep, skyR, clamp(fres*1.2 + 0.16, 0.0, 1.0));
        // light column + glints: the lit tree mirrored in the ripples
        vec3 L = normalize(vec3(0.0, 5.5, 0.0) - vW);
        float g = max(dot(Rf, L), 0.0);
        col += (vec3(0.55, 0.72, 1.0)*pow(g, 60.0)*0.5 + vec3(1.0, 0.78, 0.45)*pow(g, 900.0)*3.0)*uGlow;
        col += vec3(0.25, 0.42, 0.85)*exp(-d*d*0.04)*0.04*uGlow;
        // star / aurora sparkle glints riding on wave crests
        float crest = smoothstep(0.55, 0.9, h0*0.5 + 0.5);
        col += aurora(vec3(Rf.x, Rf.y + 0.05, Rf.z), t)*crest*0.6*smoothstep(45.0, 12.0, dist);
        // soft aurora caustic lines in the foreground
        float near = smoothstep(30.0, 7.0, dist);
        vec2 cw = uv*0.55 + vec2(fbm(uv*0.3 + t*0.05), fbm(uv*0.3 - t*0.04 + 7.3))*2.4;
        float ca = abs(sin(cw.x*2.0 + t*0.55)*sin(cw.y*2.3 - t*0.45));
        col += vec3(0.06, 0.62, 0.50)*pow(1.0 - ca, 5.0)*0.04*near*(0.4 + uAur);
        col = mix(col, vec3(0.0070, 0.0180, 0.0580)*0.8, 1.0 - exp(-dist*0.009));
        float alpha = mix(0.55, 0.95, smoothstep(8.0, 55.0, d));
        gl_FragColor = vec4(col*uFade, alpha);
      }`,transparent:!0,depthWrite:!1,fog:!1}));D0.renderOrder=2,u.add(D0);let st=new qt;u.add(st);function O0(t){let e=nt(1225),a=()=>{let p=0;for(;p===0;)p=e();let x=e();return Math.sqrt(-2*Math.log(p))*Math.cos(2*Math.PI*x)},s=[],i=0;for(let p=0;p<Ut;p++){let x=p/(Ut-1),S=.7+x*(V-2),z=xt*Math.pow(1-x*.92,1.08),j=7+p*2;for(let wt=0;wt<j;wt++){let ft=wt/j*Math.PI*2+(e()-.5)*.55+p*.61,te=S+(e()-.5)*.42*(1-x*.4),Ht=z*(.8+e()*.32),Ae=.2+e()*.1,ee=(e()-.5)*.35,Bt=[];for(let kt=0;kt<=12;kt++){let mt=kt/12,T=ft+ee*mt*mt,H=mt*Ht,vt=-.28*mt*mt*Ht;Bt.push([Math.cos(T)*H,te+Ae*mt*Ht+vt,Math.sin(T)*H,T])}i+=Ht,s.push({spine:Bt,rch:Ht,cum:i})}}let r=p=>{let x=0,S=s.length-1;for(;x<S;){let z=x+S>>1;s[z].cum<p?x=z+1:S=z}return s[x]},n=new Float32Array(t*3),c=new Float32Array(t*3),h=new Float32Array(t*3),d=new Float32Array(t*3),g=new Float32Array(t*4),b=[.1,.2,.48],L=[.62,.78,1],E=[.92,.97,1];for(let p=0;p<t;p++){let x,S,z,j,wt=e();if(wt<.035){S=e()*V*.93;let T=.16*Math.sqrt(e())+.002,H=e()*6.2832;x=Math.cos(H)*T,z=Math.sin(H)*T,j=0}else if(wt<.06){let T=e();S=V-.95+T*.95;let H=(1-T)*.32*Math.sqrt(e())+.002,vt=e()*6.2832;x=Math.cos(vt)*H,z=Math.sin(vt)*H,j=.6+.4*T}else if(wt<.085){let T=e()*6.2832,H=xt*(.55+.5*Math.sqrt(e()));x=Math.cos(T)*H,z=Math.sin(T)*H,S=.06+Math.pow(e(),2)*.45,j=.75+e()*.25}else{let T=r(e()*i),H=Math.sqrt(e()),vt=H*12,y0=Math.min(11,Math.floor(vt)),He=vt-y0,Ct=T.spine[y0],ke=T.spine[y0+1],Ro=Ct[0]+(ke[0]-Ct[0])*He,_o=Ct[1]+(ke[1]-Ct[1])*He,To=Ct[2]+(ke[2]-Ct[2])*He,Po=Ct[3]+(ke[3]-Ct[3])*He,So=Math.cos(Po),Ao=Math.sin(Po),Ce=(.1+.36*Math.sin(Math.PI*Math.min(1,H*.95+.05)))*(.45+.55*T.rch/xt);if(e()<.62){let Ho=e()<.5?-1:1,he=Ce*1.5*Math.pow(e(),.75);x=Ro-Ao*Ho*he+So*he*.55+a()*.02,z=To+So*Ho*he+Ao*he*.55+a()*.02,S=_o-he*.32+a()*.03}else x=Ro+a()*Ce*.35,S=_o+a()*Ce*.22,z=To+a()*Ce*.35;j=H}n[p*3]=x,n[p*3+1]=Math.max(.05,S),n[p*3+2]=z;let ft;if(j<.6){let T=j/.6;ft=[b[0]+(L[0]-b[0])*T,b[1]+(L[1]-b[1])*T,b[2]+(L[2]-b[2])*T]}else{let T=(j-.6)/.4;ft=[L[0]+(E[0]-L[0])*T,L[1]+(E[1]-L[1])*T,L[2]+(E[2]-L[2])*T]}let te=(.32+.68*Math.pow(j,1.2))*(.85+e()*.3),Ht=.6+e()*.8;j>.8&&e()<.03&&(te*=1.6,Ht*=2.2),d[p*3]=ft[0]*te,d[p*3+1]=ft[1]*te,d[p*3+2]=ft[2]*te;let Ae=e(),ee,Bt,kt,mt;if(Ae<.18){ee=2;let T=e()*6.2832,H=7.6+a()*.35+Math.pow(e(),2)*1.2;Bt=Math.cos(T)*H,kt=9.8+a()*.14,mt=Math.sin(T)*H}else if(Ae<.25){ee=1;let T=e()*6.2832,H=.15+.6*Math.sqrt(e());Bt=Math.cos(T)*H,kt=1.4+e()*9.4,mt=Math.sin(T)*H}else{ee=0;let T=e()<.5?0:Math.PI,H=.35+Math.pow(e(),.85)*9.6,vt=T+Math.log(H/.35)/.33+a()*.28*(.5+H/9);e()<.18&&(vt=e()*6.2832),Bt=Math.cos(vt)*H,mt=Math.sin(vt)*H,kt=.9+a()*.1*(1.2-H/10)}c[p*3]=Bt,c[p*3+1]=kt,c[p*3+2]=mt;{let T=5.6*Math.pow(e(),.9)+.01,H=e()*6.2832+T*.6;h[p*3]=Math.cos(H)*T,h[p*3+1]=1.6+a()*.22*(1.15-T/5.6),h[p*3+2]=Math.sin(H)*T*.55}g[p*4]=Ht,g[p*4+1]=e()*6.2832,g[p*4+2]=.8+e()*2.6,g[p*4+3]=ee}let w=new _t,C=new q(n,3);return w.setAttribute("position",C),w.setAttribute("aHomePos",C),w.setAttribute("aBurstPos",new q(c,3)),w.setAttribute("aCloudPos",new q(h,3)),w.setAttribute("aColor",new q(d,3)),w.setAttribute("aRnd",new q(g,4)),w}let ps=`
uniform float uT, uPx, uWaveY, uGain, uSize;
attribute vec3 aHomePos, aBurstPos, aCloudPos, aColor;
attribute vec4 aRnd;
varying vec3 vCol; varying float vA;
const float H = 10.6;
vec3 rotY(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(c*p.x - s*p.z, p.y, s*p.x + c*p.z); }
float eio(float x){ return x < 0.5 ? 4.0*x*x*x : 1.0 - pow(-2.0*x + 2.0, 3.0)*0.5; }
float eo4(float x){ return 1.0 - pow(1.0 - x, 4.0); }
void main(){
  float T = uT;
  float grp = aRnd.w;
  vec3 home = aHomePos;
  vec3 apex = vec3(0.0, H, 0.0);
  float tb = max(T - 3.2, 0.0);
  float rb = length(aBurstPos.xz);
  float spinB = grp < 0.5 ? tb*(1.9/(0.7 + rb*0.22)) : (grp > 1.5 ? tb*0.35 : tb*0.8);
  vec3 burstR = rotY(aBurstPos, spinB);
  vec3 cloudR = rotY(aCloudPos, tb*1.6/(0.6 + length(aCloudPos.xz)*0.3));
  vec3 p = home; float a = 1.0; float br = 1.0;
  float hN = clamp(home.y/H, 0.0, 1.0);

  if(T < 3.2){
    p = apex; a = 0.0;
  } else if(T < 4.3){                                    // bloom: a staggered, swirling unfurl from the star
    float delay = (grp < 0.5 ? clamp(rb/9.6, 0.0, 1.0)*0.18 : (grp > 1.5 ? 0.03 : 0.07)) + fract(aRnd.y*7.13)*0.06;
    float k = clamp((T - 3.2 - delay)/0.8, 0.0, 1.0);
    float e = (1.0 - exp2(-9.0*k))/(1.0 - exp2(-9.0));  // ease-out expo: fast release, long soft settle
    vec3 dv = burstR - apex;
    vec3 src = apex + normalize(dv + vec3(1e-4))*0.12;
    vec3 q = mix(src, burstR, e) - apex;
    p = apex + rotY(q, (1.0 - e)*(grp < 0.5 ? 1.5 : 0.6));
    a = smoothstep(0.0, 0.12, k);
    br = mix(1.8, 0.75, smoothstep(0.0, 1.0, k));
    if(grp > 1.5){                                       // halo ring keeps drifting up and out, then melts away
      float kR = clamp((T - 3.85)/0.8, 0.0, 1.0);
      p.xz *= 1.0 + kR*0.35; p.y += kR*1.2; a *= 1.0 - smoothstep(0.0, 0.85, kR);
    }
  } else if(T < 4.95){                                   // galaxy gathers into a nebula
    float k = clamp((T - 4.3)/0.65, 0.0, 1.0); float e = eio(k);
    if(grp > 1.5){ p = burstR*vec3(1.35, 1.0, 1.35) + vec3(0.0, 1.2, 0.0); a = 0.0; }
    else { p = mix(burstR, cloudR, e); br = mix(0.75, 0.3, e); }
  } else {                                               // spiral rise into the 9-tier skeleton
    float k = clamp((T - 4.95 - hN*0.42)/0.63, 0.0, 1.0);
    float e = eio(k);
    vec3 s = cloudR;
    float ths = atan(s.z, s.x + 1e-5), thh = atan(home.z, home.x + 1e-5);
    float d = mod(thh - ths + 3.14159265, 6.28318531) - 3.14159265;
    float th = ths + (d + 6.28318531)*e;
    float r = mix(length(s.xz), length(home.xz), e) + sin(e*3.14159265)*0.6*(1.0 - hN*0.5);
    float y = mix(s.y, home.y, e);
    p = vec3(cos(th)*r, y, sin(th)*r);
    if(k >= 1.0) p = home;
    if(grp > 1.5) a = smoothstep(0.0, 0.7, k);
    br = mix(0.3, 0.5, e);
    // bottom-up lighting wave
    float lit = clamp((uWaveY - home.y)/0.9, 0.0, 1.0);
    float front = exp(-pow((home.y - uWaveY)/0.45, 2.0));
    br = mix(br, 1.0, lit) + front*0.9;
    if(T > 5.9){ float sw = hN; p.x += sin(T*0.9 + home.y*0.8 + aRnd.y)*0.012*sw; p.z += cos(T*0.7 + home.y*0.6)*0.012*sw; }
  }

  float tw = 0.78 + 0.22*sin(T*aRnd.z + aRnd.y);
  float lit2 = clamp((uWaveY - home.y)/0.9, 0.0, 1.0);
  float spark = pow(max(0.0, sin(T*aRnd.z*0.31 + aRnd.y*7.0)), 30.0)*step(0.9, length(aColor))*lit2;

  vec4 wp = modelMatrix*vec4(p, 1.0);
  ${Ye}
  vec4 mv = viewMatrix*wp;
  gl_Position = projectionMatrix*mv;
  float boost = grp > 0.5 ? 1.0 + 1.3*(1.0 - smoothstep(4.4, 5.5, T))*step(3.2, T) : 1.0;
  float ps = uSize*aRnd.x*boost*uPx/max(-mv.z, 0.1);
  float fa = 1.0;
  if(ps < 1.8){ fa = ps*ps/3.24; ps = 1.8; }
  gl_PointSize = min(ps, 64.0);
  float burstK = step(3.2, T)*(1.0 - smoothstep(4.4, 5.5, T));
  vCol = aColor*(br*tw + spark*2.2)*uGain*(1.0 + burstK*(grp > 1.5 ? 0.9 : (grp > 0.5 ? 0.1 : 1.1)));
  vA = a*fa;
}`,F0={uT:A.uT,uPx:A.uPx,uWaveY:A.uWaveY,uGain:{value:.55},uSize:{value:.04}},rt="std",Ze=O0(Lt[rt]),B0=$t(st,Ze,ps,Kt,F0,5,!0);function N0(t){F0.uGain.value=.2*Math.pow(Lt.std/t,.8)}N0(Lt[rt]);{let t=nt(2024),e=7,a=220,s=e*a,i=new Float32Array(s*3),r=new Float32Array(s*4);for(let h=0;h<e;h++){let d=h/e*Math.PI*2,g=2.7+h%3*.25;for(let b=0;b<a;b++){let L=b/(a-1),E=h*a+b,w=.55+L*9.45-.18*Math.pow(Math.sin(L*Math.PI*9),2),C=jt(w)*.99+.06,p=d+L*g*Math.PI*2;i[E*3]=Math.cos(p)*C,i[E*3+1]=w,i[E*3+2]=Math.sin(p)*C,r[E*4]=t()*6.2832,r[E*4+1]=1.2+t()*2.8,r[E*4+2]=h,r[E*4+3]=.75+t()*.5}}let n=new _t;n.setAttribute("position",new q(i,3)),n.setAttribute("aInfo",new q(r,4));let c=`
    uniform float uT, uPx, uWaveY; attribute vec4 aInfo;
    varying vec3 vCol; varying float vA;
    void main(){
      vec3 p = position;
      float lit = clamp((uWaveY - p.y)/0.5, 0.0, 1.0);
      float breath = 0.6 + 0.4*sin(uT*aInfo.y + aInfo.x);
      float front = exp(-pow((p.y - uWaveY)/0.4, 2.0));
      float a = lit;
      vec4 wp = modelMatrix*vec4(p, 1.0);
      ${Ye}
      vec4 mv = viewMatrix*wp;
      gl_Position = projectionMatrix*mv;
      gl_PointSize = clamp(0.085*aInfo.w*(0.85 + 0.3*breath)*uPx/max(-mv.z, 0.1), 1.3, 40.0);
      vCol = vec3(1.0, 0.74, 0.38)*(1.5*breath + 0.35)*(1.0 + 2.0*front);
      vA = a;
    }`;$t(st,n,c,Kt,{uT:A.uT,uPx:A.uPx,uWaveY:A.uWaveY},6,!0)}let ye={uT:A.uT,uPx:A.uPx,uRev1:{value:0},uA1:{value:0},uRev2:{value:-1}};{let e=new Float32Array(42e3),a=new Float32Array(14e3),s=new R;for(let n=0;n<14e3;n++){let c=n/13999;Zt(c,s),e[n*3]=s.x,e[n*3+1]=s.y,e[n*3+2]=s.z,a[n]=c}let i=new _t;i.setAttribute("position",new q(e,3)),i.setAttribute("aU",new q(a,1));let r=`
    uniform float uT, uPx, uRev1, uA1, uRev2; attribute float aU;
    varying vec3 vCol; varying float vA;
    void main(){
      float v1 = step(aU, uRev1)*uA1;
      float head1 = exp(-max(uRev1 - aU, 0.0)*60.0)*v1;
      float v2 = smoothstep(aU - 0.004, aU, uRev2);
      float head2 = exp(-abs(uRev2 - aU)*50.0)*v2;
      float a = max(v1, v2);
      vec4 wp = modelMatrix*vec4(position, 1.0);
      ${Ye}
      vec4 mv = viewMatrix*wp;
      gl_Position = projectionMatrix*mv;
      gl_PointSize = clamp(0.032*uPx/max(-mv.z, 0.1)*(1.0 + head1*2.0 + head2), 1.3, 40.0);
      vCol = vec3(0.86, 0.93, 1.0)*(0.36 + head1*3.0 + head2*2.4)*(0.85 + 0.15*sin(uT*3.0 + aU*80.0));
      vA = a;
    }`;$t(st,i,r,Kt,ye,6,!0)}{let t=nt(31),e=16e3,a=new Float32Array(e*3),s=new Float32Array(e*3),i=new Float32Array(e*4),r=new R,n=()=>(t()+t()+t()-1.5)*.8;for(let d=0;d<e;d++){let g=t()<.65,b=g?(Math.floor(t()*70)+.5)/70:t();ne(b,r);let L=g?.22:.08;a[d*3]=r.x+n()*L,a[d*3+1]=r.y+n()*L,a[d*3+2]=r.z+n()*L,s[d*3]=n()*(g?.18:.35),s[d*3+1]=n()*.12-.12,s[d*3+2]=n()*(g?.18:.35),i[d*4]=ut+b*(Qt-ut),i[d*4+1]=.5+t()*.9,i[d*4+2]=t()<.22?1:0,i[d*4+3]=t()}let c=new _t;c.setAttribute("position",new q(a,3)),c.setAttribute("aVel",new q(s,3)),c.setAttribute("aInfo",new q(i,4)),$t(st,c,`
    uniform float uT, uPx; attribute vec3 aVel; attribute vec4 aInfo;
    varying vec3 vCol; varying float vA;
    void main(){
      float age = uT - aInfo.x;
      vec3 p = position; float a = 0.0;
      if(age > 0.0){
        p = position + aVel*(1.0 - exp(-age*0.8))*1.2 + vec3(0.0, -0.10*age - 0.02*age*age, 0.0);
        a = smoothstep(0.0, 0.03, age)*exp(-age*0.45)*(1.0 - smoothstep(3.6, 6.6, uT));
      }
      vec4 wp = modelMatrix*vec4(p, 1.0);
      vec4 mv = viewMatrix*wp;
      gl_Position = projectionMatrix*mv;
      gl_PointSize = clamp(0.05*aInfo.y*uPx/max(-mv.z, 0.1), 1.5, 30.0);
      vCol = mix(vec3(0.8, 0.9, 1.0), vec3(1.0, 0.82, 0.55), aInfo.z)*(0.7 + 1.8*exp(-max(age, 0.0)*4.0))*(0.75 + 0.25*sin(uT*9.0 + aInfo.w*40.0));
      vA = a;
    }`,Kt,{uT:A.uT,uPx:A.uPx},6,!1)}let fs={uT:A.uT,uWaveY:A.uWaveY},Ke=[];{let t=[["#e0b54a","#4a3208","#fff8d8"],["#c9d2df","#3a4254","#ffffff"],["#5fb4d6","#0b2a3d","#e0f6ff"],["#2a7f9e","#06202c","#a8e6ff"],["#d8b98a","#3b2a14","#fff3e0"]].map(p=>p.map(x=>new ct(x))),e=[0,1,1,1,0],a=nt(2512),s=54,i=new oe(1,48,32),r=new Float32Array(s*3),n=new Float32Array(s*3),c=new Float32Array(s*3),h=new Float32Array(s*4),d=[],g=new De,b=new Rt,L=new R,E=new R;for(let p=0;p<s;p++){let x=.9+Math.pow(a(),.85)*8.4,S=Mt.lerp(.21,.1,x/V)*(.75+a()*.5),z=p*2.39996+a()*.4,j=jt(x)*.86;E.set(Math.cos(z)*j,x-.05,Math.sin(z)*j),L.setScalar(S),g.compose(E,b,L),d.push(g.clone()),Ke.push({pos:E.clone(),size:S,y:x});let wt=Math.floor(a()*t.length),ft=t[wt];ft[0].toArray(r,p*3),ft[1].toArray(n,p*3),ft[2].toArray(c,p*3),h[p*4]=x,h[p*4+1]=a(),h[p*4+2]=e[wt],h[p*4+3]=a()}i.setAttribute("aBase",new ue(r,3)),i.setAttribute("aDark",new ue(n,3)),i.setAttribute("aHi",new ue(c,3)),i.setAttribute("aInf",new ue(h,4));let w=`
    uniform float uT, uWaveY;
    attribute vec3 aBase, aDark, aHi; attribute vec4 aInf;
    varying vec3 vN, vV, vB, vD, vH, vWP, vON; varying float vY, vG, vPh, vSat;
    void main(){
      float rev = clamp((uWaveY - aInf.x)/0.6, 0.0, 1.0);
      float pop = rev < 1.0 ? rev*(1.0 + 0.35*sin(rev*3.14159)) : 1.0;
      vec3 pos = position*pop;
      vec4 wp = modelMatrix*instanceMatrix*vec4(pos, 1.0);
      vec3 n = mat3(modelMatrix)*mat3(instanceMatrix)*normal;
      #ifdef MIRROR
        wp.y = -wp.y; n.y = -n.y;
      #endif
      vN = normalize(n); vV = normalize(cameraPosition - wp.xyz); vWP = wp.xyz; vON = normal;
      vB = aBase; vD = aDark; vH = aHi; vY = wp.y; vG = aInf.z; vPh = aInf.y; vSat = aInf.w;
      gl_Position = projectionMatrix*viewMatrix*wp;
    }`,C=`
    uniform float uT;
    varying vec3 vN, vV, vB, vD, vH, vWP, vON; varying float vY, vG, vPh, vSat;
    float h31(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719)))*43758.5453); }
    vec3 envNight(vec3 r, vec3 wp){
      float h = r.y;
      vec3 col = mix(vec3(0.014, 0.030, 0.080), vec3(0.004, 0.008, 0.020), smoothstep(0.0, 0.75, h));
      col = mix(col, vec3(0.006, 0.012, 0.030), smoothstep(0.0, -0.5, h));
      col += vec3(0.10, 0.85, 0.62)*exp(-pow((h - 0.42)/0.07, 2.0))*0.5;
      col += vec3(0.45, 0.35, 0.95)*exp(-pow((h - 0.58)/0.09, 2.0))*0.2;
      col += vec3(0.30, 0.50, 0.95)*exp(-abs(h)*9.0)*0.12;
      vec3 toTree = normalize(vec3(-wp.x, 0.12, -wp.z) + 1e-4);
      float tt = max(dot(r, toTree), 0.0);
      col += vec3(0.55, 0.72, 1.0)*pow(tt, 3.0)*0.65 + vec3(1.0, 0.74, 0.38)*pow(tt, 9.0)*0.45;
      vec3 q = r*22.0; vec3 id = floor(q); float hh = h31(id);
      float sp = smoothstep(0.42, 0.0, length(fract(q) - 0.5))*step(0.9, hh);
      col += mix(vec3(1.0, 0.74, 0.38), vec3(0.85, 0.93, 1.0), step(0.965, hh))*sp*(2.2 + 1.5*sin(uT*3.0 + hh*60.0));
      return col;
    }
    void main(){
      vec3 N = normalize(vN), V = normalize(vV);
      float NdV = max(dot(N, V), 0.0);
      vec3 L1 = normalize(vec3(0.4, 0.8, 0.6)), L2 = normalize(vec3(-0.6, 0.3, 0.7));
      vec3 Rr = reflect(-V, N);
      vec3 refl = envNight(Rr, vWP);
      float k1 = max(dot(Rr, L1), 0.0), k2 = max(dot(Rr, L2), 0.0);
      float spec = pow(k1, 380.0)*6.0 + pow(k1, 40.0)*0.3 + pow(k2, 600.0)*4.0;
      vec3 col; float alpha = 1.0;
      if(vG > 0.5){
        // ---- crystal: Fresnel-weighted reflection over a dispersive refraction
        float F = 0.04 + 0.96*pow(1.0 - NdV, 5.0);
        vec3 refrR = envNight(refract(-V, N, 1.0/1.50), vWP);
        vec3 refrG = envNight(refract(-V, N, 1.0/1.53), vWP);
        vec3 refrB = envNight(refract(-V, N, 1.0/1.57), vWP);
        vec3 refr = vec3(refrR.r, refrG.g, refrB.b);
        vec3 tint = mix(vec3(1.0), vB*1.5, 0.6);
        vec3 irid = 0.5 + 0.5*cos(6.28318*(vec3(0.0, 0.33, 0.67) + (1.0 - NdV)*1.8 + vPh*6.0));
        float caus = pow(max(dot(N, -L1)*0.5 + 0.5, 0.0), 12.0);                 // ball-lens focus
        vec3 gq = vON*9.0 + vPh*13.0; float g = h31(floor(gq));
        float glit = step(0.84, g)*smoothstep(0.5, 0.08, length(fract(gq) - 0.5))*(0.45 + 0.55*sin(uT*4.0 + g*80.0));
        float core = pow(NdV, 6.0);                                               // faint inner glow
        col = refr*tint*1.5*(1.0 - F) + refl*F*1.7 + irid*F*0.5
            + vH*spec + vH*caus*0.8 + vH*glit*1.8 + vB*core*0.12
            + vec3(0.75, 0.88, 1.0)*pow(1.0 - NdV, 2.5)*0.28;
        alpha = clamp(0.32 + F*0.9 + spec*0.5 + glit*0.5 + caus*0.35, 0.0, 1.0);
      } else {
        // ---- polished metal, half of them with a frosted glitter equator band
        vec3 F = vB + (1.0 - vB)*pow(1.0 - NdV, 5.0);
        vec3 fill = mix(vD, vB, 0.5 + 0.5*dot(N, L1))*0.16 + vB*0.05;
        col = refl*F*2.6 + fill + vH*spec*1.2;
        float bandOn = step(0.5, vSat);
        float band = bandOn*smoothstep(0.2, 0.14, abs(vON.y));
        float flake = step(0.82, h31(floor(vON*46.0)))*(0.5 + 0.5*sin(uT*5.0 + vPh*40.0 + vON.x*30.0));
        col = mix(col, vB*0.35 + vH*0.12, band*0.85) + vH*band*flake*1.6;
        float rib = bandOn*(1.0 - band)*smoothstep(0.035, 0.0, abs(fract(atan(vON.z, vON.x)*1.2732) - 0.5) - 0.46);
        col += vH*rib*0.15;
      }
      #ifdef MIRROR
        col *= 0.32*exp(vY*0.12);
      #endif
      gl_FragColor = vec4(col, alpha);
    }`;for(let p of[!1,!0]){let x=new It({uniforms:fs,vertexShader:w,fragmentShader:C,defines:p?{MIRROR:1}:{},side:p?Vt:g0,transparent:!0,depthWrite:!0}),S=new de(i,x,s);d.forEach((z,j)=>S.setMatrixAt(j,z)),S.instanceMatrix.needsUpdate=!0,S.frustumCulled=!1,S.renderOrder=p?1:4,st.add(S)}}{let t=new $o(tt),e=new qe;J=t.fromScene(e,.04),u.environment=J.texture,e.dispose(),t.dispose()}let W0=new Yo(10273023,726320,0);u.add(W0);let $e=new Zo(14083327,0);$e.position.set(4,9,12),u.add($e);let Xe=new fe(16756837,0,16,2);Xe.position.set(0,2.4,0),u.add(Xe);let Je=new fe(8368895,0,30,2);Je.position.set(-3,6.5,-6),u.add(Je);function ce(t){let e=v.createElement("canvas");e.width=e.height=256;let a=e.getContext("2d");t(a);let s=new Wo(e);return s.colorSpace=E0,s.anisotropy=8,s.wrapS=s.wrapT=Io,s}function ms(t,e,a,s){t.beginPath();for(let i=0;i<10;i++){let r=-Math.PI/2+i*Math.PI/5,n=i%2?s*.45:s;t.lineTo(e+Math.cos(r)*n,a+Math.sin(r)*n)}t.closePath(),t.fill()}let V0=[ce(t=>{t.fillStyle="#8c1420",t.fillRect(0,0,256,256),t.strokeStyle="#e8c56b",t.lineWidth=9;for(let e=-256;e<512;e+=46)t.beginPath(),t.moveTo(e,0),t.lineTo(e+256,256),t.stroke();t.strokeStyle="rgba(255,240,200,.35)",t.lineWidth=2;for(let e=-240;e<512;e+=46)t.beginPath(),t.moveTo(e,0),t.lineTo(e+256,256),t.stroke()}),ce(t=>{t.fillStyle="#245f8f",t.fillRect(0,0,256,256),t.fillStyle="#eaf4ff";for(let e=0;e<8;e++)for(let a=0;a<8;a++)t.beginPath(),t.arc(a*32+e%2*16+8,e*32+16,5,0,7),t.fill()}),ce(t=>{t.fillStyle="#c3cbd8",t.fillRect(0,0,256,256),t.fillStyle="#6f8db5";for(let e=0;e<5;e++)for(let a=0;a<5;a++)ms(t,a*52+e%2*26+14,e*52+26,11)}),ce(t=>{t.fillStyle="#0f5544",t.fillRect(0,0,256,256),t.fillStyle="#e3c066";for(let e=0;e<6;e++)for(let a=0;a<6;a++)t.beginPath(),t.arc(a*43+e%2*21+10,e*43+21,4,0,7),t.fill()}),ce(t=>{t.fillStyle="#d4b98c",t.fillRect(0,0,256,256),t.fillStyle="rgba(120,70,30,.28)";for(let e=0;e<256;e+=64)t.fillRect(e,0,18,256),t.fillRect(0,e,256,18);t.fillStyle="rgba(255,255,255,.35)";for(let e=26;e<256;e+=64)t.fillRect(e,0,4,256),t.fillRect(0,e,256,4)})].map(t=>new ht({map:t,roughness:.42,clearcoat:.8,clearcoatRoughness:.22,envMapIntensity:.35})),be=t=>new ht({color:t,metalness:.3,roughness:.28,sheen:1,sheenColor:new ct(16777215),sheenRoughness:.3,clearcoat:.6,envMapIntensity:.6}),vs=[be(15122780),be(16054011),be(11542062),be(13227754)],q0={},Pt=(t,e)=>q0[t]||(q0[t]=e());function t0(t,e,a,s,i){let r=new qt,n=Math.min(t,a),c=new k(new Tt(t,e*.86,a),V0[s]);c.position.y=e*.43,r.add(c);let h=new k(new Tt(t*1.05,e*.16,a*1.05),V0[s]);h.position.y=e*.92,r.add(h);let d=vs[i],g=new k(new Tt(t*.15,e*1.006,a*1.07),d);g.position.y=e*.5+.002,r.add(g);let b=new k(new Tt(t*1.07,e*1.006,a*.15),d);b.position.y=e*.5+.002,r.add(b);let L=Pt("loop",()=>new M0(1,.26,12,32));for(let w of[-1,1]){let C=new k(L,d);C.scale.set(n*.17,n*.12,n*.07),C.position.set(w*n*.16,e+n*.1,0),C.rotation.set(0,w*.35,w*.55),r.add(C);let p=new k(Pt("tail",()=>new Tt(1,1,1)),d);p.scale.set(n*.06,n*.012,n*.28),p.position.set(w*n*.07,e+.01,n*.14),p.rotation.y=w*.45,r.add(p)}let E=new k(Pt("knot",()=>new oe(1,16,12)),d);return E.scale.set(n*.075,n*.06,n*.075),E.position.y=e+n*.04,r.add(E),r}let Qs=new ht({color:10512954,roughness:.95,sheen:1,sheenColor:new ct(16767400),sheenRoughness:.55,envMapIntensity:.25}),G0=new ht({color:15718324,roughness:.95,sheen:1,sheenColor:new ct(16777215),sheenRoughness:.6,envMapIntensity:.25}),ys=new ht({color:15921129,roughness:.95,sheen:1,sheenColor:new ct(13624575),sheenRoughness:.5,envMapIntensity:.25}),U0=new ht({color:1182215,roughness:.12,clearcoat:1,envMapIntensity:.9}),Y0=[new ht({color:10688554,roughness:.8,sheen:1,sheenColor:new ct(16747146)}),new ht({color:2977690,roughness:.8,sheen:1,sheenColor:new ct(11066623)})];function j0(t,e){let a=new qt,s=Pt("sph",()=>new oe(1,28,20)),i=t?ys:Qs,r=G0,n=(d,g,b,L,E,w,C,p=0,x=0,S=0)=>{let z=new k(s,d);return z.scale.set(g,b,L),z.position.set(E,w,C),z.rotation.set(p,x,S),a.add(z),z};n(i,.3,.34,.27,0,.36,0),n(r,.17,.2,.06,0,.36,.22),n(i,.25,.23,.23,0,.84,.01);for(let d of[-1,1])n(i,.085,.085,.05,d*.17,1.03,-.02),n(r,.05,.05,.03,d*.17,1.03,.02),n(i,.09,.2,.09,d*.3,.46,.07,.3,0,d*.55),n(i,.11,.1,.17,d*.17,.09,.15),n(r,.07,.07,.02,d*.17,.09,.31),n(U0,.028,.032,.02,d*.085,.89,.205);n(r,.115,.085,.1,0,.78,.18),n(U0,.04,.03,.03,0,.82,.275);let c=new k(Pt("scarf",()=>new M0(.2,.055,12,32)),Y0[e]);c.rotation.x=Math.PI/2,c.position.y=.63,c.scale.set(1,1,.8),a.add(c);let h=new k(Pt("tail",()=>new Tt(1,1,1)),Y0[e]);return h.scale.set(.08,.22,.03),h.position.set(.1,.5,.21),h.rotation.z=.25,a.add(h),a}let Z0={red:new ht({color:11538462,roughness:.55,sheen:1,sheenColor:new ct(16738936),sheenRoughness:.35,side:Vt,envMapIntensity:.3}),white:new ht({color:15855335,roughness:.55,sheen:1,sheenColor:new ct(12574975),sheenRoughness:.35,side:Vt,envMapIntensity:.3})},K0=new ht({color:1792572,roughness:.5,clearcoat:.4,side:Vt,envMapIntensity:.3}),$0=new pe({color:15253077,metalness:1,roughness:.22,envMapIntensity:1.2});function bs(){let t=new qo;t.moveTo(0,0),t.bezierCurveTo(.18,.12,.42,.14,1,0),t.bezierCurveTo(.42,-.14,.18,-.12,0,0);let e=new Go(t,16),a=e.attributes.position;for(let s=0;s<a.count;s++){let i=a.getX(s),r=a.getY(s);a.setZ(s,Math.abs(r)*.35+i*i*.18)}return e.rotateX(-Math.PI/2),e.computeVertexNormals(),e}function gs(t){let e=new qt,a=Pt("petal",bs);for(let i=0;i<6;i++){let r=new k(a,K0);r.scale.setScalar(.62),r.rotation.set(0,i/6*Math.PI*2+.26,0),r.position.y=-.01,r.rotateZ(.12),e.add(r)}for(let i=0;i<8;i++){let r=new k(a,Z0[t]);r.scale.setScalar(.5),r.rotation.set(0,i/8*Math.PI*2,0),r.rotateZ(.2),e.add(r)}for(let i=0;i<6;i++){let r=new k(a,Z0[t]);r.scale.setScalar(.32),r.position.y=.02,r.rotation.set(0,i/6*Math.PI*2+.4,0),r.rotateZ(.42),e.add(r)}let s=Pt("bead",()=>new oe(1,12,10));for(let i=0;i<7;i++){let r=i/7*6.283,n=i?.045:0,c=new k(s,i%2?$0:K0);c.scale.setScalar(.028),c.position.set(Math.cos(r)*n,.045,Math.sin(r)*n),e.add(c)}return e}let X0=new qt;st.add(X0);let e0=new qt;e0.scale.y=-1,st.add(e0);let J0=[],o0=new Map;function Es(t){if(!o0.has(t)){let e=t.clone();e.transparent=!0,e.opacity=.42,e.depthWrite=!1,e.envMapIntensity=(t.envMapIntensity??1)*.4,e.color&&e.color.multiplyScalar(.6),o0.set(t,e)}return o0.get(t)}function Xt(t,e,a,s,i,r,n){t.position.set(e,a,s),n&&t.quaternion.copy(n),t.scale.setScalar(1e-4),t.visible=!1,X0.add(t);let c=t.clone();e0.add(c),c.traverse(h=>{h.isMesh&&(h.material=Es(h.material))}),J0.push({obj:t,m:c,revealY:i,scale:r})}{let t=nt(1224),e=[[.25,3.9,.95,.75,.8,0,0],[1.05,4.3,.6,.5,.6,1,1],[1.55,3.6,.8,1,.7,3,0],[2.2,4.2,.7,.55,.9,2,3],[2.9,3.8,1,.65,.75,4,2],[3.6,4.4,.55,.7,.55,0,1],[4.25,3.7,.85,.8,.85,1,0],[5,4.1,.65,.45,.65,3,1],[5.7,3.9,.75,.9,.7,2,2]];for(let[n,c,h,d,g,b,L]of e){let E=t0(h,d,g,b,L);if(E.rotation.y=t()*6.28,Xt(E,Math.cos(n)*c,0,Math.sin(n)*c,-.3,1,null),t()<.45){let w=.45+t()*.15,C=t0(h*w,d*w*1.1,g*w,Math.floor(t()*5),Math.floor(t()*4));C.rotation.y=t()*6.28,Xt(C,Math.cos(n)*c+(t()-.5)*.1,d*1+.02,Math.sin(n)*c,.2,1,null)}}for(let[n,c,h,d,g]of[[.65,4.55,!1,0,.78],[3.25,4.6,!0,1,.72]]){let b=j0(h,d);b.rotation.y=Math.PI/2-n+(t()-.5)*.4,Xt(b,Math.cos(n)*c,0,Math.sin(n)*c,.1,g,null)}let a=new R(0,1,0),s=new R,i=new Rt,r=(n,c,h,d,g)=>{let b=h+(n+t()*.8)/c*(d-h),L=n*2.39996+g+t()*.5,E=jt(b)*.93+.05;return{y:b,th:L,x:Math.cos(L)*E,z:Math.sin(L)*E}};for(let n=0;n<12;n++){let c=r(n,12,1.1,8.8,1.3),h=gs(n%3===2?"white":"red");s.set(Math.cos(c.th),.55,Math.sin(c.th)).normalize(),i.setFromUnitVectors(a,s),Xt(h,c.x,c.y,c.z,c.y,Mt.lerp(.6,.4,c.y/V),i)}for(let n=0;n<9;n++){let c=r(n,9,1.4,8,2.4),h=Mt.lerp(.3,.2,c.y/V),d=t0(1,.9,1,Math.floor(t()*5),Math.floor(t()*4));d.rotation.y=t()*6.28,Xt(d,c.x,c.y-h*.6,c.z,c.y,h,null)}for(let n=0;n<4;n++){let c=r(n,4,2,7.4,.6),h=j0(n%2===1,n%2);h.rotation.y=Math.PI/2-c.th,Xt(h,c.x,c.y-.12,c.z,c.y,Mt.lerp(.36,.27,c.y/V),null)}}let ge=new de(new x0(1,1,1,18),$0,Ke.length);ge.frustumCulled=!1,st.add(ge);let ws=new De,xs=new Rt,to=new R,s0=new R;function eo(t){return t<=0?0:t>=1?1:t*(1+.35*Math.sin(t*Math.PI))}function Ls(t,e){let a=B(yt,dt,e);W0.intensity=.35*a,$e.intensity=1.1*a,Xe.intensity=10*a*(.92+.08*Math.sin(e*2.1)),Je.intensity=18*a;for(let s of J0){let i=eo(U((t-s.revealY)/.6,0,1))*s.scale,r=i>5e-4;s.obj.visible=s.m.visible=r,r&&(s.obj.scale.setScalar(i),s.m.scale.setScalar(i))}Ke.forEach((s,i)=>{let r=eo(U((t-s.y)/.6,0,1));s0.copy(s.pos),s0.y+=s.size*.97*r,to.set(s.size*.24*r+1e-5,s.size*.22*r+1e-5,s.size*.24*r+1e-5),ge.setMatrixAt(i,ws.compose(s0,xs,to))}),ge.instanceMatrix.needsUpdate=!0}let Ms=`
uniform vec3 uPos; uniform vec2 uSize; uniform float uMirror;
varying vec2 vQ;
void main(){
  vQ = position.xy*2.0;
  vec3 wp = uPos; if(uMirror > 0.5) wp.y = -wp.y;
  vec4 c = projectionMatrix*viewMatrix*vec4(wp, 1.0);
  if(c.w <= 0.0){ gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
  gl_Position = vec4(c.xy/c.w + position.xy*2.0*uSize, 0.0, 1.0);
}`,Rs=`
uniform vec3 uColor; uniform vec2 uSize; uniform float uInt, uCore, uStreak, uRays, uRayLen, uAspect, uRot;
varying vec2 vQ;
void main(){
  vec2 hq = vec2(vQ.x*uSize.x*uAspect, vQ.y*uSize.y);
  float r = length(hq);
  float core = exp(-r*r/(uCore*uCore));
  float halo = exp(-r/(uCore*3.5))*0.45 + exp(-r/(uCore*12.0))*0.08;
  float sx = abs(hq.x), sy = abs(hq.y);
  float streak = exp(-sy/(0.0035 + 0.0025*uStreak))*exp(-sx/(0.35*uStreak + 0.001));
  float streakW = exp(-sy/0.025)*exp(-sx/(0.18*uStreak + 0.001))*0.35;
  float rays = 0.0;
  if(uRays > 0.0){
    float cr = cos(uRot), sr = sin(uRot);
    vec2 rq = vec2(cr*hq.x - sr*hq.y, sr*hq.x + cr*hq.y);
    float sx = abs(rq.x), sy = abs(rq.y);
    vec2 hq = rq;
    float rv = exp(-sx/0.0026)*exp(-sy/uRayLen);
    float rh = exp(-sy/0.0026)*exp(-sx/uRayLen);
    vec2 dq = vec2(hq.x + hq.y, hq.x - hq.y)*0.70710678;
    float d1 = exp(-abs(dq.x)/0.0019)*exp(-abs(dq.y)/(uRayLen*0.55));
    float d2 = exp(-abs(dq.y)/0.0019)*exp(-abs(dq.x)/(uRayLen*0.55));
    rays = ((rv + rh) + (d1 + d2)*0.6)*uRays;
  }
  float edge = (1.0 - smoothstep(0.75, 1.0, abs(vQ.x)))*(1.0 - smoothstep(0.75, 1.0, abs(vQ.y)));
  vec3 iceC = vec3(0.45, 0.70, 1.0);
  vec3 col = uColor*(core*2.2 + halo) + iceC*(streak*1.6 + streakW) + mix(uColor, vec3(1.0), 0.4)*rays;
  gl_FragColor = vec4(col*uInt*edge, 1.0);
}`;class Ee{constructor({color:e=[1,.97,.9],mirror:a=!1,sizeY:s=.5}={}){this.u={uPos:{value:new R},uSize:{value:new $(1.6,s)},uColor:{value:new ct(...e)},uInt:{value:0},uCore:{value:.02},uStreak:{value:1},uRays:{value:0},uRayLen:{value:.12},uRot:{value:0},uAspect:A.uAspect,uMirror:{value:0}};let i=(r,n)=>{let c=new k(new L0(1,1),new It({uniforms:r,vertexShader:Ms,fragmentShader:Rs,transparent:!0,depthTest:!1,depthWrite:!1,blending:ze}));return c.frustumCulled=!1,c.renderOrder=n,c.visible=!1,u.add(c),c};this.mesh=i(this.u,20),a&&(this.mu={...this.u,uMirror:{value:1},uInt:{value:0}},this.mmesh=i(this.mu,1))}set(e,a,s={}){this.u.uPos.value.copy(e),this.u.uInt.value=a,s.core!==void 0&&(this.u.uCore.value=s.core),s.streak!==void 0&&(this.u.uStreak.value=s.streak),s.rays!==void 0&&(this.u.uRays.value=s.rays),s.rayLen!==void 0&&(this.u.uRayLen.value=s.rayLen),s.color&&this.u.uColor.value.copy(s.color),s.rot!==void 0&&(this.u.uRot.value=s.rot),this.mesh.visible=a>.002,this.mmesh&&(this.mu.uInt.value=a*.3,this.mmesh.visible=a>.002)}}let we=new Ee({mirror:!0}),_s=new Ee({mirror:!0,color:[.85,.93,1]}),Ts=new Ee({mirror:!0}),a0=Array.from({length:5},()=>new Ee({sizeY:.35}));function Ps(t,e,a){let s=[],i=[];for(let b=0;b<10;b++){let L=Math.PI/2+b*Math.PI/5,E=b%2?e:t;s.push([Math.cos(L)*E,Math.sin(L)*E]);let w=b%2?E*.8:E*.84;i.push([Math.cos(L)*w,Math.sin(L)*w])}let r=[],n=[],c=[],h=a*.24,d=(b,L,E,w)=>{r.push(...b,...L,...E),n.push(1,0,0,0,1,0,0,0,1),c.push(w,w,w)};for(let b of[1,-1]){let L=[0,0,b*a];for(let E=0;E<10;E++){let w=(E+1)%10,C=[s[E][0],s[E][1],0],p=[s[w][0],s[w][1],0],x=[i[E][0],i[E][1],b*h],S=[i[w][0],i[w][1],b*h];b>0?(d(C,p,S,0),d(C,S,x,0),d(L,x,S,1)):(d(C,S,p,0),d(C,x,S,0),d(L,S,x,1))}}let g=new _t;return g.setAttribute("position",new Fe(r,3)),g.setAttribute("aBary",new Fe(n,3)),g.setAttribute("aKind",new Fe(c,1)),g.computeVertexNormals(),g}let Ss=`
attribute vec3 aBary; attribute float aKind;
varying vec3 vN, vV, vL, vBary; varying float vKind;
void main(){
  vL = position; vBary = aBary; vKind = aKind;
  vec4 mv = modelViewMatrix*vec4(position, 1.0);
  vV = mv.xyz; vN = normalize(normalMatrix*normal);
  gl_Position = projectionMatrix*mv;
}`,As=`
uniform float uT, uOp, uGlow, uR;
varying vec3 vN, vV, vL, vBary; varying float vKind;
float h13(vec3 p){ p = fract(p*0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y)*p.z); }
void main(){
  vec3 N = normalize(vN); if(!gl_FrontFacing) N = -N;
  vec3 V = normalize(-vV);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 3.0);
  // pearly thin-film tint: champagne, rose, lilac, ice blue drifting over the facets
  float ph = ndv*1.7 + (vL.x - vL.y)/uR*0.35 + uT*0.06 + vKind*0.18;
  vec3 film = 0.5 + 0.5*cos(6.28318*(vec3(0.0, 0.33, 0.67) + ph));
  vec3 base = mix(vec3(1.0, 0.9, 0.72), film, 0.55);
  // lights (view space)
  vec3 L1 = normalize(vec3(0.45, 0.75, 0.55)), L2 = normalize(vec3(-0.7, -0.1, 0.4));
  float d1 = max(dot(N, L1), 0.0), d2 = max(dot(N, L2), 0.0);
  float sp1 = pow(max(dot(reflect(-L1, N), V), 0.0), 70.0);
  float sp2 = pow(max(dot(reflect(-L2, N), V), 0.0), 40.0);
  vec3 Rv = reflect(-V, N);
  vec3 env = mix(vec3(0.04, 0.08, 0.22), vec3(0.55, 0.75, 1.0), smoothstep(-0.3, 0.9, Rv.y))
           + vec3(0.10, 0.75, 0.55)*exp(-pow((Rv.y - 0.35)*4.0, 2.0))*0.5
           + vec3(1.0, 0.72, 0.4)*exp(-pow((Rv.x + 0.4)*3.0, 2.0))*0.35*smoothstep(0.4, -0.4, Rv.y);
  // embossed relief: bevel rim reads darker & metallic, facets glow from within; bright ridge lines
  float e = min(min(vBary.x, vBary.y), vBary.z);
  float ridge = smoothstep(0.045, 0.0, e);
  float inner = mix(0.45, 1.0, vKind)*(0.55 + 0.45*d1) + 0.25*d2;
  vec3 emiss = vec3(1.0, 0.86, 0.6)*inner*(0.6 + 0.4*ndv);
  float gl = floor(h13(floor(vL*36.0/uR) + 3.0)*1.0 + 0.04);           // sparse inner glitter
  float tw = 0.6 + 0.4*sin(uT*2.2 + h13(floor(vL*36.0/uR))*40.0);
  vec3 col = base*emiss*0.62*uGlow
           + env*fres*1.1*mix(1.3, 0.8, vKind)
           + vec3(1.0, 0.97, 0.92)*(sp1*2.2 + sp2*0.9*film.b)
           + vec3(1.0, 0.95, 0.85)*ridge*(0.9 + 0.5*vKind)*uGlow
           + film*gl*tw*0.9;
  gl_FragColor = vec4(col, uOp);
}`;function oo(t){let e=Ps(t,t*.43,t*.36),a=s=>{let i={uT:A.uT,uOp:{value:s?.35:1},uGlow:{value:1},uR:{value:t}},r=new k(e,new It({uniforms:i,vertexShader:Ss,fragmentShader:As,transparent:!0,depthWrite:!s,depthTest:!0,side:s?Vt:g0,fog:!1}));return r.renderOrder=s?1:22,r.frustumCulled=!1,r.visible=!1,u.add(r),r.u=i,r};return{main:a(!1),mirror:a(!0)}}let Hs=oo(.58),so=oo(.7),i0=new R(0,V+.5,0),ao=t=>1+2.9*Math.pow(t-1,3)+1.9*Math.pow(t-1,2),io=new Rt,ks=new Do,Cs=new De().makeScale(1,-1,1);function n0(t,e,a,s,i,r,n,c){let h=t.main,d=t.mirror,g=a>.001&&n>.001;h.visible=d.visible=g,g&&(h.position.copy(e),s?h.lookAt(m.position.x,e.y,m.position.z):h.lookAt(m.position),io.setFromEuler(ks.set(0,r,i)),h.quaternion.multiply(io),h.scale.setScalar(a),h.u.uOp.value=n,h.u.uGlow.value=c,d.u.uOp.value=n*.35,d.u.uGlow.value=c,h.updateMatrixWorld(),d.matrixAutoUpdate=!1,d.matrix.copy(h.matrix).premultiply(Cs),d.matrixWorldNeedsUpdate=!0)}let Is=new R(0,V+.22,0);{let t=nt(84),e=6e3,a=new Float32Array(e*3),s=new Float32Array(e*4);for(let n=0;n<e;n++)s[n*4]=n<e/2?0:1,s[n*4+1]=t()*6.2832,s[n*4+2]=t(),s[n*4+3]=(t()+t()+t()-1.5)*1.2;let i=new _t;i.setAttribute("position",new q(a,3)),i.setAttribute("aInfo",new q(s,4)),$t(u,i,`
    uniform float uT, uPx; uniform vec3 uCenter; attribute vec4 aInfo;
    varying vec3 vCol; varying float vA;
    void main(){
      float k = (uT - 8.4)/1.7;
      float a = 0.0; vec3 p = uCenter;
      if(k > 0.0 && k < 1.0){
        float e = 1.0 - pow(1.0 - k, 3.0);
        float R0 = aInfo.x < 0.5 ? 20.0 : 32.0;
        float r = 0.3 + e*R0*(0.96 + aInfo.z*0.08) + aInfo.w*(0.12 + k*2.2);
        p = uCenter + vec3(cos(aInfo.y)*r, aInfo.w*(0.04 + k*0.5), sin(aInfo.y)*r);
        a = pow(1.0 - k, 1.7);
      }
      vec4 mv = modelViewMatrix*vec4(p, 1.0);
      gl_Position = projectionMatrix*mv;
      gl_PointSize = clamp(0.13*(1.0 + k)*uPx/max(-mv.z, 0.1), 1.5, 40.0);
      vCol = (aInfo.x < 0.5 ? vec3(1.0, 0.78, 0.42) : vec3(0.72, 0.86, 1.0))*1.5;
      vA = a;
    }`,Kt,{uT:A.uT,uPx:A.uPx,uCenter:{value:Is}},7,!1)}let xe={uT:A.uT,uPx:A.uPx,uPR:A.uPR,uFocus:{value:20},uDensity:{value:0},uFade:{value:0},uWind:{value:new R(.15,0,.05)}};{let t=nt(1212),e=11e3,a=new Float32Array(e*3),s=new Float32Array(e*4);for(let h=0;h<e;h++)a[h*3]=-45+t()*90,a[h*3+1]=t()*32,a[h*3+2]=-50+t()*80,s[h*4]=t(),s[h*4+1]=t()*6.2832,s[h*4+2]=t(),s[h*4+3]=t();let i=new _t;i.setAttribute("position",new q(a,3)),i.setAttribute("aRnd",new q(s,4));let r=`
    uniform float uT, uPx, uPR, uFocus, uDensity, uFade; uniform vec3 uWind; attribute vec4 aRnd;
    varying float vA, vBlur;
    void main(){
      vec3 p = position; float sp = 0.55 + aRnd.x*0.9; float t = uT;
      p.y = mod(p.y - t*sp*0.85, 32.0) - 1.0;
      p.x = mod(p.x + uWind.x*t*sp*3.5 + sin(t*0.6 + aRnd.y)*0.35 + 45.0, 90.0) - 45.0;
      p.z = mod(p.z + uWind.z*t*sp*3.5 + cos(t*0.45 + aRnd.y*1.7)*0.35 + 50.0, 80.0) - 50.0;
      vec4 mv = modelViewMatrix*vec4(p, 1.0);
      float dist = max(-mv.z, 0.05);
      float base = (0.035 + aRnd.z*0.05)*uPx/dist;
      float coc = abs(dist - uFocus)/dist;
      float blurPx = clamp(coc*4.5*uPR, 0.0, 56.0*uPR);
      if(dist > uFocus) blurPx *= 0.15;
      float ps = base + blurPx;
      float a = step(aRnd.w, uDensity)*uFade*smoothstep(-0.5, 0.6, p.y);
      float energy = (base*base + 1.0)/(ps*ps + 1.0);
      vA = a*clamp(energy*1.6, 0.05, 1.0)*min(dist, 1.0);
      vBlur = clamp(blurPx/(ps + 0.001), 0.0, 1.0);
      gl_PointSize = clamp(ps, 1.2, 90.0);
      gl_Position = projectionMatrix*mv;
    }`,n=`
    varying float vA, vBlur;
    void main(){
      float d = length(gl_PointCoord*2.0 - 1.0); if(d > 1.0) discard;
      float sharp = exp(-d*d*6.0);
      float bokeh = (1.0 - smoothstep(0.82, 1.0, d))*(0.55 + 0.45*d*d);
      gl_FragColor = vec4(vec3(0.85, 0.92, 1.0)*mix(sharp, bokeh, vBlur)*0.9, vA);
    }`,c=new Be(i,new It({uniforms:xe,vertexShader:r,fragmentShader:n,transparent:!0,depthWrite:!1,blending:ze}));c.frustumCulled=!1,c.renderOrder=8,u.add(c)}let at=12,no=600,r0=11,l0=30,Ot={uT:A.uT,uPx:A.uPx,uFW:{value:Array.from({length:at},()=>new zo(0,-50,0,-1e4))},uFWA:{value:Array.from({length:at},()=>new R(1,1,1))},uFWB:{value:Array.from({length:at},()=>new R(1,1,1))},uFWS:{value:new Array(at).fill(1)},uFWT:{value:new Array(at).fill(0)}};{let t=nt(4242),e=no*r0+l0,a=e*at,s=new Float32Array(a*3),i=new Float32Array(a*4),r=new Float32Array(a*4),n=0;for(let d=0;d<at;d++){for(let g=0;g<no;g++){let b=t()*2-1,L=t()*6.2832,E=Math.sqrt(1-b*b),w=Math.cos(L)*E,C=b,p=Math.sin(L)*E,x=t()<.85?4.6*(.86+t()*.14):4.6*(.3+t()*.5),S=t();for(let z=0;z<r0;z++,n++)i[n*4]=w,i[n*4+1]=C,i[n*4+2]=p,i[n*4+3]=x,r[n*4]=d,r[n*4+1]=z/r0,r[n*4+2]=0,r[n*4+3]=S}for(let g=0;g<l0;g++,n++)r[n*4]=d,r[n*4+1]=g/l0,r[n*4+2]=1,r[n*4+3]=t()}let c=new _t;c.setAttribute("position",new q(s,3)),c.setAttribute("aDir",new q(i,4)),c.setAttribute("aInfo",new q(r,4));let h=`
    uniform float uT, uPx;
    uniform vec4 uFW[${at}]; uniform vec3 uFWA[${at}]; uniform vec3 uFWB[${at}]; uniform float uFWS[${at}]; uniform float uFWT[${at}];
    attribute vec4 aDir; attribute vec4 aInfo;
    varying vec3 vCol; varying float vA;
    void main(){
      int s = int(aInfo.x + 0.5);
      vec4 fw = uFW[s];
      float t = uT - fw.w;
      vec3 c = fw.xyz;
      vec3 p = c; float a = 0.0; vec3 col = vec3(1.0); float sizeK = 1.0;
      if(aInfo.z > 0.5){
        float lt = t + 1.1 - aInfo.y*0.22;
        if(t < 0.0 && lt > 0.0){
          float k = clamp(lt/1.1, 0.0, 1.0);
          float e = 1.0 - (1.0 - k)*(1.0 - k);
          p = mix(vec3(c.x*0.95, 0.2, c.z), c, e);
          p.x += sin(k*18.0 + aInfo.w*6.0)*0.04*(1.0 - k);
          a = (1.0 - aInfo.y)*0.85;
          col = vec3(1.0, 0.82, 0.58)*1.6;
          sizeK = 1.4 - aInfo.y;
        }
      } else {
        float willow = uFWT[s];
        float life = mix(2.3, 3.7, willow) + aInfo.w*0.9;
        float ts = t - aInfo.y*mix(0.3, 0.75, willow);
        if(ts > 0.0 && t < life){
          float drag = mix(1.35, 0.75, willow);
          float v = aDir.w*uFWS[s]*mix(1.0, 0.72, willow);
          p = c + aDir.xyz*v*(1.0 - exp(-drag*ts))/drag;
          p.y -= mix(0.55, 1.05, willow)*ts*ts;
          float k = t/life;
          a = pow(1.0 - k, 1.6)*(1.0 - aInfo.y*0.9)*mix(1.0, 0.7, willow);
          a *= mix(1.0, 0.7 + 0.3*sin(uT*14.0 + aInfo.w*90.0), smoothstep(0.45, 0.8, k));
          col = mix(uFWA[s], uFWB[s], smoothstep(0.05, 0.85, k))*(1.2 + 2.5*exp(-t*7.0));
          sizeK = 1.0 - aInfo.y*0.6;
        }
      }
      vec4 wp = modelMatrix*vec4(p, 1.0);
      #ifdef MIRROR
        wp.y = -wp.y; a *= 0.22;
      #endif
      vec4 mv = viewMatrix*wp;
      gl_Position = projectionMatrix*mv;
      gl_PointSize = clamp(0.07*sizeK*uPx/max(-mv.z, 0.1), 1.1, 22.0);
      vCol = col; vA = a;
    }`;$t(u,c,h,Kt,Ot,4,!0)}let c0=[[[1,.8,.45],[1,.55,.22]],[[.92,.96,1],[.55,.68,1]],[[.1,.85,.62],[.45,.35,.95]],[[.62,.68,1],[.78,.5,1]]],St,Le,h0,Me,ro,lo,u0=[];function d0(){St=nt(909),Le=8.85,h0=1,Me=0,ro=0,lo=0,Ot.uFW.value.forEach(t=>t.set(0,-50,0,-1e4)),u0.length=0,a0.forEach(t=>t.set(t.u.uPos.value,0))}function zs(t,e){let a=e*(7+St()*11),s=12.5+St()*7.5,i=-10-St()*16,r=Math.atan2(m.position.x-O.target.x,m.position.z-O.target.z),n=Math.cos(r),c=Math.sin(r),h=a*n+i*c,d=-a*c+i*n,g=ro++%at;Ot.uFW.value[g].set(h,s,d,t);let b=c0[(Me+Math.floor(St()*2))%c0.length];Ot.uFWA.value[g].set(...b[0]),Ot.uFWB.value[g].set(...b[1]),Ot.uFWS.value[g]=.8+St()*.5,Ot.uFWT.value[g]=b===c0[0]&&St()<.6?1:0,u0[lo++%a0.length]={t,pos:new R(h,s,d),col:new ct(...b[0])}}function Ds(t){for(;t>=Le-1.1;){let e=Me%7===6?3:1;for(let a=0;a<e;a++)zs(Le+a*.14,h0),h0*=-1;Me++,Le+=.55+St()*.85}}d0();let p0=v.getElementById("sig"),Os=v.getElementById("sigStroke"),Fs=v.getElementById("sigFill"),Re=v.getElementById("nib"),co="http://www.w3.org/2000/svg",N={ready:!1,segs:[],glyphs:[],total:0,fallback:null,lastState:""};function Bs(){p0.setAttribute("viewBox","-21.84 -121.92 754.1866666665674 184.2");let t=0;for(let e of["M163.80 13.80L163.80 13.80Q162 13.56 158.88 12.90Q155.76 12.24 152.52 10.32Q149.28 8.40 147 4.50Q144.72 0.60 144.72-5.88L144.72-5.88Q144.72-13.32 147.78-22.26Q150.84-31.20 155.28-40.92Q159.72-50.64 163.80-60.12L163.80-60.12Q167.04-67.68 167.04-71.64L167.04-71.64Q167.04-75.60 164.04-75.60L164.04-75.60Q160.68-75.60 154.02-70.26Q147.36-64.92 138.60-54.12L138.60-54.12Q136.32-51.24 132.72-46.14Q129.12-41.04 125.04-34.86Q120.96-28.68 117.06-22.38Q113.16-16.08 110.22-10.80Q107.28-5.52 105.96-2.40L105.96-2.40Q104.40 1.32 102.36 2.70Q100.32 4.08 98.52 4.08L98.52 4.08Q96.96 4.08 95.82 3.24Q94.68 2.40 94.68 1.20L94.68 1.20Q94.68 0.48 95.04 0L95.04 0Q95.76-1.44 98.88-6.96Q102-12.48 105.96-21.66Q109.92-30.84 113.58-43.02Q117.24-55.20 119.04-69.96L119.04-69.96Q119.28-71.64 119.28-73.56L119.28-73.56Q119.28-77.76 117.84-79.74Q116.40-81.72 114-81.72L114-81.72Q111.36-81.72 108-79.44Q104.64-77.16 101.16-72.84L101.16-72.84Q95.16-65.28 90.60-58.86Q86.04-52.44 82.26-46.08Q78.48-39.72 74.82-32.52Q71.16-25.32 67.08-16.38Q63-7.44 57.72 4.32L57.72 4.32Q56.88 6.24 54.90 7.08Q52.92 7.92 51.24 7.92L51.24 7.92Q49.56 7.92 48.48 7.20Q47.40 6.48 47.76 5.16L47.76 5.16Q50.88 0.36 54.48-6.96Q58.08-14.28 61.74-22.98Q65.40-31.68 68.58-40.62Q71.76-49.56 74.04-57.54Q76.32-65.52 77.16-71.40L77.16-71.40Q77.40-73.32 77.52-75Q77.64-76.68 77.64-78.24L77.64-78.24Q77.64-87.48 73.74-91.44Q69.84-95.40 63.72-95.40L63.72-95.40Q58.56-95.40 52.50-93.06Q46.44-90.72 40.26-86.64Q34.08-82.56 28.44-77.22Q22.80-71.88 18.48-65.82Q14.16-59.76 11.88-53.52L11.88-53.52Q10.32-49.08 9.54-45.06Q8.76-41.04 8.76-37.56L8.76-37.56Q8.76-30.84 11.22-26.16Q13.68-21.48 17.82-19.08Q21.96-16.68 26.76-16.68L26.76-16.68Q28.44-16.68 30.54-17.10Q32.64-17.52 34.08-18L34.08-18Q37.56-19.32 40.80-22.14Q44.04-24.96 46.56-28.68Q49.08-32.40 50.52-36.24Q51.96-40.08 51.96-43.44L51.96-43.44Q51.96-46.92 50.04-49.20Q48.12-51.48 43.92-51.48L43.92-51.48Q43.44-51.48 42.90-51.42Q42.36-51.36 41.76-51.36L41.76-51.36L41.40-51.36Q40.56-51.36 39.84-51.66Q39.12-51.96 39.12-52.44L39.12-52.44Q39.12-52.92 40.38-53.52Q41.64-54.12 45-54.12L45-54.12Q50.40-54.12 53.10-50.94Q55.80-47.76 55.80-42.84L55.80-42.84Q55.80-38.40 53.40-33.24Q51-28.08 46.20-23.40Q41.40-18.72 34.08-15.72L34.08-15.72Q29.76-14.04 25.68-14.04L25.68-14.04Q19.68-14.04 14.28-17.10Q8.88-20.16 5.52-25.86Q2.16-31.56 2.16-39.36L2.16-39.36Q2.16-42.84 2.94-46.74Q3.72-50.64 5.52-54.84L5.52-54.84Q9.48-64.08 16.26-71.94Q23.04-79.80 31.32-85.62Q39.60-91.44 48.12-94.68Q56.64-97.92 63.96-97.92L63.96-97.92Q72.84-97.92 78.66-92.64Q84.48-87.36 84.48-75.60L84.48-75.60Q84.48-74.76 84.42-73.38Q84.36-72 84.24-71.28L84.24-71.28Q83.52-65.16 81.78-59.04Q80.04-52.92 78-47.28L78-47.28Q77.64-46.32 77.46-45.30Q77.28-44.28 77.28-43.92L77.28-43.92Q77.28-43.32 77.52-43.32L77.52-43.32Q78-43.32 79.44-45.84L79.44-45.84Q82.20-50.88 84.42-54.66Q86.64-58.44 88.80-61.56Q90.96-64.68 93.48-67.92Q96-71.16 99.24-75.12L99.24-75.12Q102.96-79.56 107.76-82.20Q112.56-84.84 117-84.84L117-84.84Q120.96-84.84 123.72-82.20Q126.48-79.56 126.48-73.20L126.48-73.20Q126.48-72.48 126.48-72Q126.48-71.52 126.36-70.56L126.36-70.56Q125.28-59.04 121.80-47.94Q118.32-36.84 114.60-25.56L114.60-25.56Q118.32-31.32 124.68-40.20Q131.04-49.08 138.60-58.56L138.60-58.56Q147.84-70.08 155.76-75.84Q163.68-81.60 168.84-81.60L168.84-81.60Q175.32-81.60 175.32-73.68L175.32-73.68Q175.32-70.68 174.18-66.48Q173.04-62.28 170.64-57.60L170.64-57.60Q168-52.32 164.82-45.42Q161.64-38.52 158.76-30.96Q155.88-23.40 154.02-16.14Q152.16-8.88 152.16-2.76L152.16-2.76Q152.16 3.84 155.22 7.98Q158.28 12.12 165.84 11.88L165.84 11.88L166.56 11.88Q168.36 11.88 168.36 12.60L168.36 12.60Q168.36 13.08 167.16 13.56Q165.96 14.04 163.80 13.80Z","M175.56 0.48L175.56 0.48Q171.12 0.48 167.58-2.40Q164.04-5.28 164.04-11.16L164.04-11.16Q164.04-16.56 166.68-22.74Q169.32-28.92 173.40-33.60L173.40-33.60Q176.88-37.68 181.20-40.32Q185.52-42.96 189.36-42.96L189.36-42.96Q192-42.96 193.92-41.52L193.92-41.52Q195.96-39.96 195.96-37.08L195.96-37.08Q195.96-34.08 193.68-30.48Q191.40-26.88 187.20-23.76L187.20-23.76Q185.40-22.44 182.64-21.24Q179.88-20.04 177.12-19.26Q174.36-18.48 172.56-18.48L172.56-18.48Q171.96-17.04 171.42-14.64Q170.88-12.24 170.88-9.72L170.88-9.72Q170.88-6.72 172.08-4.32Q173.28-1.92 176.52-1.92L176.52-1.92Q180.48-1.92 183.72-4.20Q186.96-6.48 189.48-9.90Q192-13.32 193.74-16.80Q195.48-20.28 196.56-22.68L196.56-22.68Q197.28-24.36 198.48-24.36L198.48-24.36Q199.08-24.36 199.08-23.76L199.08-23.76Q199.08-23.28 198.72-22.56L198.72-22.56Q197.04-18.96 195.12-14.94Q193.20-10.92 190.56-7.38Q187.92-3.84 184.26-1.68Q180.60 0.48 175.56 0.48ZM173.40-20.64L173.40-20.64Q175.08-20.64 179.04-21.90Q183-23.16 186.24-25.92L186.24-25.92Q189.36-28.68 191.04-31.98Q192.72-35.28 192.72-37.56L192.72-37.56Q192.72-40.20 190.80-40.20L190.80-40.20Q189.36-40.20 186.84-38.28Q184.32-36.36 180.60-31.80L180.60-31.80Q178.32-28.92 176.28-25.56Q174.24-22.20 173.40-20.64Z","M211.08 0.12L211.08 0.12Q208.80 0.12 206.52-1.74Q204.24-3.60 204.24-7.80L204.24-7.80Q204.24-11.04 205.80-15.24L205.80-15.24Q207.24-19.32 209.70-23.16Q212.16-27 213.24-29.40L213.24-29.40Q213.60-30.36 213.60-31.08L213.60-31.08Q213.60-33.24 210.90-34.20Q208.20-35.16 203.88-35.28L203.88-35.28L202.44-31.32Q201.12-27.48 198.78-22.32Q196.44-17.16 193.62-12.36Q190.80-7.56 187.80-4.68L187.80-4.68Q187.56-4.44 187.20-4.44L187.20-4.44Q186.72-4.44 186.54-5.04Q186.36-5.64 187.08-6.48L187.08-6.48Q191.76-12.72 195.48-20.34Q199.20-27.96 201.78-35.88Q204.36-43.80 205.56-50.52L205.56-50.52Q205.92-52.44 206.88-53.34Q207.84-54.24 208.92-54.24L208.92-54.24Q210.48-54.24 211.80-52.74Q213.12-51.24 213.12-48.48L213.12-48.48Q213.12-48 213.06-47.40Q213.00-46.80 212.88-46.20L212.88-46.20Q212.40-43.68 210.06-41.46Q207.72-39.24 206.28-38.16L206.28-38.16Q207.48-38.04 208.80-37.98Q210.12-37.92 211.68-37.92L211.68-37.92Q217.32-37.92 222.84-38.64L222.84-38.64Q223.08-37.92 223.08-37.56L223.08-37.56Q223.08-36 222.18-33.60Q221.28-31.20 220.32-29.28L220.32-29.28Q219.84-28.20 218.40-25.38Q216.96-22.56 215.28-19.02Q213.60-15.48 212.46-12.06Q211.32-8.64 211.32-6.24L211.32-6.24Q211.32-3.12 213.72-3.12L213.72-3.12Q215.52-3.12 217.68-5.46Q219.84-7.80 221.94-11.22Q224.04-14.64 225.78-17.94Q227.52-21.24 228.48-23.16L228.48-23.16Q228.96-24.36 229.80-24.36L229.80-24.36Q230.28-24.36 230.28-23.52L230.28-23.52Q230.28-23.04 229.92-22.08L229.92-22.08Q228.60-19.32 226.80-15.84Q225-12.36 222.78-9Q220.56-5.64 217.98-3.18Q215.40-0.72 212.40 0L212.40 0Q212.04 0.12 211.08 0.12Z","M242.40 0.12L242.40 0.12Q240.12 0.12 237.84-1.74Q235.56-3.60 235.56-7.80L235.56-7.80Q235.56-11.04 237.12-15.24L237.12-15.24Q238.56-19.32 241.02-23.16Q243.48-27 244.56-29.40L244.56-29.40Q244.92-30.36 244.92-31.08L244.92-31.08Q244.92-33.24 242.22-34.20Q239.52-35.16 235.20-35.28L235.20-35.28L233.76-31.32Q232.44-27.48 230.10-22.32Q227.76-17.16 224.94-12.36Q222.12-7.56 219.12-4.68L219.12-4.68Q218.88-4.44 218.52-4.44L218.52-4.44Q218.04-4.44 217.86-5.04Q217.68-5.64 218.40-6.48L218.40-6.48Q223.08-12.72 226.80-20.34Q230.52-27.96 233.10-35.88Q235.68-43.80 236.88-50.52L236.88-50.52Q237.24-52.44 238.20-53.34Q239.16-54.24 240.24-54.24L240.24-54.24Q241.80-54.24 243.12-52.74Q244.44-51.24 244.44-48.48L244.44-48.48Q244.44-48 244.38-47.40Q244.32-46.80 244.20-46.20L244.20-46.20Q243.72-43.68 241.38-41.46Q239.04-39.24 237.60-38.16L237.60-38.16Q238.80-38.04 240.12-37.98Q241.44-37.92 243.00-37.92L243.00-37.92Q248.64-37.92 254.16-38.64L254.16-38.64Q254.40-37.92 254.40-37.56L254.40-37.56Q254.40-36 253.50-33.60Q252.60-31.20 251.64-29.28L251.64-29.28Q251.16-28.20 249.72-25.38Q248.28-22.56 246.60-19.02Q244.92-15.48 243.78-12.06Q242.64-8.64 242.64-6.24L242.64-6.24Q242.64-3.12 245.04-3.12L245.04-3.12Q246.84-3.12 249.00-5.46Q251.16-7.80 253.26-11.22Q255.36-14.64 257.10-17.94Q258.84-21.24 259.80-23.16L259.80-23.16Q260.28-24.36 261.12-24.36L261.12-24.36Q261.60-24.36 261.60-23.52L261.60-23.52Q261.60-23.04 261.24-22.08L261.24-22.08Q259.92-19.32 258.12-15.84Q256.32-12.36 254.10-9Q251.88-5.64 249.30-3.18Q246.72-0.72 243.72 0L243.72 0Q243.36 0.12 242.40 0.12Z","M243.24 38.28L243.24 38.28Q237.00 38.28 234.36 35.82Q231.72 33.36 231.72 30L231.72 30Q231.72 28.20 232.20 26.88Q232.68 25.56 233.64 23.52L233.64 23.52Q235.32 20.04 238.32 17.52Q241.32 15 244.80 13.44L244.80 13.44Q251.04 10.56 259.02 8.76Q267.00 6.96 274.32 4.80L274.32 4.80Q276.60 0.84 278.52-4.26Q280.44-9.36 282.00-14.22Q283.56-19.08 284.52-22.20L284.52-22.20Q283.08-19.56 280.86-15.78Q278.64-12 275.88-8.40Q273.12-4.80 269.94-2.40Q266.76 0 263.28 0L263.28 0Q261.96 0 260.10-0.60Q258.24-1.20 256.86-2.82Q255.48-4.44 255.48-7.68L255.48-7.68Q255.48-10.80 256.98-13.74Q258.48-16.68 259.80-19.44L259.80-19.44Q259.44-19.44 259.02-19.68Q258.60-19.92 258.60-20.40L258.60-20.40Q258.60-20.88 258.84-21.36L258.84-21.36Q259.32-22.32 259.92-23.40Q260.52-24.48 261.00-25.68L261.00-25.68Q262.80-29.40 264.60-32.82Q266.40-36.24 267.72-38.88L267.72-38.88Q269.04-41.52 272.28-41.52L272.28-41.52L279.72-41.52Q278.88-40.80 277.62-39.90Q276.36-39 275.28-37.20L275.28-37.20Q272.04-31.68 269.64-26.58Q267.24-21.48 264.48-15.72L264.48-15.72Q263.16-12.96 262.56-10.68Q261.96-8.40 261.96-6.72L261.96-6.72Q261.96-2.76 264.60-2.76L264.60-2.76Q267.48-2.76 271.56-7.44L271.56-7.44Q274.92-11.40 278.34-16.86Q281.76-22.32 284.94-28.14Q288.12-33.96 290.52-38.88L290.52-38.88Q291.84-41.52 295.20-41.52L295.20-41.52L301.80-41.52Q298.32-39.12 296.46-35.28Q294.60-31.44 292.32-25.44L292.32-25.44Q289.80-18.84 287.58-11.82Q285.36-4.80 282.60 2.28L282.60 2.28Q286.56 0.96 291.54-1.80Q296.52-4.56 300-9.72L300-9.72Q302.76-13.80 304.74-17.58Q306.72-21.36 307.56-23.04L307.56-23.04Q308.04-24.24 308.88-24.24L308.88-24.24Q309.72-24.24 309.72-23.16L309.72-23.16Q309.72-22.56 309.36-21.84L309.36-21.84Q306.24-15.60 303.78-11.34Q301.32-7.08 298.38-4.02Q295.44-0.96 291.24 1.38Q287.04 3.72 280.56 6.12L280.56 6.12Q277.68 11.28 274.02 16.86Q270.36 22.44 265.74 27.30Q261.12 32.16 255.54 35.22Q249.96 38.28 243.24 38.28ZM240.36 35.88L240.36 35.88Q244.32 35.88 248.52 33.48Q252.72 31.08 256.68 27.42Q260.64 23.76 263.94 19.98Q267.24 16.20 269.28 13.32L269.28 13.32Q269.88 12.48 270.60 11.16Q271.32 9.84 272.04 8.64L272.04 8.64Q266.16 10.20 259.14 12.06Q252.12 13.92 246.96 16.20L246.96 16.20Q241.20 18.60 237.90 23.04Q234.60 27.48 234.60 30.96L234.60 30.96Q234.60 33.12 235.98 34.50Q237.36 35.88 240.36 35.88Z","","M378.12 12.36L378.12 12.36Q373.68 12.36 369.06 11.40Q364.44 10.44 359.88 8.52L359.88 8.52Q352.44 5.28 347.88 0.06Q343.32-5.16 341.28-11.76Q339.24-18.36 339.24-25.56L339.24-25.56Q339.24-33.12 341.10-40.68Q342.96-48.24 346.32-55.14Q349.68-62.04 353.88-67.44L353.88-67.44Q353.04-70.56 352.50-74.64Q351.96-78.72 351.96-82.92L351.96-82.92Q351.96-89.28 353.40-95.04L353.40-95.04Q353.88-96.72 355.08-96.72L355.08-96.72Q355.92-96.72 355.92-95.52L355.92-95.52Q355.92-94.80 355.80-94.44L355.80-94.44Q355.56-92.64 355.38-90.72Q355.20-88.80 355.20-86.76L355.20-86.76Q355.20-82.68 355.68-78.72Q356.16-74.76 356.76-71.40L356.76-71.40Q365.52-82.80 376.86-88.38Q388.20-93.96 400.68-93.96L400.68-93.96Q403.92-93.96 406.92-93.60L406.92-93.60Q416.52-92.52 422.64-88.86Q428.76-85.20 431.70-79.92Q434.64-74.64 434.64-68.76L434.64-68.76Q434.64-63 432.00-57.36Q429.36-51.72 424.32-47.10Q419.28-42.48 412.02-39.66Q404.76-36.84 395.64-36.84L395.64-36.84Q393.60-36.84 391.56-36.96Q389.52-37.08 387.12-37.44L387.12-37.44Q377.64-38.88 369.84-43.56Q362.04-48.24 357.24-57.96L357.24-57.96Q356.28-56.76 354.60-53.10Q352.92-49.44 351.24-44.28Q349.56-39.12 348.36-33.06Q347.16-27 347.16-20.88L347.16-20.88Q347.16-15 348.72-9.54Q350.28-4.08 354.12 0.06Q357.96 4.20 364.56 6.24L364.56 6.24Q367.80 7.20 371.28 7.68Q374.76 8.16 378.36 8.16L378.36 8.16Q385.32 8.16 392.16 6.36Q399.00 4.56 404.88 1.08L404.88 1.08Q412.68-3.48 416.88-9.54Q421.08-15.60 424.68-23.16L424.68-23.16Q425.16-24.36 426.00-24.36L426.00-24.36Q426.60-24.36 426.60-23.52L426.60-23.52Q426.60-22.92 426.12-22.08L426.12-22.08Q423.60-16.80 421.08-12.42Q418.56-8.04 415.20-4.32Q411.84-0.60 406.68 3L406.68 3Q400.80 7.08 393.48 9.72Q386.16 12.36 378.12 12.36ZM394.92-39.96L394.92-39.96Q403.20-39.96 409.56-42.42Q415.92-44.88 420.30-48.90Q424.68-52.92 426.90-57.84Q429.12-62.76 429.12-67.80L429.12-67.80Q429.12-72.72 426.84-77.16Q424.56-81.60 419.94-84.78Q415.32-87.96 408.12-88.92L408.12-88.92Q405.48-89.28 402.84-89.28L402.84-89.28Q394.68-89.28 386.82-85.86Q378.96-82.44 372.00-76.26Q365.04-70.08 359.64-61.80L359.64-61.80Q363.84-51.36 371.46-46.44Q379.08-41.52 388.92-40.32L388.92-40.32Q392.04-39.96 394.92-39.96Z","M412.92 0.96L412.92 0.96Q417.96-9.36 423.42-20.70Q428.88-32.04 434.64-43.56Q440.40-55.08 446.04-65.52L446.04-65.52Q448.08-69.12 449.82-71.16Q451.56-73.20 454.44-73.20L454.44-73.20Q455.52-73.20 456.96-72.84Q458.40-72.48 459.72-72.72L459.72-72.72Q458.16-71.04 455.46-66.84Q452.76-62.64 449.46-56.76Q446.16-50.88 442.50-44.10Q438.84-37.32 435.30-30.42Q431.76-23.52 428.76-17.52L428.76-17.52Q431.16-20.64 433.68-23.40Q436.20-26.16 438.60-28.20L438.60-28.20Q441.24-30.60 445.26-33.24Q449.28-35.88 453.30-37.80Q457.32-39.72 459.72-39.72L459.72-39.72Q460.56-39.72 460.92-39.60L460.92-39.60Q460.92-39.60 459.60-37.20Q458.28-34.80 456.30-31.08Q454.32-27.36 452.22-23.04Q450.12-18.72 448.56-14.82Q447.00-10.92 446.52-8.40L446.52-8.40Q446.16-6.48 446.16-5.16L446.16-5.16Q446.16-3.24 446.88-2.58Q447.60-1.92 448.44-1.92L448.44-1.92Q450.48-1.92 452.88-4.44Q455.28-6.96 457.56-10.62Q459.84-14.28 461.70-17.76Q463.56-21.24 464.52-23.16L464.52-23.16Q465.24-24.48 465.96-24.48L465.96-24.48Q466.68-24.48 466.68-23.52L466.68-23.52Q466.68-23.04 466.32-22.08L466.32-22.08Q464.76-18.96 462.78-15.06Q460.80-11.16 458.34-7.62Q455.88-4.08 452.94-1.80Q450 0.48 446.64 0.48L446.64 0.48Q444.24 0.48 441.72-1.20Q439.20-2.88 439.20-7.32L439.20-7.32Q439.20-8.64 439.44-10.14Q439.68-11.64 440.28-13.56L440.28-13.56Q441.00-15.96 442.68-18.90Q444.36-21.84 447.00-26.28L447.00-26.28Q448.20-28.32 448.20-29.52L448.20-29.52Q448.20-30.96 446.76-30.96L446.76-30.96Q445.56-30.96 443.52-29.76Q441.48-28.56 438.36-25.56L438.36-25.56Q435.36-22.68 430.92-17.16Q426.48-11.64 421.44-1.68L421.44-1.68Q420.60-0.12 419.58-0.06Q418.56 0 416.88 0.12L416.88 0.12Q415.80 0.24 414.72 0.30Q413.64 0.36 412.92 0.96Z","M478.80 0.12L478.80 0.12Q476.52 0.12 474.24-1.74Q471.96-3.60 471.96-7.80L471.96-7.80Q471.96-11.04 473.52-15.24L473.52-15.24Q474.96-19.32 477.42-23.16Q479.88-27 480.96-29.40L480.96-29.40Q481.32-30.36 481.32-31.08L481.32-31.08Q481.32-33.24 478.62-34.20Q475.92-35.16 471.60-35.28L471.60-35.28L470.16-31.32Q468.84-27.48 466.50-22.32Q464.16-17.16 461.34-12.36Q458.52-7.56 455.52-4.68L455.52-4.68Q455.28-4.44 454.92-4.44L454.92-4.44Q454.44-4.44 454.26-5.04Q454.08-5.64 454.80-6.48L454.80-6.48Q459.48-12.72 463.20-20.34Q466.92-27.96 469.50-35.88Q472.08-43.80 473.28-50.52L473.28-50.52Q473.64-52.44 474.60-53.34Q475.56-54.24 476.64-54.24L476.64-54.24Q478.20-54.24 479.52-52.74Q480.84-51.24 480.84-48.48L480.84-48.48Q480.84-48 480.78-47.40Q480.72-46.80 480.60-46.20L480.60-46.20Q480.12-43.68 477.78-41.46Q475.44-39.24 474.00-38.16L474.00-38.16Q475.20-38.04 476.52-37.98Q477.84-37.92 479.40-37.92L479.40-37.92Q485.04-37.92 490.56-38.64L490.56-38.64Q490.80-37.92 490.80-37.56L490.80-37.56Q490.80-36 489.90-33.60Q489.00-31.20 488.04-29.28L488.04-29.28Q487.56-28.20 486.12-25.38Q484.68-22.56 483.00-19.02Q481.32-15.48 480.18-12.06Q479.04-8.64 479.04-6.24L479.04-6.24Q479.04-3.12 481.44-3.12L481.44-3.12Q483.24-3.12 485.40-5.46Q487.56-7.80 489.66-11.22Q491.76-14.64 493.50-17.94Q495.24-21.24 496.20-23.16L496.20-23.16Q496.68-24.36 497.52-24.36L497.52-24.36Q498.00-24.36 498.00-23.52L498.00-23.52Q498.00-23.04 497.64-22.08L497.64-22.08Q496.32-19.32 494.52-15.84Q492.72-12.36 490.50-9Q488.28-5.64 485.70-3.18Q483.12-0.72 480.12 0L480.12 0Q479.76 0.12 478.80 0.12Z","M509.28-48.72L509.28-48.72Q507.48-48.72 506.34-49.98Q505.20-51.24 505.20-53.04L505.20-53.04Q505.20-55.32 507.00-57Q508.80-58.68 510.96-58.68L510.96-58.68Q512.88-58.68 514.08-57.48Q515.28-56.28 515.28-54.60L515.28-54.60Q515.28-52.32 513.48-50.52Q511.68-48.72 509.28-48.72ZM499.56 0L499.56 0Q495.12 0 493.32-2.58Q491.52-5.16 491.52-8.52L491.52-8.52Q491.52-10.32 491.94-12.18Q492.36-14.04 492.96-15.60L492.96-15.60L501.00-36.12Q501.36-37.08 501.36-37.80L501.36-37.80Q501.36-39 500.76-39.90Q500.16-40.80 499.92-41.16L499.92-41.16L506.52-41.40Q508.32-41.52 509.10-40.98Q509.88-40.44 509.88-39.72L509.88-39.72Q509.88-39 509.04-37.08L509.04-37.08L499.08-13.68Q499.08-13.68 498.42-12.18Q497.76-10.68 497.64-10.20L497.64-10.20Q497.28-8.40 497.16-7.92Q497.04-7.44 497.04-7.32Q497.04-7.20 497.04-6.36L497.04-6.36Q497.04-4.80 497.82-3.72Q498.60-2.64 500.52-2.64L500.52-2.64Q501.72-2.64 503.28-3.36Q504.84-4.08 505.56-4.80L505.56-4.80Q508.56-7.92 511.50-13.02Q514.44-18.12 516.96-23.16L516.96-23.16Q517.44-24.36 518.16-24.36L518.16-24.36Q518.76-24.36 518.76-23.52L518.76-23.52Q518.76-23.04 518.40-22.08L518.40-22.08Q517.20-19.56 515.40-15.84Q513.60-12.12 511.14-8.46Q508.68-4.80 505.80-2.40Q502.92 0 499.56 0Z","M519.72 0.48L519.72 0.48Q513.84 0.48 511.38-2.58Q508.92-5.64 508.92-9L508.92-9Q508.92-11.76 510.30-14.04Q511.68-16.32 513.60-16.44L513.60-16.44Q516-21.12 518.82-26.64Q521.64-32.16 524.04-37.32L524.04-37.32Q525.72-40.80 528.30-44.04Q530.88-47.28 534-47.76L534-47.76L535.20-47.76Q536.16-47.76 536.94-47.64Q537.72-47.52 538.56-47.16L538.56-47.16Q539.88-46.56 539.88-45.36L539.88-45.36Q539.88-44.64 539.04-44.64L539.04-44.64Q538.68-44.64 538.08-45L538.08-45Q536.64-45.60 535.56-45.60L535.56-45.60Q534.84-45.60 534.24-45.24L534.24-45.24Q531.96-44.04 531.06-41.88Q530.16-39.72 530.16-37.32L530.16-37.32Q530.16-35.40 530.58-33.42Q531-31.44 531.60-29.88L531.60-29.88Q532.92-26.52 534.42-23.28Q535.92-20.04 535.92-16.32L535.92-16.32Q535.92-12.72 533.52-8.70Q531.12-4.68 527.40-2.28L527.40-2.28L528.24-2.16Q528.84-2.04 529.08-2.04Q529.32-2.04 529.44-2.04L529.44-2.04Q532.20-2.04 534.66-3.66Q537.12-5.28 539.04-7.68L539.04-7.68Q540.96-10.08 543.42-14.40Q545.88-18.72 548.16-23.52L548.16-23.52Q548.52-24.12 549-24.12L549-24.12Q549.60-24.12 549.90-23.70Q550.20-23.28 549.96-22.68L549.96-22.68Q548.40-19.32 546.42-15.42Q544.44-11.52 541.92-7.98Q539.40-4.44 536.10-2.22Q532.80 0 528.72 0L528.72 0Q527.76 0 526.68-0.12Q525.60-0.24 524.52-0.60L524.52-0.60Q523.32-0.12 522.06 0.18Q520.80 0.48 519.72 0.48ZM523.32-3.12L523.32-3.12Q525.36-4.80 526.98-8.04Q528.60-11.28 528.60-16.56L528.60-16.56Q528.60-21.24 527.64-26.52Q526.68-31.80 526.68-35.88L526.68-35.88Q526.68-36.72 526.74-37.38Q526.80-38.04 526.92-38.64L526.92-38.64Q525.36-35.40 523.32-31.14Q521.28-26.88 519.24-22.92Q517.20-18.96 515.76-16.20L515.76-16.20Q515.76-16.20 516.42-16.14Q517.08-16.08 517.68-15.30Q518.28-14.52 518.16-12.24L518.16-12.24Q518.04-9.24 519.54-6.66Q521.04-4.08 523.32-3.12ZM518.76-1.44L518.76-1.44Q519.48-1.44 520.08-1.62Q520.68-1.80 521.16-1.92L521.16-1.92Q519.36-3.24 517.98-5.46Q516.60-7.68 516.36-11.16L516.36-11.16Q514.20-8.88 514.20-6.24L514.20-6.24Q514.20-4.32 515.40-2.88Q516.60-1.44 518.76-1.44Z","M553.68 0L553.68 0Q550.32 0 547.68-2.34Q545.04-4.68 545.04-9.72L545.04-9.72Q545.04-13.68 546.54-19.50Q548.04-25.32 550.26-31.62Q552.48-37.92 554.64-43.08L554.64-43.08L548.28-43.08Q547.44-43.08 547.44-44.28L547.44-44.28Q547.44-44.88 547.74-45.36Q548.04-45.84 548.64-45.84L548.64-45.84L555.84-45.84Q557.88-50.40 560.16-54.72Q562.44-59.04 564.60-62.88L564.60-62.88Q567.36-67.68 570.48-70.08Q573.60-72.48 575.88-72.48L575.88-72.48Q577.68-72.48 578.88-71.10Q580.08-69.72 580.08-66.96L580.08-66.96Q580.08-65.28 579.36-62.34Q578.64-59.40 577.08-56.16L577.08-56.16Q576.24-54.48 574.74-51.36Q573.24-48.24 571.80-45.84L571.80-45.84L577.56-45.84Q578.40-45.84 578.40-44.64L578.40-44.64Q578.40-44.16 578.16-43.62Q577.92-43.08 577.44-43.08L577.44-43.08L570.36-43.08Q567.36-37.92 563.52-33Q559.68-28.08 554.40-23.16L554.40-23.16Q554.04-22.08 553.50-20.04Q552.96-18 552.54-15.90Q552.12-13.80 551.82-12.36Q551.52-10.92 551.52-10.92L551.52-10.92Q551.16-9.36 551.16-8.04L551.16-8.04Q551.16-5.52 552.36-4.38Q553.56-3.24 555.12-3.24L555.12-3.24Q556.08-3.24 557.04-3.54Q558.00-3.84 559.20-4.68L559.20-4.68Q563.40-7.68 566.58-12.84Q569.76-18 572.16-22.80L572.16-22.80Q572.88-24.24 573.60-24.24L573.60-24.24Q574.08-24.24 574.08-23.52L574.08-23.52Q574.08-23.16 573.72-22.20L573.72-22.20Q571.08-16.68 569.28-13.32Q567.48-9.96 565.80-7.74Q564.12-5.52 561.84-3.36L561.84-3.36Q560.16-1.68 558.00-0.84Q555.84 0 553.68 0ZM563.16-45.84L563.16-45.84L569.28-45.84Q570.96-48.96 572.46-51.96Q573.96-54.96 575.16-57.96L575.16-57.96Q576.00-59.88 576.60-62.28Q577.20-64.68 577.20-66L577.20-66Q577.20-67.80 576.36-67.80L576.36-67.80Q575.76-67.80 574.62-66.78Q573.48-65.76 571.80-63.36L571.80-63.36Q569.64-60.36 567.54-55.62Q565.44-50.88 563.16-45.84ZM555.36-27L555.36-27Q558.84-30.60 561.90-34.68Q564.96-38.76 567.60-43.08L567.60-43.08L561.96-43.08Q560.04-38.64 558.36-34.44Q556.68-30.24 555.36-27Z","M560.64 0.60L560.64 0.60Q565.08-7.92 569.04-16.50Q573.00-25.08 577.08-32.76L577.08-32.76Q579.48-37.08 581.10-38.82Q582.72-40.56 585.48-40.56L585.48-40.56Q586.44-40.56 587.52-40.26Q588.60-39.96 589.68-39.96L589.68-39.96Q590.40-39.96 590.76-40.08L590.76-40.08Q589.08-39.12 586.44-35.34Q583.80-31.56 581.04-26.64Q578.28-21.72 576.12-17.40L576.12-17.40Q578.40-20.16 580.86-22.92Q583.32-25.68 586.32-28.20L586.32-28.20Q588.96-30.48 591.90-33.18Q594.84-35.88 597.72-37.80Q600.60-39.72 602.76-39.72L602.76-39.72Q603.60-39.72 603.84-39.60L603.84-39.60Q606.12-38.64 606.12-36.48L606.12-36.48Q606.12-35.76 605.52-34.32L605.52-34.32Q603.96-30.24 601.50-25.98Q599.04-21.72 596.88-17.40L596.88-17.40Q598.68-19.56 601.38-22.68Q604.08-25.80 606.84-28.20L606.84-28.20Q609.48-30.60 613.56-33.24Q617.64-35.88 621.60-37.80Q625.56-39.72 627.96-39.72L627.96-39.72Q628.80-39.72 629.16-39.60L629.16-39.60Q629.16-39.60 627.84-37.26Q626.52-34.92 624.54-31.14Q622.56-27.36 620.52-23.10Q618.48-18.84 616.86-14.94Q615.24-11.04 614.76-8.40L614.76-8.40Q614.40-6.84 614.40-5.52L614.40-5.52Q614.40-3.60 615.12-3Q615.84-2.40 616.68-2.40L616.68-2.40Q619.08-2.40 621.60-4.92Q624.12-7.44 626.46-10.98Q628.80-14.52 630.60-17.94Q632.40-21.36 633.24-23.16L633.24-23.16Q633.96-24.48 634.68-24.48L634.68-24.48Q635.40-24.48 635.40-23.52L635.40-23.52Q635.40-22.92 635.04-22.20L635.04-22.20Q633.60-19.44 631.62-15.60Q629.64-11.76 627.12-8.10Q624.60-4.44 621.54-1.98Q618.48 0.48 615.00 0.48L615.00 0.48Q612.48 0.48 609.90-1.20Q607.32-2.88 607.32-7.44L607.32-7.44Q607.32-9.96 608.40-13.56L608.40-13.56Q609.24-15.96 610.98-19.08Q612.72-22.20 615.24-26.28L615.24-26.28Q616.44-28.32 616.44-29.52L616.44-29.52Q616.44-30.96 615.00-30.96L615.00-30.96Q613.80-30.96 611.70-29.76Q609.60-28.56 606.48-25.56L606.48-25.56Q604.56-23.76 601.98-20.58Q599.40-17.40 596.76-13.68Q594.12-9.96 592.20-6.36Q590.28-2.76 589.68 0L589.68 0Q587.88 0 586.80-1.50Q585.72-3 585.72-5.04L585.72-5.04Q585.72-5.40 585.72-5.76Q585.72-6.12 585.84-6.60L585.84-6.60Q586.44-10.32 587.76-13.56Q589.08-16.80 590.76-20.28L590.76-20.28Q592.08-22.80 593.40-25.74Q594.72-28.68 594.72-30.24L594.72-30.24Q594.72-31.20 594.00-31.20L594.00-31.20Q593.16-31.20 591.24-29.94Q589.32-28.68 585.96-25.56L585.96-25.56Q582.96-22.68 578.70-17.28Q574.44-11.88 569.40-1.92L569.40-1.92Q568.68-0.60 567.72-0.30Q566.76 0 564.72 0L564.72 0Q563.40 0 562.50 0.06Q561.60 0.12 560.64 0.60Z","M658.92 0.36L658.92 0.36Q657.60 0.48 655.92-0.24Q654.24-0.96 652.98-2.88Q651.72-4.80 651.72-8.28L651.72-8.28Q651.72-11.16 652.80-15.24L652.80-15.24Q651.36-12.96 649.08-9.66Q646.80-6.36 644.16-3.84L644.16-3.84Q641.88-1.68 639.84-0.72Q637.80 0.24 636.12 0.24L636.12 0.24Q633 0.24 631.08-2.58Q629.16-5.40 629.16-9.96L629.16-9.96Q629.16-14.76 631.56-20.88Q633.96-27 639.36-33.60L639.36-33.60Q642.84-37.80 647.82-40.38Q652.80-42.96 657.60-42.96L657.60-42.96Q660.36-42.96 662.88-42.06Q665.40-41.16 667.32-39.12L667.32-39.12Q668.16-38.28 668.16-37.20L668.16-37.20Q668.16-36.48 667.56-36Q666.96-35.52 666-35.76L666-35.76Q664.68-39.96 660.36-39.96L660.36-39.96Q658.32-39.96 655.68-38.64L655.68-38.64Q651.60-36.48 647.22-31.56Q642.84-26.64 639.60-21.36L639.60-21.36Q639.12-20.64 638.10-18.60Q637.08-16.56 636.12-14.04Q635.16-11.52 634.80-9.12L634.80-9.12Q634.68-8.40 634.68-8.10Q634.68-7.80 634.68-7.20L634.68-7.20Q634.68-3.24 637.68-3.24L637.68-3.24Q641.28-3.24 645.84-8.52L645.84-8.52Q648.96-12.36 651.48-16.56Q654-20.76 656.64-25.56L656.64-25.56Q658.44-28.80 660-30.96Q661.56-33.12 664.44-33.12L664.44-33.12Q665.76-33.12 667.08-32.76Q668.40-32.40 669.84-32.64L669.84-32.64Q668.88-31.68 667.26-29.04Q665.64-26.40 663.84-23.04Q662.04-19.68 660.60-16.20Q659.16-12.72 658.56-10.20L658.56-10.20Q658.44-9.48 658.26-8.16Q658.08-6.84 658.08-6.24L658.08-6.24Q658.08-2.88 660-2.88L660-2.88Q661.92-2.88 664.14-5.16Q666.36-7.44 668.52-10.80Q670.68-14.16 672.48-17.58Q674.28-21 675.36-23.16L675.36-23.16Q675.84-24.36 676.80-24.36L676.80-24.36Q677.40-24.36 677.40-23.52L677.40-23.52Q677.40-23.16 677.04-22.20L677.04-22.20Q675.60-19.20 673.56-15.42Q671.52-11.64 669.12-8.10Q666.72-4.56 664.14-2.22Q661.56 0.12 658.92 0.36Z","M678 0.48L678 0.48Q672.12 0.48 669.66-2.58Q667.20-5.64 667.20-9L667.20-9Q667.20-11.76 668.58-14.04Q669.96-16.32 671.88-16.44L671.88-16.44Q674.28-21.12 677.10-26.64Q679.92-32.16 682.32-37.32L682.32-37.32Q684-40.80 686.58-44.04Q689.16-47.28 692.28-47.76L692.28-47.76L693.48-47.76Q694.44-47.76 695.22-47.64Q696-47.52 696.84-47.16L696.84-47.16Q698.16-46.56 698.16-45.36L698.16-45.36Q698.16-44.64 697.32-44.64L697.32-44.64Q696.96-44.64 696.36-45L696.36-45Q694.92-45.60 693.84-45.60L693.84-45.60Q693.12-45.60 692.52-45.24L692.52-45.24Q690.24-44.04 689.34-41.88Q688.44-39.72 688.44-37.32L688.44-37.32Q688.44-35.40 688.86-33.42Q689.28-31.44 689.88-29.88L689.88-29.88Q691.20-26.52 692.70-23.28Q694.20-20.04 694.20-16.32L694.20-16.32Q694.20-12.72 691.80-8.70Q689.40-4.68 685.68-2.28L685.68-2.28L686.52-2.16Q687.12-2.04 687.36-2.04Q687.60-2.04 687.72-2.04L687.72-2.04Q690.48-2.04 692.94-3.66Q695.40-5.28 697.32-7.68L697.32-7.68Q699.24-10.08 701.70-14.40Q704.16-18.72 706.44-23.52L706.44-23.52Q706.80-24.12 707.28-24.12L707.28-24.12Q707.88-24.12 708.18-23.70Q708.48-23.28 708.24-22.68L708.24-22.68Q706.68-19.32 704.70-15.42Q702.72-11.52 700.20-7.98Q697.68-4.44 694.38-2.22Q691.08 0 687 0L687 0Q686.04 0 684.96-0.12Q683.88-0.24 682.80-0.60L682.80-0.60Q681.60-0.12 680.34 0.18Q679.08 0.48 678 0.48ZM681.60-3.12L681.60-3.12Q683.64-4.80 685.26-8.04Q686.88-11.28 686.88-16.56L686.88-16.56Q686.88-21.24 685.92-26.52Q684.96-31.80 684.96-35.88L684.96-35.88Q684.96-36.72 685.02-37.38Q685.08-38.04 685.20-38.64L685.20-38.64Q683.64-35.40 681.60-31.14Q679.56-26.88 677.52-22.92Q675.48-18.96 674.04-16.20L674.04-16.20Q674.04-16.20 674.70-16.14Q675.36-16.08 675.96-15.30Q676.56-14.52 676.44-12.24L676.44-12.24Q676.32-9.24 677.82-6.66Q679.32-4.08 681.60-3.12ZM677.04-1.44L677.04-1.44Q677.76-1.44 678.36-1.62Q678.96-1.80 679.44-1.92L679.44-1.92Q677.64-3.24 676.26-5.46Q674.88-7.68 674.64-11.16L674.64-11.16Q672.48-8.88 672.48-6.24L672.48-6.24Q672.48-4.32 673.68-2.88Q674.88-1.44 677.04-1.44Z"]){if(!e)continue;let a=v.createElementNS(co,"path");a.setAttribute("d",e),a.setAttribute("class","fl"),Fs.appendChild(a);for(let s of e.split(/(?=M)/).filter(i=>i.trim().length>2)){let i=v.createElementNS(co,"path");i.setAttribute("d",s),i.setAttribute("class","st"),Os.appendChild(i);let r=i.getTotalLength();i.style.strokeDasharray=r+1+" "+(r+1),i.style.strokeDashoffset=String(r+1),N.segs.push({el:i,len:r,start:t}),t+=r}N.glyphs.push({el:a,end:t})}N.total=t,N.ready=!0}Bs();function Ns(t){if(!N.ready)return;let e=t-ve;if(e<0){N.lastState!=="hidden"&&(N.segs.forEach(s=>s.el.style.strokeDashoffset=`${s.len+1}`),N.glyphs.forEach(s=>s.el.style.fillOpacity="0"),N.fallback&&(N.fallback.style.strokeDashoffset="2600",N.fallback.style.fillOpacity="0"),Re.style.opacity="0",p0.style.opacity="1",N.lastState="hidden");return}let a=Math.min(1,e/zt);if(a<1||N.lastState!=="done"){if(N.fallback){let s=N.fallback;s.style.strokeDashoffset=`${2600*(1-a)}`,s.style.fillOpacity=`${U((e-.6)/zt,0,1)*.92}`;let i=s.getBBox();Re.setAttribute("transform",`translate(${i.x+i.width*a},${i.y+i.height*(.55+.25*Math.sin(e*19))})`)}else{let s=a*N.total,i=0,r=0;for(let n of N.segs){let c=U(s-n.start,0,n.len);if(n.el.style.strokeDashoffset=`${n.len+1-c}`,s>=n.start&&s<=n.start+n.len){let h=n.el.getPointAtLength(c);i=h.x,r=h.y}}for(let n of N.glyphs){let c=n.end/N.total*zt;n.el.style.fillOpacity=`${U((e-c)/.5,0,1)*.92}`}Re.setAttribute("transform",`translate(${i},${r})`)}Re.style.opacity=a<1?"1":"0",a>=1&&e>zt+.6?N.lastState="done":N.lastState="writing"}a>=1&&(p0.style.opacity=`${.86+.14*Math.sin(t*1.6)}`)}let f0=`// \u2744 aurora-tree \u2014 procedural pine skeleton, GPU-driven
import * as THREE from 'three';
const rand = mulberry32(1225);
const H = 10.6, R = 4.2, TIERS = 9;

function buildTree(N) {
  for (let tier = 0; tier < TIERS; tier++) {
    const branches = 7 + tier * 2;
    for (let b = 0; b < branches; b++) {
      const spine = [];
      for (let i = 0; i <= 12; i++) {
        const s = i / 12;
        const droop = -0.28 * s * s * reach;   // gravity sag
        spine.push(curve(angle, s * reach, y + droop));
      }
      scatterNeedles(spine, Math.sqrt(rand()));
    }
  }
  bake('aHomePos', 'aBurstPos', 'aCloudPos');
}

// vertex shader \u2014 all 150k particles animate on the GPU
uniform float uTime;
attribute vec3 aHomePos, aBurstPos, aCloudPos;
void main() {
  vec3 p = mix(aBurstPos, aCloudPos, eio(k1));
  p = spiralRise(p, aHomePos, eio(k2));     // 4.95s \u2192 6.0s
  float lit = clamp((uWaveY - p.y) / 0.9, 0., 1.);
  gl_PointSize = uSize * uPx / -mv.z;
}

// fragment \u2014 22-step FBM aurora curtains
for (int i = 0; i < 22; i++) {
  vec2 p = dir.xz / (dir.y + 0.35) * (1.0 + k);
  acc += mix(GREEN, VIOLET, k) * smoothstep(0.55, 0.95, band);
}

timeline
  .at(0.0, 'starCore')   .at(0.6, 'cometSpiral')
  .at(3.2, 'bloomUnfurl') .at(4.3, 'collapse')
  .at(5.85, 'lightWave') .at(8.4, 'starShock')
  .at(8.95, 'write("Merry Christmas")');
`,Ws=v.getElementById("code"),_e=v.getElementById("codePre"),bt=!1,Jt=0,m0=0,Te=0,v0=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function Vs(t){let e=/(\/\/[^\n]*)|('[^'\n]*'?|"[^"\n]*"?)|\b(const|let|for|function|import|from|return|uniform|attribute|void|float|vec2|vec3|int|new)\b|\b(\d+\.?\d*)\b|\b([A-Za-z_]\w*)(?=\()/g,a="",s=0,i;for(;i=e.exec(t);){a+=v0(t.slice(s,i.index));let r=i[1]?"c":i[2]?"s":i[3]?"k":i[4]?"n":"f";a+=`<span class="${r}">${v0(i[0])}</span>`,s=e.lastIndex}return a+v0(t.slice(s))}function qs(t){if(!bt)return;if(Jt>=f0.length)if(Te+=t,Te>3.5)Jt=0,Te=0;else return;m0+=t*85;let e=Math.floor(m0);e<=0||(m0-=e,Jt=Math.min(f0.length,Jt+e),_e.innerHTML=Vs(f0.slice(0,Jt))+'<span class="cur"></span>',_e.scrollTop=_e.scrollHeight)}let gt=o.time??(l.reduced()?12:0),lt=o.paused??l.reduced(),Q0=0,Gs=new R,ho=new R,Us=new R,uo=new R;function po(t,e){A.uT.value=t,Qe.uniforms.uT.value=t,A.uFade.value=B(0,.6,t),A.uAur.value=.28+.72*B(4,9.5,t);let a=Us,s=0,i=1,r=1,n=t*.9,c=Math.sin(t*1.6)*.55;if(t<ut){a.copy(Dt);let p=B(0,.55,t);s=p>0?ao(U(t/.55,0,1)):0,n=(1-p)*4+t*.9,r=1+.15*Math.sin(t*8),we.set(Dt,p*(.4+.06*Math.sin(t*8)),{core:.012,streak:.7+t*.8})}else if(t<Qt)ne((t-ut)/(Qt-ut),a).applyMatrix4(st.matrixWorld),s=1,we.set(a,.42,{core:.012,streak:.8});else if(t<et){let p=(t-Qt)/(et-Qt),x=Yt(p);ne(1,uo).applyMatrix4(st.matrixWorld),a.lerpVectors(uo,ho.set(0,V,0),x),s=1-.18*x,n=t*.9+x*x*5,r=1+1.6*x*x,we.set(a,.42+.4*x*x,{core:.012+.012*x,streak:.8+1.2*x})}else{let p=U((t-et)/.28,0,1);a.set(0,V,0),s=.82+.9*p,i=1-B(0,1,p),r=2.6+2*p,n=t*.9+5+p*1.5,we.set(Dt,0)}n0(Hs,a,s,!1,n,c,i,r);let h=U((t-ut)/(Qt-ut),0,1);ye.uRev1.value=t<ut?-1:ie(h),ye.uA1.value=t<et?1:1-B(et,et+.75,t);let d=t-et,g=ho.set(0,V,0),b=B(Qt,et,t),L=d<0?b*b*.45:(.45+3*B(0,.12,d))*Math.exp(-d*2.1);_s.set(g,L,{core:.04,streak:1.6+1.2*B(0,.3,Math.max(d,0))});let E;t<yt?E=-10:t<dt?E=-.4+Yt((t-yt)/(dt-yt))*(V+1.4):E=99,A.uWaveY.value=E,Ls(E,t),ye.uRev2.value=t<yt?-1:t<dt?(E-.4)/10.2:1.02,z0.uGlow.value=B(yt,dt,t);let w=t-dt;if(Ts.set(i0,w<0?0:Math.min(1,w/.08)*(.55+3*Math.exp(-w*3.5))*(1+.06*Math.sin(t*2.3)),{core:.014,rays:0,streak:.9+1.8*Math.exp(-Math.max(w,0)*3)}),w>0){let p=U(w/.75,0,1);n0(so,i0,ao(p),!0,.04*Math.sin(t*.7),(1-Yt(p))*Math.PI*2+Math.sin(t*.6)*.5,B(0,.15,w),1.1+1.4*Math.exp(-w*2.5)+.08*Math.sin(t*2.3))}else n0(so,i0,0,!0,0,0,0,1);let C=0;d>0&&(C+=.34*Math.exp(-d*3.6)*B(0,.14,d)),w>0&&(C+=.3*Math.exp(-w*6)*Math.min(1,w/.08)),Qe.uniforms.uFlash.value=C,xe.uFade.value=B(.2,2,t),xe.uDensity.value=.5+.5*B(dt,dt+1.2,t),xe.uFocus.value=m.position.distanceTo(O.target),t>=7.7&&Ds(t),u0.forEach((p,x)=>{if(!p)return;let S=t-p.t;a0[x].set(p.pos,S<0?0:Math.min(1,S/.03)*1.6*Math.exp(-S*6),{core:.012,streak:.9,color:p.col})}),Q0+=.13*B(yt,9,t)*e,st.rotation.y=Q0,Ns(t)}let Et=v.getElementById("bPause"),At=v.getElementById("bQuality"),Ft=v.getElementById("bCode");v.getElementById("bReplay").onclick=()=>{gt=0,Q0=0,d0(),N.lastState=""},Et.onclick=()=>{lt=!lt,Et.textContent=lt?"\u25B6 \u7EE7\u7EED":"\u275A\u275A \u6682\u505C",Et.classList.toggle("on",lt)},At.onclick=()=>{rt=rt==="std"?"ultra":"std";let t=O0(Lt[rt]);B0.main.geometry=t,B0.mirror.geometry=t,Ze.dispose(),Ze=t,N0(Lt[rt]),At.textContent=rt==="std"?"\u753B\u8D28 \xB7 \u6807\u51C6 15\u4E07":"\u753B\u8D28 \xB7 \u6781\u81F4 30\u4E07",At.classList.toggle("on",rt==="ultra")},Ft.onclick=()=>{bt=!bt,Ws.classList.toggle("on",bt),Ft.textContent=bt?"\u4EE3\u7801\u5C42 \xB7 \u5F00":"\u4EE3\u7801\u5C42 \xB7 \u5173",Ft.classList.toggle("on",bt),bt&&(Jt=0,Te=0,_e.innerHTML="")};function fo(){let t=X,e=F;m.aspect=t/e,m.updateProjectionMatrix(),tt.setSize(t,e),pt.setSize(t,e),P0.resolution.set(t,e),A.uAspect.value=t/e,S0();let a=K(t/e);O.maxDistance=Math.max(48,a*1.5);let s=Math.max(1,(a+12)/30);I0.scale.set(s,1,s),je.scale.set(s,-1,s);let i=m.position.clone().sub(O.target);i.setLength(i.length()*a/Y),Y=a,m.position.copy(O.target).add(i)}M.addEventListener("resize",fo);let mo=new R,vo=new Rt,Qo=new R,yo=new R,bo=new R,Pe=performance.now();function go(t){_(go);let e=Math.max(0,Math.min((t-Pe)/1e3,.05));Pe=t;let a=lt?0:e;gt+=a,O.update(),m.position.y<.45&&(m.position.y=.45),st.updateMatrixWorld(),po(gt,a),qs(a),mo.copy(m.position),vo.copy(m.quaternion);let s=Gs.copy(m.position).sub(O.target),i=.1*(1-B(0,11,gt));m.position.addScaledVector(s,i),Qo.setFromMatrixColumn(m.matrixWorld,0),yo.setFromMatrixColumn(m.matrixWorld,1),m.position.addScaledVector(Qo,Math.sin(gt*.23)*.18).addScaledVector(yo,Math.sin(gt*.31+1)*.1),m.lookAt(O.target),m.updateMatrixWorld(),le.position.copy(m.position),bo.set(0,V,0).project(m),Qe.uniforms.uFlashY.value=U(bo.y*.5+.5,0,1),pt.render(),l.element.dataset.time=gt.toFixed(3),l.element.dataset.paused=String(lt),l.element.dataset.quality=rt,it||(it=!0,l.element.dataset.motionReady="true",l.ready()),m.position.copy(mo),m.quaternion.copy(vo)}M.__setT=t=>{gt=t},M.__dbg={camera:m,controls:O},_(go);let Eo=()=>{X=l.frame.clientWidth,F=l.frame.clientHeight,fo()},wo=new Z(Eo);wo.observe(l.frame);let xo=new IntersectionObserver(([t])=>{Gt=t.isIntersecting,Pe=performance.now()});xo.observe(l.element);let Ys=l.controller.update,Se=()=>{l.reduced()&&(po(gt,0),le.position.copy(m.position),pt.render())};O.addEventListener("change",Se);for(let t of[v.getElementById("bReplay"),Et,At])l.on(t,"click",Se);function Lo(t){o={...o,...t},Ys(t),Eo(),t.time!==void 0&&(gt=Math.max(0,t.time),N.lastState="",d0()),t.paused!==void 0?lt=t.paused:t.reducedMotion!==void 0&&(lt=l.reduced()),t.quality!==void 0&&t.quality!==rt&&At.click(),t.code!==void 0&&t.code!==bt&&Ft.click(),Et.textContent=lt?"\u25B6 \u7EE7\u7EED":"\u275A\u275A \u6682\u505C",Et.classList.toggle("on",lt),Et.setAttribute("aria-pressed",String(lt)),At.setAttribute("aria-pressed",String(rt==="ultra")),Ft.setAttribute("aria-pressed",String(bt)),Pe=performance.now(),Se()}Lo(o),l.on(re,"keydown",t=>{t.code==="Space"?(t.preventDefault(),Et.click()):t.key.toLowerCase()==="r"&&v.getElementById("bReplay").click()}),l.on(Et,"click",()=>Et.setAttribute("aria-pressed",String(lt))),l.on(Ft,"click",()=>Ft.setAttribute("aria-pressed",String(bt))),l.on(At,"click",()=>At.setAttribute("aria-pressed",String(rt==="ultra")));let Mo=!1;return{...l.controller,update:Lo,destroy(){if(Mo)return;Mo=!0,wo.disconnect(),xo.disconnect(),O.removeEventListener("change",Se),O.dispose();let t=new Set,e=new Set,a=new Set;u.traverse(s=>{s.geometry&&t.add(s.geometry);for(let i of Array.isArray(s.material)?s.material:[s.material])i&&e.add(i)});for(let s of e){for(let i of Object.values(s))i?.isTexture&&a.add(i);for(let i of Object.values(s.uniforms??{}))i?.value?.isTexture&&a.add(i.value);s.dispose()}t.forEach(s=>s.dispose()),a.forEach(s=>s.dispose()),J?.dispose();for(let s of pt.passes)s.dispose?.();pt.dispose(),tt.dispose(),tt.forceContextLoss(),l.controller.destroy()}}}var hs=b0(ko(),1);function T2({options:Q,className:o}){let l=(0,ae.useRef)(null),v=(0,ae.useRef)(null);return(0,ae.useEffect)(()=>{let M=cs(l.current,Q);return v.current=M,()=>{M.destroy(),v.current=null}},[]),(0,ae.useEffect)(()=>{v.current?.update(Q??{})},[Q]),(0,hs.jsx)("div",{ref:l,className:o,"data-motion-component":"aurora-christmas-tree"})}export{T2 as AuroraChristmasTree};
/*! Three.js and Great Vibes license notices:
The MIT License

Copyright © 2010-2026 three.js authors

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

Copyright 2010 The Great Vibes Pro Project Authors (https://github.com/googlefonts/great-vibes)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

*/
