import{C as Ke,D as F,E as f,H as P,I as x,J as U,K as fe,L as me,N as Ge,O as _,P as E,Q as de,R as ge,S as He,T as v,l as ze}from"./chunk-X2SQ5XDW.js";import{a as j,t as Be}from"./chunk-RFJ36M5P.js";import{Ab as ce,Da as Re,Ja as Pe,La as Me,Mb as je,Na as De,O as N,Qb as Fe,R as $e,Ra as Ie,Sb as Ve,U as y,Ub as ue,V as xe,Z as Oe,a as g,ba as I,da as we,j as Te,la as Le,ma as A,mb as Ae,nb as Ee,qa as le}from"./chunk-ZMZ642US.js";var vt=Object.defineProperty,bt=Object.defineProperties,_t=Object.getOwnPropertyDescriptors,he=Object.getOwnPropertySymbols,We=Object.prototype.hasOwnProperty,Je=Object.prototype.propertyIsEnumerable,Ue=(e,r,t)=>r in e?vt(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t,$=(e,r)=>{for(var t in r||(r={}))We.call(r,t)&&Ue(e,t,r[t]);if(he)for(var t of he(r))Je.call(r,t)&&Ue(e,t,r[t]);return e},ye=(e,r)=>bt(e,_t(r)),O=(e,r)=>{var t={};for(var s in e)We.call(e,s)&&r.indexOf(s)<0&&(t[s]=e[s]);if(e!=null&&he)for(var s of he(e))r.indexOf(s)<0&&Je.call(e,s)&&(t[s]=e[s]);return t};var kt=Ke(),k=kt;function Ye(e,r){me(e)?e.push(...r||[]):P(e)&&Object.assign(e,r)}function Ct(e){return P(e)&&e.hasOwnProperty("value")&&e.hasOwnProperty("type")?e.value:e}function Nt(e){return e.replaceAll(/ /g,"").replace(/[^\w]/g,"-")}function Se(e="",r=""){return Nt(`${U(e,!1)&&U(r,!1)?`${e}-`:e}${r}`)}function qe(e="",r=""){return`--${Se(e,r)}`}function Tt(e=""){let r=(e.match(/{/g)||[]).length,t=(e.match(/}/g)||[]).length;return(r+t)%2!==0}function Qe(e,r="",t="",s=[],o){if(U(e)){let a=/{([^}]*)}/g,n=e.trim();if(Tt(n))return;if(_(n,a)){let c=n.replaceAll(a,i=>{let h=i.replace(/{|}/g,"").split(".").filter(d=>!s.some(S=>_(d,S)));return`var(${qe(t,de(h.join("-")))}${f(o)?`, ${o}`:""})`}),m=/(\d+\s+[\+\-\*\/]\s+\d+)/g,l=/var\([^)]+\)/g;return _(c.replace(l,"0"),m)?`calc(${c})`:c}return n}else if(Ge(e))return e}function $t(e,r,t){U(r,!1)&&e.push(`${r}:${t};`)}function V(e,r){return e?`${e}{${r}}`:""}var B=(...e)=>xt(u.getTheme(),...e),xt=(e={},r,t,s)=>{if(r){let{variable:o,options:a}=u.defaults||{},{prefix:n,transform:c}=e?.options||a||{},l=_(r,/{([^}]*)}/g)?r:`{${r}}`;return s==="value"||F(s)&&c==="strict"?u.getTokenValue(r):Qe(l,void 0,n,[o.excludedKeyRegex],t)}return""};function Ot(e,r={}){let t=u.defaults.variable,{prefix:s=t.prefix,selector:o=t.selector,excludedKeyRegex:a=t.excludedKeyRegex}=r,n=(l,i="")=>Object.entries(l).reduce((p,[h,d])=>{let S=_(h,a)?Se(i):Se(i,de(h)),b=Ct(d);if(P(b)){let{variables:w,tokens:L}=n(b,S);Ye(p.tokens,L),Ye(p.variables,w)}else p.tokens.push((s?S.replace(`${s}-`,""):S).replaceAll("-",".")),$t(p.variables,qe(S),Qe(b,S,s,[a]));return p},{variables:[],tokens:[]}),{variables:c,tokens:m}=n(e,s);return{value:c,tokens:m,declarations:c.join(""),css:V(o,c.join(""))}}var T={regex:{rules:{class:{pattern:/^\.([a-zA-Z][\w-]*)$/,resolve(e){return{type:"class",selector:e,matched:this.pattern.test(e.trim())}}},attr:{pattern:/^\[(.*)\]$/,resolve(e){return{type:"attr",selector:`:root${e}`,matched:this.pattern.test(e.trim())}}},media:{pattern:/^@media (.*)$/,resolve(e){return{type:"media",selector:`${e}{:root{[CSS]}}`,matched:this.pattern.test(e.trim())}}},system:{pattern:/^system$/,resolve(e){return{type:"system",selector:"@media (prefers-color-scheme: dark){:root{[CSS]}}",matched:this.pattern.test(e.trim())}}},custom:{resolve(e){return{type:"custom",selector:e,matched:!0}}}},resolve(e){let r=Object.keys(this.rules).filter(t=>t!=="custom").map(t=>this.rules[t]);return[e].flat().map(t=>{var s;return(s=r.map(o=>o.resolve(t)).find(o=>o.matched))!=null?s:this.rules.custom.resolve(t)})}},_toVariables(e,r){return Ot(e,{prefix:r?.prefix})},getCommon({name:e="",theme:r={},params:t,set:s,defaults:o}){var a,n,c,m,l,i,p;let{preset:h,options:d}=r,S,b,w,L,R,D,C;if(f(h)&&d.transform!=="strict"){let{primitive:Y,semantic:W,extend:J}=h,K=W||{},{colorScheme:q}=K,Q=O(K,["colorScheme"]),Z=J||{},{colorScheme:X}=Z,G=O(Z,["colorScheme"]),H=q||{},{dark:ee}=H,te=O(H,["dark"]),se=X||{},{dark:re}=se,oe=O(se,["dark"]),ne=f(Y)?this._toVariables({primitive:Y},d):{},ae=f(Q)?this._toVariables({semantic:Q},d):{},ie=f(te)?this._toVariables({light:te},d):{},_e=f(ee)?this._toVariables({dark:ee},d):{},ke=f(G)?this._toVariables({semantic:G},d):{},Ce=f(oe)?this._toVariables({light:oe},d):{},Ne=f(re)?this._toVariables({dark:re},d):{},[tt,st]=[(a=ne.declarations)!=null?a:"",ne.tokens],[rt,ot]=[(n=ae.declarations)!=null?n:"",ae.tokens||[]],[nt,at]=[(c=ie.declarations)!=null?c:"",ie.tokens||[]],[it,lt]=[(m=_e.declarations)!=null?m:"",_e.tokens||[]],[ct,mt]=[(l=ke.declarations)!=null?l:"",ke.tokens||[]],[dt,ht]=[(i=Ce.declarations)!=null?i:"",Ce.tokens||[]],[pt,ut]=[(p=Ne.declarations)!=null?p:"",Ne.tokens||[]];S=this.transformCSS(e,tt,"light","variable",d,s,o),b=st;let ft=this.transformCSS(e,`${rt}${nt}`,"light","variable",d,s,o),gt=this.transformCSS(e,`${it}`,"dark","variable",d,s,o);w=`${ft}${gt}`,L=[...new Set([...ot,...at,...lt])];let yt=this.transformCSS(e,`${ct}${dt}color-scheme:light`,"light","variable",d,s,o),St=this.transformCSS(e,`${pt}color-scheme:dark`,"dark","variable",d,s,o);R=`${yt}${St}`,D=[...new Set([...mt,...ht,...ut])],C=x(h.css,{dt:B})}return{primitive:{css:S,tokens:b},semantic:{css:w,tokens:L},global:{css:R,tokens:D},style:C}},getPreset({name:e="",preset:r={},options:t,params:s,set:o,defaults:a,selector:n}){var c,m,l;let i,p,h;if(f(r)&&t.transform!=="strict"){let d=e.replace("-directive",""),S=r,{colorScheme:b,extend:w,css:L}=S,R=O(S,["colorScheme","extend","css"]),D=w||{},{colorScheme:C}=D,Y=O(D,["colorScheme"]),W=b||{},{dark:J}=W,K=O(W,["dark"]),q=C||{},{dark:Q}=q,Z=O(q,["dark"]),X=f(R)?this._toVariables({[d]:$($({},R),Y)},t):{},G=f(K)?this._toVariables({[d]:$($({},K),Z)},t):{},H=f(J)?this._toVariables({[d]:$($({},J),Q)},t):{},[ee,te]=[(c=X.declarations)!=null?c:"",X.tokens||[]],[se,re]=[(m=G.declarations)!=null?m:"",G.tokens||[]],[oe,ne]=[(l=H.declarations)!=null?l:"",H.tokens||[]],ae=this.transformCSS(d,`${ee}${se}`,"light","variable",t,o,a,n),ie=this.transformCSS(d,oe,"dark","variable",t,o,a,n);i=`${ae}${ie}`,p=[...new Set([...te,...re,...ne])],h=x(L,{dt:B})}return{css:i,tokens:p,style:h}},getPresetC({name:e="",theme:r={},params:t,set:s,defaults:o}){var a;let{preset:n,options:c}=r,m=(a=n?.components)==null?void 0:a[e];return this.getPreset({name:e,preset:m,options:c,params:t,set:s,defaults:o})},getPresetD({name:e="",theme:r={},params:t,set:s,defaults:o}){var a;let n=e.replace("-directive",""),{preset:c,options:m}=r,l=(a=c?.directives)==null?void 0:a[n];return this.getPreset({name:n,preset:l,options:m,params:t,set:s,defaults:o})},applyDarkColorScheme(e){return!(e.darkModeSelector==="none"||e.darkModeSelector===!1)},getColorSchemeOption(e,r){var t;return this.applyDarkColorScheme(e)?this.regex.resolve(e.darkModeSelector===!0?r.options.darkModeSelector:(t=e.darkModeSelector)!=null?t:r.options.darkModeSelector):[]},getLayerOrder(e,r={},t,s){let{cssLayer:o}=r;return o?`@layer ${x(o.order||"primeui",t)}`:""},getCommonStyleSheet({name:e="",theme:r={},params:t,props:s={},set:o,defaults:a}){let n=this.getCommon({name:e,theme:r,params:t,set:o,defaults:a}),c=Object.entries(s).reduce((m,[l,i])=>m.push(`${l}="${i}"`)&&m,[]).join(" ");return Object.entries(n||{}).reduce((m,[l,i])=>{if(i?.css){let p=E(i?.css),h=`${l}-variables`;m.push(`<style type="text/css" data-primevue-style-id="${h}" ${c}>${p}</style>`)}return m},[]).join("")},getStyleSheet({name:e="",theme:r={},params:t,props:s={},set:o,defaults:a}){var n;let c={name:e,theme:r,params:t,set:o,defaults:a},m=(n=e.includes("-directive")?this.getPresetD(c):this.getPresetC(c))==null?void 0:n.css,l=Object.entries(s).reduce((i,[p,h])=>i.push(`${p}="${h}"`)&&i,[]).join(" ");return m?`<style type="text/css" data-primevue-style-id="${e}-variables" ${l}>${E(m)}</style>`:""},createTokens(e={},r,t="",s="",o={}){return Object.entries(e).forEach(([a,n])=>{let c=_(a,r.variable.excludedKeyRegex)?t:t?`${t}.${ge(a)}`:ge(a),m=s?`${s}.${a}`:a;P(n)?this.createTokens(n,r,c,m,o):(o[c]||(o[c]={paths:[],computed(l,i={}){var p,h;return this.paths.length===1?(p=this.paths[0])==null?void 0:p.computed(this.paths[0].scheme,i.binding):l&&l!=="none"?(h=this.paths.find(d=>d.scheme===l))==null?void 0:h.computed(l,i.binding):this.paths.map(d=>d.computed(d.scheme,i[d.scheme]))}}),o[c].paths.push({path:m,value:n,scheme:m.includes("colorScheme.light")?"light":m.includes("colorScheme.dark")?"dark":"none",computed(l,i={}){let p=/{([^}]*)}/g,h=n;if(i.name=this.path,i.binding||(i.binding={}),_(n,p)){let S=n.trim().replaceAll(p,L=>{var R;let D=L.replace(/{|}/g,""),C=(R=o[D])==null?void 0:R.computed(l,i);return me(C)&&C.length===2?`light-dark(${C[0].value},${C[1].value})`:C?.value}),b=/(\d+\w*\s+[\+\-\*\/]\s+\d+\w*)/g,w=/var\([^)]+\)/g;h=_(S.replace(w,"0"),b)?`calc(${S})`:S}return F(i.binding)&&delete i.binding,{colorScheme:l,path:this.path,paths:i,value:h.includes("undefined")?void 0:h}}}))}),o},getTokenValue(e,r,t){var s;let a=(m=>m.split(".").filter(i=>!_(i.toLowerCase(),t.variable.excludedKeyRegex)).join("."))(r),n=r.includes("colorScheme.light")?"light":r.includes("colorScheme.dark")?"dark":void 0,c=[(s=e[a])==null?void 0:s.computed(n)].flat().filter(m=>m);return c.length===1?c[0].value:c.reduce((m={},l)=>{let i=l,{colorScheme:p}=i,h=O(i,["colorScheme"]);return m[p]=h,m},void 0)},getSelectorRule(e,r,t,s){return t==="class"||t==="attr"?V(f(r)?`${e}${r},${e} ${r}`:e,s):V(e,f(r)?V(r,s):s)},transformCSS(e,r,t,s,o={},a,n,c){if(f(r)){let{cssLayer:m}=o;if(s!=="style"){let l=this.getColorSchemeOption(o,n);r=t==="dark"?l.reduce((i,{type:p,selector:h})=>(f(h)&&(i+=h.includes("[CSS]")?h.replace("[CSS]",r):this.getSelectorRule(h,c,p,r)),i),""):V(c??":root",r)}if(m){let l={name:"primeui",order:"primeui"};P(m)&&(l.name=x(m.name,{name:e,type:s})),f(l.name)&&(r=V(`@layer ${l.name}`,r),a?.layerNames(l.name))}return r}return""}},u={defaults:{variable:{prefix:"p",selector:":root",excludedKeyRegex:/^(primitive|semantic|components|directives|variables|colorscheme|light|dark|common|root|states|extend|css)$/gi},options:{prefix:"p",darkModeSelector:"system",cssLayer:!1}},_theme:void 0,_layerNames:new Set,_loadedStyleNames:new Set,_loadingStyles:new Set,_tokens:{},update(e={}){let{theme:r}=e;r&&(this._theme=ye($({},r),{options:$($({},this.defaults.options),r.options)}),this._tokens=T.createTokens(this.preset,this.defaults),this.clearLoadedStyleNames())},get theme(){return this._theme},get preset(){var e;return((e=this.theme)==null?void 0:e.preset)||{}},get options(){var e;return((e=this.theme)==null?void 0:e.options)||{}},get tokens(){return this._tokens},getTheme(){return this.theme},setTheme(e){this.update({theme:e}),k.emit("theme:change",e)},getPreset(){return this.preset},setPreset(e){this._theme=ye($({},this.theme),{preset:e}),this._tokens=T.createTokens(e,this.defaults),this.clearLoadedStyleNames(),k.emit("preset:change",e),k.emit("theme:change",this.theme)},getOptions(){return this.options},setOptions(e){this._theme=ye($({},this.theme),{options:e}),this.clearLoadedStyleNames(),k.emit("options:change",e),k.emit("theme:change",this.theme)},getLayerNames(){return[...this._layerNames]},setLayerNames(e){this._layerNames.add(e)},getLoadedStyleNames(){return this._loadedStyleNames},isStyleNameLoaded(e){return this._loadedStyleNames.has(e)},setLoadedStyleName(e){this._loadedStyleNames.add(e)},deleteLoadedStyleName(e){this._loadedStyleNames.delete(e)},clearLoadedStyleNames(){this._loadedStyleNames.clear()},getTokenValue(e){return T.getTokenValue(this.tokens,e,this.defaults)},getCommon(e="",r){return T.getCommon({name:e,theme:this.theme,params:r,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}})},getComponent(e="",r){let t={name:e,theme:this.theme,params:r,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}};return T.getPresetC(t)},getDirective(e="",r){let t={name:e,theme:this.theme,params:r,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}};return T.getPresetD(t)},getCustomPreset(e="",r,t,s){let o={name:e,preset:r,options:this.options,selector:t,params:s,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}};return T.getPreset(o)},getLayerOrderCSS(e=""){return T.getLayerOrder(e,this.options,{names:this.getLayerNames()},this.defaults)},transformCSS(e="",r,t="style",s){return T.transformCSS(e,r,s,t,this.options,{layerNames:this.setLayerNames.bind(this)},this.defaults)},getCommonStyleSheet(e="",r,t={}){return T.getCommonStyleSheet({name:e,theme:this.theme,params:r,props:t,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}})},getStyleSheet(e,r,t={}){return T.getStyleSheet({name:e,theme:this.theme,params:r,props:t,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}})},onStyleMounted(e){this._loadingStyles.add(e)},onStyleUpdated(e){this._loadingStyles.add(e)},onStyleLoaded(e,{name:r}){this._loadingStyles.size&&(this._loadingStyles.delete(r),k.emit(`theme:${r}:load`,e),!this._loadingStyles.size&&k.emit("theme:load"))}};var wt=0,Ze=(()=>{class e{document=y(j);use(t,s={}){let o=!1,a=t,n=null,{immediate:c=!0,manual:m=!1,name:l=`style_${++wt}`,id:i=void 0,media:p=void 0,nonce:h=void 0,first:d=!1,props:S={}}=s;if(this.document){if(n=this.document.querySelector(`style[data-primeng-style-id="${l}"]`)||i&&this.document.getElementById(i)||this.document.createElement("style"),!n.isConnected){a=t;let b=this.document.head;d&&b.firstChild?b.insertBefore(n,b.firstChild):b.appendChild(n),ze(n,{type:"text/css",media:p,nonce:h,"data-primeng-style-id":l})}return n.textContent!==a&&(n.textContent=a),{id:i,name:l,el:n,css:a}}}static \u0275fac=function(s){return new(s||e)};static \u0275prov=N({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var z={_loadedStyleNames:new Set,getLoadedStyleNames(){return this._loadedStyleNames},isStyleNameLoaded(e){return this._loadedStyleNames.has(e)},setLoadedStyleName(e){this._loadedStyleNames.add(e)},deleteLoadedStyleName(e){this._loadedStyleNames.delete(e)},clearLoadedStyleNames(){this._loadedStyleNames.clear()}},Lt=({dt:e})=>`
*,
::before,
::after {
    box-sizing: border-box;
}

/* Non ng overlay animations */
.p-connected-overlay {
    opacity: 0;
    transform: scaleY(0.8);
    transition: transform 0.12s cubic-bezier(0, 0, 0.2, 1),
        opacity 0.12s cubic-bezier(0, 0, 0.2, 1);
}

.p-connected-overlay-visible {
    opacity: 1;
    transform: scaleY(1);
}

.p-connected-overlay-hidden {
    opacity: 0;
    transform: scaleY(1);
    transition: opacity 0.1s linear;
}

/* NG based overlay animations */
.p-connected-overlay-enter-from {
    opacity: 0;
    transform: scaleY(0.8);
}

.p-connected-overlay-leave-to {
    opacity: 0;
}

.p-connected-overlay-enter-active {
    transition: transform 0.12s cubic-bezier(0, 0, 0.2, 1),
        opacity 0.12s cubic-bezier(0, 0, 0.2, 1);
}

.p-connected-overlay-leave-active {
    transition: opacity 0.1s linear;
}

/* Toggleable Content */
.p-toggleable-content-enter-from,
.p-toggleable-content-leave-to {
    max-height: 0;
}

.p-toggleable-content-enter-to,
.p-toggleable-content-leave-from {
    max-height: 1000px;
}

.p-toggleable-content-leave-active {
    overflow: hidden;
    transition: max-height 0.45s cubic-bezier(0, 1, 0, 1);
}

.p-toggleable-content-enter-active {
    overflow: hidden;
    transition: max-height 1s ease-in-out;
}

.p-disabled,
.p-disabled * {
    cursor: default;
    pointer-events: none;
    user-select: none;
}

.p-disabled,
.p-component:disabled {
    opacity: ${e("disabled.opacity")};
}

.pi {
    font-size: ${e("icon.size")};
}

.p-icon {
    width: ${e("icon.size")};
    height: ${e("icon.size")};
}

.p-unselectable-text {
    user-select: none;
}

.p-overlay-mask {
    background: ${e("mask.background")};
    color: ${e("mask.color")};
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.p-overlay-mask-enter {
    animation: p-overlay-mask-enter-animation ${e("mask.transition.duration")} forwards;
}

.p-overlay-mask-leave {
    animation: p-overlay-mask-leave-animation ${e("mask.transition.duration")} forwards;
}
/* Temporarily disabled, distrupts PrimeNG overlay animations */
/* @keyframes p-overlay-mask-enter-animation {
    from {
        background: transparent;
    }
    to {
        background: ${e("mask.background")};
    }
}
@keyframes p-overlay-mask-leave-animation {
    from {
        background: ${e("mask.background")};
    }
    to {
        background: transparent;
    }
}*/

.p-iconwrapper {
    display: inline-flex;
    justify-content: center;
    align-items: center;
}
`,Rt=({dt:e})=>`
.p-hidden-accessible {
    border: 0;
    clip: rect(0 0 0 0);
    height: 1px;
    margin: -1px;
    overflow: hidden;
    padding: 0;
    position: absolute;
    width: 1px;
}

.p-hidden-accessible input,
.p-hidden-accessible select {
    transform: scale(0);
}

.p-overflow-hidden {
    overflow: hidden;
    padding-right: ${e("scrollbar.width")};
}

/* @todo move to baseiconstyle.ts */

.p-icon {
    display: inline-block;
    vertical-align: baseline;
}

.p-icon-spin {
    -webkit-animation: p-icon-spin 2s infinite linear;
    animation: p-icon-spin 2s infinite linear;
}

@-webkit-keyframes p-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}

@keyframes p-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}
`,M=(()=>{class e{name="base";useStyle=y(Ze);theme=void 0;css=void 0;classes={};inlineStyles={};load=(t,s={},o=a=>a)=>{let a=o(x(t,{dt:B}));return a?this.useStyle.use(E(a),g({name:this.name},s)):{}};loadCSS=(t={})=>this.load(this.css,t);loadTheme=(t={},s="")=>this.load(this.theme,t,(o="")=>u.transformCSS(t.name||this.name,`${o}${s}`));loadGlobalCSS=(t={})=>this.load(Rt,t);loadGlobalTheme=(t={},s="")=>this.load(Lt,t,(o="")=>u.transformCSS(t.name||this.name,`${o}${s}`));getCommonTheme=t=>u.getCommon(this.name,t);getComponentTheme=t=>u.getComponent(this.name,t);getDirectiveTheme=t=>u.getDirective(this.name,t);getPresetTheme=(t,s,o)=>u.getCustomPreset(this.name,t,s,o);getLayerOrderThemeCSS=()=>u.getLayerOrderCSS(this.name);getStyleSheet=(t="",s={})=>{if(this.css){let o=x(this.css,{dt:B}),a=E(`${o}${t}`),n=Object.entries(s).reduce((c,[m,l])=>c.push(`${m}="${l}"`)&&c,[]).join(" ");return`<style type="text/css" data-primeng-style-id="${this.name}" ${n}>${a}</style>`}return""};getCommonThemeStyleSheet=(t,s={})=>u.getCommonStyleSheet(this.name,t,s);getThemeStyleSheet=(t,s={})=>{let o=[u.getStyleSheet(this.name,t,s)];if(this.theme){let a=this.name==="base"?"global-style":`${this.name}-style`,n=x(this.theme,{dt:B}),c=E(u.transformCSS(a,n)),m=Object.entries(s).reduce((l,[i,p])=>l.push(`${i}="${p}"`)&&l,[]).join(" ");o.push(`<style type="text/css" data-primeng-style-id="${a}" ${m}>${c}</style>`)}return o.join("")};static \u0275fac=function(s){return new(s||e)};static \u0275prov=N({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var Pt=(()=>{class e{theme=A(void 0);csp=A({nonce:void 0});isThemeChanged=!1;document=y(j);baseStyle=y(M);constructor(){ue(()=>{k.on("theme:change",t=>{Ve(()=>{this.isThemeChanged=!0,this.theme.set(t)})})}),ue(()=>{let t=this.theme();this.document&&t&&(this.isThemeChanged||this.onThemeChange(t),this.isThemeChanged=!1)})}ngOnDestroy(){u.clearLoadedStyleNames(),k.clear()}onThemeChange(t){u.setTheme(t),this.document&&this.loadCommonTheme()}loadCommonTheme(){if(this.theme()!=="none"&&!u.isStyleNameLoaded("common")){let{primitive:t,semantic:s,global:o,style:a}=this.baseStyle.getCommonTheme?.()||{},n={nonce:this.csp?.()?.nonce};this.baseStyle.load(t?.css,g({name:"primitive-variables"},n)),this.baseStyle.load(s?.css,g({name:"semantic-variables"},n)),this.baseStyle.load(o?.css,g({name:"global-variables"},n)),this.baseStyle.loadGlobalTheme(g({name:"global-style"},n),a),u.setLoadedStyleName("common")}}setThemeConfig(t){let{theme:s,csp:o}=t||{};s&&this.theme.set(s),o&&this.csp.set(o)}static \u0275fac=function(s){return new(s||e)};static \u0275prov=N({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),be=(()=>{class e extends Pt{ripple=A(!1);platformId=y(le);inputStyle=A(null);inputVariant=A(null);overlayOptions={};csp=A({nonce:void 0});filterMatchModeOptions={text:[v.STARTS_WITH,v.CONTAINS,v.NOT_CONTAINS,v.ENDS_WITH,v.EQUALS,v.NOT_EQUALS],numeric:[v.EQUALS,v.NOT_EQUALS,v.LESS_THAN,v.LESS_THAN_OR_EQUAL_TO,v.GREATER_THAN,v.GREATER_THAN_OR_EQUAL_TO],date:[v.DATE_IS,v.DATE_IS_NOT,v.DATE_BEFORE,v.DATE_AFTER]};translation={startsWith:"Starts with",contains:"Contains",notContains:"Not contains",endsWith:"Ends with",equals:"Equals",notEquals:"Not equals",noFilter:"No Filter",lt:"Less than",lte:"Less than or equal to",gt:"Greater than",gte:"Greater than or equal to",is:"Is",isNot:"Is not",before:"Before",after:"After",dateIs:"Date is",dateIsNot:"Date is not",dateBefore:"Date is before",dateAfter:"Date is after",clear:"Clear",apply:"Apply",matchAll:"Match All",matchAny:"Match Any",addRule:"Add Rule",removeRule:"Remove Rule",accept:"Yes",reject:"No",choose:"Choose",upload:"Upload",cancel:"Cancel",pending:"Pending",fileSizeTypes:["B","KB","MB","GB","TB","PB","EB","ZB","YB"],dayNames:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],dayNamesShort:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],dayNamesMin:["Su","Mo","Tu","We","Th","Fr","Sa"],monthNames:["January","February","March","April","May","June","July","August","September","October","November","December"],monthNamesShort:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],chooseYear:"Choose Year",chooseMonth:"Choose Month",chooseDate:"Choose Date",prevDecade:"Previous Decade",nextDecade:"Next Decade",prevYear:"Previous Year",nextYear:"Next Year",prevMonth:"Previous Month",nextMonth:"Next Month",prevHour:"Previous Hour",nextHour:"Next Hour",prevMinute:"Previous Minute",nextMinute:"Next Minute",prevSecond:"Previous Second",nextSecond:"Next Second",am:"am",pm:"pm",dateFormat:"mm/dd/yy",firstDayOfWeek:0,today:"Today",weekHeader:"Wk",weak:"Weak",medium:"Medium",strong:"Strong",passwordPrompt:"Enter a password",emptyMessage:"No results found",searchMessage:"Search results are available",selectionMessage:"{0} items selected",emptySelectionMessage:"No selected item",emptySearchMessage:"No results found",emptyFilterMessage:"No results found",fileChosenMessage:"Files",noFileChosenMessage:"No file chosen",aria:{trueLabel:"True",falseLabel:"False",nullLabel:"Not Selected",star:"1 star",stars:"{star} stars",selectAll:"All items selected",unselectAll:"All items unselected",close:"Close",previous:"Previous",next:"Next",navigation:"Navigation",scrollTop:"Scroll Top",moveTop:"Move Top",moveUp:"Move Up",moveDown:"Move Down",moveBottom:"Move Bottom",moveToTarget:"Move to Target",moveToSource:"Move to Source",moveAllToTarget:"Move All to Target",moveAllToSource:"Move All to Source",pageLabel:"{page}",firstPageLabel:"First Page",lastPageLabel:"Last Page",nextPageLabel:"Next Page",prevPageLabel:"Previous Page",rowsPerPageLabel:"Rows per page",previousPageLabel:"Previous Page",jumpToPageDropdownLabel:"Jump to Page Dropdown",jumpToPageInputLabel:"Jump to Page Input",selectRow:"Row Selected",unselectRow:"Row Unselected",expandRow:"Row Expanded",collapseRow:"Row Collapsed",showFilterMenu:"Show Filter Menu",hideFilterMenu:"Hide Filter Menu",filterOperator:"Filter Operator",filterConstraint:"Filter Constraint",editRow:"Row Edit",saveEdit:"Save Edit",cancelEdit:"Cancel Edit",listView:"List View",gridView:"Grid View",slide:"Slide",slideNumber:"{slideNumber}",zoomImage:"Zoom Image",zoomIn:"Zoom In",zoomOut:"Zoom Out",rotateRight:"Rotate Right",rotateLeft:"Rotate Left",listLabel:"Option List",selectColor:"Select a color",removeLabel:"Remove",browseFiles:"Browse Files",maximizeLabel:"Maximize"}};zIndex={modal:1100,overlay:1e3,menu:1e3,tooltip:1100};translationSource=new Te;translationObserver=this.translationSource.asObservable();getTranslation(t){return this.translation[t]}setTranslation(t){this.translation=g(g({},this.translation),t),this.translationSource.next(this.translation)}setConfig(t){let{csp:s,ripple:o,inputStyle:a,inputVariant:n,theme:c,overlayOptions:m,translation:l,filterMatchModeOptions:i}=t||{};s&&this.csp.set(s),o&&this.ripple.set(o),a&&this.inputStyle.set(a),n&&this.inputVariant.set(n),m&&(this.overlayOptions=m),l&&this.setTranslation(l),i&&(this.filterMatchModeOptions=i),c&&this.setThemeConfig({theme:c,csp:s})}static \u0275fac=(()=>{let t;return function(o){return(t||(t=I(e)))(o||e)}})();static \u0275prov=N({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),Mt=new $e("PRIME_NG_CONFIG");function ps(...e){let r=e?.map(s=>({provide:Mt,useValue:s,multi:!1})),t=Ie(()=>{let s=y(be);e?.forEach(o=>s.setConfig(o))});return xe([...r,t])}var Xe=(()=>{class e extends M{name="common";static \u0275fac=(()=>{let t;return function(o){return(t||(t=I(e)))(o||e)}})();static \u0275prov=N({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),et=(()=>{class e{document=y(j);platformId=y(le);el=y(Le);injector=y(we);cd=y(je);renderer=y(Re);config=y(be);baseComponentStyle=y(Xe);baseStyle=y(M);scopedStyleEl;rootEl;dt;get styleOptions(){return{nonce:this.config?.csp().nonce}}get _name(){return this.constructor.name.replace(/^_/,"").toLowerCase()}get componentStyle(){return this._componentStyle}attrSelector=He("pc");themeChangeListeners=[];_getHostInstance(t){if(t)return t?this.hostName?t.name===this.hostName?t:this._getHostInstance(t.parentInstance):t.parentInstance:void 0}_getOptionValue(t,s="",o={}){return fe(t,s,o)}ngOnInit(){this.document&&this._loadStyles()}ngAfterViewInit(){this.rootEl=this.el?.nativeElement,this.rootEl&&this.rootEl?.setAttribute(this.attrSelector,"")}ngOnChanges(t){if(this.document&&!Be(this.platformId)){let{dt:s}=t;s&&s.currentValue&&(this._loadScopedThemeStyles(s.currentValue),this._themeChangeListener(()=>this._loadScopedThemeStyles(s.currentValue)))}}ngOnDestroy(){this._unloadScopedThemeStyles(),this.themeChangeListeners.forEach(t=>k.off("theme:change",t))}_loadStyles(){let t=()=>{z.isStyleNameLoaded("base")||(this.baseStyle.loadGlobalCSS(this.styleOptions),z.setLoadedStyleName("base")),this._loadThemeStyles()};t(),this._themeChangeListener(()=>t())}_loadCoreStyles(){!z.isStyleNameLoaded("base")&&this._name&&(this.baseComponentStyle.loadCSS(this.styleOptions),this.componentStyle&&this.componentStyle?.loadCSS(this.styleOptions),z.setLoadedStyleName(this.componentStyle?.name))}_loadThemeStyles(){if(!u.isStyleNameLoaded("common")){let{primitive:t,semantic:s,global:o,style:a}=this.componentStyle?.getCommonTheme?.()||{};this.baseStyle.load(t?.css,g({name:"primitive-variables"},this.styleOptions)),this.baseStyle.load(s?.css,g({name:"semantic-variables"},this.styleOptions)),this.baseStyle.load(o?.css,g({name:"global-variables"},this.styleOptions)),this.baseStyle.loadGlobalTheme(g({name:"global-style"},this.styleOptions),a),u.setLoadedStyleName("common")}if(!u.isStyleNameLoaded(this.componentStyle?.name)&&this.componentStyle?.name){let{css:t,style:s}=this.componentStyle?.getComponentTheme?.()||{};this.componentStyle?.load(t,g({name:`${this.componentStyle?.name}-variables`},this.styleOptions)),this.componentStyle?.loadTheme(g({name:`${this.componentStyle?.name}-style`},this.styleOptions),s),u.setLoadedStyleName(this.componentStyle?.name)}if(!u.isStyleNameLoaded("layer-order")){let t=this.componentStyle?.getLayerOrderThemeCSS?.();this.baseStyle.load(t,g({name:"layer-order",first:!0},this.styleOptions)),u.setLoadedStyleName("layer-order")}this.dt&&(this._loadScopedThemeStyles(this.dt),this._themeChangeListener(()=>this._loadScopedThemeStyles(this.dt)))}_loadScopedThemeStyles(t){let{css:s}=this.componentStyle?.getPresetTheme?.(t,`[${this.attrSelector}]`)||{},o=this.componentStyle?.load(s,g({name:`${this.attrSelector}-${this.componentStyle?.name}`},this.styleOptions));this.scopedStyleEl=o?.el}_unloadScopedThemeStyles(){this.scopedStyleEl?.remove()}_themeChangeListener(t=()=>{}){z.clearLoadedStyleNames(),k.on("theme:change",t),this.themeChangeListeners.push(t)}cx(t,s){let o=this.parent?this.parent.componentStyle?.classes?.[t]:this.componentStyle?.classes?.[t];return typeof o=="function"?o({instance:this}):typeof o=="string"?o:t}sx(t){let s=this.componentStyle?.inlineStyles?.[t];return typeof s=="function"?s({instance:this}):typeof s=="string"?s:g({},s)}get parent(){return this.parentInstance}static \u0275fac=function(s){return new(s||e)};static \u0275dir=Me({type:e,inputs:{dt:"dt"},features:[ce([Xe,M]),Oe]})}return e})();var Dt=["*"],It=`
.p-icon {
    display: inline-block;
    vertical-align: baseline;
}

.p-icon-spin {
    -webkit-animation: p-icon-spin 2s infinite linear;
    animation: p-icon-spin 2s infinite linear;
}

@-webkit-keyframes p-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}

@keyframes p-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}
`,At=(()=>{class e extends M{name="baseicon";inlineStyles=It;static \u0275fac=(()=>{let t;return function(o){return(t||(t=I(e)))(o||e)}})();static \u0275prov=N({token:e,factory:e.\u0275fac})}return e})();var As=(()=>{class e extends et{label;spin=!1;styleClass;role;ariaLabel;ariaHidden;ngOnInit(){super.ngOnInit(),this.getAttributes()}getAttributes(){let t=F(this.label);this.role=t?void 0:"img",this.ariaLabel=t?void 0:this.label,this.ariaHidden=t}getClassNames(){return`p-icon ${this.styleClass?this.styleClass+" ":""}${this.spin?"p-icon-spin":""}`}static \u0275fac=(()=>{let t;return function(o){return(t||(t=I(e)))(o||e)}})();static \u0275cmp=Pe({type:e,selectors:[["ng-component"]],hostAttrs:[1,"p-component","p-iconwrapper"],inputs:{label:"label",spin:[2,"spin","spin",Fe],styleClass:"styleClass"},features:[ce([At]),De],ngContentSelectors:Dt,decls:1,vars:0,template:function(s,o){s&1&&(Ae(),Ee(0))},encapsulation:2,changeDetection:0})}return e})();export{M as a,ps as b,et as c,As as d};
