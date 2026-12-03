import{V as q,W as z,d as U,f as X,g as O,o as p,c as E,a as i,h as R,u as x,X as T,H as Z,U as G,t as B,e as J,l as S,_ as Q}from"./index-BW-ViwJL.js";/**
 * @license @lucide/vue v1.80.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license @lucide/vue v1.80.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W=(...t)=>{const e=new Set;for(const o of t)if(typeof o=="string")for(const s of o.split(/\s+/))s&&e.add(s);return[...e].join(" ")};/**
 * @license @lucide/vue v1.80.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function N(t){return t!=null}function Y(t,e={}){var m,g;const o=e.attributeNames??{},s=n=>o[n]??n,a=t.size??t.width??f.width,h=t.size??t.height??f.height,l=((m=t.aliases)==null?void 0:m.filter(n=>typeof n=="string"&&n.trim()!=="").map(n=>`lucide-${n}`))??[],r=[...t.name?[`lucide-${t.name}`]:[],...l],k=((g=e.className)==null?void 0:g.split(" ").filter(Boolean))??[],v=e.includeDefaultClasses===!1?W(...k):W("lucide",...r,...k);let c=e.strokeWidth??f["stroke-width"];if(e.absoluteStrokeWidth){const n=Number(c)*Number(t.size??t.width??f.width)/Number(e.size??e.width??f.width);Number.isFinite(n)&&(c=n)}return["svg",{...Object.entries(f).reduce((n,[u,d])=>(n[s(u)]=d,n),{}),..."color"in e&&e.color&&{[s("stroke")]:e.color},..."size"in e&&N(e.size)&&{[s("width")]:e.size,[s("height")]:e.size},..."width"in e&&N(e.width)&&{[s("width")]:e.width},..."height"in e&&N(e.height)&&{[s("height")]:e.height},[s("stroke-width")]:c,...v&&{[s("class")]:v},[s("viewBox")]:`0 0 ${a} ${h}`,...e.hasA11yProp===!1?{[s("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},t.node.map(n=>{const[u,d,b]=n,y=e.nonScalingStroke?{[s("vector-effect")]:"non-scaling-stroke",...d}:d;return b?[u,y,b]:[u,y]})]}/**
 * @license @lucide/vue v1.80.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K=t=>{if(t==null||typeof t!="object")return!1;for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&t[e]!=null)return!0;return!1};/**
 * @license @lucide/vue v1.80.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=t=>t==="";/**
 * @license @lucide/vue v1.80.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ee=t=>(t.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();/**
 * @license @lucide/vue v1.80.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const te=Symbol("lucide-icons");function se(){return q(te,{})}/**
 * @license @lucide/vue v1.80.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ne=({name:t,iconNode:e,"icon-node":o,icon:s={name:t&&ee(t),node:e??o??[],size:24,aliases:[]},absoluteStrokeWidth:a,"absolute-stroke-width":h,nonScalingStroke:l,"non-scaling-stroke":r,strokeWidth:k,"stroke-width":v,size:c,width:C=c,height:m=c,color:g,...n},{slots:u})=>{var A;const{size:d,color:b,strokeWidth:y=2,absoluteStrokeWidth:j=!1,nonScalingStroke:F=!1,class:$=""}=se(),L=w(a)||w(h)||a===!0||h===!0||j===!0,D=w(l)||w(r)||l===!0||r===!0||F===!0;delete n.class;const _=(A=u.default)==null?void 0:A.call(u),[,H,I=[]]=Y(s,{color:g??b,width:C??c??d,height:m??c??d,strokeWidth:k??v??y,absoluteStrokeWidth:L,nonScalingStroke:D,className:$,hasA11yProp:_!=null&&_.length>0||K(n),attributes:n});return z("svg",H,[...I.map(([V,P])=>z(V,P)),..._??[]])};/**
 * @license @lucide/vue v1.80.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function M(t,e=[]){const o=typeof t=="string"?{name:t,node:e}:t;return(s,{slots:a})=>z(ne,{...s,icon:o},a.default?{default:a.default}:void 0)}/**
 * @license @lucide/vue v1.80.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oe={name:"maximize",size:24,node:[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]},ie=M(oe);/**
 * @license @lucide/vue v1.80.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ae={name:"minimize",size:24,node:[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]]},le=M(ae);/**
 * @license @lucide/vue v1.80.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const re={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]},ce=M(re),ue={class:"festival-header"},de={class:"festival-actions","aria-label":"页面操作"},he={class:"festival-year"},fe=["aria-label","aria-pressed","aria-busy","disabled"],ke={class:"nav-label"},ve={key:0,class:"fullscreen-error",role:"alert"},me=U({__name:"FestivalHeader",setup(t){const e=S(!1),o=S(!1),s=S("");function a(){e.value=!!document.fullscreenElement}async function h(){if(!o.value){o.value=!0,s.value="";try{if(document.fullscreenElement)await document.exitFullscreen();else{if(!document.documentElement.requestFullscreen)throw new Error("浏览器不支持全屏，可以继续在当前页面使用");await document.documentElement.requestFullscreen()}a()}catch(l){s.value=l instanceof Error?`无法切换全屏：${l.message}`:"无法切换全屏，请重试"}finally{o.value=!1}}}return X(()=>{a(),document.addEventListener("fullscreenchange",a)}),O(()=>document.removeEventListener("fullscreenchange",a)),(l,r)=>(p(),E("header",ue,[r[1]||(r[1]=i("a",{class:"festival-brand",href:"#/","aria-label":"Microsoft Research Asia 微软亚洲研究院 · 返回首页"},[i("span",{class:"microsoft-mark","aria-hidden":"true"},[i("i"),i("i"),i("i"),i("i")]),i("span",{class:"brand-copy"},[i("strong",null,"Microsoft Research Asia"),i("span",null,"微软亚洲研究院 · 新春特别企划")])],-1)),i("nav",de,[i("span",he,[R(x(ce),{"aria-hidden":"true"}),r[0]||(r[0]=i("span",null,"2027 · 丁未羊年",-1))]),T(l.$slots,"actions",{},void 0),i("button",{class:"fullscreen-button",type:"button","aria-label":e.value?"退出全屏":"全屏展示","aria-pressed":e.value,"aria-busy":o.value,disabled:o.value,onClick:h},[(p(),Z(G(e.value?x(le):x(ie)),{"aria-hidden":"true"})),i("span",ke,B(e.value?"退出全屏":"全屏展示"),1)],8,fe)]),s.value?(p(),E("p",ve,B(s.value),1)):J("",!0)]))}}),be=Q(me,[["__scopeId","data-v-2c94f0bb"]]);export{be as F,ce as S,M as c};
