import{i as e}from"./rolldown-runtime-CGguqr29.js";import{E as t,M as n,P as r,_ as i,f as a,g as o,k as s,r as c}from"./heroui-DyIFpv7F.js";import{a as l}from"./vendor-CNjfRVG2.js";import{t as u}from"./hls-3iQDLIyC.js";import{$t as d,At as f,Bt as p,Dt as m,Et as h,H as ee,R as te,X as ne,a as re,at as ie,c as ae,et as oe,i as se,kt as ce,rn as le,s as ue}from"./index-CHKBqU-F.js";import{n as de,t as fe}from"./maximize-2-qrRG25jO.js";import{t as pe}from"./createLucideIcon-BryXy6Rx.js";import{t as me}from"./useTranslation-C1cd4cvw.js";import{a as he,l as ge,n as _e}from"./authCredentials-CwzgbLMT.js";import{r as ve,t as ye}from"./useTorrentDetail-DwPrN9oN.js";import{f as be,p as xe,r as Se,s as Ce}from"./useDialogFullScreen-Cem788Pq.js";import{n as we,r as Te}from"./ModalOpenContext-DrgwwJuQ.js";var Ee={name:`minimize-2`,size:24,node:[[`path`,{d:`m14 10 7-7`,key:`oa77jy`}],[`path`,{d:`M20 10h-6V4`,key:`mjg0md`}],[`path`,{d:`m3 21 7-7`,key:`tjx5ai`}],[`path`,{d:`M4 14h6v6`,key:`rmj7iw`}]]};Ee.node;var De=pe(Ee),g=e(r(),1),Oe=new Set([`style`,`children`,`ref`,`key`,`suppressContentEditableWarning`,`suppressHydrationWarning`,`dangerouslySetInnerHTML`]),ke={className:`class`,htmlFor:`for`};function Ae(e){return e.toLowerCase()}function je(e){if(typeof e==`boolean`)return e?``:void 0;if(typeof e!=`function`&&!(typeof e==`object`&&e))return e}function _({react:e,tagName:t,elementClass:n,events:r,displayName:i,defaultProps:a,toAttributeName:o=Ae,toAttributeValue:s=je}){let c=Number.parseInt(e.version)>=19,l=e.forwardRef((i,l)=>{let u=e.useRef(null),d=e.useRef(new Map),f={},p={},m={},h={};for(let[e,t]of Object.entries(i)){if(Oe.has(e)){m[e]=t;continue}let r=o(ke[e]??e);if(n.prototype&&e in n.prototype&&!(e in(globalThis.HTMLElement?.prototype??{}))&&!n.observedAttributes?.some(e=>e===r)){h[e]=t;continue}if(e.startsWith(`on`)){f[e]=t;continue}let i=s(t);r&&i!=null&&(p[r]=String(i),c||(m[r]=i)),r&&c&&(m[r]=i===je(t)?t:i)}if(typeof window<`u`){for(let t in f){let n=f[t],i=t.endsWith(`Capture`),a=(r?.[t]??t.slice(2).toLowerCase()).slice(0,i?-7:void 0);e.useLayoutEffect(()=>{let e=u?.current;if(e&&typeof n==`function`)return e.addEventListener(a,n,i),()=>{e.removeEventListener(a,n,i)}},[u?.current,n])}e.useLayoutEffect(()=>{if(u.current===null)return;let e=new Map;for(let t in h)Me(u.current,t,h[t]),d.current.delete(t),e.set(t,h[t]);for(let[e,t]of d.current)Me(u.current,e,void 0);d.current=e})}if(typeof window>`u`&&n?.getTemplateHTML&&n?.shadowRootOptions){let{mode:t,delegatesFocus:r}=n.shadowRootOptions;m.children=[e.createElement(`template`,{shadowrootmode:t,shadowrootdelegatesfocus:r,dangerouslySetInnerHTML:{__html:n.getTemplateHTML(p,i)},key:`ce-la-react-ssr-template-shadow-root`}),m.children]}return e.createElement(t,{...a,...m,ref:e.useCallback(e=>{u.current=e,typeof l==`function`?l(e):l!==null&&(l.current=e)},[l])},m.children)});return l.displayName=i??n.name,l}function Me(e,t,n){e[t]=n,n==null&&t in(globalThis.HTMLElement?.prototype??{})&&e.removeAttribute(t)}var v={MEDIA_PLAY_REQUEST:`mediaplayrequest`,MEDIA_PAUSE_REQUEST:`mediapauserequest`,MEDIA_MUTE_REQUEST:`mediamuterequest`,MEDIA_UNMUTE_REQUEST:`mediaunmuterequest`,MEDIA_LOOP_REQUEST:`medialooprequest`,MEDIA_VOLUME_REQUEST:`mediavolumerequest`,MEDIA_SEEK_REQUEST:`mediaseekrequest`,MEDIA_AIRPLAY_REQUEST:`mediaairplayrequest`,MEDIA_ENTER_FULLSCREEN_REQUEST:`mediaenterfullscreenrequest`,MEDIA_EXIT_FULLSCREEN_REQUEST:`mediaexitfullscreenrequest`,MEDIA_PREVIEW_REQUEST:`mediapreviewrequest`,MEDIA_ENTER_PIP_REQUEST:`mediaenterpiprequest`,MEDIA_EXIT_PIP_REQUEST:`mediaexitpiprequest`,MEDIA_ENTER_CAST_REQUEST:`mediaentercastrequest`,MEDIA_EXIT_CAST_REQUEST:`mediaexitcastrequest`,MEDIA_SHOW_TEXT_TRACKS_REQUEST:`mediashowtexttracksrequest`,MEDIA_HIDE_TEXT_TRACKS_REQUEST:`mediahidetexttracksrequest`,MEDIA_SHOW_SUBTITLES_REQUEST:`mediashowsubtitlesrequest`,MEDIA_DISABLE_SUBTITLES_REQUEST:`mediadisablesubtitlesrequest`,MEDIA_TOGGLE_SUBTITLES_REQUEST:`mediatogglesubtitlesrequest`,MEDIA_PLAYBACK_RATE_REQUEST:`mediaplaybackraterequest`,MEDIA_RENDITION_REQUEST:`mediarenditionrequest`,MEDIA_AUDIO_TRACK_REQUEST:`mediaaudiotrackrequest`,MEDIA_SEEK_TO_LIVE_REQUEST:`mediaseektoliverequest`,REGISTER_MEDIA_STATE_RECEIVER:`registermediastatereceiver`,UNREGISTER_MEDIA_STATE_RECEIVER:`unregistermediastatereceiver`},y={MEDIA_CHROME_ATTRIBUTES:`mediachromeattributes`,MEDIA_CONTROLLER:`mediacontroller`},Ne={MEDIA_AIRPLAY_UNAVAILABLE:`mediaAirplayUnavailable`,MEDIA_AUDIO_TRACK_ENABLED:`mediaAudioTrackEnabled`,MEDIA_AUDIO_TRACK_LIST:`mediaAudioTrackList`,MEDIA_AUDIO_TRACK_UNAVAILABLE:`mediaAudioTrackUnavailable`,MEDIA_BUFFERED:`mediaBuffered`,MEDIA_CAST_UNAVAILABLE:`mediaCastUnavailable`,MEDIA_CHAPTERS_CUES:`mediaChaptersCues`,MEDIA_CURRENT_TIME:`mediaCurrentTime`,MEDIA_DURATION:`mediaDuration`,MEDIA_ENDED:`mediaEnded`,MEDIA_ERROR:`mediaError`,MEDIA_ERROR_CODE:`mediaErrorCode`,MEDIA_ERROR_MESSAGE:`mediaErrorMessage`,MEDIA_FULLSCREEN_UNAVAILABLE:`mediaFullscreenUnavailable`,MEDIA_HAS_PLAYED:`mediaHasPlayed`,MEDIA_HAS_SEEKED:`mediaHasSeeked`,MEDIA_HEIGHT:`mediaHeight`,MEDIA_IS_AIRPLAYING:`mediaIsAirplaying`,MEDIA_IS_CASTING:`mediaIsCasting`,MEDIA_IS_FULLSCREEN:`mediaIsFullscreen`,MEDIA_IS_PIP:`mediaIsPip`,MEDIA_LOADING:`mediaLoading`,MEDIA_MUTED:`mediaMuted`,MEDIA_LOOP:`mediaLoop`,MEDIA_PAUSED:`mediaPaused`,MEDIA_PIP_UNAVAILABLE:`mediaPipUnavailable`,MEDIA_PLAYBACK_RATE:`mediaPlaybackRate`,MEDIA_PREVIEW_CHAPTER:`mediaPreviewChapter`,MEDIA_PREVIEW_COORDS:`mediaPreviewCoords`,MEDIA_PREVIEW_IMAGE:`mediaPreviewImage`,MEDIA_PREVIEW_TIME:`mediaPreviewTime`,MEDIA_RENDITION_LIST:`mediaRenditionList`,MEDIA_RENDITION_SELECTED:`mediaRenditionSelected`,MEDIA_RENDITION_UNAVAILABLE:`mediaRenditionUnavailable`,MEDIA_SEEKABLE:`mediaSeekable`,MEDIA_STREAM_TYPE:`mediaStreamType`,MEDIA_SUBTITLES_LIST:`mediaSubtitlesList`,MEDIA_SUBTITLES_SHOWING:`mediaSubtitlesShowing`,MEDIA_TARGET_LIVE_WINDOW:`mediaTargetLiveWindow`,MEDIA_TIME_IS_LIVE:`mediaTimeIsLive`,MEDIA_VOLUME:`mediaVolume`,MEDIA_VOLUME_LEVEL:`mediaVolumeLevel`,MEDIA_VOLUME_UNAVAILABLE:`mediaVolumeUnavailable`,MEDIA_LANG:`mediaLang`,MEDIA_WIDTH:`mediaWidth`},Pe=Object.entries(Ne),b=Pe.reduce((e,[t,n])=>(e[t]=n.toLowerCase(),e),{}),Fe=Pe.reduce((e,[t,n])=>(e[t]=n.toLowerCase(),e),{USER_INACTIVE_CHANGE:`userinactivechange`,BREAKPOINTS_CHANGE:`breakpointchange`,BREAKPOINTS_COMPUTED:`breakpointscomputed`});Object.entries(Fe).reduce((e,[t,n])=>{let r=b[t];return r&&(e[n]=r),e},{userinactivechange:`userinactive`});var x=Object.entries(b).reduce((e,[t,n])=>{let r=Fe[t];return r&&(e[n]=r),e},{userinactive:`userinactivechange`}),S={SUBTITLES:`subtitles`,CAPTIONS:`captions`,DESCRIPTIONS:`descriptions`,CHAPTERS:`chapters`,METADATA:`metadata`},Ie={DISABLED:`disabled`,HIDDEN:`hidden`,SHOWING:`showing`},Le={MOUSE:`mouse`,PEN:`pen`,TOUCH:`touch`},C={UNAVAILABLE:`unavailable`,UNSUPPORTED:`unsupported`},w={LIVE:`live`,ON_DEMAND:`on-demand`,UNKNOWN:`unknown`},T={INLINE:`inline`,FULLSCREEN:`fullscreen`,PICTURE_IN_PICTURE:`picture-in-picture`};function Re(e){return e?.map(ze).join(` `)}function ze(e){if(e){let{id:t,width:n,height:r}=e;return[t,n,r].filter(e=>e!=null).join(`:`)}}function Be(e){return e?.map(Ve).join(` `)}function Ve(e){if(e){let{id:t,kind:n,language:r,label:i}=e;return[t,n,r,i].filter(e=>e!=null).join(`:`)}}function He(e){return typeof e==`number`&&!Number.isNaN(e)&&Number.isFinite(e)}var Ue=e=>new Promise(t=>setTimeout(t,e)),We={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};function Ge(e){return String(e).replace(/[&<>"']/g,e=>We[e])}var Ke={en:{"Start airplay":`Start airplay`,"Stop airplay":`Stop airplay`,Audio:`Audio`,Captions:`Captions`,"Enable captions":`Enable captions`,"Disable captions":`Disable captions`,"Start casting":`Start casting`,"Stop casting":`Stop casting`,"Enter fullscreen mode":`Enter fullscreen mode`,"Exit fullscreen mode":`Exit fullscreen mode`,Mute:`Mute`,Unmute:`Unmute`,Loop:`Loop`,"Enter picture in picture mode":`Enter picture in picture mode`,"Exit picture in picture mode":`Exit picture in picture mode`,Play:`Play`,Pause:`Pause`,"Playback rate":`Playback rate`,"Playback rate {playbackRate}":`Playback rate {playbackRate}`,Quality:`Quality`,"Seek backward":`Seek backward`,"Seek forward":`Seek forward`,Settings:`Settings`,Auto:`Auto`,"audio player":`audio player`,"video player":`video player`,volume:`volume`,seek:`seek`,"closed captions":`closed captions`,"current playback rate":`current playback rate`,"playback time":`playback time`,"media loading":`media loading`,settings:`settings`,"audio tracks":`audio tracks`,quality:`quality`,play:`play`,pause:`pause`,mute:`mute`,unmute:`unmute`,"chapter: {chapterName}":`chapter: {chapterName}`,live:`live`,Off:`Off`,"start airplay":`start airplay`,"stop airplay":`stop airplay`,"start casting":`start casting`,"stop casting":`stop casting`,"enter fullscreen mode":`enter fullscreen mode`,"exit fullscreen mode":`exit fullscreen mode`,"enter picture in picture mode":`enter picture in picture mode`,"exit picture in picture mode":`exit picture in picture mode`,"seek to live":`seek to live`,"playing live":`playing live`,"seek back {seekOffset} seconds":`seek back {seekOffset} seconds`,"seek forward {seekOffset} seconds":`seek forward {seekOffset} seconds`,"Network Error":`Network Error`,"Decode Error":`Decode Error`,"Source Not Supported":`Source Not Supported`,"Encryption Error":`Encryption Error`,"A network error caused the media download to fail.":`A network error caused the media download to fail.`,"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":`A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.`,"An unsupported error occurred. The server or network failed, or your browser does not support this format.":`An unsupported error occurred. The server or network failed, or your browser does not support this format.`,"The media is encrypted and there are no keys to decrypt it.":`The media is encrypted and there are no keys to decrypt it.`,hour:`hour`,hours:`hours`,minute:`minute`,minutes:`minutes`,second:`second`,seconds:`seconds`,"{time} remaining":`{time} remaining`,"{currentTime} of {totalTime}":`{currentTime} of {totalTime}`,"video not loaded, unknown time.":`video not loaded, unknown time.`}},qe=globalThis.navigator?.language||`en`,Je=e=>{qe=e},Ye=e=>{let[t]=qe.split(`-`);return Ke[qe]?.[e]||Ke[t]?.[e]||Ke.en?.[e]||e},Xe=()=>{let[e]=qe.split(`-`);return Ke[qe]?qe:Ke[e]?e:`en`},E=(e,t={})=>Ye(e).replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):`{${n}}`),Ze=[{singular:`hour`,plural:`hours`},{singular:`minute`,plural:`minutes`},{singular:`second`,plural:`seconds`}],Qe=(e,t)=>`${e} ${E(e===1?Ze[t].singular:Ze[t].plural)}`,$e=e=>{if(!He(e))return``;let t=Math.abs(e),n=t!==e,r=[Math.floor(t/3600),Math.floor(t/60%60),Math.floor(t%60)].map((e,t)=>e&&Qe(e,t)).filter(e=>e).join(`, `)||Qe(0,2);return n?E(`{time} remaining`,{time:r}):r};function D(e,t){let n=!1;e<0&&(n=!0,e=0-e),e=e<0?0:e;let r=Math.floor(e%60),i=Math.floor(e/60%60),a=Math.floor(e/3600),o=Math.floor(t/60%60),s=Math.floor(t/3600);return(isNaN(e)||e===1/0)&&(a=i=r=`0`),a=a>0||s>0?a+`:`:``,i=((a||o>=10)&&i<10?`0`+i:i)+`:`,r=r<10?`0`+r:r,(n?`-`:``)+a+i+r}Object.freeze({length:0,start(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0}});var et=class{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}},tt=class extends et{},nt=class extends tt{constructor(){super(...arguments),this.role=null}},rt=class{observe(){}unobserve(){}disconnect(){}},it={createElement:function(){return new at.HTMLElement},createElementNS:function(){return new at.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent(e){return!1}},at={ResizeObserver:rt,document:it,Node:tt,Element:nt,HTMLElement:class extends nt{constructor(){super(...arguments),this.innerHTML=``}get content(){return new at.DocumentFragment}},DocumentFragment:class extends et{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem(e){return null},setItem(e,t){},removeItem(e){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return``}},matchMedia(e){return{matches:!1,media:e}},DOMParser:class{parseFromString(e,t){return{body:{textContent:e}}}}},ot=`global`in globalThis&&(globalThis==null?void 0:globalThis.global)===globalThis||typeof window>`u`||window.customElements===void 0,st=Object.keys(at).every(e=>e in globalThis),O=ot&&!st?at:globalThis,k=ot&&!st?it:globalThis.document,ct=new WeakMap,lt=e=>{let t=ct.get(e);return t||ct.set(e,t=new Set),t},ut=new O.ResizeObserver(e=>{for(let t of e)for(let e of lt(t.target))e(t)});function dt(e,t){lt(e).add(t),ut.observe(e)}function ft(e,t){let n=lt(e);n.delete(t),n.size||ut.unobserve(e)}function pt(e){let t={};for(let n of e)t[n.name]=n.value;return t}function mt(e){return ht(e)??bt(e,`media-controller`)}function ht(e){let{MEDIA_CONTROLLER:t}=y,n=e.getAttribute(t);if(n)return St(e)?.getElementById(n)}var gt=(e,t,n=`.value`)=>{let r=e.querySelector(n);r&&(r.textContent=t)},_t=(e,t)=>{let n=`slot[name="${t}"]`,r=e.shadowRoot.querySelector(n);return r?r.children:[]},vt=(e,t)=>_t(e,t)[0],yt=(e,t)=>!e||!t?!1:e?.contains(t)?!0:yt(e,t.getRootNode().host),bt=(e,t)=>e?e.closest(t)||bt(e.getRootNode().host,t):null;function xt(e=document){let t=e?.activeElement;return t?xt(t.shadowRoot)??t:null}function St(e){let t=(e?.getRootNode)?.call(e);return t instanceof ShadowRoot||t instanceof Document?t:null}function Ct(e,{depth:t=3,checkOpacity:n=!0,checkVisibilityCSS:r=!0}={}){if(e.checkVisibility)return e.checkVisibility({checkOpacity:n,checkVisibilityCSS:r});let i=e;for(;i&&t>0;){let e=getComputedStyle(i);if(n&&e.opacity===`0`||r&&e.visibility===`hidden`||e.display===`none`)return!1;i=i.parentElement,t--}return!0}function wt(e,t,n,r){let i=r.x-n.x,a=r.y-n.y,o=i*i+a*a;if(o===0)return 0;let s=((e-n.x)*i+(t-n.y)*a)/o;return Math.max(0,Math.min(1,s))}function A(e,t){return Tt(e,e=>e===t)||Et(e,t)}function Tt(e,t){let n;for(n of e.querySelectorAll(`style:not([media])`)??[]){let e;try{e=n.sheet?.cssRules}catch{continue}for(let n of e??[])if(t(n.selectorText))return n}}function Et(e,t){let n=e.querySelectorAll(`style:not([media])`)??[],r=n?.[n.length-1];if(!r?.sheet)return console.warn(`Media Chrome: No style sheet found on style tag of`,e),{style:{setProperty:()=>{},removeProperty:()=>``,getPropertyValue:()=>``}};let i=r?.sheet.insertRule(`${t}{}`,r.sheet.cssRules.length);return r.sheet.cssRules?.[i]}function j(e,t,n=NaN){let r=e.getAttribute(t);return r==null?n:+r}function M(e,t,n){let r=+n;n==null||Number.isNaN(r)?e.hasAttribute(t)&&e.removeAttribute(t):j(e,t,void 0)!==r&&e.setAttribute(t,`${r}`)}function N(e,t){return e.hasAttribute(t)}function P(e,t,n){n==null?e.hasAttribute(t)&&e.removeAttribute(t):N(e,t)!=n&&e.toggleAttribute(t,n)}function F(e,t,n=null){return e.getAttribute(t)??n}function I(e,t,n){if(n==null){e.hasAttribute(t)&&e.removeAttribute(t);return}let r=`${n}`;F(e,t,void 0)!==r&&e.setAttribute(t,r)}var Dt=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Ot=(e,t,n)=>(Dt(e,t,`read from private field`),n?n.call(e):t.get(e)),kt=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},At=(e,t,n,r)=>(Dt(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),L,jt=class extends O.HTMLElement{constructor(){if(super(),kt(this,L,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[y.MEDIA_CONTROLLER,b.MEDIA_PAUSED]}attributeChangedCallback(e,t,n){var r,i,a,o;e===y.MEDIA_CONTROLLER&&(t&&((i=(r=Ot(this,L))?.unassociateElement)==null||i.call(r,this),At(this,L,null)),n&&this.isConnected&&(At(this,L,this.getRootNode()?.getElementById(n)),(o=(a=Ot(this,L))?.associateElement)==null||o.call(a,this)))}connectedCallback(){var e,t;this.tabIndex=-1,this.setAttribute(`aria-hidden`,`true`),At(this,L,Mt(this)),this.getAttribute(y.MEDIA_CONTROLLER)&&((t=(e=Ot(this,L))?.associateElement)==null||t.call(e,this)),Ot(this,L)&&(Ot(this,L).addEventListener(`pointerdown`,this),Ot(this,L).addEventListener(`click`,this),Ot(this,L).hasAttribute(`tabindex`)||(Ot(this,L).tabIndex=0))}disconnectedCallback(){var e,t,n,r;this.getAttribute(y.MEDIA_CONTROLLER)&&((t=(e=Ot(this,L))?.unassociateElement)==null||t.call(e,this)),(n=Ot(this,L))==null||n.removeEventListener(`pointerdown`,this),(r=Ot(this,L))==null||r.removeEventListener(`click`,this),At(this,L,null)}handleEvent(e){let t=e.composedPath()?.[0];if([`video`,`media-controller`].includes(t?.localName)){if(e.type===`pointerdown`)this._pointerType=e.pointerType;else if(e.type===`click`){let{clientX:t,clientY:n}=e,{left:r,top:i,width:a,height:o}=this.getBoundingClientRect(),s=t-r,c=n-i;if(s<0||c<0||s>a||c>o||a===0&&o===0)return;let l=this._pointerType||`mouse`;if(this._pointerType=void 0,l===Le.TOUCH){this.handleTap(e);return}if(l===Le.MOUSE||l===Le.PEN){this.handleMouseClick(e);return}}}}get mediaPaused(){return N(this,b.MEDIA_PAUSED)}set mediaPaused(e){P(this,b.MEDIA_PAUSED,e)}handleTap(e){}handleMouseClick(e){let t=this.mediaPaused?v.MEDIA_PLAY_REQUEST:v.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new O.CustomEvent(t,{composed:!0,bubbles:!0}))}};L=new WeakMap,jt.shadowRootOptions={mode:`open`},jt.getTemplateHTML=function(e){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
        box-sizing: border-box;
      }
    </style>
  `};function Mt(e){let t=e.getAttribute(y.MEDIA_CONTROLLER);return t?e.getRootNode()?.getElementById(t):bt(e,`media-controller`)}O.customElements.get(`media-gesture-receiver`)||O.customElements.define(`media-gesture-receiver`,jt);var Nt=jt,Pt=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},R=(e,t,n)=>(Pt(e,t,`read from private field`),n?n.call(e):t.get(e)),z=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Ft=(e,t,n,r)=>(Pt(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),It=(e,t,n)=>(Pt(e,t,`access private method`),n),Lt,Rt,zt,Bt,Vt,Ht,Ut,Wt,Gt,Kt,qt,Jt,Yt,Xt,Zt,Qt,$t,en,tn,nn,B={AUDIO:`audio`,AUTOHIDE:`autohide`,BREAKPOINTS:`breakpoints`,GESTURES_DISABLED:`gesturesdisabled`,KEYBOARD_CONTROL:`keyboardcontrol`,NO_AUTOHIDE:`noautohide`,USER_INACTIVE:`userinactive`,AUTOHIDE_OVER_CONTROLS:`autohideovercontrols`},rn=Object.values(b),an=`sm:384 md:576 lg:768 xl:960`;function on(e){sn(e.target,e.contentRect.width)}function sn(e,t){if(!e.isConnected)return;let n=cn(e.getAttribute(B.BREAKPOINTS)??an),r=ln(n,t),i=!1;if(Object.keys(n).forEach(t=>{r.includes(t)?e.hasAttribute(`breakpoint${t}`)||(e.setAttribute(`breakpoint${t}`,``),i=!0):e.hasAttribute(`breakpoint${t}`)&&(e.removeAttribute(`breakpoint${t}`),i=!0)}),i){let t=new CustomEvent(Fe.BREAKPOINTS_CHANGE,{detail:r});e.dispatchEvent(t)}e.breakpointsComputed||(e.breakpointsComputed=!0,e.dispatchEvent(new CustomEvent(Fe.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))}function cn(e){let t=e.split(/\s+/);return Object.fromEntries(t.map(e=>e.split(`:`)))}function ln(e,t){return Object.keys(e).filter(n=>t>=parseInt(e[n]))}var un=class extends O.HTMLElement{constructor(){if(super(),z(this,Gt),z(this,qt),z(this,Yt),z(this,Zt),z(this,$t),z(this,Lt,void 0),z(this,Rt,0),z(this,zt,null),z(this,Bt,null),z(this,Vt,void 0),this.breakpointsComputed=!1,z(this,Ht,e=>{let t=this.media;for(let n of e){if(n.type!==`childList`)continue;let e=n.removedNodes;for(let r of e){if(r.slot!=`media`||n.target!=this)continue;let e=n.previousSibling&&n.previousSibling.previousElementSibling;if(!e||!t)this.mediaUnsetCallback(r);else{let t=e.slot!==`media`;for(;(e=e.previousSibling)!==null;)e.slot==`media`&&(t=!1);t&&this.mediaUnsetCallback(r)}}if(t)for(let e of n.addedNodes)e===t&&this.handleMediaUpdated(t)}}),z(this,Ut,!1),z(this,Wt,e=>{R(this,Ut)||(setTimeout(()=>{on(e),Ft(this,Ut,!1)},0),Ft(this,Ut,!0))}),z(this,tn,void 0),z(this,nn,()=>{R(this,tn).assignedElements({flatten:!0}).length?this.handleMediaUpdated(this.media):R(this,zt)&&this.mediaUnsetCallback(R(this,zt))}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}Ft(this,Lt,new MutationObserver(R(this,Ht)))}static get observedAttributes(){return[B.AUTOHIDE,B.GESTURES_DISABLED].concat(rn).filter(e=>![b.MEDIA_RENDITION_LIST,b.MEDIA_AUDIO_TRACK_LIST,b.MEDIA_CHAPTERS_CUES,b.MEDIA_WIDTH,b.MEDIA_HEIGHT,b.MEDIA_ERROR,b.MEDIA_ERROR_MESSAGE].includes(e))}attributeChangedCallback(e,t,n){e.toLowerCase()==B.AUTOHIDE&&(this.autohide=n)}get media(){let e=this.querySelector(`:scope > [slot=media]`);return e?.nodeName==`SLOT`&&(e=e.assignedElements({flatten:!0})[0]),e}async handleMediaUpdated(e){e&&(Ft(this,zt,e),e.localName.includes(`-`)&&await O.customElements.whenDefined(e.localName),this.mediaSetCallback(e))}connectedCallback(){var e;R(this,Lt).observe(this,{childList:!0,subtree:!0}),dt(this,R(this,Wt));let t=this.getAttribute(B.AUDIO)==null?E(`video player`):E(`audio player`);this.setAttribute(`role`,`region`),this.setAttribute(`aria-label`,t),this.handleMediaUpdated(this.media),this.setAttribute(B.USER_INACTIVE,``),sn(this,this.getBoundingClientRect().width);let n=this.querySelector(`:scope > slot[slot=media]`);n&&(Ft(this,tn,n),R(this,tn).addEventListener(`slotchange`,R(this,nn))),this.addEventListener(`pointerdown`,this),this.addEventListener(`pointermove`,this),this.addEventListener(`pointerup`,this),this.addEventListener(`mouseleave`,this),this.addEventListener(`keyup`,this),(e=O.window)==null||e.addEventListener(`mouseup`,this)}disconnectedCallback(){var e;ft(this,R(this,Wt)),clearTimeout(R(this,Bt)),R(this,Lt).disconnect(),this.media&&this.mediaUnsetCallback(this.media),(e=O.window)==null||e.removeEventListener(`mouseup`,this),this.removeEventListener(`pointerdown`,this),this.removeEventListener(`pointermove`,this),this.removeEventListener(`pointerup`,this),this.removeEventListener(`mouseleave`,this),this.removeEventListener(`keyup`,this),R(this,tn)&&(R(this,tn).removeEventListener(`slotchange`,R(this,nn)),Ft(this,tn,null)),Ft(this,Ut,!1)}mediaSetCallback(e){}mediaUnsetCallback(e){Ft(this,zt,null)}handleEvent(e){switch(e.type){case`pointerdown`:Ft(this,Rt,e.timeStamp);break;case`pointermove`:It(this,Gt,Kt).call(this,e);break;case`pointerup`:It(this,qt,Jt).call(this,e);break;case`mouseleave`:It(this,Yt,Xt).call(this);break;case`mouseup`:this.removeAttribute(B.KEYBOARD_CONTROL);break;case`keyup`:It(this,$t,en).call(this),this.setAttribute(B.KEYBOARD_CONTROL,``)}}set autohide(e){let t=Number(e);Ft(this,Vt,isNaN(t)?0:t)}get autohide(){return(R(this,Vt)===void 0?2:R(this,Vt)).toString()}get breakpoints(){return F(this,B.BREAKPOINTS)}set breakpoints(e){I(this,B.BREAKPOINTS,e)}get audio(){return N(this,B.AUDIO)}set audio(e){P(this,B.AUDIO,e)}get gesturesDisabled(){return N(this,B.GESTURES_DISABLED)}set gesturesDisabled(e){P(this,B.GESTURES_DISABLED,e)}get keyboardControl(){return N(this,B.KEYBOARD_CONTROL)}set keyboardControl(e){P(this,B.KEYBOARD_CONTROL,e)}get noAutohide(){return N(this,B.NO_AUTOHIDE)}set noAutohide(e){P(this,B.NO_AUTOHIDE,e)}get autohideOverControls(){return N(this,B.AUTOHIDE_OVER_CONTROLS)}set autohideOverControls(e){P(this,B.AUTOHIDE_OVER_CONTROLS,e)}get userInteractive(){return N(this,B.USER_INACTIVE)}set userInteractive(e){P(this,B.USER_INACTIVE,e)}};Lt=new WeakMap,Rt=new WeakMap,zt=new WeakMap,Bt=new WeakMap,Vt=new WeakMap,Ht=new WeakMap,Ut=new WeakMap,Wt=new WeakMap,Gt=new WeakSet,Kt=function(e){if(e.pointerType!==`mouse`&&e.timeStamp-R(this,Rt)<250)return;It(this,Zt,Qt).call(this),clearTimeout(R(this,Bt));let t=this.hasAttribute(B.AUTOHIDE_OVER_CONTROLS);([this,this.media].includes(e.target)||t)&&It(this,$t,en).call(this)},qt=new WeakSet,Jt=function(e){if(e.pointerType===`touch`){let t=!this.hasAttribute(B.USER_INACTIVE);[this,this.media].includes(e.target)&&t?It(this,Yt,Xt).call(this):It(this,$t,en).call(this)}else e.composedPath().some(e=>[`media-play-button`,`media-fullscreen-button`].includes(e?.localName))&&It(this,$t,en).call(this)},Yt=new WeakSet,Xt=function(){if(R(this,Vt)<0||this.hasAttribute(B.USER_INACTIVE))return;this.setAttribute(B.USER_INACTIVE,``);let e=new O.CustomEvent(Fe.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(e)},Zt=new WeakSet,Qt=function(){if(!this.hasAttribute(B.USER_INACTIVE))return;this.removeAttribute(B.USER_INACTIVE);let e=new O.CustomEvent(Fe.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(e)},$t=new WeakSet,en=function(){It(this,Zt,Qt).call(this),clearTimeout(R(this,Bt));let e=parseInt(this.autohide);e<0||Ft(this,Bt,setTimeout(()=>{It(this,Yt,Xt).call(this)},e*1e3))},tn=new WeakMap,nn=new WeakMap,un.shadowRootOptions={mode:`open`},un.getTemplateHTML=function(e){return`
    <style>
      
      :host([${b.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
        outline: none;
      }

      :host {
        box-sizing: border-box;
        position: relative;
        display: inline-block;
        line-height: 0;
        background-color: var(--media-background-color, #000);
        overflow: hidden;
      }

      :host(:not([${B.AUDIO}])) [part~=layer]:not([part~=media-layer]) {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        display: flex;
        flex-flow: column nowrap;
        align-items: start;
        pointer-events: none;
        background: none;
      }

      slot[name=media] {
        display: var(--media-slot-display, contents);
      }

      
      :host([${B.AUDIO}]) slot[name=media] {
        display: var(--media-slot-display, none);
      }

      
      :host([${B.AUDIO}]) [part~=layer][part~=gesture-layer] {
        height: 0;
        display: block;
      }

      
      :host(:not([${B.AUDIO}])[${B.GESTURES_DISABLED}]) ::slotted([slot=gestures-chrome]),
          :host(:not([${B.AUDIO}])[${B.GESTURES_DISABLED}]) media-gesture-receiver[slot=gestures-chrome] {
        display: none;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
        pointer-events: auto;
      }

      :host(:not([${B.AUDIO}])) *[part~=layer][part~=centered-layer] {
        align-items: center;
        justify-content: center;
      }

      :host(:not([${B.AUDIO}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
      :host(:not([${B.AUDIO}])) media-gesture-receiver[slot=gestures-chrome] {
        align-self: stretch;
        flex-grow: 1;
      }

      slot[name=middle-chrome] {
        display: inline;
        flex-grow: 1;
        pointer-events: none;
        background: none;
      }

      
      ::slotted([slot=media]),
      ::slotted([slot=poster]) {
        width: 100%;
        height: 100%;
      }

      
      :host(:not([${B.AUDIO}])) .spacer {
        flex-grow: 1;
      }

      
      :host(:-webkit-full-screen) {
        
        width: 100% !important;
        height: 100% !important;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not([${B.NO_AUTOHIDE}]):not([hidden]):not([role=dialog])) {
        opacity: 1;
        transition: var(--media-control-transition-in, opacity 0.25s);
      }

      
      :host([${B.USER_INACTIVE}]:not([${b.MEDIA_PAUSED}]):not([${b.MEDIA_IS_AIRPLAYING}]):not([${b.MEDIA_IS_CASTING}]):not([${B.AUDIO}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${B.NO_AUTOHIDE}]):not([role=dialog])) {
        opacity: 0;
        transition: var(--media-control-transition-out, opacity 1s);
      }

      :host([${B.USER_INACTIVE}]:not([${B.NO_AUTOHIDE}]):not([${b.MEDIA_PAUSED}]):not([${b.MEDIA_IS_CASTING}]):not([${B.AUDIO}])) ::slotted([slot=media]) {
        cursor: none;
      }

      :host([${B.USER_INACTIVE}][${B.AUTOHIDE_OVER_CONTROLS}]:not([${B.NO_AUTOHIDE}]):not([${b.MEDIA_PAUSED}]):not([${b.MEDIA_IS_CASTING}]):not([${B.AUDIO}])) * {
        --media-cursor: none;
        cursor: none;
      }


      ::slotted(media-control-bar)  {
        align-self: stretch;
      }

      
      
      :host(:not([${B.AUDIO}])[${b.MEDIA_HAS_PLAYED}]) slot[name=poster],
      :host(:not([${B.AUDIO}])[${b.MEDIA_STREAM_TYPE}="${w.ON_DEMAND}"][${b.MEDIA_HAS_SEEKED}]) slot[name=poster] {
        display: none;
      }

      ::slotted([role=dialog]) {
        width: 100%;
        height: 100%;
        align-self: center;
      }

      ::slotted([role=menu]) {
        align-self: end;
      }
    </style>

    <slot name="media" part="layer media-layer"></slot>
    <slot name="poster" part="layer poster-layer"></slot>
    <slot name="gestures-chrome" part="layer gesture-layer">
      <media-gesture-receiver slot="gestures-chrome">
        <template shadowrootmode="${Nt.shadowRootOptions.mode}">
          ${Nt.getTemplateHTML({})}
        </template>
      </media-gesture-receiver>
    </slot>
    <span part="layer vertical-layer">
      <slot name="top-chrome" part="top chrome"></slot>
      <slot name="middle-chrome" part="middle chrome"></slot>
      <slot name="centered-chrome" part="layer centered-layer center centered chrome"></slot>
      
      <slot part="bottom chrome"></slot>
    </span>
    <slot name="dialog" part="layer dialog-layer"></slot>
  `},O.customElements.get(`media-container`)||O.customElements.define(`media-container`,un);var dn=un,fn=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},pn=(e,t,n)=>(fn(e,t,`read from private field`),n?n.call(e):t.get(e)),mn=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},hn=(e,t,n,r)=>(fn(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),gn=(e,t,n)=>(fn(e,t,`access private method`),n),_n,vn,yn,bn,xn,Sn,Cn,wn,Tn,En,Dn,On,kn,An,jn,Mn={OPEN:`open`,ANCHOR:`anchor`},Nn=class extends O.HTMLElement{constructor(){super(),mn(this,bn),mn(this,Sn),mn(this,wn),mn(this,En),mn(this,On),mn(this,An),mn(this,_n,!1),mn(this,vn,null),mn(this,yn,null)}static get observedAttributes(){return[Mn.OPEN,Mn.ANCHOR]}get open(){return N(this,Mn.OPEN)}set open(e){P(this,Mn.OPEN,e)}handleEvent(e){switch(e.type){case`invoke`:gn(this,En,Dn).call(this,e);break;case`focusout`:gn(this,On,kn).call(this,e);break;case`keydown`:gn(this,An,jn).call(this,e)}}connectedCallback(){gn(this,bn,xn).call(this),this.role||=`dialog`,this.addEventListener(`invoke`,this),this.addEventListener(`focusout`,this),this.addEventListener(`keydown`,this)}disconnectedCallback(){this.removeEventListener(`invoke`,this),this.removeEventListener(`focusout`,this),this.removeEventListener(`keydown`,this)}attributeChangedCallback(e,t,n){gn(this,bn,xn).call(this),e===Mn.OPEN&&n!==t&&(this.open?gn(this,Sn,Cn).call(this):gn(this,wn,Tn).call(this))}focus(){hn(this,vn,xt());let e=!this.dispatchEvent(new Event(`focus`,{composed:!0,cancelable:!0})),t=!this.dispatchEvent(new Event(`focusin`,{composed:!0,bubbles:!0,cancelable:!0}));e||t||this.querySelector(`[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]`)?.focus()}get keysUsed(){return[`Escape`,`Tab`]}};_n=new WeakMap,vn=new WeakMap,yn=new WeakMap,bn=new WeakSet,xn=function(){if(!pn(this,_n)&&(hn(this,_n,!0),!this.shadowRoot)){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e),queueMicrotask(()=>{let{style:e}=A(this.shadowRoot,`:host`);e.setProperty(`transition`,`display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in`)})}},Sn=new WeakSet,Cn=function(){var e;(e=pn(this,yn))==null||e.setAttribute(`aria-expanded`,`true`),this.dispatchEvent(new Event(`open`,{composed:!0,bubbles:!0})),this.addEventListener(`transitionend`,()=>this.focus(),{once:!0})},wn=new WeakSet,Tn=function(){var e;(e=pn(this,yn))==null||e.setAttribute(`aria-expanded`,`false`),this.dispatchEvent(new Event(`close`,{composed:!0,bubbles:!0}))},En=new WeakSet,Dn=function(e){hn(this,yn,e.relatedTarget),yt(this,e.relatedTarget)||(this.open=!this.open)},On=new WeakSet,kn=function(e){var t;yt(this,e.relatedTarget)||((t=pn(this,vn))==null||t.focus(),pn(this,yn)&&pn(this,yn)!==e.relatedTarget&&this.open&&(this.open=!1))},An=new WeakSet,jn=function(e){var t,n,r,i,a;let{key:o,ctrlKey:s,altKey:c,metaKey:l}=e;s||c||l||this.keysUsed.includes(o)&&(e.preventDefault(),e.stopPropagation(),o===`Tab`?(e.shiftKey?(n=(t=this.previousElementSibling)?.focus)==null||n.call(t):(i=(r=this.nextElementSibling)?.focus)==null||i.call(r),this.blur()):o===`Escape`&&((a=pn(this,vn))==null||a.focus(),this.open=!1))},Nn.shadowRootOptions={mode:`open`},Nn.getTemplateHTML=function(e){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        display: var(--media-dialog-display, inline-flex);
        justify-content: center;
        align-items: center;
        
        transition-behavior: allow-discrete;
        visibility: hidden;
        opacity: 0;
        transform: translateY(2px) scale(.99);
        pointer-events: none;
      }

      :host([open]) {
        transition: display .2s, visibility 0s, opacity .2s ease-out, transform .15s ease-out;
        visibility: visible;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      #content {
        display: flex;
        position: relative;
        box-sizing: border-box;
        width: min(320px, 100%);
        word-wrap: break-word;
        max-height: 100%;
        overflow: auto;
        text-align: center;
        line-height: 1.4;
      }
    </style>
    ${this.getSlotTemplateHTML(e)}
  `},Nn.getSlotTemplateHTML=function(e){return`
    <slot id="content"></slot>
  `},O.customElements.get(`media-chrome-dialog`)||O.customElements.define(`media-chrome-dialog`,Nn);var Pn=Nn,Fn=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},In=(e,t,n)=>(Fn(e,t,`read from private field`),n?n.call(e):t.get(e)),Ln=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Rn,zn,Bn={HOTKEYS:`hotkeys`},Vn=[{keys:[{key:` `,label:`Space`},{key:`k`}],description:`Toggle Playback`},{keys:[{key:`m`}],description:`Toggle mute`},{keys:[{key:`f`}],description:`Toggle fullscreen`},{keys:[{key:`c`}],description:`Toggle captions or subtitles, if available`},{keys:[{key:`p`}],description:`Toggle Picture in Picture`},{keys:[{key:`ArrowLeft`,label:`←`},{key:`j`}],description:`Seek back 10s`},{keys:[{key:`ArrowRight`,label:`→`},{key:`l`}],description:`Seek forward 10s`},{keys:[{key:`ArrowUp`,label:`↑`}],description:`Turn volume up`},{keys:[{key:`ArrowDown`,label:`↓`}],description:`Turn volume down`},{keys:[{key:`<`,label:`< (SHIFT+,)`}],description:`Decrease playback rate`},{keys:[{key:`>`,label:`> (SHIFT+.)`}],description:`Increase playback rate`},{keys:[{key:`shift+/`,label:`SHIFT+/`}],description:`Show keyboard shortcuts`}];function Hn(e){return e===` `?`nospace`:`no${e.toLowerCase()}`}function Un(e){let t=new Set(e?.split(/\s+/));return Vn.map(({keys:e,description:n})=>({keys:e.filter(({key:e})=>!t.has(Hn(e))),description:n})).filter(({keys:e})=>e.length)}function Wn(e){return`
    <h2>Keyboard Shortcuts</h2>
    <table class="shortcuts-table">${Un(e).map(({keys:e,description:t})=>`
        <tr>
          <td>
            <div class="key-combo">${e.map(({key:e,label:t=e},n)=>n>0?`<span class="key-separator">or</span><span class="key">${t}</span>`:`<span class="key">${t}</span>`).join(``)}</div>
          </td>
          <td class="description">${t}</td>
        </tr>
      `).join(``)}</table>
  `}var Gn=class extends Nn{constructor(){super(...arguments),Ln(this,Rn,e=>{if(!this.open)return;let t=this.shadowRoot?.querySelector(`#content`);if(!t)return;let n=e.composedPath(),r=n[0]===this||n.includes(this),i=n.includes(t);r&&!i&&(this.open=!1)}),Ln(this,zn,e=>{if(!this.open)return;let t=e.shiftKey&&(e.key===`/`||e.key===`?`);e.key!==`Escape`&&!t||e.ctrlKey||e.altKey||e.metaKey||(this.open=!1,e.preventDefault(),e.stopPropagation())})}static get observedAttributes(){return[...super.observedAttributes,Bn.HOTKEYS]}get hotkeys(){return F(this,Bn.HOTKEYS)??void 0}set hotkeys(e){I(this,Bn.HOTKEYS,e)}connectedCallback(){super.connectedCallback(),this.open&&(this.addEventListener(`click`,In(this,Rn)),document.addEventListener(`keydown`,In(this,zn)))}disconnectedCallback(){this.removeEventListener(`click`,In(this,Rn)),document.removeEventListener(`keydown`,In(this,zn))}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),e===`open`)this.open?(this.addEventListener(`click`,In(this,Rn)),document.addEventListener(`keydown`,In(this,zn))):(this.removeEventListener(`click`,In(this,Rn)),document.removeEventListener(`keydown`,In(this,zn)));else if(e===Bn.HOTKEYS&&n!==t){let e=this.shadowRoot?.querySelector(`#content`);e&&(e.innerHTML=Wn(n))}}};Rn=new WeakMap,zn=new WeakMap,Gn.getSlotTemplateHTML=function(e){return`
    <style>
      :host {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 9999;
        background: rgb(20 20 30 / .8);
        backdrop-filter: blur(10px);
      }

      #content {
        display: block;
        width: clamp(400px, 40vw, 700px);
        max-width: 90vw;
        text-align: left;
      }

      h2 {
        margin: 0 0 1.5rem 0;
        font-size: 1.5rem;
        font-weight: 500;
        text-align: center;
      }

      .shortcuts-table {
        width: 100%;
        border-collapse: collapse;
      }

      .shortcuts-table tr {
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .shortcuts-table tr:last-child {
        border-bottom: none;
      }

      .shortcuts-table td {
        padding: 0.75rem 0.5rem;
      }

      .shortcuts-table td:first-child {
        text-align: right;
        padding-right: 1rem;
        width: 40%;
        min-width: 120px;
      }

      .shortcuts-table td:last-child {
        padding-left: 1rem;
      }

      .key {
        display: inline-block;
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 4px;
        padding: 0.25rem 0.5rem;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        font-weight: 500;
        min-width: 1.5rem;
        text-align: center;
        margin: 0 0.2rem;
      }

      .description {
        color: rgba(255, 255, 255, 0.9);
        font-size: 0.95rem;
      }

      .key-combo {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.3rem;
      }

      .key-separator {
        color: rgba(255, 255, 255, 0.5);
        font-size: 0.9rem;
      }
    </style>
    <slot id="content">
      ${Wn(e[Bn.HOTKEYS])}
    </slot>
  `},O.customElements.get(`media-keyboard-shortcuts-dialog`)||O.customElements.define(`media-keyboard-shortcuts-dialog`,Gn);var Kn=Gn,qn=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},V=(e,t,n)=>(qn(e,t,`read from private field`),n?n.call(e):t.get(e)),Jn=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Yn=(e,t,n,r)=>(qn(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Xn,Zn,Qn,$n,er,tr,nr=class{constructor(e,t,{defaultValue:n}={defaultValue:void 0}){Jn(this,er),Jn(this,Xn,void 0),Jn(this,Zn,void 0),Jn(this,Qn,void 0),Jn(this,$n,new Set),Yn(this,Xn,e),Yn(this,Zn,t),Yn(this,Qn,new Set(n))}[Symbol.iterator](){return V(this,er,tr).values()}get length(){return V(this,er,tr).size}get value(){return[...V(this,er,tr)].join(` `)??``}set value(e){e!==this.value&&(Yn(this,$n,new Set),this.add(...e?.split(` `)??[]))}toString(){return this.value}item(e){return[...V(this,er,tr)][e]}values(){return V(this,er,tr).values()}forEach(e,t){V(this,er,tr).forEach(e,t)}add(...e){var t;e.forEach(e=>V(this,$n).add(e)),this.value===``&&!V(this,Xn)?.hasAttribute(`${V(this,Zn)}`)||(t=V(this,Xn))==null||t.setAttribute(`${V(this,Zn)}`,`${this.value}`)}remove(...e){var t;e.forEach(e=>V(this,$n).delete(e)),(t=V(this,Xn))==null||t.setAttribute(`${V(this,Zn)}`,`${this.value}`)}contains(e){return V(this,er,tr).has(e)}toggle(e,t){return t===void 0?this.contains(e)?(this.remove(e),!1):(this.add(e),!0):t?(this.add(e),!0):(this.remove(e),!1)}replace(e,t){return this.remove(e),this.add(t),e===t}};Xn=new WeakMap,Zn=new WeakMap,Qn=new WeakMap,$n=new WeakMap,er=new WeakSet,tr=function(){return V(this,$n).size?V(this,$n):V(this,Qn)};var rr=(e=``)=>e.split(/\s+/),ir=(e=``)=>{let[t,n,r]=e.split(`:`),i=r===void 0?void 0:decodeURIComponent(r);return{kind:t===`cc`?S.CAPTIONS:S.SUBTITLES,language:n,label:i}},ar=(e=``,t={})=>rr(e).map(e=>{let n=ir(e);return{...t,...n}}),or=e=>e?Array.isArray(e)?e.map(e=>typeof e==`string`?ir(e):e):typeof e==`string`?ar(e):[e]:[],sr=({kind:e,label:t,language:n}={kind:`subtitles`})=>`${e===`captions`?`cc`:`sb`}:${n}:${encodeURIComponent(t??``)}`,cr=(e=[])=>Array.prototype.map.call(e,sr).join(` `),lr=(e,t)=>n=>n[e]===t,ur=e=>{let t=Object.entries(e).map(([e,t])=>lr(e,t));return e=>t.every(t=>t(e))},dr=(e,t=[],n=[])=>{let r=or(n).map(ur);Array.from(t).filter(e=>r.some(t=>t(e))).forEach(t=>{t.mode=e})},fr=(e,t=()=>!0)=>{if(!e?.textTracks)return[];let n=typeof t==`function`?t:ur(t);return Array.from(e.textTracks).filter(n)},pr=e=>!!e.mediaSubtitlesShowing?.length||e.hasAttribute(b.MEDIA_SUBTITLES_SHOWING),mr=e=>{let{media:t,fullscreenElement:n}=e;try{let e=n&&`requestFullscreen`in n?`requestFullscreen`:n&&`webkitRequestFullScreen`in n?`webkitRequestFullScreen`:void 0;if(e){let t=n[e]?.call(n);if(t instanceof Promise)return t.catch(()=>{})}else t?.webkitEnterFullscreen?t.webkitEnterFullscreen():t?.requestFullscreen&&t.requestFullscreen()}catch(e){console.error(e)}},hr=`exitFullscreen`in k?`exitFullscreen`:`webkitExitFullscreen`in k?`webkitExitFullscreen`:`webkitCancelFullScreen`in k?`webkitCancelFullScreen`:void 0,gr=e=>{let{documentElement:t}=e;if(hr){let e=(t?.[hr])?.call(t);if(e instanceof Promise)return e.catch(()=>{})}},_r=`fullscreenElement`in k?`fullscreenElement`:`webkitFullscreenElement`in k?`webkitFullscreenElement`:void 0,vr=e=>{let{documentElement:t,media:n}=e,r=t?.[_r];return!r&&`webkitDisplayingFullscreen`in n&&`webkitPresentationMode`in n&&n.webkitDisplayingFullscreen&&n.webkitPresentationMode===T.FULLSCREEN?n:r},yr=e=>{let{media:t,documentElement:n,fullscreenElement:r=t}=e;if(!t||!n)return!1;let i=vr(e);if(!i)return!1;if(i===r||i===t)return!0;if(i.localName.includes(`-`)){let e=i.shadowRoot;if(!(_r in e))return yt(i,r);for(;e?.[_r];){if(e[_r]===r)return!0;e=e[_r]?.shadowRoot}}return!1},br=`fullscreenEnabled`in k?`fullscreenEnabled`:`webkitFullscreenEnabled`in k?`webkitFullscreenEnabled`:void 0,xr=e=>{let{documentElement:t,media:n}=e;return!!t?.[br]||n&&`webkitSupportsFullscreen`in n},Sr,Cr=()=>{var e;return Sr||(Sr=((e=k)?.createElement)?.call(e,`video`),Sr)},wr=async(e=Cr())=>{if(!e)return!1;let t=e.volume;e.volume=t/2+.1;let n=new AbortController,r=await Promise.race([Tr(e,n.signal),Er(e,t)]);return n.abort(),r},Tr=(e,t)=>new Promise(n=>{e.addEventListener(`volumechange`,()=>n(!0),{signal:t})}),Er=async(e,t)=>{for(let n=0;n<10;n++){if(e.volume===t)return!1;await Ue(10)}return e.volume!==t},Dr=/.*Version\/.*Safari\/.*/.test(O.navigator.userAgent),Or=(e=Cr())=>O.matchMedia(`(display-mode: standalone)`).matches&&Dr?!1:typeof e?.requestPictureInPicture==`function`,kr=(e=Cr())=>xr({documentElement:k,media:e}),Ar=kr(),jr=Or(),Mr=!!O.WebKitPlaybackTargetAvailabilityEvent,Nr=!!O.chrome,Pr=e=>fr(e.media,e=>[S.SUBTITLES,S.CAPTIONS].includes(e.kind)).sort((e,t)=>e.kind>=t.kind?1:-1),Fr=e=>fr(e.media,e=>e.mode===Ie.SHOWING&&[S.SUBTITLES,S.CAPTIONS].includes(e.kind)),Ir=(e,t)=>{let n=Pr(e),r=Fr(e),i=!!r.length;if(n.length){if(t===!1||i&&t!==!0)dr(Ie.DISABLED,n,r);else if(t===!0||!i&&t!==!1){let t=n[0],{options:i}=e;if(!i?.noSubtitlesLangPref){let e=O.localStorage.getItem(`media-chrome-pref-subtitles-lang`),r=e?[e,...O.navigator.languages]:O.navigator.languages,i=n.filter(e=>r.some(t=>e.language.toLowerCase().startsWith(t.split(`-`)[0]))).sort((e,t)=>r.findIndex(t=>e.language.toLowerCase().startsWith(t.split(`-`)[0]))-r.findIndex(e=>t.language.toLowerCase().startsWith(e.split(`-`)[0])));i[0]&&(t=i[0])}let{language:a,label:o,kind:s}=t;dr(Ie.DISABLED,n,r),dr(Ie.SHOWING,n,[{language:a,label:o,kind:s}])}}},Lr=(e,t)=>e===t?!0:e==null||t==null||typeof e!=typeof t?!1:typeof e==`number`&&Number.isNaN(e)&&Number.isNaN(t)?!0:typeof e==`object`?Array.isArray(e)?Rr(e,t):Object.entries(e).every(([e,n])=>e in t&&Lr(n,t[e])):!1,Rr=(e,t)=>{let n=Array.isArray(e),r=Array.isArray(t);return n===r?n||r?e.length===t.length&&e.every((e,n)=>Lr(e,t[n])):!0:!1},zr=Object.values(w),Br,Vr=wr().then(e=>(Br=e,Br)),Hr=async(...e)=>{await Promise.all(e.filter(e=>e).map(async e=>{if(!(`localName`in e&&e instanceof O.HTMLElement))return;let t=e.localName;if(!t.includes(`-`))return;let n=O.customElements.get(t);n&&e instanceof n||(await O.customElements.whenDefined(t),O.customElements.upgrade(e))}))},Ur=new O.DOMParser,Wr=e=>e&&(Ur.parseFromString(e,`text/html`).body.textContent||e),Gr={mediaError:{get(e,t){let{media:n}=e;if(t?.type!==`playing`)return n?.error},mediaEvents:[`emptied`,`error`,`playing`]},mediaErrorCode:{get(e,t){let{media:n}=e;if(t?.type!==`playing`)return n?.error?.code},mediaEvents:[`emptied`,`error`,`playing`]},mediaErrorMessage:{get(e,t){let{media:n}=e;if(t?.type!==`playing`)return n?.error?.message??``},mediaEvents:[`emptied`,`error`,`playing`]},mediaWidth:{get(e){let{media:t}=e;return t?.videoWidth??0},mediaEvents:[`resize`]},mediaHeight:{get(e){let{media:t}=e;return t?.videoHeight??0},mediaEvents:[`resize`]},mediaPaused:{get(e){let{media:t}=e;return t?.paused??!0},set(e,t){var n;let{media:r}=t;r&&(e?r.pause():(n=r.play())==null||n.catch(()=>{}))},mediaEvents:[`play`,`playing`,`pause`,`emptied`]},mediaHasPlayed:{get(e,t){let{media:n}=e;return n?t?t.type===`playing`:!n.paused:!1},mediaEvents:[`playing`,`emptied`]},mediaHasSeeked:{get(e,t){let{media:n}=e;return n?t?t.type===`seeking`:!!n.seeking:!1},mediaEvents:[`seeking`,`emptied`]},mediaEnded:{get(e){let{media:t}=e;return t?.ended??!1},mediaEvents:[`seeked`,`ended`,`emptied`]},mediaPlaybackRate:{get(e){let{media:t}=e;return t?.playbackRate??1},set(e,t){let{media:n}=t;n&&Number.isFinite(+e)&&(n.playbackRate=+e)},mediaEvents:[`ratechange`,`loadstart`]},mediaMuted:{get(e){let{media:t}=e;return t?.muted??!1},set(e,t){let{media:n,options:{noMutedPref:r}={}}=t;if(n){n.muted=e;try{let t=O.localStorage.getItem(`media-chrome-pref-muted`)!==null,i=n.hasAttribute(`muted`);if(r){t&&O.localStorage.removeItem(`media-chrome-pref-muted`);return}if(i&&!t)return;O.localStorage.setItem(`media-chrome-pref-muted`,e?`true`:`false`)}catch(e){console.debug(`Error setting muted pref`,e)}}},mediaEvents:[`volumechange`],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noMutedPref:n}}=t,{media:r}=t;if(!(!r||r.muted||n))try{let n=O.localStorage.getItem(`media-chrome-pref-muted`)===`true`;Gr.mediaMuted.set(n,t),e(n)}catch(e){console.debug(`Error getting muted pref`,e)}}]},mediaLoop:{get(e){let{media:t}=e;return t?.loop},set(e,t){let{media:n}=t;n&&(n.loop=e)},mediaEvents:[`medialooprequest`]},mediaVolume:{get(e){let{media:t}=e;return t?.volume??1},set(e,t){let{media:n,options:{noVolumePref:r}={}}=t;if(n){try{e==null?O.localStorage.removeItem(`media-chrome-pref-volume`):!n.hasAttribute(`muted`)&&!r&&O.localStorage.setItem(`media-chrome-pref-volume`,e.toString())}catch(e){console.debug(`Error setting volume pref`,e)}Number.isFinite(+e)&&(n.volume=+e)}},mediaEvents:[`volumechange`],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noVolumePref:n}}=t;if(!n)try{let{media:n}=t;if(!n)return;let r=O.localStorage.getItem(`media-chrome-pref-volume`);if(r==null)return;Gr.mediaVolume.set(+r,t),e(+r)}catch(e){console.debug(`Error getting volume pref`,e)}}]},mediaVolumeLevel:{get(e){let{media:t}=e;return t?.volume===void 0?`high`:t.muted||t.volume===0?`off`:t.volume<.5?`low`:t.volume<.75?`medium`:`high`},mediaEvents:[`volumechange`]},mediaCurrentTime:{get(e){let{media:t}=e;return t?.currentTime??0},set(e,t){let{media:n}=t;n&&He(e)&&(n.currentTime=e)},mediaEvents:[`timeupdate`,`loadedmetadata`,`seeking`]},mediaDuration:{get(e){let{media:t,options:{defaultDuration:n}={}}=e;return n&&(!t||!t.duration||Number.isNaN(t.duration)||!Number.isFinite(t.duration))?n:Number.isFinite(t?.duration)?t.duration:NaN},mediaEvents:[`durationchange`,`loadedmetadata`,`emptied`]},mediaLoading:{get(e){let{media:t}=e;return t?.readyState<3},mediaEvents:[`waiting`,`playing`,`emptied`]},mediaSeekable:{get(e){let{media:t}=e;if(!t?.seekable?.length)return;let n=t.seekable.start(0),r=t.seekable.end(t.seekable.length-1);if(n||r)return[Number(n.toFixed(3)),Number(r.toFixed(3))]},mediaEvents:[`loadedmetadata`,`emptied`,`progress`,`seekablechange`]},mediaBuffered:{get(e){let{media:t}=e,n=t?.buffered??[];return Array.from(n).map((e,t)=>[Number(n.start(t).toFixed(3)),Number(n.end(t).toFixed(3))])},mediaEvents:[`progress`,`emptied`]},mediaStreamType:{get(e){let{media:t,options:{defaultStreamType:n}={}}=e,r=[w.LIVE,w.ON_DEMAND].includes(n)?n:void 0;if(!t)return r;let{streamType:i}=t;if(zr.includes(i))return i===w.UNKNOWN?r:i;let a=t.duration;return a===1/0?w.LIVE:Number.isFinite(a)?w.ON_DEMAND:r},mediaEvents:[`emptied`,`durationchange`,`loadedmetadata`,`streamtypechange`]},mediaTargetLiveWindow:{get(e){let{media:t}=e;if(!t)return NaN;let{targetLiveWindow:n}=t,r=Gr.mediaStreamType.get(e);return(n==null||Number.isNaN(n))&&r===w.LIVE?0:n},mediaEvents:[`emptied`,`durationchange`,`loadedmetadata`,`streamtypechange`,`targetlivewindowchange`]},mediaTimeIsLive:{get(e){let{media:t,options:{liveEdgeOffset:n=10}={}}=e;if(!t)return!1;if(typeof t.liveEdgeStart==`number`)return!Number.isNaN(t.liveEdgeStart)&&t.currentTime>=t.liveEdgeStart;if(Gr.mediaStreamType.get(e)!==w.LIVE)return!1;let r=t.seekable;if(!r)return!0;if(!r.length)return!1;let i=r.end(r.length-1)-n;return t.currentTime>=i},mediaEvents:[`playing`,`timeupdate`,`progress`,`waiting`,`emptied`]},mediaSubtitlesList:{get(e){return Pr(e).map(({kind:e,label:t,language:n})=>({kind:e,label:t,language:n}))},mediaEvents:[`loadstart`],textTracksEvents:[`addtrack`,`removetrack`]},mediaSubtitlesShowing:{get(e){return Fr(e).map(({kind:e,label:t,language:n})=>({kind:e,label:t,language:n}))},mediaEvents:[`loadstart`],textTracksEvents:[`addtrack`,`removetrack`,`change`],stateOwnersUpdateHandlers:[(e,t)=>{var n,r;let{media:i,options:a}=t;if(!i)return;let o=e=>{a.defaultSubtitles&&(!e||[S.CAPTIONS,S.SUBTITLES].includes(e?.track?.kind))&&Ir(t,!0)};return i.addEventListener(`loadstart`,o),(n=i.textTracks)==null||n.addEventListener(`addtrack`,o),(r=i.textTracks)==null||r.addEventListener(`removetrack`,o),()=>{var e,t;i.removeEventListener(`loadstart`,o),(e=i.textTracks)==null||e.removeEventListener(`addtrack`,o),(t=i.textTracks)==null||t.removeEventListener(`removetrack`,o)}}]},mediaChaptersCues:{get(e){let{media:t}=e;if(!t)return[];let[n]=fr(t,{kind:S.CHAPTERS});return Array.from(n?.cues??[]).map(({text:e,startTime:t,endTime:n})=>({text:Wr(e),startTime:t,endTime:n}))},mediaEvents:[`loadstart`,`loadedmetadata`],textTracksEvents:[`addtrack`,`removetrack`,`change`],stateOwnersUpdateHandlers:[(e,t)=>{let{media:n}=t;if(!n)return;let r=n.querySelector(`track[kind="chapters"][default][src]`),i=n.shadowRoot?.querySelector(`:is(video,audio) > track[kind="chapters"][default][src]`);return r?.addEventListener(`load`,e),i?.addEventListener(`load`,e),()=>{r?.removeEventListener(`load`,e),i?.removeEventListener(`load`,e)}}]},mediaIsPip:{get(e){let{media:t,documentElement:n}=e;if(!t||!n||!n.pictureInPictureElement)return!1;if(n.pictureInPictureElement===t)return!0;if(n.pictureInPictureElement instanceof HTMLMediaElement)return t.localName?.includes(`-`)?yt(t,n.pictureInPictureElement):!1;if(n.pictureInPictureElement.localName.includes(`-`)){let e=n.pictureInPictureElement.shadowRoot;for(;e?.pictureInPictureElement;){if(e.pictureInPictureElement===t)return!0;e=e.pictureInPictureElement?.shadowRoot}}return!1},set(e,t){let{media:n}=t;if(n){if(e){if(!k.pictureInPictureEnabled){console.warn(`MediaChrome: Picture-in-picture is not enabled`);return}if(!n.requestPictureInPicture){console.warn(`MediaChrome: The current media does not support picture-in-picture`);return}let e=()=>{console.warn(`MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.`)};n.requestPictureInPicture().catch(t=>{if(t.code===11){if(!n.src){console.warn(`MediaChrome: The media is not ready for picture-in-picture. It must have a src set.`);return}if(n.readyState===0&&n.preload===`none`){let t=()=>{n.removeEventListener(`loadedmetadata`,r),n.preload=`none`},r=()=>{n.requestPictureInPicture().catch(e),t()};n.addEventListener(`loadedmetadata`,r),n.preload=`metadata`,setTimeout(()=>{n.readyState===0&&e(),t()},1e3)}else throw t}else throw t})}else k.pictureInPictureElement&&k.exitPictureInPicture()}},mediaEvents:[`enterpictureinpicture`,`leavepictureinpicture`]},mediaRenditionList:{get(e){let{media:t}=e;return[...t?.videoRenditions??[]].map(e=>({...e}))},mediaEvents:[`emptied`,`loadstart`],videoRenditionsEvents:[`addrendition`,`removerendition`]},mediaRenditionSelected:{get(e){let{media:t}=e;return t?.videoRenditions?.[t.videoRenditions?.selectedIndex]?.id},set(e,t){let{media:n}=t;if(!n?.videoRenditions){console.warn(`MediaController: Rendition selection not supported by this media.`);return}let r=e,i=Array.prototype.findIndex.call(n.videoRenditions,e=>e.id==r);n.videoRenditions.selectedIndex!=i&&(n.videoRenditions.selectedIndex=i)},mediaEvents:[`emptied`],videoRenditionsEvents:[`addrendition`,`removerendition`,`change`]},mediaAudioTrackList:{get(e){let{media:t}=e;return[...t?.audioTracks??[]]},mediaEvents:[`emptied`,`loadstart`],audioTracksEvents:[`addtrack`,`removetrack`]},mediaAudioTrackEnabled:{get(e){let{media:t}=e;return[...t?.audioTracks??[]].find(e=>e.enabled)?.id},set(e,t){let{media:n}=t;if(!n?.audioTracks){console.warn(`MediaChrome: Audio track selection not supported by this media.`);return}let r=e;for(let e of n.audioTracks)e.enabled=r==e.id},mediaEvents:[`emptied`],audioTracksEvents:[`addtrack`,`removetrack`,`change`]},mediaIsFullscreen:{get(e){return yr(e)},set(e,t,n){var r;e?(mr(t),n.detail&&!t.media?.inert&&((r=t.media)==null||r.focus())):gr(t)},rootEvents:[`fullscreenchange`,`webkitfullscreenchange`],mediaEvents:[`webkitbeginfullscreen`,`webkitendfullscreen`,`webkitpresentationmodechanged`]},mediaIsCasting:{get(e){let{media:t}=e;return!t?.remote||t.remote?.state===`disconnected`?!1:t.remote.state===`connected`},set(e,t){let{media:n}=t;n&&(e&&n.remote?.state!==`disconnected`||(e||n.remote?.state===`connected`)&&(typeof n.remote.prompt==`function`?n.remote.prompt().catch(()=>{}):console.warn(`MediaChrome: Casting is not supported in this environment`)))},remoteEvents:[`connect`,`connecting`,`disconnect`]},mediaIsAirplaying:{get(){return!1},set(e,t){let{media:n}=t;n&&(n.webkitShowPlaybackTargetPicker&&O.WebKitPlaybackTargetAvailabilityEvent?n.webkitShowPlaybackTargetPicker():console.error(`MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment`))},mediaEvents:[`webkitcurrentplaybacktargetiswirelesschanged`]},mediaFullscreenUnavailable:{get(e){let{media:t}=e;if(!Ar||!kr(t))return C.UNSUPPORTED}},mediaPipUnavailable:{get(e){let{media:t}=e;if(!jr||!Or(t))return C.UNSUPPORTED;if(t?.disablePictureInPicture)return C.UNAVAILABLE}},mediaVolumeUnavailable:{get(e){let{media:t}=e;if(Br===!1||t?.volume==null)return C.UNSUPPORTED},stateOwnersUpdateHandlers:[e=>{Br??Vr.then(t=>e(t?void 0:C.UNSUPPORTED))}]},mediaCastUnavailable:{get(e,{availability:t=`not-available`}={}){let{media:n}=e;if(!Nr||!n?.remote?.state)return C.UNSUPPORTED;if(t!=null&&t!==`available`)return C.UNAVAILABLE},stateOwnersUpdateHandlers:[(e,t)=>{var n;let{media:r}=t;if(r)return r.disableRemotePlayback||r.hasAttribute(`disableremoteplayback`)||(n=r?.remote)==null||n.watchAvailability(t=>{e({availability:t?`available`:`not-available`})}).catch(t=>{t.name===`NotSupportedError`?e({availability:null}):e({availability:`not-available`})}),()=>{var e;(e=r?.remote)==null||e.cancelWatchAvailability().catch(()=>{})}}]},mediaAirplayUnavailable:{get(e,t){if(!Mr)return C.UNSUPPORTED;if(t?.availability===`not-available`)return C.UNAVAILABLE},mediaEvents:[`webkitplaybacktargetavailabilitychanged`],stateOwnersUpdateHandlers:[(e,t)=>{var n;let{media:r}=t;if(r)return r.disableRemotePlayback||r.hasAttribute(`disableremoteplayback`)||(n=r?.remote)==null||n.watchAvailability(t=>{e({availability:t?`available`:`not-available`})}).catch(t=>{t.name===`NotSupportedError`?e({availability:null}):e({availability:`not-available`})}),()=>{var e;(e=r?.remote)==null||e.cancelWatchAvailability().catch(()=>{})}}]},mediaRenditionUnavailable:{get(e){let{media:t}=e;if(!t?.videoRenditions)return C.UNSUPPORTED;if(!t.videoRenditions?.length)return C.UNAVAILABLE},mediaEvents:[`emptied`,`loadstart`],videoRenditionsEvents:[`addrendition`,`removerendition`]},mediaAudioTrackUnavailable:{get(e){let{media:t}=e;if(!t?.audioTracks)return C.UNSUPPORTED;if((t.audioTracks?.length??0)<=1)return C.UNAVAILABLE},mediaEvents:[`emptied`,`loadstart`],audioTracksEvents:[`addtrack`,`removetrack`]},mediaLang:{get(e){let{options:{mediaLang:t}={}}=e;return t??`en`}}},Kr={[v.MEDIA_PREVIEW_REQUEST](e,t,{detail:n}){let{media:r}=t,i=n??void 0,a,o;if(r&&i!=null){let[e]=fr(r,{kind:S.METADATA,label:`thumbnails`}),t=Array.prototype.find.call(e?.cues??[],(e,t,n)=>t===0?e.endTime>i:t===n.length-1?e.startTime<=i:e.startTime<=i&&e.endTime>i);if(t){let e=/'^(?:[a-z]+:)?\/\//i.test(t.text)?void 0:r?.querySelector(`track[label="thumbnails"]`)?.src,n=new URL(t.text,e);o=new URLSearchParams(n.hash).get(`#xywh`).split(`,`).map(e=>+e),a=n.href}}let s=e.mediaDuration.get(t),c=e.mediaChaptersCues.get(t).find((e,t,n)=>t===n.length-1&&s===e.endTime?e.startTime<=i&&e.endTime>=i:e.startTime<=i&&e.endTime>i)?.text;return n!=null&&c==null&&(c=``),{mediaPreviewTime:i,mediaPreviewImage:a,mediaPreviewCoords:o,mediaPreviewChapter:c}},[v.MEDIA_PAUSE_REQUEST](e,t){e.mediaPaused.set(!0,t)},[v.MEDIA_PLAY_REQUEST](e,t){let n=e.mediaStreamType.get(t)===w.LIVE,r=!t.options?.noAutoSeekToLive,i=e.mediaTargetLiveWindow.get(t)>0;if(n&&r&&!i){let n=e.mediaSeekable.get(t)?.[1];if(n){let r=n-(t.options?.seekToLiveOffset??0);e.mediaCurrentTime.set(r,t)}}e.mediaPaused.set(!1,t)},[v.MEDIA_PLAYBACK_RATE_REQUEST](e,t,{detail:n}){let r=n;e.mediaPlaybackRate.set(r,t)},[v.MEDIA_MUTE_REQUEST](e,t){e.mediaMuted.set(!0,t)},[v.MEDIA_UNMUTE_REQUEST](e,t){e.mediaVolume.get(t)||e.mediaVolume.set(.25,t),e.mediaMuted.set(!1,t)},[v.MEDIA_LOOP_REQUEST](e,t,{detail:n}){let r=!!n;return e.mediaLoop.set(r,t),{mediaLoop:r}},[v.MEDIA_VOLUME_REQUEST](e,t,{detail:n}){let r=n;r&&e.mediaMuted.get(t)&&e.mediaMuted.set(!1,t),e.mediaVolume.set(r,t)},[v.MEDIA_SEEK_REQUEST](e,t,{detail:n}){let r=n;e.mediaCurrentTime.set(r,t)},[v.MEDIA_SEEK_TO_LIVE_REQUEST](e,t){let n=e.mediaSeekable.get(t)?.[1];if(Number.isNaN(Number(n)))return;let r=n-(t.options?.seekToLiveOffset??0);e.mediaCurrentTime.set(r,t)},[v.MEDIA_SHOW_SUBTITLES_REQUEST](e,t,{detail:n}){let{options:r}=t,i=Pr(t),a=or(n),o=a[0]?.language;o&&!r.noSubtitlesLangPref&&O.localStorage.setItem(`media-chrome-pref-subtitles-lang`,o),dr(Ie.SHOWING,i,a)},[v.MEDIA_DISABLE_SUBTITLES_REQUEST](e,t,{detail:n}){let r=Pr(t),i=n??[];dr(Ie.DISABLED,r,i)},[v.MEDIA_TOGGLE_SUBTITLES_REQUEST](e,t,{detail:n}){Ir(t,n)},[v.MEDIA_RENDITION_REQUEST](e,t,{detail:n}){let r=n;e.mediaRenditionSelected.set(r,t)},[v.MEDIA_AUDIO_TRACK_REQUEST](e,t,{detail:n}){let r=n;e.mediaAudioTrackEnabled.set(r,t)},[v.MEDIA_ENTER_PIP_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsPip.set(!0,t)},[v.MEDIA_EXIT_PIP_REQUEST](e,t){e.mediaIsPip.set(!1,t)},[v.MEDIA_ENTER_FULLSCREEN_REQUEST](e,t,n){e.mediaIsPip.get(t)&&e.mediaIsPip.set(!1,t),e.mediaIsFullscreen.set(!0,t,n)},[v.MEDIA_EXIT_FULLSCREEN_REQUEST](e,t){e.mediaIsFullscreen.set(!1,t)},[v.MEDIA_ENTER_CAST_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsCasting.set(!0,t)},[v.MEDIA_EXIT_CAST_REQUEST](e,t){e.mediaIsCasting.set(!1,t)},[v.MEDIA_AIRPLAY_REQUEST](e,t){e.mediaIsAirplaying.set(!0,t)}},qr=({media:e,fullscreenElement:t,documentElement:n,stateMediator:r=Gr,requestMap:i=Kr,options:a={},monitorStateOwnersOnlyWithSubscriptions:o=!0})=>{let s=[],c={options:{...a}},l=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0}),u=e=>{e!=null&&(Lr(e,l)||(l=Object.freeze({...l,...e}),s.forEach(e=>e(l))))},d=()=>{let e=Object.entries(r).reduce((e,[t,{get:n}])=>(e[t]=n(c),e),{});u(e)},f={},p,m=async(e,t)=>{let n=!!p;if(p={...c,...p??{},...e},n)return;await Hr(...Object.values(e));let i=s.length>0&&t===0&&o,a=c.media!==p.media,l=c.media?.textTracks!==p.media?.textTracks,m=c.media?.videoRenditions!==p.media?.videoRenditions,h=c.media?.audioTracks!==p.media?.audioTracks,ee=c.media?.remote!==p.media?.remote,te=c.documentElement!==p.documentElement,ne=!!c.media&&(a||i),re=!!c.media?.textTracks&&(l||i),ie=!!c.media?.videoRenditions&&(m||i),ae=!!c.media?.audioTracks&&(h||i),oe=!!c.media?.remote&&(ee||i),se=!!c.documentElement&&(te||i),ce=ne||re||ie||ae||oe||se,le=s.length===0&&t===1&&o,ue=!!p.media&&(a||le),de=!!p.media?.textTracks&&(l||le),fe=!!p.media?.videoRenditions&&(m||le),pe=!!p.media?.audioTracks&&(h||le),me=!!p.media?.remote&&(ee||le),he=!!p.documentElement&&(te||le),ge=ue||de||fe||pe||me||he;ce||ge?(Object.entries(r).forEach(([e,{get:t,mediaEvents:n=[],textTracksEvents:r=[],videoRenditionsEvents:i=[],audioTracksEvents:a=[],remoteEvents:o=[],rootEvents:s=[],stateOwnersUpdateHandlers:l=[]}])=>{f[e]||(f[e]={});let d=n=>{let r=t(c,n);u({[e]:r})},m;m=f[e].mediaEvents,n.forEach(t=>{m&&ne&&(c.media.removeEventListener(t,m),f[e].mediaEvents=void 0),ue&&(p.media.addEventListener(t,d),f[e].mediaEvents=d)}),m=f[e].textTracksEvents,r.forEach(t=>{var n,r;m&&re&&((n=c.media.textTracks)==null||n.removeEventListener(t,m),f[e].textTracksEvents=void 0),de&&((r=p.media.textTracks)==null||r.addEventListener(t,d),f[e].textTracksEvents=d)}),m=f[e].videoRenditionsEvents,i.forEach(t=>{var n,r;m&&ie&&((n=c.media.videoRenditions)==null||n.removeEventListener(t,m),f[e].videoRenditionsEvents=void 0),fe&&((r=p.media.videoRenditions)==null||r.addEventListener(t,d),f[e].videoRenditionsEvents=d)}),m=f[e].audioTracksEvents,a.forEach(t=>{var n,r;m&&ae&&((n=c.media.audioTracks)==null||n.removeEventListener(t,m),f[e].audioTracksEvents=void 0),pe&&((r=p.media.audioTracks)==null||r.addEventListener(t,d),f[e].audioTracksEvents=d)}),m=f[e].remoteEvents,o.forEach(t=>{var n,r;m&&oe&&((n=c.media.remote)==null||n.removeEventListener(t,m),f[e].remoteEvents=void 0),me&&((r=p.media.remote)==null||r.addEventListener(t,d),f[e].remoteEvents=d)}),m=f[e].rootEvents,s.forEach(t=>{m&&se&&(c.documentElement.removeEventListener(t,m),f[e].rootEvents=void 0),he&&(p.documentElement.addEventListener(t,d),f[e].rootEvents=d)});let h=f[e].stateOwnersUpdateHandlers;if(h&&ce&&(Array.isArray(h)?h:[h]).forEach(e=>{typeof e==`function`&&e()}),ge){let t=l.map(e=>e(d,p)).filter(e=>typeof e==`function`);f[e].stateOwnersUpdateHandlers=t.length===1?t[0]:t}else ce&&(f[e].stateOwnersUpdateHandlers=void 0)}),Object.entries(p).forEach(([e,t])=>{c[e]=t}),d(),p=void 0):(Object.entries(p).forEach(([e,t])=>{c[e]=t}),d(),p=void 0)};return m({media:e,fullscreenElement:t,documentElement:n,options:a}),{dispatch(e){let{type:t,detail:n}=e;i[t]&&l.mediaErrorCode==null?u(i[t](r,c,e)):t===`mediaelementchangerequest`?m({media:n}):t===`fullscreenelementchangerequest`?m({fullscreenElement:n}):t===`documentelementchangerequest`?m({documentElement:n}):t===`optionschangerequest`&&(Object.entries(n??{}).forEach(([e,t])=>{c.options[e]=t}),d())},getState(){return l},subscribe(e){return m({},s.length+1),s.push(e),e(l),()=>{let t=s.indexOf(e);t>=0&&(m({},s.length-1),s.splice(t,1))}}}},Jr=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},H=(e,t,n)=>(Jr(e,t,`read from private field`),n?n.call(e):t.get(e)),Yr=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Xr=(e,t,n,r)=>(Jr(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Zr=(e,t,n)=>(Jr(e,t,`access private method`),n),Qr,$r,U,ei,ti,ni,ri,ii,ai,oi,si,ci,li,ui,di,fi,pi,mi=[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Enter`,` `,`f`,`m`,`k`,`c`,`l`,`j`,`>`,`<`,`p`],hi=10,gi=.025,_i=.25,vi=.25,yi=2,W={DEFAULT_SUBTITLES:`defaultsubtitles`,DEFAULT_STREAM_TYPE:`defaultstreamtype`,DEFAULT_DURATION:`defaultduration`,FULLSCREEN_ELEMENT:`fullscreenelement`,HOTKEYS:`hotkeys`,KEYBOARD_BACKWARD_SEEK_OFFSET:`keyboardbackwardseekoffset`,KEYBOARD_FORWARD_SEEK_OFFSET:`keyboardforwardseekoffset`,KEYBOARD_DOWN_VOLUME_STEP:`keyboarddownvolumestep`,KEYBOARD_UP_VOLUME_STEP:`keyboardupvolumestep`,KEYS_USED:`keysused`,LANG:`lang`,LOOP:`loop`,LIVE_EDGE_OFFSET:`liveedgeoffset`,NO_AUTO_SEEK_TO_LIVE:`noautoseektolive`,NO_DEFAULT_STORE:`nodefaultstore`,NO_HOTKEYS:`nohotkeys`,NO_MUTED_PREF:`nomutedpref`,NO_SUBTITLES_LANG_PREF:`nosubtitleslangpref`,NO_VOLUME_PREF:`novolumepref`,SEEK_TO_LIVE_OFFSET:`seektoliveoffset`},bi=class extends un{constructor(){super(),Yr(this,ai),Yr(this,ci),Yr(this,ui),Yr(this,fi),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,Yr(this,Qr,new nr(this,W.HOTKEYS)),Yr(this,$r,void 0),Yr(this,U,void 0),Yr(this,ei,null),Yr(this,ti,void 0),Yr(this,ni,void 0),Yr(this,ri,e=>{var t;(t=H(this,U))==null||t.dispatch(e)}),Yr(this,ii,void 0),Yr(this,si,e=>{let{key:t,shiftKey:n}=e;n&&(t===`/`||t===`?`)||mi.includes(t)?this.keyboardShortcutHandler(e):this.removeEventListener(`keyup`,H(this,si))}),this.associateElement(this);let e={};Xr(this,ti,t=>{Object.entries(t).forEach(([t,n])=>{if(t in e&&e[t]===n)return;this.propagateMediaState(t,n);let r=t.toLowerCase(),i=new O.CustomEvent(x[r],{composed:!0,detail:n});this.dispatchEvent(i)}),e=t})}static get observedAttributes(){return super.observedAttributes.concat(W.NO_HOTKEYS,W.HOTKEYS,W.DEFAULT_STREAM_TYPE,W.DEFAULT_SUBTITLES,W.DEFAULT_DURATION,W.NO_MUTED_PREF,W.NO_VOLUME_PREF,W.LANG,W.LOOP,W.LIVE_EDGE_OFFSET,W.SEEK_TO_LIVE_OFFSET,W.NO_AUTO_SEEK_TO_LIVE)}get mediaStore(){return H(this,U)}set mediaStore(e){var t;H(this,U)&&((t=H(this,ni))==null||t.call(this),Xr(this,ni,void 0)),Xr(this,U,e),!H(this,U)&&!this.hasAttribute(W.NO_DEFAULT_STORE)?Zr(this,ai,oi).call(this):Xr(this,ni,H(this,U)?.subscribe(H(this,ti)))}get fullscreenElement(){return H(this,$r)??this}set fullscreenElement(e){var t;this.hasAttribute(W.FULLSCREEN_ELEMENT)&&this.removeAttribute(W.FULLSCREEN_ELEMENT),Xr(this,$r,e),(t=H(this,U))==null||t.dispatch({type:`fullscreenelementchangerequest`,detail:this.fullscreenElement})}get defaultSubtitles(){return N(this,W.DEFAULT_SUBTITLES)}set defaultSubtitles(e){P(this,W.DEFAULT_SUBTITLES,e)}get defaultStreamType(){return F(this,W.DEFAULT_STREAM_TYPE)}set defaultStreamType(e){I(this,W.DEFAULT_STREAM_TYPE,e)}get defaultDuration(){return j(this,W.DEFAULT_DURATION)}set defaultDuration(e){M(this,W.DEFAULT_DURATION,e)}get noHotkeys(){return N(this,W.NO_HOTKEYS)}set noHotkeys(e){P(this,W.NO_HOTKEYS,e)}get keysUsed(){return F(this,W.KEYS_USED)}set keysUsed(e){I(this,W.KEYS_USED,e)}get liveEdgeOffset(){return j(this,W.LIVE_EDGE_OFFSET)}set liveEdgeOffset(e){M(this,W.LIVE_EDGE_OFFSET,e)}get noAutoSeekToLive(){return N(this,W.NO_AUTO_SEEK_TO_LIVE)}set noAutoSeekToLive(e){P(this,W.NO_AUTO_SEEK_TO_LIVE,e)}get noVolumePref(){return N(this,W.NO_VOLUME_PREF)}set noVolumePref(e){P(this,W.NO_VOLUME_PREF,e)}get noMutedPref(){return N(this,W.NO_MUTED_PREF)}set noMutedPref(e){P(this,W.NO_MUTED_PREF,e)}get noSubtitlesLangPref(){return N(this,W.NO_SUBTITLES_LANG_PREF)}set noSubtitlesLangPref(e){P(this,W.NO_SUBTITLES_LANG_PREF,e)}get noDefaultStore(){return N(this,W.NO_DEFAULT_STORE)}set noDefaultStore(e){P(this,W.NO_DEFAULT_STORE,e)}get resolvedLang(){return Xe()}attributeChangedCallback(e,t,n){var r,i,a,o,s,c,l,u,d,f;if(super.attributeChangedCallback(e,t,n),e===W.NO_HOTKEYS)n!==t&&n===``?(this.hasAttribute(W.HOTKEYS)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):n!==t&&n===null&&this.enableHotkeys(),Zr(this,ui,di).call(this);else if(e===W.HOTKEYS)H(this,Qr).value=n,Zr(this,ui,di).call(this);else if(e===W.DEFAULT_SUBTITLES&&n!==t)(r=H(this,U))==null||r.dispatch({type:`optionschangerequest`,detail:{defaultSubtitles:this.hasAttribute(W.DEFAULT_SUBTITLES)}});else if(e===W.DEFAULT_STREAM_TYPE)(i=H(this,U))==null||i.dispatch({type:`optionschangerequest`,detail:{defaultStreamType:this.getAttribute(W.DEFAULT_STREAM_TYPE)??void 0}});else if(e===W.LIVE_EDGE_OFFSET&&n!==t)(a=H(this,U))==null||a.dispatch({type:`optionschangerequest`,detail:{liveEdgeOffset:this.hasAttribute(W.LIVE_EDGE_OFFSET)?+this.getAttribute(W.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(W.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(W.SEEK_TO_LIVE_OFFSET):this.hasAttribute(W.LIVE_EDGE_OFFSET)?+this.getAttribute(W.LIVE_EDGE_OFFSET):void 0}});else if(e===W.SEEK_TO_LIVE_OFFSET&&n!==t)(o=H(this,U))==null||o.dispatch({type:`optionschangerequest`,detail:{seekToLiveOffset:this.hasAttribute(W.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(W.SEEK_TO_LIVE_OFFSET):this.hasAttribute(W.LIVE_EDGE_OFFSET)?+this.getAttribute(W.LIVE_EDGE_OFFSET):void 0}});else if(e===W.NO_AUTO_SEEK_TO_LIVE)(s=H(this,U))==null||s.dispatch({type:`optionschangerequest`,detail:{noAutoSeekToLive:this.hasAttribute(W.NO_AUTO_SEEK_TO_LIVE)}});else if(e===W.FULLSCREEN_ELEMENT){let e=n?this.getRootNode()?.getElementById(n):void 0;Xr(this,$r,e),(c=H(this,U))==null||c.dispatch({type:`fullscreenelementchangerequest`,detail:this.fullscreenElement})}else e===W.LANG&&n!==t?(Je(n),(l=H(this,U))==null||l.dispatch({type:`optionschangerequest`,detail:{mediaLang:n}})):e===W.LOOP&&n!==t?(u=H(this,U))==null||u.dispatch({type:v.MEDIA_LOOP_REQUEST,detail:n!=null}):e===W.NO_VOLUME_PREF&&n!==t?(d=H(this,U))==null||d.dispatch({type:`optionschangerequest`,detail:{noVolumePref:this.hasAttribute(W.NO_VOLUME_PREF)}}):e===W.NO_MUTED_PREF&&n!==t&&((f=H(this,U))==null||f.dispatch({type:`optionschangerequest`,detail:{noMutedPref:this.hasAttribute(W.NO_MUTED_PREF)}}))}connectedCallback(){var e,t;this.associateElement(this),!H(this,U)&&!this.hasAttribute(W.NO_DEFAULT_STORE)&&Zr(this,ai,oi).call(this),(e=H(this,U))==null||e.dispatch({type:`documentelementchangerequest`,detail:k}),(t=H(this,U))==null||t.dispatch({type:`fullscreenelementchangerequest`,detail:this.fullscreenElement}),super.connectedCallback(),H(this,U)&&!H(this,ni)&&Xr(this,ni,H(this,U)?.subscribe(H(this,ti))),H(this,ii)!==void 0&&H(this,U)&&this.media&&setTimeout(()=>{var e;this.media?.textTracks?.length&&((e=H(this,U))==null||e.dispatch({type:v.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:H(this,ii)}))},0),this.hasAttribute(W.NO_HOTKEYS)?this.disableHotkeys():this.enableHotkeys()}disconnectedCallback(){var e,t,n,r,i;if((e=super.disconnectedCallback)==null||e.call(this),this.disableHotkeys(),H(this,U)){let e=H(this,U).getState();Xr(this,ii,!!e.mediaSubtitlesShowing?.length),(t=H(this,U))==null||t.dispatch({type:`fullscreenelementchangerequest`,detail:void 0}),(n=H(this,U))==null||n.dispatch({type:`documentelementchangerequest`,detail:void 0}),(r=H(this,U))==null||r.dispatch({type:v.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})}H(this,ni)&&((i=H(this,ni))==null||i.call(this),Xr(this,ni,void 0)),this.unassociateElement(this),H(this,ei)&&(H(this,ei).remove(),Xr(this,ei,null))}mediaSetCallback(e){var t;super.mediaSetCallback(e),(t=H(this,U))==null||t.dispatch({type:`mediaelementchangerequest`,detail:e}),e.hasAttribute(`tabindex`)||(e.tabIndex=-1)}mediaUnsetCallback(e){var t;super.mediaUnsetCallback(e),(t=H(this,U))==null||t.dispatch({type:`mediaelementchangerequest`,detail:void 0})}propagateMediaState(e,t){ji(this.mediaStateReceivers,e,t)}associateElement(e){if(!e)return;let{associatedElementSubscriptions:t}=this;if(t.has(e))return;let n=Mi(e,this.registerMediaStateReceiver.bind(this),this.unregisterMediaStateReceiver.bind(this));Object.values(v).forEach(t=>{e.addEventListener(t,H(this,ri))}),t.set(e,n)}unassociateElement(e){if(!e)return;let{associatedElementSubscriptions:t}=this;t.has(e)&&(t.get(e)(),t.delete(e),Object.values(v).forEach(t=>{e.removeEventListener(t,H(this,ri))}))}registerMediaStateReceiver(e){if(!e)return;let t=this.mediaStateReceivers;t.indexOf(e)>-1||(t.push(e),H(this,U)&&Object.entries(H(this,U).getState()).forEach(([t,n])=>{ji([e],t,n)}))}unregisterMediaStateReceiver(e){let t=this.mediaStateReceivers,n=t.indexOf(e);n<0||t.splice(n,1)}enableHotkeys(){this.addEventListener(`keydown`,Zr(this,ci,li))}disableHotkeys(){this.removeEventListener(`keydown`,Zr(this,ci,li)),this.removeEventListener(`keyup`,H(this,si))}get hotkeys(){return H(this,Qr)}set hotkeys(e){I(this,W.HOTKEYS,e)}keyboardShortcutHandler(e){let t=e.target;if((t.getAttribute(W.KEYS_USED)?.split(` `)??t?.keysUsed??[]).map(e=>e===`Space`?` `:e).filter(Boolean).includes(e.key))return;let n,r,i;if(!H(this,Qr).contains(Hn(e.key))&&(!e.shiftKey||e.key!==`/`&&e.key!==`?`||!H(this,Qr).contains(`noshift+/`)))switch(e.key){case` `:case`k`:n=H(this,U).getState().mediaPaused?v.MEDIA_PLAY_REQUEST:v.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new O.CustomEvent(n,{composed:!0,bubbles:!0}));break;case`m`:n=this.mediaStore.getState().mediaVolumeLevel===`off`?v.MEDIA_UNMUTE_REQUEST:v.MEDIA_MUTE_REQUEST,this.dispatchEvent(new O.CustomEvent(n,{composed:!0,bubbles:!0}));break;case`f`:n=this.mediaStore.getState().mediaIsFullscreen?v.MEDIA_EXIT_FULLSCREEN_REQUEST:v.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new O.CustomEvent(n,{composed:!0,bubbles:!0}));break;case`c`:this.dispatchEvent(new O.CustomEvent(v.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case`ArrowLeft`:case`j`:{let e=this.hasAttribute(W.KEYBOARD_BACKWARD_SEEK_OFFSET)?+this.getAttribute(W.KEYBOARD_BACKWARD_SEEK_OFFSET):hi;r=Math.max((this.mediaStore.getState().mediaCurrentTime??0)-e,0),i=new O.CustomEvent(v.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`ArrowRight`:case`l`:{let e=this.hasAttribute(W.KEYBOARD_FORWARD_SEEK_OFFSET)?+this.getAttribute(W.KEYBOARD_FORWARD_SEEK_OFFSET):hi;r=Math.max((this.mediaStore.getState().mediaCurrentTime??0)+e,0),i=new O.CustomEvent(v.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`ArrowUp`:{let e=this.hasAttribute(W.KEYBOARD_UP_VOLUME_STEP)?+this.getAttribute(W.KEYBOARD_UP_VOLUME_STEP):gi;r=Math.min((this.mediaStore.getState().mediaVolume??1)+e,1),i=new O.CustomEvent(v.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`ArrowDown`:{let e=this.hasAttribute(W.KEYBOARD_DOWN_VOLUME_STEP)?+this.getAttribute(W.KEYBOARD_DOWN_VOLUME_STEP):gi;r=Math.max((this.mediaStore.getState().mediaVolume??1)-e,0),i=new O.CustomEvent(v.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`<`:{let e=this.mediaStore.getState().mediaPlaybackRate??1;r=Math.max(e-_i,vi).toFixed(2),i=new O.CustomEvent(v.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`>`:{let e=this.mediaStore.getState().mediaPlaybackRate??1;r=Math.min(e+_i,yi).toFixed(2),i=new O.CustomEvent(v.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:r}),this.dispatchEvent(i);break}case`/`:case`?`:e.shiftKey&&Zr(this,fi,pi).call(this);break;case`p`:n=this.mediaStore.getState().mediaIsPip?v.MEDIA_EXIT_PIP_REQUEST:v.MEDIA_ENTER_PIP_REQUEST,i=new O.CustomEvent(n,{composed:!0,bubbles:!0}),this.dispatchEvent(i)}}};Qr=new WeakMap,$r=new WeakMap,U=new WeakMap,ei=new WeakMap,ti=new WeakMap,ni=new WeakMap,ri=new WeakMap,ii=new WeakMap,ai=new WeakSet,oi=function(){this.mediaStore=qr({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(W.DEFAULT_SUBTITLES),defaultDuration:this.hasAttribute(W.DEFAULT_DURATION)?+this.getAttribute(W.DEFAULT_DURATION):void 0,defaultStreamType:this.getAttribute(W.DEFAULT_STREAM_TYPE)??void 0,liveEdgeOffset:this.hasAttribute(W.LIVE_EDGE_OFFSET)?+this.getAttribute(W.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(W.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(W.SEEK_TO_LIVE_OFFSET):this.hasAttribute(W.LIVE_EDGE_OFFSET)?+this.getAttribute(W.LIVE_EDGE_OFFSET):void 0,noAutoSeekToLive:this.hasAttribute(W.NO_AUTO_SEEK_TO_LIVE),noVolumePref:this.hasAttribute(W.NO_VOLUME_PREF),noMutedPref:this.hasAttribute(W.NO_MUTED_PREF),noSubtitlesLangPref:this.hasAttribute(W.NO_SUBTITLES_LANG_PREF)}})},si=new WeakMap,ci=new WeakSet,li=function(e){let{metaKey:t,altKey:n,ctrlKey:r,key:i,shiftKey:a}=e,o=a&&(i===`/`||i===`?`);if(o&&H(this,ei)?.open||t||n||r||!o&&!mi.includes(i)){this.removeEventListener(`keyup`,H(this,si));return}let s=e.target,c=s instanceof HTMLElement&&(s.tagName.toLowerCase()===`media-volume-range`||s.tagName.toLowerCase()===`media-time-range`);[` `,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`].includes(i)&&!H(this,Qr).contains(Hn(i))&&!c&&e.preventDefault(),this.addEventListener(`keyup`,H(this,si),{once:!0})},ui=new WeakSet,di=function(){H(this,ei)&&(H(this,ei).hotkeys=H(this,Qr).value||void 0,(this.noHotkeys||H(this,Qr).contains(`noshift+/`))&&(H(this,ei).open=!1))},fi=new WeakSet,pi=function(){H(this,ei)||(Xr(this,ei,k.createElement(`media-keyboard-shortcuts-dialog`)),Zr(this,ui,di).call(this),this.appendChild(H(this,ei))),H(this,ei).open=!0};var xi=Object.values(b),Si=Object.values(Ne),Ci=e=>{var t;let{observedAttributes:n}=e.constructor;!n&&e.nodeName?.includes(`-`)&&(O.customElements.upgrade(e),{observedAttributes:n}=e.constructor);let r=((t=(e?.getAttribute)?.call(e,y.MEDIA_CHROME_ATTRIBUTES))?.split)?.call(t,/\s+/);return Array.isArray(n||r)?(n||r).filter(e=>xi.includes(e)):[]},wi=e=>(e.nodeName?.includes(`-`)&&O.customElements.get(e.nodeName?.toLowerCase())&&!(e instanceof O.customElements.get(e.nodeName.toLowerCase()))&&O.customElements.upgrade(e),Si.some(t=>t in e)),Ti=e=>wi(e)||!!Ci(e).length,Ei=e=>(e?.join)?.call(e,`:`),Di={[b.MEDIA_SUBTITLES_LIST]:cr,[b.MEDIA_SUBTITLES_SHOWING]:cr,[b.MEDIA_SEEKABLE]:Ei,[b.MEDIA_BUFFERED]:e=>e?.map(Ei).join(` `),[b.MEDIA_PREVIEW_COORDS]:e=>e?.join(` `),[b.MEDIA_RENDITION_LIST]:Re,[b.MEDIA_AUDIO_TRACK_LIST]:Be},Oi=async(e,t,n)=>{if(e.isConnected||await Ue(0),typeof n==`boolean`||n==null)return P(e,t,n);if(typeof n==`number`)return M(e,t,n);if(typeof n==`string`)return I(e,t,n);if(Array.isArray(n)&&!n.length)return e.removeAttribute(t);let r=Di[t]?.call(Di,n)??n;return e.setAttribute(t,r)},ki=e=>!!e.closest?.call(e,`*[slot="media"]`),Ai=(e,t)=>{if(ki(e))return;let n=(e,t)=>{Ti(e)&&t(e);let{children:n=[]}=e??{},r=e?.shadowRoot?.children??[];[...n,...r].forEach(e=>Ai(e,t))},r=e?.nodeName.toLowerCase();r.includes(`-`)&&!Ti(e)?O.customElements.whenDefined(r).then(()=>{n(e,t)}):n(e,t)},ji=(e,t,n)=>{e.forEach(e=>{if(t in e){e[t]=n;return}let r=Ci(e),i=t.toLowerCase();r.includes(i)&&Oi(e,i,n)})},Mi=(e,t,n)=>{Ai(e,t);let r=e=>{t(e?.composedPath()[0]??e.target)},i=e=>{n(e?.composedPath()[0]??e.target)};e.addEventListener(v.REGISTER_MEDIA_STATE_RECEIVER,r),e.addEventListener(v.UNREGISTER_MEDIA_STATE_RECEIVER,i);let a=e=>{e.forEach(e=>{let{addedNodes:r=[],removedNodes:i=[],type:a,target:o,attributeName:s}=e;a===`childList`?(Array.prototype.forEach.call(r,e=>Ai(e,t)),Array.prototype.forEach.call(i,e=>Ai(e,n))):a===`attributes`&&s===y.MEDIA_CHROME_ATTRIBUTES&&(Ti(o)?t(o):n(o))})},o=[],s=e=>{let r=e.target;r.name!==`media`&&(o.forEach(e=>Ai(e,n)),o=[...r.assignedElements({flatten:!0})],o.forEach(e=>Ai(e,t)))};e.addEventListener(`slotchange`,s);let c=new MutationObserver(a);return c.observe(e,{childList:!0,attributes:!0,subtree:!0}),()=>{Ai(e,n),e.removeEventListener(`slotchange`,s),c.disconnect(),e.removeEventListener(v.REGISTER_MEDIA_STATE_RECEIVER,r),e.removeEventListener(v.UNREGISTER_MEDIA_STATE_RECEIVER,i)}};O.customElements.get(`media-controller`)||O.customElements.define(`media-controller`,bi);var Ni=bi,Pi={PLACEMENT:`placement`,BOUNDS:`bounds`},Fi=class extends O.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{if(!Ct(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;let e=this.placement;if(e===`left`||e===`right`){this.style.removeProperty(`--media-tooltip-offset-x`);return}let t=getComputedStyle(this),n=bt(this,`#`+this.bounds)??mt(this);if(!n)return;let{x:r,width:i}=n.getBoundingClientRect(),{x:a,width:o}=this.getBoundingClientRect(),s=a+o,c=r+i,l=t.getPropertyValue(`--media-tooltip-offset-x`),u=l?parseFloat(l.replace(`px`,``)):0,d=t.getPropertyValue(`--media-tooltip-container-margin`),f=d?parseFloat(d.replace(`px`,``)):0,p=a-r+u-f,m=s-c+u+f;p<0?this.style.setProperty(`--media-tooltip-offset-x`,`${p}px`):m>0?this.style.setProperty(`--media-tooltip-offset-x`,`${m}px`):this.style.removeProperty(`--media-tooltip-offset-x`)},!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}if(this.arrowEl=this.shadowRoot.querySelector(`#arrow`),Object.prototype.hasOwnProperty.call(this,`placement`)){let e=this.placement;delete this.placement,this.placement=e}}static get observedAttributes(){return[Pi.PLACEMENT,Pi.BOUNDS]}get placement(){return F(this,Pi.PLACEMENT)}set placement(e){I(this,Pi.PLACEMENT,e)}get bounds(){return F(this,Pi.BOUNDS)}set bounds(e){I(this,Pi.BOUNDS,e)}};Fi.shadowRootOptions={mode:`open`},Fi.getTemplateHTML=function(e){return`
    <style>
      :host {
        --_tooltip-background-color: var(--media-tooltip-background-color, var(--media-secondary-color, rgba(20, 20, 30, .7)));
        --_tooltip-background: var(--media-tooltip-background, var(--_tooltip-background-color));
        --_tooltip-arrow-half-width: calc(var(--media-tooltip-arrow-width, 12px) / 2);
        --_tooltip-arrow-height: var(--media-tooltip-arrow-height, 5px);
        --_tooltip-arrow-background: var(--media-tooltip-arrow-color, var(--_tooltip-background-color));
        position: relative;
        pointer-events: none;
        display: var(--media-tooltip-display, inline-flex);
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        z-index: var(--media-tooltip-z-index, 1);
        background: var(--_tooltip-background);
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        font: var(--media-font,
          var(--media-font-weight, 400)
          var(--media-font-size, 13px) /
          var(--media-text-content-height, var(--media-control-height, 18px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        padding: var(--media-tooltip-padding, .35em .7em);
        border: var(--media-tooltip-border, none);
        border-radius: var(--media-tooltip-border-radius, 5px);
        filter: var(--media-tooltip-filter, drop-shadow(0 0 4px rgba(0, 0, 0, .2)));
        white-space: var(--media-tooltip-white-space, nowrap);
      }

      :host([hidden]) {
        display: none;
      }

      img, svg {
        display: inline-block;
      }

      #arrow {
        position: absolute;
        width: 0px;
        height: 0px;
        border-style: solid;
        display: var(--media-tooltip-arrow-display, block);
      }

      :host(:not([placement])),
      :host([placement="top"]) {
        position: absolute;
        bottom: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host(:not([placement])) #arrow,
      :host([placement="top"]) #arrow {
        top: 100%;
        left: 50%;
        border-width: var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width);
        border-color: var(--_tooltip-arrow-background) transparent transparent transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="right"]) {
        position: absolute;
        left: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="right"]) #arrow {
        top: 50%;
        right: 100%;
        border-width: var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0;
        border-color: transparent var(--_tooltip-arrow-background) transparent transparent;
        transform: translate(0, -50%);
      }

      :host([placement="bottom"]) {
        position: absolute;
        top: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host([placement="bottom"]) #arrow {
        bottom: 100%;
        left: 50%;
        border-width: 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width);
        border-color: transparent transparent var(--_tooltip-arrow-background) transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="left"]) {
        position: absolute;
        right: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="left"]) #arrow {
        top: 50%;
        left: 100%;
        border-width: var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height);
        border-color: transparent transparent transparent var(--_tooltip-arrow-background);
        transform: translate(0, -50%);
      }
      
      :host([placement="none"]) #arrow {
        display: none;
      }
    </style>
    <slot></slot>
    <div id="arrow"></div>
  `},O.customElements.get(`media-tooltip`)||O.customElements.define(`media-tooltip`,Fi);var Ii=Fi,Li=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},G=(e,t,n)=>(Li(e,t,`read from private field`),n?n.call(e):t.get(e)),Ri=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},zi=(e,t,n,r)=>(Li(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Bi=(e,t,n)=>(Li(e,t,`access private method`),n),Vi,Hi,Ui,Wi,Gi,Ki,qi,Ji,Yi,Xi={TOOLTIP_PLACEMENT:`tooltipplacement`,DISABLED:`disabled`,NO_TOOLTIP:`notooltip`},K=class extends O.HTMLElement{constructor(){if(super(),Ri(this,Ui),Ri(this,Ji),Ri(this,Vi,void 0),this.preventClick=!1,this.tooltipEl=null,Ri(this,Hi,e=>{this.preventClick||this.handleClick(e),setTimeout(G(this,Gi),0)}),Ri(this,Gi,()=>{var e,t;(t=(e=this.tooltipEl)?.updateXOffset)==null||t.call(e)}),Ri(this,Ki,e=>{let{key:t}=e;this.keysUsed.includes(t)?this.preventClick||this.handleClick(e):this.removeEventListener(`keyup`,G(this,Ki))}),Ri(this,qi,e=>{let{metaKey:t,altKey:n,key:r}=e;t||n||!this.keysUsed.includes(r)?this.removeEventListener(`keyup`,G(this,Ki)):this.addEventListener(`keyup`,G(this,Ki),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}this.tooltipEl=this.shadowRoot.querySelector(`media-tooltip`)}static get observedAttributes(){return[`disabled`,Xi.TOOLTIP_PLACEMENT,y.MEDIA_CONTROLLER,b.MEDIA_LANG]}enable(){this.addEventListener(`click`,G(this,Hi)),this.addEventListener(`keydown`,G(this,qi)),this.tabIndex=0}disable(){this.removeEventListener(`click`,G(this,Hi)),this.removeEventListener(`keydown`,G(this,qi)),this.removeEventListener(`keyup`,G(this,Ki)),this.tabIndex=-1}attributeChangedCallback(e,t,n){var r,i,a,o;e===y.MEDIA_CONTROLLER?(t&&((i=(r=G(this,Vi))?.unassociateElement)==null||i.call(r,this),zi(this,Vi,null)),n&&this.isConnected&&(zi(this,Vi,this.getRootNode()?.getElementById(n)),(o=(a=G(this,Vi))?.associateElement)==null||o.call(a,this))):e===`disabled`&&n!==t?n==null?this.enable():this.disable():e===Xi.TOOLTIP_PLACEMENT&&this.tooltipEl&&n!==t?this.tooltipEl.placement=n:e===b.MEDIA_LANG&&(this.shadowRoot.querySelector(`slot[name="tooltip-content"]`).innerHTML=this.constructor.getTooltipContentHTML()),Bi(this,Ui,Wi).call(this)&&G(this,Gi).call(this)}connectedCallback(){var e,t;let{style:n}=A(this.shadowRoot,`:host`);n.setProperty(`display`,`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute(`disabled`)?this.disable():this.enable(),this.setAttribute(`role`,`button`);let r=this.getAttribute(y.MEDIA_CONTROLLER);r&&(zi(this,Vi,this.getRootNode()?.getElementById(r)),(t=(e=G(this,Vi))?.associateElement)==null||t.call(e,this)),O.customElements.whenDefined(`media-tooltip`).then(()=>Bi(this,Ji,Yi).call(this))}disconnectedCallback(){var e,t;this.disable(),(t=(e=G(this,Vi))?.unassociateElement)==null||t.call(e,this),zi(this,Vi,null),this.removeEventListener(`mouseenter`,G(this,Gi)),this.removeEventListener(`focus`,G(this,Gi)),this.removeEventListener(`click`,G(this,Hi))}get keysUsed(){return[`Enter`,` `]}get tooltipPlacement(){return F(this,Xi.TOOLTIP_PLACEMENT)}set tooltipPlacement(e){I(this,Xi.TOOLTIP_PLACEMENT,e)}get mediaController(){return F(this,y.MEDIA_CONTROLLER)}set mediaController(e){I(this,y.MEDIA_CONTROLLER,e)}get disabled(){return N(this,Xi.DISABLED)}set disabled(e){P(this,Xi.DISABLED,e)}get noTooltip(){return N(this,Xi.NO_TOOLTIP)}set noTooltip(e){P(this,Xi.NO_TOOLTIP,e)}handleClick(e){}};Vi=new WeakMap,Hi=new WeakMap,Ui=new WeakSet,Wi=function(){try{return this.matches(`:hover, :focus-visible`)}catch{return this.matches(`:hover, :focus`)}},Gi=new WeakMap,Ki=new WeakMap,qi=new WeakMap,Ji=new WeakSet,Yi=function(){this.addEventListener(`mouseenter`,G(this,Gi)),this.addEventListener(`focus`,G(this,Gi)),this.addEventListener(`click`,G(this,Hi));let e=this.tooltipPlacement;e&&this.tooltipEl&&(this.tooltipEl.placement=e)},K.shadowRootOptions={mode:`open`},K.getTemplateHTML=function(e,t={}){return`
    <style>
      :host {
        position: relative;
        font: var(--media-font,
          var(--media-font-weight, bold)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        padding: var(--media-button-padding, var(--media-control-padding, 10px));
        justify-content: var(--media-button-justify-content, center);
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        transition: background .15s linear;
        pointer-events: auto;
        cursor: var(--media-cursor, pointer);
        -webkit-tap-highlight-color: transparent;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }
      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgba(50 50 70 / .7));
      }

      slot[name="icon"] {
        display: inline-flex;
        align-items: center;
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-button-icon-width);
        height: var(--media-button-icon-height, var(--media-control-height, 24px));
        transform: var(--media-button-icon-transform);
        transition: var(--media-button-icon-transition);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
      }

      media-tooltip {
        
        max-width: 0;
        overflow-x: clip;
        opacity: 0;
        transition: opacity .3s, max-width 0s 9s;
      }

      :host(:hover) media-tooltip,
      :host(:focus-visible) media-tooltip {
        max-width: 100vw;
        opacity: 1;
        transition: opacity .3s;
      }

      :host([notooltip]) slot[name="tooltip"] {
        display: none;
      }
    </style>

    ${this.getSlotTemplateHTML(e,t)}

    <slot name="tooltip">
      <media-tooltip part="tooltip" aria-hidden="true">
        <template shadowrootmode="${Ii.shadowRootOptions.mode}">
          ${Ii.getTemplateHTML({})}
        </template>
        <slot name="tooltip-content">
          ${this.getTooltipContentHTML(e)}
        </slot>
      </media-tooltip>
    </slot>
  `},K.getSlotTemplateHTML=function(e,t){return`
    <slot></slot>
  `},K.getTooltipContentHTML=function(){return``},O.customElements.get(`media-chrome-button`)||O.customElements.define(`media-chrome-button`,K);var Zi=K,Qi=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.13 3H3.87a.87.87 0 0 0-.87.87v13.26a.87.87 0 0 0 .87.87h3.4L9 16H5V5h16v11h-4l1.72 2h3.4a.87.87 0 0 0 .87-.87V3.87a.87.87 0 0 0-.86-.87Zm-8.75 11.44a.5.5 0 0 0-.76 0l-4.91 5.73a.5.5 0 0 0 .38.83h9.82a.501.501 0 0 0 .38-.83l-4.91-5.73Z"/>
</svg>
`,$i=e=>{let t=e.mediaIsAirplaying?E(`stop airplay`):E(`start airplay`);e.setAttribute(`aria-label`,t)},ea=class extends K{static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_IS_AIRPLAYING,b.MEDIA_AIRPLAY_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),$i(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===b.MEDIA_IS_AIRPLAYING&&$i(this)}get mediaIsAirplaying(){return N(this,b.MEDIA_IS_AIRPLAYING)}set mediaIsAirplaying(e){P(this,b.MEDIA_IS_AIRPLAYING,e)}get mediaAirplayUnavailable(){return F(this,b.MEDIA_AIRPLAY_UNAVAILABLE)}set mediaAirplayUnavailable(e){I(this,b.MEDIA_AIRPLAY_UNAVAILABLE,e)}handleClick(){let e=new O.CustomEvent(v.MEDIA_AIRPLAY_REQUEST,{composed:!0,bubbles:!0});this.dispatchEvent(e)}};ea.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${b.MEDIA_IS_AIRPLAYING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${b.MEDIA_IS_AIRPLAYING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${b.MEDIA_IS_AIRPLAYING}]) slot[name=tooltip-enter],
      :host(:not([${b.MEDIA_IS_AIRPLAYING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Qi}</slot>
      <slot name="exit">${Qi}</slot>
    </slot>
  `},ea.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${E(`start airplay`)}</slot>
    <slot name="tooltip-exit">${E(`stop airplay`)}</slot>
  `},O.customElements.get(`media-airplay-button`)||O.customElements.define(`media-airplay-button`,ea);var ta=ea,na=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,ra=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`,ia=e=>{e.setAttribute(`aria-checked`,pr(e).toString())},aa=class extends K{static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_SUBTITLES_LIST,b.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`switch`),this.setAttribute(`aria-label`,E(`closed captions`)),ia(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===b.MEDIA_SUBTITLES_SHOWING&&ia(this)}get mediaSubtitlesList(){return oa(this,b.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){sa(this,b.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return oa(this,b.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){sa(this,b.MEDIA_SUBTITLES_SHOWING,e)}handleClick(){this.dispatchEvent(new O.CustomEvent(v.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}))}};aa.getSlotTemplateHTML=function(e){return`
    <style>
      :host([aria-checked="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([aria-checked="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-checked="true"]) slot[name=tooltip-enable],
      :host(:not([aria-checked="true"])) slot[name=tooltip-disable] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on">${na}</slot>
      <slot name="off">${ra}</slot>
    </slot>
  `},aa.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enable">${E(`Enable captions`)}</slot>
    <slot name="tooltip-disable">${E(`Disable captions`)}</slot>
  `};var oa=(e,t)=>{let n=e.getAttribute(t);return n?ar(n):[]},sa=(e,t,n)=>{if(!n?.length){e.removeAttribute(t);return}let r=cr(n);e.getAttribute(t)!==r&&e.setAttribute(t,r)};O.customElements.get(`media-captions-button`)||O.customElements.define(`media-captions-button`,aa);var ca=aa,la=`<svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/></g></svg>`,ua=`<svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/><path class="cast_caf_icon_boxfill" d="M5,7 L5,8.63 C8,8.6 13.37,14 13.37,17 L19,17 L19,7 Z"/></g></svg>`,da=e=>{let t=e.mediaIsCasting?E(`stop casting`):E(`start casting`);e.setAttribute(`aria-label`,t)},fa=class extends K{static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_IS_CASTING,b.MEDIA_CAST_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),da(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===b.MEDIA_IS_CASTING&&da(this)}get mediaIsCasting(){return N(this,b.MEDIA_IS_CASTING)}set mediaIsCasting(e){P(this,b.MEDIA_IS_CASTING,e)}get mediaCastUnavailable(){return F(this,b.MEDIA_CAST_UNAVAILABLE)}set mediaCastUnavailable(e){I(this,b.MEDIA_CAST_UNAVAILABLE,e)}handleClick(){let e=this.mediaIsCasting?v.MEDIA_EXIT_CAST_REQUEST:v.MEDIA_ENTER_CAST_REQUEST;this.dispatchEvent(new O.CustomEvent(e,{composed:!0,bubbles:!0}))}};fa.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${b.MEDIA_IS_CASTING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${b.MEDIA_IS_CASTING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${b.MEDIA_IS_CASTING}]) slot[name=tooltip-enter],
      :host(:not([${b.MEDIA_IS_CASTING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${la}</slot>
      <slot name="exit">${ua}</slot>
    </slot>
  `},fa.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${E(`Start casting`)}</slot>
    <slot name="tooltip-exit">${E(`Stop casting`)}</slot>
  `},O.customElements.get(`media-cast-button`)||O.customElements.define(`media-cast-button`,fa);var pa=fa,ma=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},q=(e,t,n)=>(ma(e,t,`read from private field`),n?n.call(e):t.get(e)),J=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},ha=(e,t,n,r)=>(ma(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),ga=(e,t,n)=>(ma(e,t,`access private method`),n),_a,va,ya,ba,xa,Sa,Ca,wa,Ta,Ea,Da,Oa,ka,Aa,ja,Ma,Na,Pa,Fa,Ia,La,Ra,za,Ba,Va,Ha=class extends O.HTMLElement{constructor(){if(super(),J(this,Ea),J(this,Oa),J(this,Aa),J(this,Ma),J(this,Pa),J(this,Ia),J(this,Ra),J(this,Ba),J(this,_a,void 0),J(this,va,void 0),J(this,ya,void 0),J(this,ba,void 0),J(this,xa,{}),J(this,Sa,[]),J(this,Ca,()=>{if(this.range.matches(`:focus-visible`)){let{style:e}=A(this.shadowRoot,`:host`);e.setProperty(`--_focus-visible-box-shadow`,`var(--_focus-box-shadow)`)}}),J(this,wa,()=>{let{style:e}=A(this.shadowRoot,`:host`);e.removeProperty(`--_focus-visible-box-shadow`)}),J(this,Ta,()=>{let e=this.shadowRoot.querySelector(`#segments-clipping`);e&&e.parentNode.append(e)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}this.container=this.shadowRoot.querySelector(`#container`),ha(this,ya,this.shadowRoot.querySelector(`#startpoint`)),ha(this,ba,this.shadowRoot.querySelector(`#endpoint`)),this.range=this.shadowRoot.querySelector(`#range`),this.appearance=this.shadowRoot.querySelector(`#appearance`)}static get observedAttributes(){return[`disabled`,`aria-disabled`,y.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,n){var r,i,a,o;e===y.MEDIA_CONTROLLER?(t&&((i=(r=q(this,_a))?.unassociateElement)==null||i.call(r,this),ha(this,_a,null)),n&&this.isConnected&&(ha(this,_a,this.getRootNode()?.getElementById(n)),(o=(a=q(this,_a))?.associateElement)==null||o.call(a,this))):(e===`disabled`||e===`aria-disabled`&&t!==n)&&(n==null?(this.range.removeAttribute(e),ga(this,Oa,ka).call(this)):(this.range.setAttribute(e,n),ga(this,Aa,ja).call(this)))}connectedCallback(){var e,t;let{style:n}=A(this.shadowRoot,`:host`);n.setProperty(`display`,`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),q(this,xa).pointer=A(this.shadowRoot,`#pointer`),q(this,xa).progress=A(this.shadowRoot,`#progress`),q(this,xa).thumb=A(this.shadowRoot,`#thumb, ::slotted([slot="thumb"])`),q(this,xa).activeSegment=A(this.shadowRoot,`#segments-clipping rect:nth-child(0)`);let r=this.getAttribute(y.MEDIA_CONTROLLER);r&&(ha(this,_a,this.getRootNode()?.getElementById(r)),(t=(e=q(this,_a))?.associateElement)==null||t.call(e,this)),this.updateBar(),this.shadowRoot.addEventListener(`focusin`,q(this,Ca)),this.shadowRoot.addEventListener(`focusout`,q(this,wa)),ga(this,Oa,ka).call(this),dt(this.container,q(this,Ta))}disconnectedCallback(){var e,t;ga(this,Aa,ja).call(this),(t=(e=q(this,_a))?.unassociateElement)==null||t.call(e,this),ha(this,_a,null),this.shadowRoot.removeEventListener(`focusin`,q(this,Ca)),this.shadowRoot.removeEventListener(`focusout`,q(this,wa)),ft(this.container,q(this,Ta))}updatePointerBar(e){var t;(t=q(this,xa).pointer)==null||t.style.setProperty(`width`,`${this.getPointerRatio(e)*100}%`)}updateBar(){var e,t;let n=this.range.valueAsNumber*100;(e=q(this,xa).progress)==null||e.style.setProperty(`width`,`${n}%`),(t=q(this,xa).thumb)==null||t.style.setProperty(`left`,`${n}%`)}updateSegments(e){let t=this.shadowRoot.querySelector(`#segments-clipping`);if(t.textContent=``,this.container.classList.toggle(`segments`,!!e?.length),!e?.length)return;let n=[...new Set([+this.range.min,...e.flatMap(e=>[e.start,e.end]),+this.range.max])];ha(this,Sa,[...n]);let r=n.pop();for(let[e,i]of n.entries()){let[a,o]=[e===0,e===n.length-1],s=a?`calc(var(--segments-gap) / -1)`:`${i*100}%`,c=`calc(${((o?r:n[e+1])-i)*100}%${a||o?``:` - var(--segments-gap)`})`,l=k.createElementNS(`http://www.w3.org/2000/svg`,`rect`),u=Et(this.shadowRoot,`#segments-clipping rect:nth-child(${e+1})`);u.style.setProperty(`x`,s),u.style.setProperty(`width`,c),t.append(l)}}getPointerRatio(e){return wt(e.clientX,e.clientY,q(this,ya).getBoundingClientRect(),q(this,ba).getBoundingClientRect())}get dragging(){return this.hasAttribute(`dragging`)}handleEvent(e){switch(e.type){case`pointermove`:ga(this,Ba,Va).call(this,e);break;case`input`:this.updateBar();break;case`pointerenter`:ga(this,Pa,Fa).call(this,e);break;case`pointerdown`:ga(this,Ma,Na).call(this,e);break;case`pointerup`:ga(this,Ia,La).call(this);break;case`pointerleave`:ga(this,Ra,za).call(this)}}get keysUsed(){return[`ArrowUp`,`ArrowRight`,`ArrowDown`,`ArrowLeft`]}};_a=new WeakMap,va=new WeakMap,ya=new WeakMap,ba=new WeakMap,xa=new WeakMap,Sa=new WeakMap,Ca=new WeakMap,wa=new WeakMap,Ta=new WeakMap,Ea=new WeakSet,Da=function(e){let t=q(this,xa).activeSegment;if(!t)return;let n=this.getPointerRatio(e),r=`#segments-clipping rect:nth-child(${q(this,Sa).findIndex((e,t,r)=>{let i=r[t+1];return i!=null&&n>=e&&n<=i})+1})`;t.selectorText==r&&t.style.transform||(t.selectorText=r,t.style.setProperty(`transform`,`var(--media-range-segment-hover-transform, scaleY(2))`))},Oa=new WeakSet,ka=function(){!this.hasAttribute(`disabled`)&&this.isConnected&&(this.addEventListener(`input`,this),this.addEventListener(`pointerdown`,this),this.addEventListener(`pointerenter`,this))},Aa=new WeakSet,ja=function(){var e,t;this.removeEventListener(`input`,this),this.removeEventListener(`pointerdown`,this),this.removeEventListener(`pointerenter`,this),this.removeEventListener(`pointerleave`,this),(e=O.window)==null||e.removeEventListener(`pointerup`,this),(t=O.window)==null||t.removeEventListener(`pointermove`,this)},Ma=new WeakSet,Na=function(e){var t;ha(this,va,e.composedPath().includes(this.range)),(t=O.window)==null||t.addEventListener(`pointerup`,this,{once:!0})},Pa=new WeakSet,Fa=function(e){var t;e.pointerType!==`mouse`&&ga(this,Ma,Na).call(this,e),this.addEventListener(`pointerleave`,this,{once:!0}),(t=O.window)==null||t.addEventListener(`pointermove`,this)},Ia=new WeakSet,La=function(){var e;(e=O.window)==null||e.removeEventListener(`pointerup`,this),this.toggleAttribute(`dragging`,!1),this.range.disabled=this.hasAttribute(`disabled`)},Ra=new WeakSet,za=function(){var e,t;this.removeEventListener(`pointerleave`,this),(e=O.window)==null||e.removeEventListener(`pointermove`,this),this.toggleAttribute(`dragging`,!1),this.range.disabled=this.hasAttribute(`disabled`),(t=q(this,xa).activeSegment)==null||t.style.removeProperty(`transform`)},Ba=new WeakSet,Va=function(e){(e.pointerType!==`pen`||e.buttons!==0)&&(this.toggleAttribute(`dragging`,e.buttons===1||e.pointerType!==`mouse`),this.updatePointerBar(e),ga(this,Ea,Da).call(this,e),this.dragging&&(e.pointerType!==`mouse`||!q(this,va))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(e),this.range.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0}))))},Ha.shadowRootOptions={mode:`open`},Ha.getTemplateHTML=function(e){return`
    <style>
      :host {
        --_focus-box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        --_media-range-padding: var(--media-range-padding, var(--media-control-padding, 10px));

        box-shadow: var(--_focus-visible-box-shadow, none);
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        height: calc(var(--media-control-height, 24px) + 2 * var(--_media-range-padding));
        display: inline-flex;
        align-items: center;
        
        vertical-align: middle;
        box-sizing: border-box;
        position: relative;
        width: 100px;
        transition: background .15s linear;
        cursor: var(--media-cursor, pointer);
        pointer-events: auto;
        touch-action: none; 
      }

      
      input[type=range]:focus {
        outline: 0;
      }
      input[type=range]:focus::-webkit-slider-runnable-track {
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgb(50 50 70 / .7));
      }

      #leftgap {
        padding-left: var(--media-range-padding-left, var(--_media-range-padding));
      }

      #rightgap {
        padding-right: var(--media-range-padding-right, var(--_media-range-padding));
      }

      #startpoint,
      #endpoint {
        position: absolute;
      }

      #endpoint {
        right: 0;
      }

      #container {
        
        width: var(--media-range-track-width, 100%);
        transform: translate(var(--media-range-track-translate-x, 0px), var(--media-range-track-translate-y, 0px));
        position: relative;
        height: 100%;
        display: flex;
        align-items: center;
        min-width: 40px;
      }

      #range {
        
        display: var(--media-time-range-hover-display, block);
        bottom: var(--media-time-range-hover-bottom, 0);
        height: var(--media-time-range-hover-height, max(100% , 25px));
        width: 100%;
        position: absolute;
        cursor: var(--media-cursor, pointer);

        -webkit-appearance: none; 
        -webkit-tap-highlight-color: transparent;
        background: transparent; 
        margin: 0;
        z-index: 1;
      }

      @media (hover: hover) {
        #range {
          bottom: var(--media-time-range-hover-bottom, 0);
          height: var(--media-time-range-hover-height, max(100%, 20px));
        }
      }

      
      
      #range::-webkit-slider-thumb {
        -webkit-appearance: none;
        background: transparent;
        width: .1px;
        height: .1px;
      }

      
      #range::-moz-range-thumb {
        background: transparent;
        border: transparent;
        width: .1px;
        height: .1px;
      }

      #appearance {
        height: var(--media-range-track-height, 4px);
        display: flex;
        flex-direction: column;
        justify-content: center;
        width: 100%;
        position: absolute;
        
        will-change: transform;
      }

      #track {
        background: var(--media-range-track-background, rgb(255 255 255 / .2));
        border-radius: var(--media-range-track-border-radius, 1px);
        border: var(--media-range-track-border, none);
        outline: var(--media-range-track-outline);
        outline-offset: var(--media-range-track-outline-offset);
        backdrop-filter: var(--media-range-track-backdrop-filter);
        -webkit-backdrop-filter: var(--media-range-track-backdrop-filter);
        box-shadow: var(--media-range-track-box-shadow, none);
        position: absolute;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      #progress,
      #pointer {
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #progress {
        background: var(--media-range-bar-color, var(--media-primary-color, rgb(238 238 238)));
        transition: var(--media-range-track-transition);
      }

      #pointer {
        background: var(--media-range-track-pointer-background);
        border-right: var(--media-range-track-pointer-border-right);
        transition: visibility .25s, opacity .25s;
        visibility: hidden;
        opacity: 0;
      }

      @media (hover: hover) {
        :host(:hover) #pointer {
          transition: visibility .5s, opacity .5s;
          visibility: visible;
          opacity: 1;
        }
      }

      #thumb,
      ::slotted([slot=thumb]) {
        width: var(--media-range-thumb-width, 10px);
        height: var(--media-range-thumb-height, 10px);
        transition: var(--media-range-thumb-transition);
        transform: var(--media-range-thumb-transform, none);
        opacity: var(--media-range-thumb-opacity, 1);
        translate: -50%;
        position: absolute;
        left: 0;
        cursor: var(--media-cursor, pointer);
      }

      #thumb {
        border-radius: var(--media-range-thumb-border-radius, 10px);
        background: var(--media-range-thumb-background, var(--media-primary-color, rgb(238 238 238)));
        box-shadow: var(--media-range-thumb-box-shadow, 1px 1px 1px transparent);
        border: var(--media-range-thumb-border, none);
      }

      :host([disabled]) #thumb {
        background-color: #777;
      }

      .segments #appearance {
        height: var(--media-range-segment-hover-height, 7px);
      }

      #track {
        clip-path: url(#segments-clipping);
      }

      #segments {
        --segments-gap: var(--media-range-segments-gap, 2px);
        position: absolute;
        width: 100%;
        height: 100%;
      }

      #segments-clipping {
        transform: translateX(calc(var(--segments-gap) / 2));
      }

      #segments-clipping:empty {
        display: none;
      }

      #segments-clipping rect {
        height: var(--media-range-track-height, 4px);
        y: calc((var(--media-range-segment-hover-height, 7px) - var(--media-range-track-height, 4px)) / 2);
        transition: var(--media-range-segment-transition, transform .1s ease-in-out);
        transform: var(--media-range-segment-transform, scaleY(1));
        transform-origin: center;
      }

      /* Visible label for accessibility - positioned off-screen but technically visible (Firefox requires visible labels) */
      #range-label {
        position: absolute;
        left: -10000px;
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        pointer-events: none;
      }
    </style>
    <div id="leftgap"></div>
    <div id="container">
      <div id="startpoint"></div>
      <div id="endpoint"></div>
      <div id="appearance">
        <div id="track" part="track">
          <div id="pointer"></div>
          <div id="progress" part="progress"></div>
        </div>
        <slot name="thumb">
          <div id="thumb" part="thumb"></div>
        </slot>
        <svg id="segments" aria-hidden="true"><clipPath id="segments-clipping"></clipPath></svg>
      </div>
        <input id="range" type="range" min="0" max="1" step="any" value="0">
        <label for="range" id="range-label"></label>

      ${this.getContainerTemplateHTML(e)}
    </div>
    <div id="rightgap"></div>
  `},Ha.getContainerTemplateHTML=function(e){return``},O.customElements.get(`media-chrome-range`)||O.customElements.define(`media-chrome-range`,Ha);var Ua=Ha,Wa=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Ga=(e,t,n)=>(Wa(e,t,`read from private field`),n?n.call(e):t.get(e)),Ka=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},qa=(e,t,n,r)=>(Wa(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Ja,Ya=class extends O.HTMLElement{constructor(){if(super(),Ka(this,Ja,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[y.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,n){var r,i,a,o;e===y.MEDIA_CONTROLLER&&(t&&((i=(r=Ga(this,Ja))?.unassociateElement)==null||i.call(r,this),qa(this,Ja,null)),n&&this.isConnected&&(qa(this,Ja,this.getRootNode()?.getElementById(n)),(o=(a=Ga(this,Ja))?.associateElement)==null||o.call(a,this)))}connectedCallback(){var e,t;let n=this.getAttribute(y.MEDIA_CONTROLLER);n&&(qa(this,Ja,this.getRootNode()?.getElementById(n)),(t=(e=Ga(this,Ja))?.associateElement)==null||t.call(e,this))}disconnectedCallback(){var e,t;(t=(e=Ga(this,Ja))?.unassociateElement)==null||t.call(e,this),qa(this,Ja,null)}};Ja=new WeakMap,Ya.shadowRootOptions={mode:`open`},Ya.getTemplateHTML=function(e){return`
    <style>
      :host {
        
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-control-bar-display, inline-flex));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --media-loading-indicator-icon-height: 44px;
      }

      ::slotted(media-time-range),
      ::slotted(media-volume-range) {
        min-height: 100%;
      }

      ::slotted(media-time-range),
      ::slotted(media-clip-selector) {
        flex-grow: 1;
      }

      ::slotted([role="menu"]) {
        position: absolute;
      }
    </style>

    <slot></slot>
  `},O.customElements.get(`media-control-bar`)||O.customElements.define(`media-control-bar`,Ya);var Xa=Ya,Za=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Qa=(e,t,n)=>(Za(e,t,`read from private field`),n?n.call(e):t.get(e)),$a=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},eo=(e,t,n,r)=>(Za(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),to,no=class extends O.HTMLElement{constructor(){if(super(),$a(this,to,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[y.MEDIA_CONTROLLER]}attributeChangedCallback(e,t,n){var r,i,a,o;e===y.MEDIA_CONTROLLER&&(t&&((i=(r=Qa(this,to))?.unassociateElement)==null||i.call(r,this),eo(this,to,null)),n&&this.isConnected&&(eo(this,to,this.getRootNode()?.getElementById(n)),(o=(a=Qa(this,to))?.associateElement)==null||o.call(a,this)))}connectedCallback(){var e,t;let{style:n}=A(this.shadowRoot,`:host`);n.setProperty(`display`,`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);let r=this.getAttribute(y.MEDIA_CONTROLLER);r&&(eo(this,to,this.getRootNode()?.getElementById(r)),(t=(e=Qa(this,to))?.associateElement)==null||t.call(e,this))}disconnectedCallback(){var e,t;(t=(e=Qa(this,to))?.unassociateElement)==null||t.call(e,this),eo(this,to,null)}};to=new WeakMap,no.shadowRootOptions={mode:`open`},no.getTemplateHTML=function(e,t={}){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-text-background, var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7))));
        padding: var(--media-control-padding, 10px);
        display: inline-flex;
        justify-content: center;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        text-align: center;
        pointer-events: auto;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }

      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }
    </style>

    ${this.getSlotTemplateHTML(e,t)}
  `},no.getSlotTemplateHTML=function(e,t){return`
    <slot></slot>
  `},O.customElements.get(`media-text-display`)||O.customElements.define(`media-text-display`,no);var ro=no,io=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},ao=(e,t,n)=>(io(e,t,`read from private field`),n?n.call(e):t.get(e)),oo=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},so=(e,t,n,r)=>(io(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),co,lo=class extends no{constructor(){super(),oo(this,co,void 0),so(this,co,this.shadowRoot.querySelector(`slot`)),ao(this,co).textContent=D(this.mediaDuration??0)}static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_DURATION]}attributeChangedCallback(e,t,n){e===b.MEDIA_DURATION&&(ao(this,co).textContent=D(+n)),super.attributeChangedCallback(e,t,n)}get mediaDuration(){return j(this,b.MEDIA_DURATION)}set mediaDuration(e){M(this,b.MEDIA_DURATION,e)}};co=new WeakMap,lo.getSlotTemplateHTML=function(e,t){return`
    <slot>${D(t.mediaDuration)}</slot>
  `},O.customElements.get(`media-duration-display`)||O.customElements.define(`media-duration-display`,lo);var uo=lo,fo={2:E(`Network Error`),3:E(`Decode Error`),4:E(`Source Not Supported`),5:E(`Encryption Error`)},po={2:E(`A network error caused the media download to fail.`),3:E(`A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.`),4:E(`An unsupported error occurred. The server or network failed, or your browser does not support this format.`),5:E(`The media is encrypted and there are no keys to decrypt it.`)},mo=e=>e.code===1?null:{title:fo[e.code]??`Error ${e.code}`,message:po[e.code]??e.message},ho=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},go=(e,t,n)=>(ho(e,t,`read from private field`),n?n.call(e):t.get(e)),_o=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},vo=(e,t,n,r)=>(ho(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),yo;function bo(e){return e.code&&mo(e)!==null}function xo(e){let{title:t,message:n}=mo(e)??{},r=Ge(e.code),i=``;return t&&(i+=`<slot name="error-${r}-title"><h3>${Ge(t)}</h3></slot>`),n&&(i+=`<slot name="error-${r}-message"><p>${Ge(n)}</p></slot>`),i}var So=[b.MEDIA_ERROR_CODE,b.MEDIA_ERROR_MESSAGE],Co=class extends Nn{constructor(){super(...arguments),_o(this,yo,null)}static get observedAttributes(){return[...super.observedAttributes,...So]}formatErrorMessage(e){return this.constructor.formatErrorMessage(e)}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),!So.includes(e))return;let r=this.mediaError??{code:this.mediaErrorCode,message:this.mediaErrorMessage};if(this.open=bo(r),this.open&&(this.shadowRoot.querySelector(`slot`).name=`error-${this.mediaErrorCode}`,this.shadowRoot.querySelector(`#content`).innerHTML=this.formatErrorMessage(r),!this.hasAttribute(`aria-label`))){let{title:e}=mo(r);e&&this.setAttribute(`aria-label`,e)}}get mediaError(){return go(this,yo)}set mediaError(e){vo(this,yo,e)}get mediaErrorCode(){return j(this,`mediaerrorcode`)}set mediaErrorCode(e){M(this,`mediaerrorcode`,e)}get mediaErrorMessage(){return F(this,`mediaerrormessage`)}set mediaErrorMessage(e){I(this,`mediaerrormessage`,e)}};yo=new WeakMap,Co.getSlotTemplateHTML=function(e){let t=+e.mediaerrorcode;return`
    <style>
      :host {
        background: rgb(20 20 30 / .8);
      }

      #content {
        display: block;
        padding: 1.2em 1.5em;
      }

      h3,
      p {
        margin-block: 0 .3em;
      }
    </style>
    <slot name="error-${t}" id="content">
      ${xo({code:t,message:e.mediaerrormessage})}
    </slot>
  `},Co.formatErrorMessage=xo,O.customElements.get(`media-error-dialog`)||O.customElements.define(`media-error-dialog`,Co);var wo=Co,To=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Eo=(e,t,n)=>(To(e,t,`read from private field`),n?n.call(e):t.get(e)),Do=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Oo=(e,t,n,r)=>(To(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),ko,Ao=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,jo=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`,Mo=e=>{let t=e.mediaIsFullscreen?E(`exit fullscreen mode`):E(`enter fullscreen mode`);e.setAttribute(`aria-label`,t)},No=class extends K{constructor(){super(...arguments),Do(this,ko,null)}static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_IS_FULLSCREEN,b.MEDIA_FULLSCREEN_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),Mo(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===b.MEDIA_IS_FULLSCREEN&&Mo(this)}get mediaFullscreenUnavailable(){return F(this,b.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(e){I(this,b.MEDIA_FULLSCREEN_UNAVAILABLE,e)}get mediaIsFullscreen(){return N(this,b.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(e){P(this,b.MEDIA_IS_FULLSCREEN,e)}handleClick(e){Oo(this,ko,e);let t=Eo(this,ko)instanceof PointerEvent,n=this.mediaIsFullscreen?new O.CustomEvent(v.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0}):new O.CustomEvent(v.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0,detail:t});this.dispatchEvent(n)}};ko=new WeakMap,No.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${b.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${b.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${b.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
      :host(:not([${b.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Ao}</slot>
      <slot name="exit">${jo}</slot>
    </slot>
  `},No.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${E(`Enter fullscreen mode`)}</slot>
    <slot name="tooltip-exit">${E(`Exit fullscreen mode`)}</slot>
  `},O.customElements.get(`media-fullscreen-button`)||O.customElements.define(`media-fullscreen-button`,No);var Po=No,{MEDIA_TIME_IS_LIVE:Fo,MEDIA_PAUSED:Io}=b,{MEDIA_SEEK_TO_LIVE_REQUEST:Lo,MEDIA_PLAY_REQUEST:Ro}=v,zo=`<svg viewBox="0 0 6 12" aria-hidden="true"><circle cx="3" cy="6" r="2"></circle></svg>`,Bo=e=>{let t=e.mediaPaused||!e.mediaTimeIsLive,n=E(t?`seek to live`:`playing live`);e.setAttribute(`aria-label`,n);let r=e.shadowRoot?.querySelector(`slot[name="text"]`);r&&(r.textContent=E(`live`)),t?e.removeAttribute(`aria-disabled`):e.setAttribute(`aria-disabled`,`true`)},Vo=class extends K{static get observedAttributes(){return[...super.observedAttributes,Fo,Io]}connectedCallback(){super.connectedCallback(),Bo(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),Bo(this)}get mediaPaused(){return N(this,b.MEDIA_PAUSED)}set mediaPaused(e){P(this,b.MEDIA_PAUSED,e)}get mediaTimeIsLive(){return N(this,b.MEDIA_TIME_IS_LIVE)}set mediaTimeIsLive(e){P(this,b.MEDIA_TIME_IS_LIVE,e)}handleClick(){(this.mediaPaused||!this.mediaTimeIsLive)&&(this.dispatchEvent(new O.CustomEvent(Lo,{composed:!0,bubbles:!0})),this.hasAttribute(Io)&&this.dispatchEvent(new O.CustomEvent(Ro,{composed:!0,bubbles:!0})))}};Vo.getSlotTemplateHTML=function(e){return`
    <style>
      :host { --media-tooltip-display: none; }
      
      slot[name=indicator] > *,
      :host ::slotted([slot=indicator]) {
        
        min-width: auto;
        fill: var(--media-live-button-icon-color, rgb(140, 140, 140));
        color: var(--media-live-button-icon-color, rgb(140, 140, 140));
      }

      :host([${Fo}]:not([${Io}])) slot[name=indicator] > *,
      :host([${Fo}]:not([${Io}])) ::slotted([slot=indicator]) {
        fill: var(--media-live-button-indicator-color, rgb(255, 0, 0));
        color: var(--media-live-button-indicator-color, rgb(255, 0, 0));
      }

      :host([${Fo}]:not([${Io}])) {
        cursor: var(--media-cursor, not-allowed);
      }

      slot[name=text]{
        text-transform: uppercase;
      }

    </style>

    <slot name="indicator">${zo}</slot>
    
    <slot name="spacer">&nbsp;</slot><slot name="text">${E(`live`)}</slot>
  `},O.customElements.get(`media-live-button`)||O.customElements.define(`media-live-button`,Vo);var Ho=Vo,Uo=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Wo=(e,t,n)=>(Uo(e,t,`read from private field`),n?n.call(e):t.get(e)),Go=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Ko=(e,t,n,r)=>(Uo(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),qo,Jo,Yo={LOADING_DELAY:`loadingdelay`,NO_AUTOHIDE:`noautohide`},Xo=500,Zo=`
<svg aria-hidden="true" viewBox="0 0 100 100">
  <path d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50">
    <animateTransform
       attributeName="transform"
       attributeType="XML"
       type="rotate"
       dur="1s"
       from="0 50 50"
       to="360 50 50"
       repeatCount="indefinite" />
  </path>
</svg>
`,Qo=class extends O.HTMLElement{constructor(){if(super(),Go(this,qo,void 0),Go(this,Jo,Xo),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[y.MEDIA_CONTROLLER,b.MEDIA_PAUSED,b.MEDIA_LOADING,Yo.LOADING_DELAY]}attributeChangedCallback(e,t,n){var r,i,a,o;e===Yo.LOADING_DELAY&&t!==n?this.loadingDelay=Number(n):e===y.MEDIA_CONTROLLER&&(t&&((i=(r=Wo(this,qo))?.unassociateElement)==null||i.call(r,this),Ko(this,qo,null)),n&&this.isConnected&&(Ko(this,qo,this.getRootNode()?.getElementById(n)),(o=(a=Wo(this,qo))?.associateElement)==null||o.call(a,this)))}connectedCallback(){var e,t;let n=this.getAttribute(y.MEDIA_CONTROLLER);n&&(Ko(this,qo,this.getRootNode()?.getElementById(n)),(t=(e=Wo(this,qo))?.associateElement)==null||t.call(e,this))}disconnectedCallback(){var e,t;(t=(e=Wo(this,qo))?.unassociateElement)==null||t.call(e,this),Ko(this,qo,null)}get loadingDelay(){return Wo(this,Jo)}set loadingDelay(e){Ko(this,Jo,e);let{style:t}=A(this.shadowRoot,`:host`);t.setProperty(`--_loading-indicator-delay`,`var(--media-loading-indicator-transition-delay, ${e}ms)`)}get mediaPaused(){return N(this,b.MEDIA_PAUSED)}set mediaPaused(e){P(this,b.MEDIA_PAUSED,e)}get mediaLoading(){return N(this,b.MEDIA_LOADING)}set mediaLoading(e){P(this,b.MEDIA_LOADING,e)}get mediaController(){return F(this,y.MEDIA_CONTROLLER)}set mediaController(e){I(this,y.MEDIA_CONTROLLER,e)}get noAutohide(){return N(this,Yo.NO_AUTOHIDE)}set noAutohide(e){P(this,Yo.NO_AUTOHIDE,e)}};qo=new WeakMap,Jo=new WeakMap,Qo.shadowRootOptions={mode:`open`},Qo.getTemplateHTML=function(e){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-loading-indicator-display, inline-block));
        vertical-align: middle;
        box-sizing: border-box;
        --_loading-indicator-delay: var(--media-loading-indicator-transition-delay, ${Xo}ms);
      }

      #status {
        color: rgba(0,0,0,0);
        width: 0px;
        height: 0px;
      }

      :host slot[name=icon] > *,
      :host ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 0);
        transition: opacity 0.15s;
      }

      :host([${b.MEDIA_LOADING}]:not([${b.MEDIA_PAUSED}])) slot[name=icon] > *,
      :host([${b.MEDIA_LOADING}]:not([${b.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 1);
        transition: opacity 0.15s var(--_loading-indicator-delay);
      }

      :host #status {
        visibility: var(--media-loading-indicator-opacity, hidden);
        transition: visibility 0.15s;
      }

      :host([${b.MEDIA_LOADING}]:not([${b.MEDIA_PAUSED}])) #status {
        visibility: var(--media-loading-indicator-opacity, visible);
        transition: visibility 0.15s var(--_loading-indicator-delay);
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-loading-indicator-icon-width);
        height: var(--media-loading-indicator-icon-height, 100px);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
      }
    </style>

    <slot name="icon">${Zo}</slot>
    <div id="status" role="status" aria-live="polite">${E(`media loading`)}</div>
  `},O.customElements.get(`media-loading-indicator`)||O.customElements.define(`media-loading-indicator`,Qo);var $o=Qo,es=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,ts=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,ns=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`,rs=e=>{let t=e.mediaVolumeLevel===`off`?E(`unmute`):E(`mute`);e.setAttribute(`aria-label`,t)},is=class extends K{static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_VOLUME_LEVEL]}connectedCallback(){super.connectedCallback(),rs(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===b.MEDIA_VOLUME_LEVEL&&rs(this)}get mediaVolumeLevel(){return F(this,b.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(e){I(this,b.MEDIA_VOLUME_LEVEL,e)}handleClick(){let e=this.mediaVolumeLevel===`off`?v.MEDIA_UNMUTE_REQUEST:v.MEDIA_MUTE_REQUEST;this.dispatchEvent(new O.CustomEvent(e,{composed:!0,bubbles:!0}))}};is.getSlotTemplateHTML=function(e){return`
    <style>
      :host(:not([${b.MEDIA_VOLUME_LEVEL}])) slot[name=icon] slot:not([name=high]),
      :host([${b.MEDIA_VOLUME_LEVEL}=high]) slot[name=icon] slot:not([name=high]) {
        display: none !important;
      }

      :host([${b.MEDIA_VOLUME_LEVEL}=off]) slot[name=icon] slot:not([name=off]) {
        display: none !important;
      }

      :host([${b.MEDIA_VOLUME_LEVEL}=low]) slot[name=icon] slot:not([name=low]) {
        display: none !important;
      }

      :host([${b.MEDIA_VOLUME_LEVEL}=medium]) slot[name=icon] slot:not([name=medium]) {
        display: none !important;
      }

      :host(:not([${b.MEDIA_VOLUME_LEVEL}=off])) slot[name=tooltip-unmute],
      :host([${b.MEDIA_VOLUME_LEVEL}=off]) slot[name=tooltip-mute] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="off">${es}</slot>
      <slot name="low">${ts}</slot>
      <slot name="medium">${ts}</slot>
      <slot name="high">${ns}</slot>
    </slot>
  `},is.getTooltipContentHTML=function(){return`
    <slot name="tooltip-mute">${E(`Mute`)}</slot>
    <slot name="tooltip-unmute">${E(`Unmute`)}</slot>
  `},O.customElements.get(`media-mute-button`)||O.customElements.define(`media-mute-button`,is);var as=is,os=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`,ss=e=>{let t=e.mediaIsPip?E(`exit picture in picture mode`):E(`enter picture in picture mode`);e.setAttribute(`aria-label`,t)},cs=class extends K{static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_IS_PIP,b.MEDIA_PIP_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),ss(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===b.MEDIA_IS_PIP&&ss(this)}get mediaPipUnavailable(){return F(this,b.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(e){I(this,b.MEDIA_PIP_UNAVAILABLE,e)}get mediaIsPip(){return N(this,b.MEDIA_IS_PIP)}set mediaIsPip(e){P(this,b.MEDIA_IS_PIP,e)}handleClick(){let e=this.mediaIsPip?v.MEDIA_EXIT_PIP_REQUEST:v.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new O.CustomEvent(e,{composed:!0,bubbles:!0}))}};cs.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${b.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      :host(:not([${b.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${b.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
      :host(:not([${b.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${os}</slot>
      <slot name="exit">${os}</slot>
    </slot>
  `},cs.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${E(`Enter picture in picture mode`)}</slot>
    <slot name="tooltip-exit">${E(`Exit picture in picture mode`)}</slot>
  `},O.customElements.get(`media-pip-button`)||O.customElements.define(`media-pip-button`,cs);var ls=cs,us=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},ds=(e,t,n)=>(us(e,t,`read from private field`),n?n.call(e):t.get(e)),fs=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},ps,ms={RATES:`rates`},hs=[1,1.2,1.5,1.7,2];function gs(e){return Math.round(e*100)/100}var _s=class extends K{constructor(){super(),fs(this,ps,new nr(this,ms.RATES,{defaultValue:hs})),this.container=this.shadowRoot.querySelector(`slot[name="icon"]`),this.container.innerHTML=`${gs(this.mediaPlaybackRate??1)}x`}static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_PLAYBACK_RATE,ms.RATES]}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),e===ms.RATES&&(ds(this,ps).value=n),e===b.MEDIA_PLAYBACK_RATE){let e=n?+n:NaN,t=gs(Number.isNaN(e)?1:e);this.container.innerHTML=`${t}x`,this.setAttribute(`aria-label`,E(`Playback rate {playbackRate}`,{playbackRate:t}))}}get rates(){return ds(this,ps)}set rates(e){e?Array.isArray(e)?ds(this,ps).value=e.join(` `):typeof e==`string`&&(ds(this,ps).value=e):ds(this,ps).value=``}get mediaPlaybackRate(){return j(this,b.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){M(this,b.MEDIA_PLAYBACK_RATE,e)}handleClick(){let e=Array.from(ds(this,ps).values(),e=>+e).sort((e,t)=>e-t),t=e.find(e=>e>this.mediaPlaybackRate)??e[0]??1,n=new O.CustomEvent(v.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:t});this.dispatchEvent(n)}};ps=new WeakMap,_s.getSlotTemplateHTML=function(e){return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }
    </style>
    <slot name="icon">${e.mediaplaybackrate?gs(+e.mediaplaybackrate):1}x</slot>
  `},_s.getTooltipContentHTML=function(){return E(`Playback rate`)},O.customElements.get(`media-playback-rate-button`)||O.customElements.define(`media-playback-rate-button`,_s);var vs=_s,ys=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,bs=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`,xs=e=>{let t=e.mediaPaused?E(`play`):E(`pause`);e.setAttribute(`aria-label`,t)},Ss=class extends K{static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_PAUSED,b.MEDIA_ENDED]}connectedCallback(){super.connectedCallback(),xs(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),(e===b.MEDIA_PAUSED||e===b.MEDIA_LANG)&&xs(this)}get mediaPaused(){return N(this,b.MEDIA_PAUSED)}set mediaPaused(e){P(this,b.MEDIA_PAUSED,e)}handleClick(){let e=this.mediaPaused?v.MEDIA_PLAY_REQUEST:v.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new O.CustomEvent(e,{composed:!0,bubbles:!0}))}};Ss.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${b.MEDIA_PAUSED}]) slot[name=pause],
      :host(:not([${b.MEDIA_PAUSED}])) slot[name=play] {
        display: none !important;
      }

      :host([${b.MEDIA_PAUSED}]) slot[name=tooltip-pause],
      :host(:not([${b.MEDIA_PAUSED}])) slot[name=tooltip-play] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="play">${ys}</slot>
      <slot name="pause">${bs}</slot>
    </slot>
  `},Ss.getTooltipContentHTML=function(){return`
    <slot name="tooltip-play">${E(`Play`)}</slot>
    <slot name="tooltip-pause">${E(`Pause`)}</slot>
  `},O.customElements.get(`media-play-button`)||O.customElements.define(`media-play-button`,Ss);var Cs=Ss,ws={PLACEHOLDER_SRC:`placeholdersrc`,SRC:`src`},Ts=e=>{e.style.removeProperty(`background-image`)},Es=(e,t)=>{e.style[`background-image`]=`url('${t}')`},Ds=class extends O.HTMLElement{static get observedAttributes(){return[ws.PLACEHOLDER_SRC,ws.SRC]}constructor(){if(super(),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}this.image=this.shadowRoot.querySelector(`#image`)}attributeChangedCallback(e,t,n){e===ws.SRC&&(n==null?this.image.removeAttribute(ws.SRC):this.image.setAttribute(ws.SRC,n)),e===ws.PLACEHOLDER_SRC&&(n==null?Ts(this.image):Es(this.image,n))}get placeholderSrc(){return F(this,ws.PLACEHOLDER_SRC)}set placeholderSrc(e){I(this,ws.SRC,e)}get src(){return F(this,ws.SRC)}set src(e){I(this,ws.SRC,e)}};Ds.shadowRootOptions={mode:`open`},Ds.getTemplateHTML=function(e){return`
    <style>
      :host {
        pointer-events: none;
        display: var(--media-poster-image-display, inline-block);
        box-sizing: border-box;
      }

      img {
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
        min-height: 100%;
        background-repeat: no-repeat;
        background-position: var(--media-poster-image-background-position, var(--media-object-position, center));
        background-size: var(--media-poster-image-background-size, var(--media-object-fit, contain));
        object-fit: var(--media-object-fit, contain);
        object-position: var(--media-object-position, center);
      }
    </style>

    <img part="poster img" aria-hidden="true" id="image"/>
  `},O.customElements.get(`media-poster-image`)||O.customElements.define(`media-poster-image`,Ds);var Os=Ds,ks=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},As=(e,t,n)=>(ks(e,t,`read from private field`),n?n.call(e):t.get(e)),js=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Ms=(e,t,n,r)=>(ks(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Ns,Ps=class extends no{constructor(){super(),js(this,Ns,void 0),Ms(this,Ns,this.shadowRoot.querySelector(`slot`))}static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_PREVIEW_CHAPTER,b.MEDIA_LANG]}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),(e===b.MEDIA_PREVIEW_CHAPTER||e===b.MEDIA_LANG)&&n!==t&&n!=null){if(As(this,Ns).textContent=n,n!==``){let e=E(`chapter: {chapterName}`,{chapterName:n});this.setAttribute(`aria-valuetext`,e)}else this.removeAttribute(`aria-valuetext`)}}get mediaPreviewChapter(){return F(this,b.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(e){I(this,b.MEDIA_PREVIEW_CHAPTER,e)}};Ns=new WeakMap,O.customElements.get(`media-preview-chapter-display`)||O.customElements.define(`media-preview-chapter-display`,Ps);var Fs=Ps,Is=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Ls=(e,t,n)=>(Is(e,t,`read from private field`),n?n.call(e):t.get(e)),Rs=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},zs=(e,t,n,r)=>(Is(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Bs,Vs=class extends O.HTMLElement{constructor(){if(super(),Rs(this,Bs,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=pt(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[y.MEDIA_CONTROLLER,b.MEDIA_PREVIEW_IMAGE,b.MEDIA_PREVIEW_COORDS]}connectedCallback(){var e,t;let n=this.getAttribute(y.MEDIA_CONTROLLER);n&&(zs(this,Bs,this.getRootNode()?.getElementById(n)),(t=(e=Ls(this,Bs))?.associateElement)==null||t.call(e,this))}disconnectedCallback(){var e,t;(t=(e=Ls(this,Bs))?.unassociateElement)==null||t.call(e,this),zs(this,Bs,null)}attributeChangedCallback(e,t,n){var r,i,a,o;[b.MEDIA_PREVIEW_IMAGE,b.MEDIA_PREVIEW_COORDS].includes(e)&&this.update(),e===y.MEDIA_CONTROLLER&&(t&&((i=(r=Ls(this,Bs))?.unassociateElement)==null||i.call(r,this),zs(this,Bs,null)),n&&this.isConnected&&(zs(this,Bs,this.getRootNode()?.getElementById(n)),(o=(a=Ls(this,Bs))?.associateElement)==null||o.call(a,this)))}get mediaPreviewImage(){return F(this,b.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){I(this,b.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewCoords(){let e=this.getAttribute(b.MEDIA_PREVIEW_COORDS);if(e)return e.split(/\s+/).map(e=>+e)}set mediaPreviewCoords(e){e?this.setAttribute(b.MEDIA_PREVIEW_COORDS,e.join(` `)):this.removeAttribute(b.MEDIA_PREVIEW_COORDS)}update(){let e=this.mediaPreviewCoords,t=this.mediaPreviewImage;if(!(e&&t))return;let[n,r,i,a]=e,o=t.split(`#`)[0],s=getComputedStyle(this),{maxWidth:c,maxHeight:l,minWidth:u,minHeight:d}=s,f=s.getPropertyValue(`--media-preview-thumbnail-object-fit`).trim()||`contain`,p,m;if(f===`fill`){let e=parseInt(c)/i,t=parseInt(l)/a,n=parseInt(u)/i,r=parseInt(d)/a;p=e<1?e:Math.max(e,n),m=t<1?t:Math.max(t,r)}else{let e=Math.min(parseInt(c)/i,parseInt(l)/a),t=Math.max(parseInt(u)/i,parseInt(d)/a),n=e<1?e:t>1?t:1;p=n,m=n}let{style:h}=A(this.shadowRoot,`:host`),ee=A(this.shadowRoot,`img`).style,te=this.shadowRoot.querySelector(`img`),ne=Math.min(p,m)<1?`min`:`max`;h.setProperty(`${ne}-width`,`initial`,`important`),h.setProperty(`${ne}-height`,`initial`,`important`),h.width=`${i*p}px`,h.height=`${a*m}px`;let re=()=>{ee.width=`${this.imgWidth*p}px`,ee.height=`${this.imgHeight*m}px`,ee.display=`block`};te.src!==o&&(te.onload=()=>{this.imgWidth=te.naturalWidth,this.imgHeight=te.naturalHeight,re(),te.onload=null},te.src=o,re()),re(),ee.transform=`translate(-${n*p}px, -${r*m}px)`}};Bs=new WeakMap,Vs.shadowRootOptions={mode:`open`},Vs.getTemplateHTML=function(e){return`
    <style>
      :host {
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-preview-thumbnail-display, inline-block));
        overflow: hidden;
      }

      img {
        display: none;
        position: relative;
      }
    </style>
    <img crossorigin loading="eager" decoding="async">
  `},O.customElements.get(`media-preview-thumbnail`)||O.customElements.define(`media-preview-thumbnail`,Vs);var Hs=Vs,Us=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Ws=(e,t,n)=>(Us(e,t,`read from private field`),n?n.call(e):t.get(e)),Gs=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Ks=(e,t,n,r)=>(Us(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),qs,Js=class extends no{constructor(){super(),Gs(this,qs,void 0),Ks(this,qs,this.shadowRoot.querySelector(`slot`)),Ws(this,qs).textContent=D(0)}static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_PREVIEW_TIME]}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===b.MEDIA_PREVIEW_TIME&&n!=null&&(Ws(this,qs).textContent=D(parseFloat(n)))}get mediaPreviewTime(){return j(this,b.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){M(this,b.MEDIA_PREVIEW_TIME,e)}};qs=new WeakMap,O.customElements.get(`media-preview-time-display`)||O.customElements.define(`media-preview-time-display`,Js);var Ys=Js,Xs={SEEK_OFFSET:`seekoffset`},Zs=30,Qs=e=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(2.18 19.87)">${e}</text>
    <path d="M10 6V3L4.37 7 10 10.94V8a5.54 5.54 0 0 1 1.9 10.48v2.12A7.5 7.5 0 0 0 10 6Z"/>
  </svg>`,$s=(e,t)=>{e.setAttribute(`aria-label`,E(`seek back {seekOffset} seconds`,{seekOffset:t}))},ec=0,tc=class extends K{static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_CURRENT_TIME,Xs.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=j(this,Xs.SEEK_OFFSET,Zs)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),$s(this,this.seekOffset),e===Xs.SEEK_OFFSET&&(this.seekOffset=j(this,Xs.SEEK_OFFSET,Zs))}get seekOffset(){return j(this,Xs.SEEK_OFFSET,Zs)}set seekOffset(e){M(this,Xs.SEEK_OFFSET,e),this.setAttribute(`aria-label`,E(`seek back {seekOffset} seconds`,{seekOffset:this.seekOffset})),gt(vt(this,`icon`),this.seekOffset)}get mediaCurrentTime(){return j(this,b.MEDIA_CURRENT_TIME,ec)}set mediaCurrentTime(e){M(this,b.MEDIA_CURRENT_TIME,e)}handleClick(){let e=Math.max(this.mediaCurrentTime-this.seekOffset,0),t=new O.CustomEvent(v.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}};tc.getSlotTemplateHTML=function(e,t){return`
    <slot name="icon">${Qs(t.seekOffset)}</slot>
  `},tc.getTooltipContentHTML=function(){return E(`Seek backward`)},O.customElements.get(`media-seek-backward-button`)||O.customElements.define(`media-seek-backward-button`,tc);var nc=tc,rc={SEEK_OFFSET:`seekoffset`},ic=30,ac=e=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(8.9 19.87)">${e}</text>
    <path d="M10 6V3l5.61 4L10 10.94V8a5.54 5.54 0 0 0-1.9 10.48v2.12A7.5 7.5 0 0 1 10 6Z"/>
  </svg>`,oc=(e,t)=>{e.setAttribute(`aria-label`,E(`seek forward {seekOffset} seconds`,{seekOffset:t}))},sc=0,cc=class extends K{static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_CURRENT_TIME,rc.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=j(this,rc.SEEK_OFFSET,ic)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),oc(this,this.seekOffset),e===rc.SEEK_OFFSET&&(this.seekOffset=j(this,rc.SEEK_OFFSET,ic))}get seekOffset(){return j(this,rc.SEEK_OFFSET,ic)}set seekOffset(e){M(this,rc.SEEK_OFFSET,e),this.setAttribute(`aria-label`,E(`seek forward {seekOffset} seconds`,{seekOffset:this.seekOffset})),gt(vt(this,`icon`),this.seekOffset)}get mediaCurrentTime(){return j(this,b.MEDIA_CURRENT_TIME,sc)}set mediaCurrentTime(e){M(this,b.MEDIA_CURRENT_TIME,e)}handleClick(){let e=this.mediaCurrentTime+this.seekOffset,t=new O.CustomEvent(v.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}};cc.getSlotTemplateHTML=function(e,t){return`
    <slot name="icon">${ac(t.seekOffset)}</slot>
  `},cc.getTooltipContentHTML=function(){return E(`Seek forward`)},O.customElements.get(`media-seek-forward-button`)||O.customElements.define(`media-seek-forward-button`,cc);var lc=cc,uc=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},dc=(e,t,n)=>(uc(e,t,`read from private field`),n?n.call(e):t.get(e)),fc=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},pc=(e,t,n,r)=>(uc(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),mc=(e,t,n)=>(uc(e,t,`access private method`),n),hc,gc,_c,vc,yc,bc,xc,Sc,Cc,wc,Tc,Ec={REMAINING:`remaining`,SHOW_DURATION:`showduration`,NO_TOGGLE:`notoggle`},Dc=[...Object.values(Ec),b.MEDIA_CURRENT_TIME,b.MEDIA_DURATION,b.MEDIA_SEEKABLE],Oc=[`Enter`,` `],kc=`&nbsp;/&nbsp;`,Ac=(e,{timesSep:t=kc}={})=>{let n=e.mediaCurrentTime??0,[,r]=e.mediaSeekable??[],i=0;Number.isFinite(e.mediaDuration)?i=e.mediaDuration:Number.isFinite(r)&&(i=r);let a=e.remaining?D(0-(i-n)):D(n);return e.showDuration?`${a}${t}${D(i)}`:a},jc=e=>{let t=e.mediaCurrentTime,[,n]=e.mediaSeekable??[],r=null;if(Number.isFinite(e.mediaDuration)?r=e.mediaDuration:Number.isFinite(n)&&(r=n),t==null||r===null){e.setAttribute(`aria-description`,E(`video not loaded, unknown time.`));return}let i=e.remaining?$e(0-(r-t)):$e(t);if(!e.showDuration){e.setAttribute(`aria-description`,i);return}let a=E(`{currentTime} of {totalTime}`,{currentTime:i,totalTime:$e(r)});e.setAttribute(`aria-description`,a)},Mc=e=>{e.setAttribute(`aria-label`,E(`playback time`))},Nc=class extends no{constructor(){super(),fc(this,vc),fc(this,bc),fc(this,Sc),fc(this,wc),fc(this,hc,void 0),fc(this,gc,null),fc(this,_c,e=>{let{metaKey:t,altKey:n,key:r}=e;t||n||!Oc.includes(r)?this.removeEventListener(`keyup`,dc(this,gc)):this.addEventListener(`keyup`,dc(this,gc))}),pc(this,hc,this.shadowRoot.querySelector(`slot`)),dc(this,hc).innerHTML=`${Ac(this)}`}static get observedAttributes(){return[...super.observedAttributes,...Dc,`disabled`]}connectedCallback(){let{style:e}=A(this.shadowRoot,`:host(:hover:not([notoggle]))`);e.setProperty(`cursor`,`var(--media-cursor, pointer)`),e.setProperty(`background`,`var(--media-control-hover-background, rgba(50 50 70 / .7))`),this.setAttribute(`aria-label`,E(`playback time`)),mc(this,Sc,Cc).call(this),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute(`remaining`)?this.removeAttribute(`remaining`):this.setAttribute(`remaining`,``))}disconnectedCallback(){this.disable(),mc(this,bc,xc).call(this),super.disconnectedCallback()}attributeChangedCallback(e,t,n){Mc(this),Dc.includes(e)?this.update():e===`disabled`&&n!==t?n==null?mc(this,Sc,Cc).call(this):mc(this,wc,Tc).call(this):e===Ec.NO_TOGGLE&&n!==t&&(this.noToggle?mc(this,wc,Tc).call(this):mc(this,Sc,Cc).call(this)),super.attributeChangedCallback(e,t,n)}enable(){this.noToggle||(this.tabIndex=0)}disable(){this.tabIndex=-1}get remaining(){return N(this,Ec.REMAINING)}set remaining(e){P(this,Ec.REMAINING,e)}get showDuration(){return N(this,Ec.SHOW_DURATION)}set showDuration(e){P(this,Ec.SHOW_DURATION,e)}get noToggle(){return N(this,Ec.NO_TOGGLE)}set noToggle(e){P(this,Ec.NO_TOGGLE,e)}get mediaDuration(){return j(this,b.MEDIA_DURATION)}set mediaDuration(e){M(this,b.MEDIA_DURATION,e)}get mediaCurrentTime(){return j(this,b.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){M(this,b.MEDIA_CURRENT_TIME,e)}get mediaSeekable(){let e=this.getAttribute(b.MEDIA_SEEKABLE);if(e)return e.split(`:`).map(e=>+e)}set mediaSeekable(e){e==null?this.removeAttribute(b.MEDIA_SEEKABLE):this.setAttribute(b.MEDIA_SEEKABLE,e.join(`:`))}update(){let e=Ac(this);jc(this),e!==dc(this,hc).innerHTML&&(dc(this,hc).innerHTML=e)}};hc=new WeakMap,gc=new WeakMap,_c=new WeakMap,vc=new WeakSet,yc=function(){dc(this,gc)||(pc(this,gc,e=>{let{key:t}=e;Oc.includes(t)?this.toggleTimeDisplay():this.removeEventListener(`keyup`,dc(this,gc))}),this.addEventListener(`keydown`,dc(this,_c)),this.addEventListener(`click`,this.toggleTimeDisplay))},bc=new WeakSet,xc=function(){dc(this,gc)&&(this.removeEventListener(`keyup`,dc(this,gc)),this.removeEventListener(`keydown`,dc(this,_c)),this.removeEventListener(`click`,this.toggleTimeDisplay),pc(this,gc,null))},Sc=new WeakSet,Cc=function(){!this.noToggle&&!this.hasAttribute(`disabled`)&&(this.setAttribute(`role`,`button`),this.enable(),mc(this,vc,yc).call(this))},wc=new WeakSet,Tc=function(){this.removeAttribute(`role`),this.disable(),mc(this,bc,xc).call(this)},Nc.getSlotTemplateHTML=function(e,t){return`
    <slot>${Ac(t)}</slot>
  `},O.customElements.get(`media-time-display`)||O.customElements.define(`media-time-display`,Nc);var Pc=Nc,Fc=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Y=(e,t,n)=>(Fc(e,t,`read from private field`),n?n.call(e):t.get(e)),Ic=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Lc=(e,t,n,r)=>(Fc(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Rc=(e,t,n,r)=>({set _(r){Lc(e,t,r,n)},get _(){return Y(e,t,r)}}),zc,Bc,Vc,Hc,Uc,Wc,Gc,Kc,qc,Jc,Yc=class{constructor(e,t,n){Ic(this,zc,void 0),Ic(this,Bc,void 0),Ic(this,Vc,void 0),Ic(this,Hc,void 0),Ic(this,Uc,void 0),Ic(this,Wc,void 0),Ic(this,Gc,void 0),Ic(this,Kc,void 0),Ic(this,qc,0),Ic(this,Jc,(e=performance.now())=>{Lc(this,qc,requestAnimationFrame(Y(this,Jc))),Lc(this,Hc,performance.now()-Y(this,Vc));let t=1e3/this.fps;if(Y(this,Hc)>t){Lc(this,Vc,e-Y(this,Hc)%t);let n=1e3/((e-Y(this,Bc))/++Rc(this,Uc)._),r=(e-Y(this,Wc))/1e3/this.duration,i=Y(this,Gc)+r*this.playbackRate;i-Y(this,zc).valueAsNumber>0?Lc(this,Kc,this.playbackRate/this.duration/n):(Lc(this,Kc,.995*Y(this,Kc)),i=Y(this,zc).valueAsNumber+Y(this,Kc)),this.callback(i)}}),Lc(this,zc,e),this.callback=t,this.fps=n}start(){Y(this,qc)===0&&(Lc(this,Vc,performance.now()),Lc(this,Bc,Y(this,Vc)),Lc(this,Uc,0),Y(this,Jc).call(this))}stop(){Y(this,qc)!==0&&(cancelAnimationFrame(Y(this,qc)),Lc(this,qc,0))}update({start:e,duration:t,playbackRate:n}){let r=e-Y(this,zc).valueAsNumber,i=Math.abs(t-this.duration);(r>0||r<-.5/t||i>=.5)&&this.callback(e),Lc(this,Gc,e),Lc(this,Wc,performance.now()),this.duration=t,this.playbackRate=n}};zc=new WeakMap,Bc=new WeakMap,Vc=new WeakMap,Hc=new WeakMap,Uc=new WeakMap,Wc=new WeakMap,Gc=new WeakMap,Kc=new WeakMap,qc=new WeakMap,Jc=new WeakMap;var Xc=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},X=(e,t,n)=>(Xc(e,t,`read from private field`),n?n.call(e):t.get(e)),Z=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Zc=(e,t,n,r)=>(Xc(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Qc=(e,t,n)=>(Xc(e,t,`access private method`),n),$c,el,tl,nl,rl,il,al,ol,sl,cl,ll,ul,dl,fl,pl,ml,hl,gl,_l,vl,yl,bl,xl,Sl,Cl,wl,Tl=e=>{let t=e.range,n=$e(+Dl(e)),r=$e(+e.mediaSeekableEnd),i=n&&r?E(`{currentTime} of {totalTime}`,{currentTime:n,totalTime:r}):E(`video not loaded, unknown time.`);t.setAttribute(`aria-valuetext`,i)},El=(e,t=e.mediaCurrentTime)=>{let n=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,r=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;if(Number.isNaN(r))return 0;let i=(t-n)/(r-n);return Math.max(0,Math.min(i,1))},Dl=(e,t=e.range.valueAsNumber)=>{let n=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,r=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;return Number.isNaN(r)?0:t*(r-n)+n},Ol=class extends Ha{constructor(){super(),Z(this,ul),Z(this,pl),Z(this,hl),Z(this,_l),Z(this,yl),Z(this,xl),Z(this,Cl),Z(this,$c,null),Z(this,el,void 0),Z(this,tl,void 0),Z(this,nl,void 0),Z(this,rl,void 0),Z(this,il,void 0),Z(this,al,void 0),Z(this,ol,void 0),Z(this,sl,void 0),Z(this,cl,void 0),Z(this,ll,()=>{Qc(this,ul,dl).call(this)?X(this,el).start():X(this,el).stop()}),Z(this,fl,e=>{this.dragging||(He(e)&&(this.range.valueAsNumber=e),X(this,cl)||this.updateBar())}),this.shadowRoot.querySelector(`#track`).insertAdjacentHTML(`afterbegin`,`<div id="buffered" part="buffered"></div>`),Zc(this,tl,this.shadowRoot.querySelectorAll(`[part~="box"]`)),Zc(this,rl,this.shadowRoot.querySelector(`[part~="preview-box"]`)),Zc(this,il,this.shadowRoot.querySelector(`[part~="current-box"]`));let e=getComputedStyle(this);Zc(this,al,parseInt(e.getPropertyValue(`--media-box-padding-left`))),Zc(this,ol,parseInt(e.getPropertyValue(`--media-box-padding-right`))),Zc(this,el,new Yc(this.range,X(this,fl),60))}static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_PAUSED,b.MEDIA_DURATION,b.MEDIA_SEEKABLE,b.MEDIA_CURRENT_TIME,b.MEDIA_PREVIEW_IMAGE,b.MEDIA_PREVIEW_TIME,b.MEDIA_PREVIEW_CHAPTER,b.MEDIA_BUFFERED,b.MEDIA_PLAYBACK_RATE,b.MEDIA_LOADING,b.MEDIA_ENDED]}connectedCallback(){var e;super.connectedCallback(),this.range.setAttribute(`aria-label`,E(`seek`)),X(this,ll).call(this),Zc(this,$c,this.getRootNode()),(e=X(this,$c))==null||e.addEventListener(`transitionstart`,this)}disconnectedCallback(){var e;super.disconnectedCallback(),X(this,el).stop(),(e=X(this,$c))==null||e.removeEventListener(`transitionstart`,this),Zc(this,$c,null)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),t!=n&&(e===b.MEDIA_CURRENT_TIME||e===b.MEDIA_PAUSED||e===b.MEDIA_ENDED||e===b.MEDIA_LOADING||e===b.MEDIA_DURATION||e===b.MEDIA_SEEKABLE?(X(this,el).update({start:El(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),X(this,ll).call(this),Tl(this)):e===b.MEDIA_BUFFERED&&this.updateBufferedBar(),(e===b.MEDIA_DURATION||e===b.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=X(this,sl),this.updateBar()))}get mediaChaptersCues(){return X(this,sl)}set mediaChaptersCues(e){Zc(this,sl,e),this.updateSegments(X(this,sl)?.map(e=>({start:El(this,e.startTime),end:El(this,e.endTime)})))}get mediaPaused(){return N(this,b.MEDIA_PAUSED)}set mediaPaused(e){P(this,b.MEDIA_PAUSED,e)}get mediaLoading(){return N(this,b.MEDIA_LOADING)}set mediaLoading(e){P(this,b.MEDIA_LOADING,e)}get mediaDuration(){return j(this,b.MEDIA_DURATION)}set mediaDuration(e){M(this,b.MEDIA_DURATION,e)}get mediaCurrentTime(){return j(this,b.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){M(this,b.MEDIA_CURRENT_TIME,e)}get mediaPlaybackRate(){return j(this,b.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){M(this,b.MEDIA_PLAYBACK_RATE,e)}get mediaBuffered(){let e=this.getAttribute(b.MEDIA_BUFFERED);return e?e.split(` `).map(e=>e.split(`:`).map(e=>+e)):[]}set mediaBuffered(e){if(!e){this.removeAttribute(b.MEDIA_BUFFERED);return}let t=e.map(e=>e.join(`:`)).join(` `);this.setAttribute(b.MEDIA_BUFFERED,t)}get mediaSeekable(){let e=this.getAttribute(b.MEDIA_SEEKABLE);if(e)return e.split(`:`).map(e=>+e)}set mediaSeekable(e){e==null?this.removeAttribute(b.MEDIA_SEEKABLE):this.setAttribute(b.MEDIA_SEEKABLE,e.join(`:`))}get mediaSeekableEnd(){let[,e=this.mediaDuration]=this.mediaSeekable??[];return e}get mediaSeekableStart(){let[e=0]=this.mediaSeekable??[];return e}get mediaPreviewImage(){return F(this,b.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){I(this,b.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewTime(){return j(this,b.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){M(this,b.MEDIA_PREVIEW_TIME,e)}get mediaEnded(){return N(this,b.MEDIA_ENDED)}set mediaEnded(e){P(this,b.MEDIA_ENDED,e)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){let e=this.mediaBuffered;if(!e.length)return;let t;if(this.mediaEnded)t=1;else{let n=this.mediaCurrentTime,[,r=this.mediaSeekableStart]=e.find(([e,t])=>e<=n&&n<=t)??[];t=El(this,r)}let{style:n}=A(this.shadowRoot,`#buffered`);n.setProperty(`width`,`${t*100}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector(`slot[name="current"]`).assignedElements().length)return;let e=A(this.shadowRoot,`#current-rail`),t=A(this.shadowRoot,`[part~="current-box"]`),n=Qc(this,pl,ml).call(this,X(this,il)),r=Qc(this,hl,gl).call(this,n,this.range.valueAsNumber),i=Qc(this,_l,vl).call(this,n,this.range.valueAsNumber);e.style.transform=`translateX(${r})`,e.style.setProperty(`--_range-width`,`${n.range.width}`),t.style.setProperty(`--_box-shift`,`${i}`),t.style.setProperty(`--_box-width`,`${n.box.width}px`),t.style.setProperty(`visibility`,`initial`)}handleEvent(e){switch(super.handleEvent(e),e.type){case`input`:Qc(this,Cl,wl).call(this);break;case`pointermove`:Qc(this,yl,bl).call(this,e);break;case`pointerup`:X(this,cl)&&Zc(this,cl,!1);break;case`pointerdown`:Zc(this,cl,!0);break;case`pointerleave`:Qc(this,xl,Sl).call(this,null);break;case`transitionstart`:yt(e.target,this)&&setTimeout(()=>X(this,ll).call(this),0)}}};$c=new WeakMap,el=new WeakMap,tl=new WeakMap,nl=new WeakMap,rl=new WeakMap,il=new WeakMap,al=new WeakMap,ol=new WeakMap,sl=new WeakMap,cl=new WeakMap,ll=new WeakMap,ul=new WeakSet,dl=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&Ct(this)},fl=new WeakMap,pl=new WeakSet,ml=function(e){let t=((this.getAttribute(`bounds`)?bt(this,`#${this.getAttribute(`bounds`)}`):this.parentElement)??this).getBoundingClientRect(),n=this.range.getBoundingClientRect(),r=e.offsetWidth;return{box:{width:r,min:-(n.left-t.left-r/2),max:t.right-n.left-r/2},bounds:t,range:n}},hl=new WeakSet,gl=function(e,t){let n=`${t*100}%`,{width:r,min:i,max:a}=e.box;if(!r)return n;if(Number.isNaN(i)||(n=`max(calc(1 / var(--_range-width) * 100 * ${i}% + var(--media-box-padding-left)), ${n})`),!Number.isNaN(a)){let e=`calc(1 / var(--_range-width) * 100 * ${a}% - var(--media-box-padding-right))`;n=`min(${n}, ${e})`}return n},_l=new WeakSet,vl=function(e,t){let{width:n,min:r,max:i}=e.box,a=t*e.range.width;if(a<r+X(this,al)){let t=e.range.left-e.bounds.left-X(this,al);return`${a-n/2+t}px`}if(a>i-X(this,ol)){let t=e.bounds.right-e.range.right-X(this,ol);return`${a+n/2-t-e.range.width}px`}return 0},yl=new WeakSet,bl=function(e){let t=[...X(this,tl)].some(t=>e.composedPath().includes(t));if(!this.dragging&&(t||!e.composedPath().includes(this))){Qc(this,xl,Sl).call(this,null);return}let n=this.mediaSeekableEnd;if(!n)return;let r=A(this.shadowRoot,`#preview-rail`),i=A(this.shadowRoot,`[part~="preview-box"]`),a=Qc(this,pl,ml).call(this,X(this,rl)),o=(e.clientX-a.range.left)/a.range.width;o=Math.max(0,Math.min(1,o));let s=Qc(this,hl,gl).call(this,a,o),c=Qc(this,_l,vl).call(this,a,o);r.style.transform=`translateX(${s})`,r.style.setProperty(`--_range-width`,`${a.range.width}`),i.style.setProperty(`--_box-shift`,`${c}`),i.style.setProperty(`--_box-width`,`${a.box.width}px`);let l=Math.round(X(this,nl))-Math.round(o*n);Math.abs(l)<1&&o>.01&&o<.99||(Zc(this,nl,o*n),Qc(this,xl,Sl).call(this,X(this,nl)))},xl=new WeakSet,Sl=function(e){this.dispatchEvent(new O.CustomEvent(v.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:e}))},Cl=new WeakSet,wl=function(){X(this,el).stop();let e=Dl(this);this.dispatchEvent(new O.CustomEvent(v.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e}))},Ol.shadowRootOptions={mode:`open`},Ol.getContainerTemplateHTML=function(e){return`
    <style>
      :host {
        --media-box-border-radius: 4px;
        --media-box-padding-left: 10px;
        --media-box-padding-right: 10px;
        --media-preview-border-radius: var(--media-box-border-radius);
        --media-box-arrow-offset: var(--media-box-border-radius);
        --_control-background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        --_preview-background: var(--media-preview-background, var(--_control-background));

        
        contain: layout;
      }

      #buffered {
        background: var(--media-time-range-buffered-color, rgb(255 255 255 / .4));
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #preview-rail,
      #current-rail {
        width: 100%;
        position: absolute;
        left: 0;
        bottom: 100%;
        pointer-events: none;
        will-change: transform;
      }

      [part~="box"] {
        width: min-content;
        
        position: absolute;
        bottom: 100%;
        flex-direction: column;
        align-items: center;
        transform: translateX(-50%);
      }

      [part~="current-box"] {
        display: var(--media-current-box-display, var(--media-box-display, flex));
        margin: var(--media-current-box-margin, var(--media-box-margin, 0 0 5px));
        visibility: hidden;
      }

      [part~="preview-box"] {
        display: var(--media-preview-box-display, var(--media-box-display, flex));
        margin: var(--media-preview-box-margin, var(--media-box-margin, 0 0 5px));
        transition-property: var(--media-preview-transition-property, visibility, opacity);
        transition-duration: var(--media-preview-transition-duration-out, .25s);
        transition-delay: var(--media-preview-transition-delay-out, 0s);
        visibility: hidden;
        opacity: 0;
      }

      :host(:is([${b.MEDIA_PREVIEW_IMAGE}], [${b.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
        transition-duration: var(--media-preview-transition-duration-in, .5s);
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
        opacity: 1;
      }

      @media (hover: hover) {
        :host(:is([${b.MEDIA_PREVIEW_IMAGE}], [${b.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
          transition-duration: var(--media-preview-transition-duration-in, .5s);
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
          opacity: 1;
        }
      }

      media-preview-thumbnail,
      ::slotted(media-preview-thumbnail) {
        visibility: hidden;
        
        transition: visibility 0s .25s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-thumbnail-background, var(--_preview-background));
        box-shadow: var(--media-preview-thumbnail-box-shadow, 0 0 4px rgb(0 0 0 / .2));
        max-width: var(--media-preview-thumbnail-max-width, 180px);
        max-height: var(--media-preview-thumbnail-max-height, 160px);
        min-width: var(--media-preview-thumbnail-min-width, 120px);
        min-height: var(--media-preview-thumbnail-min-height, 80px);
        border: var(--media-preview-thumbnail-border);
        border-radius: var(--media-preview-thumbnail-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius) 0 0);
      }

      :host([${b.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
      :host([${b.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      @media (hover: hover) {
        :host([${b.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
        :host([${b.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
        }

        :host([${b.MEDIA_PREVIEW_TIME}]:hover) {
          --media-time-range-hover-display: block;
        }
      }

      media-preview-chapter-display,
      ::slotted(media-preview-chapter-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        visibility: hidden;
        
        transition: min-width 0s, border-radius 0s, margin 0s, padding 0s, visibility 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-chapter-background, var(--_preview-background));
        border-radius: var(--media-preview-chapter-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-chapter-padding, 3.5px 9px);
        margin: var(--media-preview-chapter-margin, 0 0 5px);
        text-shadow: var(--media-preview-chapter-text-shadow, 0 0 4px rgb(0 0 0 / .75));
      }

      :host([${b.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
      :host([${b.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-chapter-border-radius, 0);
        padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
        margin: var(--media-preview-chapter-margin, 0);
        min-width: 100%;
      }

      media-preview-chapter-display[${b.MEDIA_PREVIEW_CHAPTER}],
      ::slotted(media-preview-chapter-display[${b.MEDIA_PREVIEW_CHAPTER}]) {
        visibility: visible;
      }

      media-preview-chapter-display:not([aria-valuetext]),
      ::slotted(media-preview-chapter-display:not([aria-valuetext])) {
        display: none;
      }

      media-preview-time-display,
      ::slotted(media-preview-time-display),
      media-time-display,
      ::slotted(media-time-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        
        transition: min-width 0s, border-radius 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-time-background, var(--_preview-background));
        border-radius: var(--media-preview-time-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-time-padding, 3.5px 9px);
        margin: var(--media-preview-time-margin, 0);
        text-shadow: var(--media-preview-time-text-shadow, 0 0 4px rgb(0 0 0 / .75));
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50%)
        ));
      }

      :host([${b.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
      :host([${b.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-time-border-radius,
          0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
        min-width: 100%;
      }

      :host([${b.MEDIA_PREVIEW_TIME}]:hover) {
        --media-time-range-hover-display: block;
      }

      [part~="arrow"],
      ::slotted([part~="arrow"]) {
        display: var(--media-box-arrow-display, inline-block);
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2 + var(--media-box-arrow-offset)),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50% - var(--media-box-arrow-offset))
        ));
        
        border-color: transparent;
        border-top-color: var(--media-box-arrow-background, var(--_control-background));
        border-width: var(--media-box-arrow-border-width,
          var(--media-box-arrow-height, 5px) var(--media-box-arrow-width, 6px) 0);
        border-style: solid;
        justify-content: center;
        height: 0;
      }
    </style>
    <div id="preview-rail">
      <slot name="preview" part="box preview-box">
        <media-preview-thumbnail>
          <template shadowrootmode="${Hs.shadowRootOptions.mode}">
            ${Hs.getTemplateHTML({})}
          </template>
        </media-preview-thumbnail>
        <media-preview-chapter-display></media-preview-chapter-display>
        <media-preview-time-display></media-preview-time-display>
        <slot name="preview-arrow"><div part="arrow"></div></slot>
      </slot>
    </div>
    <div id="current-rail">
      <slot name="current" part="box current-box">
        
      </slot>
    </div>
  `},O.customElements.get(`media-time-range`)||O.customElements.define(`media-time-range`,Ol);var kl=Ol,Al=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},jl=(e,t,n)=>(Al(e,t,`read from private field`),n?n.call(e):t.get(e)),Ml=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Nl,Pl=1,Fl=e=>e.mediaMuted?0:e.mediaVolume,Il=e=>`${Math.round(e*100)}%`,Ll=class extends Ha{constructor(){super(...arguments),Ml(this,Nl,()=>{let e=this.range.value,t=new O.CustomEvent(v.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)})}static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_VOLUME,b.MEDIA_MUTED,b.MEDIA_VOLUME_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),this.range.setAttribute(`aria-label`,E(`volume`)),this.range.addEventListener(`input`,jl(this,Nl))}disconnectedCallback(){this.range.removeEventListener(`input`,jl(this,Nl)),super.disconnectedCallback()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),(e===b.MEDIA_VOLUME||e===b.MEDIA_MUTED)&&(this.range.valueAsNumber=Fl(this),this.range.setAttribute(`aria-valuetext`,Il(this.range.valueAsNumber)),this.updateBar())}get mediaVolume(){return j(this,b.MEDIA_VOLUME,Pl)}set mediaVolume(e){M(this,b.MEDIA_VOLUME,e)}get mediaMuted(){return N(this,b.MEDIA_MUTED)}set mediaMuted(e){P(this,b.MEDIA_MUTED,e)}get mediaVolumeUnavailable(){return F(this,b.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(e){I(this,b.MEDIA_VOLUME_UNAVAILABLE,e)}};Nl=new WeakMap,O.customElements.get(`media-volume-range`)||O.customElements.define(`media-volume-range`,Ll);var Rl=Ll,zl=class extends K{constructor(){super(...arguments),this.container=null}static get observedAttributes(){return[...super.observedAttributes,b.MEDIA_LOOP]}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`switch`),this.container=this.shadowRoot?.querySelector(`#icon`)||null,this.container&&(this.container.textContent=E(`Loop`))}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===b.MEDIA_LOOP&&this.container&&this.setAttribute(`aria-checked`,this.mediaLoop?`true`:`false`)}get mediaLoop(){return N(this,b.MEDIA_LOOP)}set mediaLoop(e){P(this,b.MEDIA_LOOP,e)}handleClick(){let e=!this.mediaLoop,t=new O.CustomEvent(v.MEDIA_LOOP_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(t)}};zl.getSlotTemplateHTML=function(e){return`
      <style>
        :host {
          min-width: 4ch;
          padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
          width: 100%;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 1rem;
          font-weight: var(--media-button-font-weight, normal);
        }

        #checked-indicator {
          display: none;
        }

        :host([${b.MEDIA_LOOP}]) #checked-indicator {
          display: block;
        }
      </style>
      
      <span id="icon">
     </span>

      <div id="checked-indicator">
        <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
          <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
        </svg>
      </div>
    `},zl.getTooltipContentHTML=function(){return E(`Loop`)},O.customElements.get(`media-loop-button`)||O.customElements.define(`media-loop-button`,zl);var Bl=zl;function Q(e){if(typeof e==`boolean`)return e?``:void 0;if(typeof e!=`function`){if(Array.isArray(e)&&e.every(e=>typeof e==`string`||typeof e==`number`||typeof e==`boolean`))return e.join(` `);if(!(typeof e==`object`&&e))return e}}_({tagName:`media-gesture-receiver`,elementClass:Nt,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),_({tagName:`media-container`,elementClass:dn,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),_({tagName:`media-chrome-dialog`,elementClass:Pn,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),_({tagName:`media-keyboard-shortcuts-dialog`,elementClass:Kn,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}});var Vl=_({tagName:`media-controller`,elementClass:Ni,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}});_({tagName:`media-tooltip`,elementClass:Ii,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),_({tagName:`media-chrome-button`,elementClass:Zi,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),_({tagName:`media-airplay-button`,elementClass:ta,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}});var Hl=_({tagName:`media-captions-button`,elementClass:ca,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}});_({tagName:`media-cast-button`,elementClass:pa,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),_({tagName:`media-chrome-range`,elementClass:Ua,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}});var Ul=_({tagName:`media-control-bar`,elementClass:Xa,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}});_({tagName:`media-text-display`,elementClass:ro,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),_({tagName:`media-duration-display`,elementClass:uo,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),_({tagName:`media-error-dialog`,elementClass:wo,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}});var Wl=_({tagName:`media-fullscreen-button`,elementClass:Po,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}});_({tagName:`media-live-button`,elementClass:Ho,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),_({tagName:`media-loading-indicator`,elementClass:$o,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}});var Gl=_({tagName:`media-mute-button`,elementClass:as,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),Kl=_({tagName:`media-pip-button`,elementClass:ls,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),ql=_({tagName:`media-playback-rate-button`,elementClass:vs,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),Jl=_({tagName:`media-play-button`,elementClass:Cs,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}});_({tagName:`media-poster-image`,elementClass:Os,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),_({tagName:`media-preview-chapter-display`,elementClass:Fs,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),_({tagName:`media-preview-thumbnail`,elementClass:Hs,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),_({tagName:`media-preview-time-display`,elementClass:Ys,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}});var Yl=_({tagName:`media-seek-backward-button`,elementClass:nc,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),Xl=_({tagName:`media-seek-forward-button`,elementClass:lc,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),Zl=_({tagName:`media-time-display`,elementClass:Pc,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),Ql=_({tagName:`media-time-range`,elementClass:kl,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}}),$l=_({tagName:`media-volume-range`,elementClass:Rl,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}});_({tagName:`media-loop-button`,elementClass:Bl,react:g.default,toAttributeValue:Q,defaultProps:{suppressHydrationWarning:!0}});var $=n(),eu={noTooltip:!0};function tu({isMobile:e,showPip:t,showCaptionsButton:n,topChrome:r,extraControls:i,children:a,className:o,style:s}){return(0,$.jsxs)(Vl,{className:`ts-player ${o||``}`.trim(),autohide:`2`,style:s,children:[a,(0,$.jsx)(`div`,{slot:`top-chrome`,className:`ts-player-top`,children:r}),(0,$.jsxs)(Ul,{className:`ts-player-bar`,children:[(0,$.jsx)(Jl,{...eu,className:e?`ts-player-play-lg`:void 0}),(0,$.jsx)(Yl,{...eu,seekOffset:10}),(0,$.jsx)(Xl,{...eu,seekOffset:10}),(0,$.jsx)(Zl,{showDuration:!0}),(0,$.jsx)(Ql,{}),(0,$.jsx)(Gl,{...eu}),e?null:(0,$.jsx)($l,{}),i,n?(0,$.jsx)(Hl,{...eu}):null,(0,$.jsx)(ql,{...eu,rates:[.75,1,1.25,1.5,2]}),t?(0,$.jsx)(Kl,{...eu}):null,(0,$.jsx)(Wl,{...eu})]})]})}var nu=e=>!!(e.canPlayType(`application/vnd.apple.mpegurl`)||e.canPlayType(`application/x-mpegURL`));function ru({enabled:e,open:t,videoRef:n,videoEpoch:r,src:i,playbackRate:a=1,onLoading:o,onError:s,onNotSupported:c,onSubtitleTracks:l,onSubtitleTrack:d,onDuration:f}){let p=(0,g.useRef)(null),m=(0,g.useRef)(o),h=(0,g.useRef)(s),ee=(0,g.useRef)(c),te=(0,g.useRef)(l),ne=(0,g.useRef)(d),re=(0,g.useRef)(f);return(0,g.useEffect)(()=>{m.current=o,h.current=s,ee.current=c,te.current=l,ne.current=d,re.current=f}),(0,g.useEffect)(()=>{let r=n.current;if(!e||!t||!r||!i)return;let o=null,s=!1;m.current?.(!0),te.current?.([]);let c=()=>{let e=(o?.subtitleTracks||[]).map((e,t)=>({id:t,name:e.name,lang:e.lang}));te.current?.(e)};if(u.isSupported()){let e=he();o=new u({xhrSetup:t=>{e&&t.setRequestHeader(`Authorization`,e)}}),p.current=o,o.on(u.Events.MANIFEST_PARSED,()=>{c(),ne.current?.(o?.subtitleTrack??-1),r.playbackRate=a,r.play().catch(()=>{})}),o.on(u.Events.LEVEL_LOADED,(e,t)=>{let n=t.details?.totalduration;typeof n==`number`&&re.current?.(n)}),o.on(u.Events.SUBTITLE_TRACKS_UPDATED,c),o.on(u.Events.SUBTITLE_TRACK_SWITCH,(e,t)=>ne.current?.(t.id)),o.on(u.Events.ERROR,(e,t)=>{t.fatal&&o&&(t.type===u.ErrorTypes.NETWORK_ERROR?o.startLoad():t.type===u.ErrorTypes.MEDIA_ERROR?o.recoverMediaError():(o.stopLoad(),m.current?.(!1),h.current?.()))}),o.loadSource(i),o.attachMedia(r)}else nu(r)?(s=!0,r.src=ge(i),r.load(),r.playbackRate=a,r.play().catch(()=>{})):ee.current?.();return()=>{p.current===o&&(p.current=null),o?.destroy(),s&&(r.pause(),r.removeAttribute(`src`),r.load()),te.current?.([]),ne.current?.(-1)}},[e,t,n,r,i]),p}var iu=5e3,au=5;function ou({enabled:e,hash:t,fileIndex:n,title:r,initialTimecode:i=0,videoRef:a,onViewedChange:o}){let s=(0,g.useRef)(0),c=(0,g.useRef)(!1),l=(0,g.useRef)(o);(0,g.useEffect)(()=>{l.current=o},[o]),(0,g.useEffect)(()=>{c.current=!1},[t,n,i]);let u=(0,g.useCallback)(async i=>{if(e&&t&&n!=null)try{await ie(t,n,i),oe({hash:t,fileIndex:n,title:r||t,fileName:r||String(n),timecode:i}),l.current?.()}catch{}},[e,t,n,r]);return{flushTimecode:(0,g.useCallback)(()=>{let t=a.current;t&&e&&u(t.currentTime)},[a,e,u]),onTimeUpdate:(0,g.useCallback)(()=>{let t=a.current;if(!t||!e)return;let n=Date.now();n-s.current<iu||(s.current=n,u(t.currentTime))},[a,e,u]),applyResumeIfNeeded:(0,g.useCallback)(()=>{let e=a.current;if(!e||c.current)return;if(!(i>au)){c.current=!0;return}let t=e.duration;Number.isFinite(t)&&t>0&&i>=t-au||(e.currentTime=i),c.current=!0},[a,i]),saveTimecode:u}}var su=3e4,cu=[];function lu({tip:e,children:t}){return(0,$.jsx)(`span`,{className:`inline-flex min-w-0 max-w-full items-center gap-1`,title:e,children:t})}function uu(e){switch(e.split(`?`)[0].split(`.`).pop()?.toLowerCase()){case`mp4`:return`video/mp4`;case`ogg`:case`ogv`:return`video/ogg`;case`webm`:return`video/webm`;default:return``}}var du=e=>!!(e.canPlayType(`application/vnd.apple.mpegurl`)||e.canPlayType(`application/x-mpegURL`)),fu=()=>typeof document<`u`&&`pictureInPictureEnabled`in document&&!!document.pictureInPictureEnabled;function pu({videoSrc:e,downloadSrc:n=e,title:r,onNotSupported:ie,hls:oe=!1,heartbeatSrc:pe=``,showTrigger:he=!0,inlineTrigger:Ee=!1,inlineTriggerPrimary:Oe=!1,initiallyOpen:ke=!1,onClose:Ae,captionSrc:je,hash:_,fileIndex:Me,initialTimecode:v=0,trackTimecode:y=!1,onViewedChange:Ne,audioTracks:Pe=cu,audioIndex:b=0,onAudioIndexChange:Fe}){let{t:x}=me(),S=Se(),{setImmersive:Ie}=we(),Le=(0,g.useRef)(null),C=(0,g.useRef)(ie),w=(0,g.useRef)(null),[T,Re]=(0,g.useState)(ke),[ze,Be]=(0,g.useState)(0),[Ve,He]=(0,g.useState)(!0),[Ue,We]=(0,g.useState)(!1),[Ge,Ke]=(0,g.useState)(!1),[qe,Je]=(0,g.useState)(!1),[Ye,Xe]=(0,g.useState)([]),[E,Ze]=(0,g.useState)(!1),[Qe,$e]=(0,g.useState)(b),[D,et]=(0,g.useState)(e),[tt,nt]=(0,g.useState)(Pe),{data:rt}=ye(T?_:void 0),it=ve(_,{enabled:T&&!!_,fast:!1}),at=!!(_&&Me!=null&&y),ot=oe&&!!_&&Me!=null&&tt.length>1,st=fu(),O=oe?Ye.length>0:!!je,k=S?Ce:qe?be:xe,ct=S?void 0:qe?`min(86dvh, calc(100dvh - 4rem))`:`min(72dvh, 40rem)`,lt=(0,g.useCallback)(e=>{Le.current=e,Be(e=>e+1)},[]);(0,g.useEffect)(()=>{C.current=ie},[ie]),(0,g.useEffect)(()=>{et(e),$e(b),nt(Pe),We(!1),He(!0)},[e,b,Pe]),ru({enabled:oe,open:T,videoRef:Le,videoEpoch:ze,src:D,onLoading:He,onError:()=>We(!0),onNotSupported:()=>C.current?.(),onSubtitleTracks:Xe});let{flushTimecode:ut,onTimeUpdate:dt,applyResumeIfNeeded:ft}=ou({enabled:at,hash:_,fileIndex:Me,title:r,initialTimecode:v,videoRef:Le,onViewedChange:Ne}),pt=(0,g.useCallback)(()=>Re(!0),[]),mt=(0,g.useCallback)(()=>{ut(),Re(!1),We(!1),Ze(!1),Je(!1),Ae?.()},[ut,Ae]),ht=c({isOpen:T,onOpenChange:e=>{e?Re(!0):mt()}});Te(T),(0,g.useEffect)(()=>{if(!S||!T)Ie(!1);else return Ie(!0),()=>Ie(!1)},[S,T,Ie]),(0,g.useEffect)(()=>{let e=document.createElement(`video`);(oe?u.isSupported()||du(e):e.canPlayType(uu(D)))||C.current?.()},[oe,D]),(0,g.useEffect)(()=>{let e=Le.current;if(T&&!oe&&e)return He(!0),e.src=ge(D),e.load(),e.play().catch(()=>{}),()=>{e.pause(),e.removeAttribute(`src`),e.load()}},[T,oe,ze,D]),(0,g.useEffect)(()=>{if(!T||!pe)return;let e=window.setInterval(()=>{_e(pe,{cache:`no-store`}).catch(()=>{})},su);return()=>window.clearInterval(e)},[pe,T]),(0,g.useEffect)(()=>{let e=()=>Ke(!!document.fullscreenElement);return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[]),(0,g.useEffect)(()=>{let e=Le.current;if(!e||w.current==null)return;let t=w.current,n=()=>{w.current!=null&&(e.currentTime=t,w.current=null,e.play().catch(()=>{}))};return e.addEventListener(`loadedmetadata`,n,{once:!0}),()=>e.removeEventListener(`loadedmetadata`,n)},[ze,D]),(0,g.useEffect)(()=>{if(!T||!oe||!_||Me==null)return;if(Pe.length){nt(Pe);return}let e=!1;return l.get(ae(_,Me)).then(({data:t})=>{e||nt(se(t))}).catch(()=>{}),()=>{e=!0}},[T,oe,_,Me,Pe]);let gt=e=>{if(!_||Me==null)return;let t=Le.current;t&&(w.current=t.currentTime),$e(e),et(ue(_,Me,e)),Ze(!1),Fe?.(e)},_t=m,vt=rt?.download_speed??0,yt=rt?.active_peers,bt=rt?.total_peers??0,xt=rt?.connected_seeders??0,St=yt==null?`—`:`${yt}/${bt}`,Ct=yt==null?`—`:`↑${xt}`,wt=te(it.Filled,it.Capacity)??`—`,A=_==null?null:(0,$.jsxs)(`div`,{className:`mt-0.5 flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] leading-none text-white/80 drop-shadow sm:text-xs`,"aria-label":`${x(`DownloadSpeed`)}, ${x(`Peers`)}, ${x(`CacheFilled`)}`,children:[(0,$.jsxs)(lu,{tip:x(`DownloadSpeed`),children:[(0,$.jsx)(le,{className:`size-3 shrink-0`,strokeWidth:2.25,"aria-hidden":!0}),(0,$.jsx)(`span`,{className:`tabular-nums`,children:ee(vt)})]}),(0,$.jsxs)(lu,{tip:x(`Peers`),children:[(0,$.jsx)(f,{className:`size-3 shrink-0`,strokeWidth:2,"aria-hidden":!0}),(0,$.jsx)(`span`,{className:`tabular-nums`,children:St}),(0,$.jsx)(`span`,{className:`tabular-nums text-white/70`,children:Ct})]}),(0,$.jsxs)(lu,{tip:x(`CacheHint`),children:[(0,$.jsx)(de,{className:`size-3 shrink-0`,strokeWidth:2,"aria-hidden":!0}),(0,$.jsx)(`span`,{className:`min-w-0 truncate tabular-nums`,children:wt})]})]}),Tt=ot?(0,$.jsxs)(o,{isOpen:E,onOpenChange:Ze,children:[(0,$.jsx)(t,{isIconOnly:!0,variant:`ghost`,className:`${ne} text-white hover-fine:bg-white/15`,"aria-label":x(`SelectAudioTrack`),children:(0,$.jsx)(d,{..._t,"aria-hidden":!0})}),(0,$.jsxs)(o.Content,{placement:`bottom end`,className:`max-h-72 w-72 overflow-y-auto border border-white/10 bg-neutral-950/95 p-1 backdrop-blur-xl`,children:[(0,$.jsx)(`p`,{className:`px-2 py-1.5 text-[11px] font-semibold tracking-wide text-muted uppercase`,children:x(`SelectAudioTrack`)}),tt.map((e,n)=>{let{title:r,meta:i}=re(e,n);return(0,$.jsx)(t,{variant:n===Qe?`secondary`:`ghost`,className:`h-auto w-full justify-start gap-2 py-2`,onPress:()=>gt(n),children:(0,$.jsxs)(`span`,{className:`min-w-0 flex-1 text-left`,children:[(0,$.jsx)(`span`,{className:`block truncate text-sm font-medium`,children:r}),i?(0,$.jsx)(`span`,{className:`mt-0.5 block truncate text-xs text-muted`,children:i}):null]})},n)})]})]}):null,Et=S?null:(0,$.jsx)(t,{isIconOnly:!0,variant:`ghost`,className:`${ne} text-white hover-fine:bg-white/15`,"aria-label":x(qe?`ExitFullscreen`:`ExpandPlayer`),onPress:()=>Je(e=>!e),children:qe?(0,$.jsx)(De,{..._t,"aria-hidden":!0}):(0,$.jsx)(fe,{..._t,"aria-hidden":!0})});return(0,$.jsxs)($.Fragment,{children:[he&&(Ee?(0,$.jsxs)(t,{variant:Oe?`primary`:`secondary`,size:`sm`,onPress:pt,className:Oe?`min-h-10 shrink-0 px-3`:`min-h-10 min-w-[72px] max-w-full flex-1`,children:[Oe?(0,$.jsx)(p,{...h,fill:`currentColor`,"aria-hidden":!0}):null,x(`Play`)]}):(0,$.jsxs)(t,{variant:`secondary`,onPress:pt,children:[(0,$.jsx)(p,{...h,"aria-hidden":!0}),x(`Play`)]})),(0,$.jsx)(i,{state:ht,children:(0,$.jsx)(i.Backdrop,{isDismissable:!Ge,className:`bg-black/75 backdrop-blur-sm`,children:(0,$.jsx)(i.Container,{size:S?`full`:`lg`,scroll:`inside`,placement:S?`center`:`auto`,className:S?`ts-player-modal-full p-0`:`p-4 sm:p-5`,children:(0,$.jsx)(i.Dialog,{className:S?`overflow-hidden rounded-none border-0 bg-black text-white shadow-none`:`overflow-hidden border border-white/10 bg-app-rail text-white shadow-2xl shadow-black/50`,style:k,children:(0,$.jsxs)(i.Body,{className:S?`flex h-full min-h-0 flex-col gap-0 p-0`:`gap-0 p-0`,children:[Ue?(0,$.jsxs)(`div`,{className:`space-y-3 p-4`,children:[(0,$.jsx)(s,{status:`danger`,children:x(`PlaybackError`)}),(0,$.jsx)(t,{variant:`secondary`,onPress:()=>window.open(n,`_blank`,`noopener,noreferrer`),children:x(`OpenLink`)})]}):(0,$.jsx)(tu,{isMobile:S,showPip:st,showCaptionsButton:O,className:S?`ts-player--mobile`:`ts-player--desktop`,style:S?{width:`100%`,height:`100%`}:{width:`100%`,maxHeight:ct,aspectRatio:`16 / 9`},topChrome:(0,$.jsxs)(`div`,{className:`flex items-start gap-2 px-3 pb-10 pt-[max(0.75rem,env(safe-area-inset-top))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))]`,children:[(0,$.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,$.jsx)(`p`,{className:`truncate text-sm font-semibold text-white drop-shadow`,title:r||x(`Play`),children:r||x(`Play`)}),A]}),Tt,Et,(0,$.jsx)(t,{isIconOnly:!0,variant:`ghost`,className:`${ne} text-white hover-fine:bg-white/15`,"aria-label":x(`Close`),onPress:mt,children:(0,$.jsx)(ce,{..._t,"aria-hidden":!0})})]}),extraControls:null,children:(0,$.jsx)(`video`,{slot:`media`,ref:lt,autoPlay:!0,playsInline:!0,crossOrigin:`anonymous`,className:`ts-player-video`,onTimeUpdate:()=>{dt(),Ve&&He(!1)},onLoadedMetadata:()=>{He(!1),We(!1),ft()},onWaiting:()=>He(!0),onCanPlay:()=>{He(!1),We(!1)},onPlaying:()=>He(!1),onPause:ut,onError:()=>{He(!1),We(!0)},children:!oe&&je?(0,$.jsx)(`track`,{kind:`captions`,src:ge(je),srcLang:`und`,label:`Captions`,default:!0}):null},D)}),Ve&&!Ue?(0,$.jsx)(`div`,{className:`pointer-events-none absolute inset-0 z-10 grid place-items-center bg-black/55`,children:(0,$.jsxs)(`div`,{className:`flex flex-col items-center gap-3 px-4 text-center`,children:[(0,$.jsx)(a,{size:`lg`,color:`current`,className:`text-accent`}),(0,$.jsx)(`p`,{className:`text-sm font-medium text-white/90`,children:x(`Buffering`)})]})}):null]})})})})})]})}export{pu as default};