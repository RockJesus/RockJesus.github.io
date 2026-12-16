import{a as L}from"./chunk-Y47UWM6P.js";import{c as p}from"./chunk-D4VQSCNX.js";var i=p(L(),1);var r=(...t)=>t.filter((e,u,o)=>!!e&&e.trim()!==""&&o.indexOf(e)===u).join(" ").trim();var M=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();var D=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,u,o)=>o?o.toUpperCase():u.toLowerCase());var m=t=>{let e=D(t);return e.charAt(0).toUpperCase()+e.slice(1)};var f=p(L(),1);var s={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var F=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};var l=p(L(),1);var W=(0,l.createContext)({});var R=()=>(0,l.useContext)(W);var T=(0,f.forwardRef)(({color:t,size:e,strokeWidth:u,absoluteStrokeWidth:o,className:c="",children:d,iconNode:q,...A},y)=>{let{size:n=24,strokeWidth:B=2,absoluteStrokeWidth:b=!1,color:U="currentColor",className:O=""}=R()??{},H=o??b?Number(u??B)*24/Number(e??n):u??B;return(0,f.createElement)("svg",{ref:y,...s,width:e??n??s.width,height:e??n??s.height,stroke:t??U,strokeWidth:H,className:r("lucide",O,c),...!d&&!F(A)&&{"aria-hidden":"true"},...A},[...q.map(([v,G])=>(0,f.createElement)(v,G)),...Array.isArray(d)?d:[d]])});var a=(t,e)=>{let u=(0,i.forwardRef)(({className:o,...c},d)=>(0,i.createElement)(T,{ref:d,iconNode:e,className:r(`lucide-${M(m(t))}`,`lucide-${t}`,o),...c}));return u.displayName=m(t),u};var V=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",key:"oz39mx"}]],I=a("bookmark",V);var E=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],x=a("check",E);var z=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],C=a("chevron-down",z);var X=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],S=a("external-link",X);var N=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]],h=a("message-circle",N);var K=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],g=a("pause",K);var Z=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],k=a("play",Z);var Q=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],P=a("plus",Q);var J=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],w=a("share-2",J);export{I as a,x as b,C as c,S as d,h as e,g as f,k as g,P as h,w as i};
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs:
lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs:
lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs:
lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs:
lucide-react/dist/esm/defaultAttributes.mjs:
lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs:
lucide-react/dist/esm/context.mjs:
lucide-react/dist/esm/Icon.mjs:
lucide-react/dist/esm/createLucideIcon.mjs:
lucide-react/dist/esm/icons/bookmark.mjs:
lucide-react/dist/esm/icons/check.mjs:
lucide-react/dist/esm/icons/chevron-down.mjs:
lucide-react/dist/esm/icons/external-link.mjs:
lucide-react/dist/esm/icons/message-circle.mjs:
lucide-react/dist/esm/icons/pause.mjs:
lucide-react/dist/esm/icons/play.mjs:
lucide-react/dist/esm/icons/plus.mjs:
lucide-react/dist/esm/icons/share-2.mjs:
lucide-react/dist/esm/lucide-react.mjs:
  (**
   * @license lucide-react v1.24.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
