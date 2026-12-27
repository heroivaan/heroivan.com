(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();function Jg(r,e){const t=matchMedia("(max-width: 590px)"),n=r.querySelector(".screen-head"),i=n.querySelector(".channel-link"),s=()=>(t.matches?r:n).append(i);t.matches&&s(),t.addEventListener("change",s);const a=r.querySelector(".screen-light"),o=[...r.querySelectorAll(".screening")];let l=0;function c(u){l=u;for(const d of a.children)d.classList.toggle("lit",+d.dataset.index===u)}o.forEach((u,d)=>{const h=u.querySelector(".screen-frame"),f=h.querySelector("img");function _(){if(!f.naturalWidth)return;const p=f.cloneNode(!1);p.dataset.index=d,a.append(p),c(l)}f.complete?_():f.addEventListener("load",_,{once:!0}),u.addEventListener("focus",()=>c(d)),u.addEventListener("pointerenter",p=>{p.pointerType!=="touch"&&c(d)});const v=()=>{const p=o.indexOf(document.activeElement);c(p<0?0:p)};u.addEventListener("pointerleave",v),u.addEventListener("blur",()=>c(0)),u.addEventListener("pointermove",p=>{if(e()||p.pointerType!=="mouse")return;const g=u.getBoundingClientRect(),x=(p.clientX-g.left)/g.width-.5,R=(p.clientY-g.top)/g.height-.5;h.style.setProperty("--swivel-x",-R*4+"deg"),h.style.setProperty("--swivel-y",x*3+"deg"),h.style.setProperty("--pan-x",-x*3.5+"%"),h.style.setProperty("--pan-y",-R*3.5+"%")})})}function ir(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function yp(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var oi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ao={duration:.5,overwrite:!1,delay:0},wh,Sn,Ht,_i=1e8,Pt=1/_i,fu=Math.PI*2,Qg=fu/4,jg=0,Ep=Math.sqrt,e_=Math.cos,t_=Math.sin,mn=function(e){return typeof e=="string"},Kt=function(e){return typeof e=="function"},_r=function(e){return typeof e=="number"},Ah=function(e){return typeof e>"u"},qi=function(e){return typeof e=="object"},Hn=function(e){return e!==!1},Rh=function(){return typeof window<"u"},Co=function(e){return Kt(e)||mn(e)},bp=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},An=Array.isArray,n_=/random\([^)]+\)/g,i_=/,\s*/g,Af=/(?:-?\.?\d|\.)+/gi,Tp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Js=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,pc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,wp=/[+-]=-?[.\d]+/,r_=/[^,'"\[\]\s]+/gi,s_=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Xt,Oi,du,Ch,ci={},Fl={},Ap,Rp=function(e){return(Fl=fa(e,ci))&&qn},Ph=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},oo=function(e,t){return!t&&console.warn(e)},Cp=function(e,t){return e&&(ci[e]=t)&&Fl&&(Fl[e]=t)||ci},lo=function(){return 0},a_={suppressEvents:!0,isStart:!0,kill:!1},_l={suppressEvents:!0,kill:!1},o_={suppressEvents:!0},Lh={},Or=[],pu={},Pp,ei={},mc={},Rf=30,vl=[],Dh="",Ih=function(e){var t=e[0],n,i;if(qi(t)||Kt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=vl.length;i--&&!vl[i].targetTest(t););n=vl[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Qp(e[i],n)))||e.splice(i,1);return e},fs=function(e){return e._gsap||Ih(vi(e))[0]._gsap},Lp=function(e,t,n){return(n=e[t])&&Kt(n)?e[t]():Ah(n)&&e.getAttribute&&e.getAttribute(t)||n},Gn=function(e,t){return(e=e.split(",")).forEach(t)||e},Zt=function(e){return Math.round(e*1e5)/1e5||0},Wt=function(e){return Math.round(e*1e7)/1e7||0},ta=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},l_=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Ol=function(){var e=Or.length,t=Or.slice(0),n,i;for(pu={},Or.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Nh=function(e){return!!(e._initted||e._startAt||e.add)},Dp=function(e,t,n,i){Or.length&&!Sn&&Ol(),e.render(t,n,!!(Sn&&t<0&&Nh(e))),Or.length&&!Sn&&Ol()},Ip=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(r_).length<2?t:mn(e)?e.trim():e},Np=function(e){return e},ui=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},c_=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},fa=function(e,t){for(var n in t)e[n]=t[n];return e},Cf=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=qi(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Bl=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Ya=function(e){var t=e.parent||Xt,n=e.keyframes?c_(An(e.keyframes)):ui;if(Hn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},u_=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},Up=function(e,t,n,i,s){var a=e[i],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},ac=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Hr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ds=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},h_=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},mu=function(e,t,n,i){return e._startAt&&(Sn?e._startAt.revert(_l):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},f_=function r(e){return!e||e._ts&&r(e.parent)},Pf=function(e){return e._repeat?da(e._tTime,e=e.duration()+e._rDelay)*e:0},da=function(e,t){var n=Math.floor(e=Wt(e/t));return e&&n===e?n-1:n},kl=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},oc=function(e){return e._end=Wt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Pt)||0))},lc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Wt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),oc(e),n._dirty||ds(n,e)),e},Fp=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=kl(e.rawTime(),t),(!t._dur||Eo(0,t.totalDuration(),n)-t._tTime>Pt)&&t.render(n,!0)),ds(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Pt}},Hi=function(e,t,n,i){return t.parent&&Hr(t),t._start=Wt((_r(n)?n:!n&&zl(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Xt?pi(e,n,t):e._time)+t._delay),t._end=Wt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Up(e,t,"_first","_last",e._sort?"_start":0),zl(t)||(e._recent=t),i||Fp(e,t),e._ts<0&&lc(e,e._tTime),e},Op=function(e,t){return(ci.ScrollTrigger||Ph("scrollTrigger",t))&&ci.ScrollTrigger.create(t,e)},Bp=function(e,t,n,i,s){if(Fh(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!Sn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Pp!==ii.frame)return Or.push(e),e._lazy=[s,i],1},d_=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},zl=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},p_=function(e,t,n,i){var s=e.ratio,a=t<0||!t&&(!e._start&&d_(e)&&!(!e._initted&&zl(e))||(e._ts<0||e._dp._ts<0)&&!zl(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=Eo(0,e._tDur,t),u=da(l,o),e._yoyo&&u&1&&(a=1-a),u!==da(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||Sn||i||e._zTime===Pt||!t&&e._zTime){if(!e._initted&&Bp(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?Pt:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&mu(e,t,n,!0),e._onUpdate&&!n&&si(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&si(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Hr(e,1),!n&&!Sn&&(si(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},m_=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},pa=function(e,t,n,i){var s=e._repeat,a=Wt(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Wt(a*(s+1)+e._rDelay*s):a,o>0&&!i&&lc(e,e._tTime=e._tDur*o),e.parent&&oc(e),n||ds(e.parent,e),e},Lf=function(e){return e instanceof kn?ds(e):pa(e,e._dur)},g_={_start:0,endTime:lo,totalDuration:lo},pi=function r(e,t,n){var i=e.labels,s=e._recent||g_,a=e.duration()>=_i?s.endTime(!1):e._dur,o,l,c;return mn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(An(n)?n[0]:n).totalDuration()),o>1?r(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},Ka=function(e,t,n){var i=_r(t[1]),s=(i?2:1)+(e<2?0:1),a=t[s],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Hn(l.vars.inherit)&&l.parent;a.immediateRender=Hn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new nn(t[0],a,t[s+1])},Kr=function(e,t){return e||e===0?t(e):t},Eo=function(e,t,n){return n<e?e:n>t?t:n},Tn=function(e,t){return!mn(e)||!(t=s_.exec(e))?"":t[1]},__=function(e,t,n){return Kr(n,function(i){return Eo(e,t,i)})},gu=[].slice,kp=function(e,t){return e&&qi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&qi(e[0]))&&!e.nodeType&&e!==Oi},v_=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return mn(i)&&!t||kp(i,1)?(s=n).push.apply(s,vi(i)):n.push(i)})||n},vi=function(e,t,n){return Ht&&!t&&Ht.selector?Ht.selector(e):mn(e)&&!n&&(du||!ma())?gu.call((t||Ch).querySelectorAll(e),0):An(e)?v_(e,n):kp(e)?gu.call(e,0):e?[e]:[]},_u=function(e){return e=vi(e)[0]||oo("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return vi(t,n.querySelectorAll?n:n===e?oo("Invalid scope")||Ch.createElement("div"):e)}},zp=function(e){return e.sort(function(){return .5-Math.random()})},Hp=function(e){if(Kt(e))return e;var t=qi(e)?e:{each:e},n=ps(t.ease),i=t.from||0,s=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,d=i;return mn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],d=i[1]),function(h,f,_){var v=(_||t).length,p=a[v],g,x,R,M,A,y,m,S,D;if(!p){if(D=t.grid==="auto"?0:(t.grid||[1,_i])[1],!D){for(m=-_i;m<(m=_[D++].getBoundingClientRect().left)&&D<v;);D<v&&D--}for(p=a[v]=[],g=l?Math.min(D,v)*u-.5:i%D,x=D===_i?0:l?v*d/D-.5:i/D|0,m=0,S=_i,y=0;y<v;y++)R=y%D-g,M=x-(y/D|0),p[y]=A=c?Math.abs(c==="y"?M:R):Ep(R*R+M*M),A>m&&(m=A),A<S&&(S=A);i==="random"&&zp(p),p.max=m-S,p.min=S,p.v=v=(parseFloat(t.amount)||parseFloat(t.each)*(D>v?v-1:c?c==="y"?v/D:D:Math.max(D,v/D))||0)*(i==="edges"?-1:1),p.b=v<0?s-v:s,p.u=Tn(t.amount||t.each)||0,n=n&&v<0?L_(n):n}return v=(p[h]-p.min)/p.max||0,Wt(p.b+(n?n(v):v)*p.v)+p.u}},vu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Wt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(_r(n)?0:Tn(n))}},Gp=function(e,t){var n=An(e),i,s;return!n&&qi(e)&&(i=n=e.radius||_i,e.values?(e=vi(e.values),(s=!_r(e[0]))&&(i*=i)):e=vu(e.increment)),Kr(t,n?Kt(e)?function(a){return s=e(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=_i,u=0,d=e.length,h,f;d--;)s?(h=e[d].x-o,f=e[d].y-l,h=h*h+f*f):h=Math.abs(e[d]-o),h<c&&(c=h,u=d);return u=!i||c<=i?e[u]:a,s||u===a||_r(a)?u:u+Tn(a)}:vu(e))},Vp=function(e,t,n,i){return Kr(An(e)?!t:n===!0?!!(n=0):!i,function(){return An(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},x_=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,a){return a(s)},i)}},S_=function(e,t){return function(n){return e(parseFloat(n))+(t||Tn(n))}},M_=function(e,t,n){return Xp(e,t,0,1,n)},Wp=function(e,t,n){return Kr(n,function(i){return e[~~t(i)]})},y_=function r(e,t,n){var i=t-e;return An(e)?Wp(e,r(0,e.length),t):Kr(n,function(s){return(i+(s-e)%i)%i+e})},E_=function r(e,t,n){var i=t-e,s=i*2;return An(e)?Wp(e,r(0,e.length-1),t):Kr(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>i?s-a:a)})},co=function(e){return e.replace(n_,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(i_);return Vp(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Xp=function(e,t,n,i,s){var a=t-e,o=i-n;return Kr(s,function(l){return n+((l-e)/a*o||0)})},b_=function r(e,t,n,i){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var a=mn(e),o={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(An(e)&&!An(t)){for(u=[],d=e.length,h=d-2,c=1;c<d;c++)u.push(r(e[c-1],e[c]));d--,s=function(_){_*=d;var v=Math.min(h,~~_);return u[v](_-v)},n=t}else i||(e=fa(An(e)?[]:{},e));if(!u){for(l in t)Uh.call(o,e,l,"get",t[l]);s=function(_){return kh(_,o)||(a?e.p:e)}}}return Kr(n,s)},Df=function(e,t,n){var i=e.labels,s=_i,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},si=function(e,t,n){var i=e.vars,s=i[t],a=Ht,o=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Or.length&&Ol(),o&&(Ht=o),u=l?s.apply(c,l):s.call(c),Ht=a,u},Ba=function(e){return Hr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Sn),e.progress()<1&&si(e,"onInterrupt"),e},Qs,qp=[],Yp=function(e){if(e)if(e=!e.name&&e.default||e,Rh()||e.headless){var t=e.name,n=Kt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:lo,render:kh,add:Uh,kill:H_,modifier:z_,rawVars:0},a={targetTest:0,get:0,getSetter:Bh,aliases:{},register:0};if(ma(),e!==i){if(ei[t])return;ui(i,ui(Bl(e,s),a)),fa(i.prototype,fa(s,Bl(e,a))),ei[i.prop=t]=i,e.targetTest&&(vl.push(i),Lh[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Cp(t,i),e.register&&e.register(qn,i,Vn)}else qp.push(e)},It=255,ka={aqua:[0,It,It],lime:[0,It,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,It],navy:[0,0,128],white:[It,It,It],olive:[128,128,0],yellow:[It,It,0],orange:[It,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[It,0,0],pink:[It,192,203],cyan:[0,It,It],transparent:[It,It,It,0]},gc=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*It+.5|0},Kp=function(e,t,n){var i=e?_r(e)?[e>>16,e>>8&It,e&It]:0:ka.black,s,a,o,l,c,u,d,h,f,_;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ka[e])i=ka[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&It,i&It,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&It,e&It]}else if(e.substr(0,3)==="hsl"){if(i=_=e.match(Af),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,i.length>3&&(i[3]*=1),i[0]=gc(l+1/3,s,a),i[1]=gc(l,s,a),i[2]=gc(l-1/3,s,a);else if(~e.indexOf("="))return i=e.match(Tp),n&&i.length<4&&(i[3]=1),i}else i=e.match(Af)||ka.transparent;i=i.map(Number)}return t&&!_&&(s=i[0]/It,a=i[1]/It,o=i[2]/It,d=Math.max(s,a,o),h=Math.min(s,a,o),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===s?(a-o)/f+(a<o?6:0):d===a?(o-s)/f+2:(s-a)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},$p=function(e){var t=[],n=[],i=-1;return e.split(Br).forEach(function(s){var a=s.match(Js)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},If=function(e,t,n){var i="",s=(e+i).match(Br),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!s)return e;if(s=s.map(function(h){return(h=Kp(h,t,1))&&a+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=$p(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Br,"1").split(Js),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Br),d=c.length-1;o<d;o++)i+=c[o]+s[o];return i+c[d]},Br=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ka)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),T_=/hsl[a]?\(/,Zp=function(e){var t=e.join(" "),n;if(Br.lastIndex=0,Br.test(t))return n=T_.test(t),e[1]=If(e[1],n),e[0]=If(e[0],n,$p(e[1])),!0},uo,ii=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,u,d,h,f,_=function v(p){var g=r()-i,x=p===!0,R,M,A,y;if((g>e||g<0)&&(n+=g-t),i+=g,A=i-n,R=A-a,(R>0||x)&&(y=++d.frame,h=A-d.time*1e3,d.time=A=A/1e3,a+=R+(R>=s?0:s-R),M=1),x||(l=c(v)),M)for(f=0;f<o.length;f++)o[f](A,h,y,p)};return d={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(p){return h/(1e3/(p||60))},wake:function(){Ap&&(!du&&Rh()&&(Oi=du=window,Ch=Oi.document||{},ci.gsap=qn,(Oi.gsapVersions||(Oi.gsapVersions=[])).push(qn.version),Rp(Fl||Oi.GreenSockGlobals||!Oi.gsap&&Oi||{}),qp.forEach(Yp)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(p){return setTimeout(p,a-d.time*1e3+1|0)},uo=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),uo=0,c=lo},lagSmoothing:function(p,g){e=p||1/0,t=Math.min(g||33,e)},fps:function(p){s=1e3/(p||240),a=d.time*1e3+s},add:function(p,g,x){var R=g?function(M,A,y,m){p(M,A,y,m),d.remove(R)}:p;return d.remove(p),o[x?"unshift":"push"](R),ma(),R},remove:function(p,g){~(g=o.indexOf(p))&&o.splice(g,1)&&f>=g&&f--},_listeners:o},d})(),ma=function(){return!uo&&ii.wake()},mt={},w_=/^[\d.\-M][\d.\-,\s]/,A_=/["']/g,R_=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(A_,"").trim():+c,i=l.substr(o+1).trim();return t},C_=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},P_=function(e){var t=(e+"").split("("),n=mt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[R_(t[1])]:C_(e).split(",").map(Ip)):mt._CE&&w_.test(e)?mt._CE("",e):n},L_=function(e){return function(t){return 1-e(1-t)}},ps=function(e,t){return e&&(Kt(e)?e:mt[e]||P_(e))||t},ws=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},a;return Gn(e,function(o){mt[o]=ci[o]=s,mt[a=o.toLowerCase()]=n;for(var l in s)mt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=mt[o+"."+l]=s[l]}),s},Jp=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},_c=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/fu*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*t_((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Jp(o);return s=fu/s,l.config=function(c,u){return r(e,c,u)},l},vc=function r(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Jp(n);return i.config=function(s){return r(e,s)},i};Gn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;ws(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});mt.Linear.easeNone=mt.none=mt.Linear.easeIn;ws("Elastic",_c("in"),_c("out"),_c());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(o){return o<t?r*o*o:o<n?r*Math.pow(o-1.5/e,2)+.75:o<i?r*(o-=2.25/e)*o+.9375:r*Math.pow(o-2.625/e,2)+.984375};ws("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);ws("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});ws("Circ",function(r){return-(Ep(1-r*r)-1)});ws("Sine",function(r){return r===1?1:-e_(r*Qg)+1});ws("Back",vc("in"),vc("out"),vc());mt.SteppedEase=mt.steps=ci.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,a=1-Pt;return function(o){return((i*Eo(0,a,o)|0)+s)*n}}};ao.ease=mt["quad.out"];Gn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Dh+=r+","+r+"Params,"});var Qp=function(e,t){this.id=jg++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Lp,this.set=t?t.getSetter:Bh},ho=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,pa(this,+t.duration,1,1),this.data=t.data,Ht&&(this._ctx=Ht,Ht.data.push(this)),uo||ii.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,pa(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(ma(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(lc(this,n),!s._dp||s.parent||Fp(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Hi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Pt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Dp(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Pf(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Pf(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?da(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Pt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?kl(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Pt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(Eo(-Math.abs(this._delay),o,s),i!==!1),oc(this),h_(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ma(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Pt,a;if(s)for(this._tTime-=Pt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+Pt){s=!1;break}a=a._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Wt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Hi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Hn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?kl(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=o_);var i=Sn;return Sn=n,Nh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Sn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Lf(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Lf(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(pi(this,n),Hn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Hn(i)),this._dur||(this._zTime=-Pt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Pt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Pt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Pt)},e.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=Kt(n)?n:Np,l=function(){var u=i.then;i.then=null,s&&s(),Kt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Ba(this)},r})();ui(ho.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Pt,_prom:0,_ps:!1,_rts:1});var kn=(function(r){yp(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Hn(n.sortChildren),Xt&&Hi(n.parent||Xt,ir(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Op(ir(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,a){return Ka(0,arguments,this),this},t.from=function(i,s,a){return Ka(1,arguments,this),this},t.fromTo=function(i,s,a,o){return Ka(2,arguments,this),this},t.set=function(i,s,a){return s.duration=0,s.parent=this,Ya(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new nn(i,s,pi(this,a),1),this},t.call=function(i,s,a){return Hi(this,nn.delayedCall(0,i,s),a)},t.staggerTo=function(i,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new nn(i,a,pi(this,l)),this},t.staggerFrom=function(i,s,a,o,l,c,u){return a.runBackwards=1,Ya(a).immediateRender=Hn(a.immediateRender),this.staggerTo(i,s,a,o,l,c,u)},t.staggerFromTo=function(i,s,a,o,l,c,u,d){return o.startAt=a,Ya(o).immediateRender=Hn(o.immediateRender),this.staggerTo(i,s,o,l,c,u,d)},t.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Wt(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,_,v,p,g,x,R,M,A,y,m;if(this!==Xt&&u>l&&i>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),h=u,M=this._start,R=this._ts,g=!R,d&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(y=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,a);if(h=Wt(u%p),u===l?(v=this._repeat,h=c):(A=Wt(u/p),v=~~A,v&&v===A&&(h=c,v--),h>c&&(h=c)),A=da(this._tTime,p),!o&&this._tTime&&A!==v&&this._tTime-A*p-this._dur<=0&&(A=v),y&&v&1&&(h=c-h,m=1),v!==A&&!this._lock){var S=y&&A&1,D=S===(y&&v&1);if(v<A&&(S=!S),o=S?0:u%c?c:u,this._lock=1,this.render(o||(m?0:Wt(v*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&si(this,"onRepeat"),this.vars.repeatRefresh&&!m&&(this.invalidate()._lock=1,A=v),o&&o!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,D&&(this._lock=2,o=S?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!m&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=m_(this,Wt(o),Wt(h)),x&&(u-=h-(h=x._start))),this._tTime=u,this._time=h,this._act=!!R,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!s&&!A&&(si(this,"onStart"),this._tTime!==u))return this;if(h>=o&&i>=0)for(f=this._first;f;){if(_=f._next,(f._act||h>=f._start)&&f._ts&&x!==f){if(f.parent!==this)return this.render(i,s,a);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,s,a),h!==this._time||!this._ts&&!g){x=0,_&&(u+=this._zTime=-Pt);break}}f=_}else{f=this._last;for(var E=i<0?i:h;f;){if(_=f._prev,(f._act||E<=f._end)&&f._ts&&x!==f){if(f.parent!==this)return this.render(i,s,a);if(f.render(f._ts>0?(E-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(E-f._start)*f._ts,s,a||Sn&&Nh(f)),h!==this._time||!this._ts&&!g){x=0,_&&(u+=this._zTime=E?-Pt:Pt);break}}f=_}}if(x&&!s&&(this.pause(),x.render(h>=o?0:-Pt)._zTime=h>=o?1:-1,this._ts))return this._start=M,oc(this),this.render(i,s,a);this._onUpdate&&!s&&si(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(M===this._start||Math.abs(R)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Hr(this,1),!s&&!(i<0&&!o)&&(u||o||!l)&&(si(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var a=this;if(_r(s)||(s=pi(this,s,i)),!(i instanceof ho)){if(An(i))return i.forEach(function(o){return a.add(o,s)}),this;if(mn(i))return this.addLabel(i,s);if(Kt(i))i=nn.delayedCall(0,i);else return this}return this!==i?Hi(this,i,s):this},t.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-_i);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof nn?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},t.remove=function(i){return mn(i)?this.removeLabel(i):Kt(i)?this.killTweensOf(i):(i.parent===this&&ac(this,i),i===this._recent&&(this._recent=this._last),ds(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Wt(ii.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=pi(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,a){var o=nn.delayedCall(0,s||lo,a);return o.data="isPause",this._hasPause=1,Hi(this,o,pi(this,i))},t.removePause=function(i){var s=this._first;for(i=pi(this,i);s;)s._start===i&&s.data==="isPause"&&Hr(s),s=s._next},t.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Dr!==o[l]&&o[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var a=[],o=vi(i),l=this._first,c=_r(s),u;l;)l instanceof nn?l_(l._targets,o)&&(c?(!Dr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,s){s=s||{};var a=this,o=pi(a,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,_=nn.to(a,ui({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Pt,onStart:function(){if(a.pause(),!f){var p=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());_._dur!==p&&pa(_,p,0,1).render(_._time,!0,!0),f=1}u&&u.apply(_,d||[])}},s));return h?_.render(0):_},t.tweenFromTo=function(i,s,a){return this.tweenTo(s,ui({startAt:{time:pi(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Df(this,pi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Df(this,pi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Pt)},t.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=Wt(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return ds(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ds(this)},t.totalDuration=function(i){var s=0,a=this,o=a._last,l=_i,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Hi(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=Wt(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;pa(a,a===Xt&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Xt._ts&&(Dp(Xt,kl(i,Xt)),Pp=ii.frame),ii.frame>=Rf){Rf+=oi.autoSleep||120;var s=Xt._first;if((!s||!s._ts)&&oi.autoSleep&&ii._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ii.sleep()}}},e})(ho);ui(kn.prototype,{_lock:0,_hasPause:0,_forcing:0});var D_=function(e,t,n,i,s,a,o){var l=new Vn(this._pt,e,t,0,1,im,null,s),c=0,u=0,d,h,f,_,v,p,g,x;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=co(i)),a&&(x=[n,i],a(x,e,t),n=x[0],i=x[1]),h=n.match(pc)||[];d=pc.exec(i);)_=d[0],v=i.substring(c,d.index),f?f=(f+1)%5:v.substr(-5)==="rgba("&&(f=1),_!==h[u++]&&(p=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:v||u===1?v:",",s:p,c:_.charAt(1)==="="?ta(p,_)-p:parseFloat(_)-p,m:f&&f<4?Math.round:0},c=pc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(wp.test(i)||g)&&(l.e=0),this._pt=l,l},Uh=function(e,t,n,i,s,a,o,l,c,u){Kt(i)&&(i=i(s||0,e,a));var d=e[t],h=n!=="get"?n:Kt(d)?c?e[t.indexOf("set")||!Kt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=Kt(d)?c?O_:tm:Oh,_;if(mn(i)&&(~i.indexOf("random(")&&(i=co(i)),i.charAt(1)==="="&&(_=ta(h,i)+(Tn(h)||0),(_||_===0)&&(i=_))),!u||h!==i||xu)return!isNaN(h*i)&&i!==""?(_=new Vn(this._pt,e,t,+h||0,i-(h||0),typeof d=="boolean"?k_:nm,0,f),c&&(_.fp=c),o&&_.modifier(o,this,e),this._pt=_):(!d&&!(t in e)&&Ph(t,i),D_.call(this,e,t,h,i,f,l||oi.stringFilter,c))},I_=function(e,t,n,i,s){if(Kt(e)&&(e=$a(e,s,t,n,i)),!qi(e)||e.style&&e.nodeType||An(e)||bp(e))return mn(e)?$a(e,s,t,n,i):e;var a={},o;for(o in e)a[o]=$a(e[o],s,t,n,i);return a},jp=function(e,t,n,i,s,a){var o,l,c,u;if(ei[e]&&(o=new ei[e]).init(s,o.rawVars?t[e]:I_(t[e],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new Vn(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==Qs))for(c=n._ptLookup[n._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Dr,xu,Fh=function r(e,t,n){var i=e.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,_=e._dur,v=e._startAt,p=e._targets,g=e.parent,x=g&&g.data==="nested"?g.vars.targets:p,R=e._overwrite==="auto"&&!wh,M=e.timeline,A=i.easeReverse||d,y,m,S,D,E,L,N,I,U,O,Y,F,q;if(M&&(!h||!s)&&(s="none"),e._ease=ps(s,ao.ease),e._rEase=A&&(ps(A)||e._ease),e._from=!M&&!!i.runBackwards,e._from&&(e.ratio=1),!M||h&&!i.stagger){if(I=p[0]?fs(p[0]).harness:0,F=I&&i[I.prop],y=Bl(i,Lh),v&&(v._zTime<0&&v.progress(1),t<0&&u&&o&&!f?v.render(-1,!0):v.revert(u&&_?_l:a_),v._lazy=0),a){if(Hr(e._startAt=nn.set(p,ui({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!v&&Hn(l),startAt:null,delay:0,onUpdate:c&&function(){return si(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Sn||!o&&!f)&&e._startAt.revert(_l),o&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&_&&!v){if(t&&(o=!1),S=ui({overwrite:!1,data:"isFromStart",lazy:o&&!v&&Hn(l),immediateRender:o,stagger:0,parent:g},y),F&&(S[I.prop]=F),Hr(e._startAt=nn.set(p,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Sn?e._startAt.revert(_l):e._startAt.render(-1,!0)),e._zTime=t,!o)r(e._startAt,Pt,Pt);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&Hn(l)||l&&!_,m=0;m<p.length;m++){if(E=p[m],N=E._gsap||Ih(p)[m]._gsap,e._ptLookup[m]=O={},pu[N.id]&&Or.length&&Ol(),Y=x===p?m:x.indexOf(E),I&&(U=new I).init(E,F||y,e,Y,x)!==!1&&(e._pt=D=new Vn(e._pt,E,U.name,0,1,U.render,U,0,U.priority),U._props.forEach(function(G){O[G]=D}),U.priority&&(L=1)),!I||F)for(S in y)ei[S]&&(U=jp(S,y,e,Y,E,x))?U.priority&&(L=1):O[S]=D=Uh.call(e,E,S,"get",y[S],Y,x,0,i.stringFilter);e._op&&e._op[m]&&e.kill(E,e._op[m]),R&&e._pt&&(Dr=e,Xt.killTweensOf(E,O,e.globalTime(t)),q=!e.parent,Dr=0),e._pt&&l&&(pu[N.id]=1)}L&&rm(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!q,h&&t<=0&&M.render(_i,!0,!0)},N_=function(e,t,n,i,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,h,f;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(u=h[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return xu=1,e.vars[t]="+=0",Fh(e,o),xu=0,l?oo(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+a*u.c,u.c=n-u.s,d.e&&(d.e=Zt(n)+Tn(d.e)),d.b&&(d.b=u.s+Tn(d.b))},U_=function(e,t){var n=e[0]?fs(e[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return t;s=fa({},t);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},F_=function(e,t,n,i){var s=t.ease||i||"power1.inOut",a,o;if(An(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},$a=function(e,t,n,i,s){return Kt(e)?e.call(t,n,i,s):mn(e)&&~e.indexOf("random(")?co(e):e},Hl=Dh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",em={};Gn(Hl+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return em[r]=1});Hl=Hl.split(",");var nn=(function(r){yp(e,r);function e(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:Ya(i))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,_=l.keyframes,v=l.defaults,p=l.scrollTrigger,g=i.parent||Xt,x=(An(n)||bp(n)?_r(n[0]):"length"in i)?[n]:vi(n),R,M,A,y,m,S,D,E;if(o._targets=x.length?Ih(x):oo("GSAP target "+n+" not found. https://gsap.com",!oi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,_||h||Co(c)||Co(u)){i=o.vars;var L=i.easeReverse||i.yoyoEase;if(R=o.timeline=new kn({data:"nested",defaults:v||{},targets:g&&g.data==="nested"?g.vars.targets:x}),R.kill(),R.parent=R._dp=ir(o),R._start=0,h||Co(c)||Co(u)){if(y=x.length,D=h&&Hp(h),qi(h))for(m in h)~Hl.indexOf(m)&&(E||(E={}),E[m]=h[m]);for(M=0;M<y;M++)A=Bl(i,em),A.stagger=0,L&&(A.easeReverse=L),E&&fa(A,E),S=x[M],A.duration=+$a(c,ir(o),M,S,x),A.delay=(+$a(u,ir(o),M,S,x)||0)-o._delay,!h&&y===1&&A.delay&&(o._delay=u=A.delay,o._start+=u,A.delay=0),R.to(S,A,D?D(M,S,x):0),R._ease=mt.none;R.duration()?c=u=0:o.timeline=0}else if(_){Ya(ui(R.vars.defaults,{ease:"none"})),R._ease=ps(_.ease||i.ease||"none");var N=0,I,U,O;if(An(_))_.forEach(function(Y){return R.to(x,Y,">")}),R.duration();else{A={};for(m in _)m==="ease"||m==="easeEach"||F_(m,_[m],A,_.easeEach);for(m in A)for(I=A[m].sort(function(Y,F){return Y.t-F.t}),N=0,M=0;M<I.length;M++)U=I[M],O={ease:U.e,duration:(U.t-(M?I[M-1].t:0))/100*c},O[m]=U.v,R.to(x,O,N),N+=O.duration;R.duration()<c&&R.to({},{duration:c-R.duration()})}}c||o.duration(c=R.duration())}else o.timeline=0;return f===!0&&!wh&&(Dr=ir(o),Xt.killTweensOf(x),Dr=0),Hi(g,ir(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!_&&o._start===Wt(g._time)&&Hn(d)&&f_(ir(o))&&g.data!=="nested")&&(o._tTime=-Pt,o.render(Math.max(0,-u)||0)),p&&Op(ir(o),p),o}var t=e.prototype;return t.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-Pt&&!u?l:i<Pt?0:i,h,f,_,v,p,g,x,R;if(!c)p_(this,i,s,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,R=this.timeline,this._repeat){if(v=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(v*100+i,s,a);if(h=Wt(d%v),d===l?(_=this._repeat,h=c):(p=Wt(d/v),_=~~p,_&&_===p?(h=c,_--):h>c&&(h=c)),g=this._yoyo&&_&1,g&&(h=c-h),p=da(this._tTime,v),h===o&&!a&&this._initted&&_===p)return this._tTime=d,this;_!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&h!==v&&this._initted&&(this._lock=a=1,this.render(Wt(v*_),!0).invalidate()._lock=0)}if(!this._initted){if(Bp(this,u?i:h,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&_!==p))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._rEase){var M=h<o;if(M!==this._inv){var A=M?o:c-o;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=A?(M?-1:1)/A:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(h/c);if(this._from&&(this.ratio=x=1-x),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!p&&(si(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(x,f.d),f=f._next;R&&R.render(i<0?i:R._dur*R._ease(h/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&mu(this,i,s,a),si(this,"onUpdate")),this._repeat&&_!==p&&this.vars.onRepeat&&!s&&this.parent&&si(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&mu(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Hr(this,1),!s&&!(u&&!o)&&(d||o||g)&&(si(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,a,o,l){uo||ii.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Fh(this,c),u=this._ease(c/this._dur),N_(this,i,s,a,o,u,c,l)?this.resetTo(i,s,a,o,1):(lc(this,0),this.parent||Up(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ba(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Sn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Dr&&Dr.vars.overwrite!==!0)._first||Ba(this),this.parent&&a!==this.timeline.totalDuration()&&pa(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?vi(i):o,c=this._ptLookup,u=this._pt,d,h,f,_,v,p,g;if((!s||s==="all")&&u_(o,l))return s==="all"&&(this._pt=0),Ba(this);for(d=this._op=this._op||[],s!=="all"&&(mn(s)&&(v={},Gn(s,function(x){return v[x]=1}),s=v),s=U_(o,s)),g=o.length;g--;)if(~l.indexOf(o[g])){h=c[g],s==="all"?(d[g]=s,_=h,f={}):(f=d[g]=d[g]||{},_=s);for(v in _)p=h&&h[v],p&&((!("kill"in p.d)||p.d.kill(v)===!0)&&ac(this,p,"_pt"),delete h[v]),f!=="all"&&(f[v]=1)}return this._initted&&!this._pt&&u&&Ba(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return Ka(1,arguments)},e.delayedCall=function(i,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,s,a){return Ka(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,a){return Xt.killTweensOf(i,s,a)},e})(ho);ui(nn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Gn("staggerTo,staggerFrom,staggerFromTo",function(r){nn[r]=function(){var e=new kn,t=gu.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Oh=function(e,t,n){return e[t]=n},tm=function(e,t,n){return e[t](n)},O_=function(e,t,n,i){return e[t](i.fp,n)},B_=function(e,t,n){return e.setAttribute(t,n)},Bh=function(e,t){return Kt(e[t])?tm:Ah(e[t])&&e.setAttribute?B_:Oh},nm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},k_=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},im=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},kh=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},z_=function(e,t,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(e,t,n),s=a},H_=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?ac(this,t,"_pt"):t.dep||(n=1),t=i;return!n},G_=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},rm=function(e){for(var t=e._pt,n,i,s,a;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=s},Vn=(function(){function r(t,n,i,s,a,o,l,c,u){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||nm,this.d=l||this,this.set=c||Oh,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=G_,this.m=n,this.mt=s,this.tween=i},r})();Gn(Dh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Lh[r]=1});ci.TweenMax=ci.TweenLite=nn;ci.TimelineLite=ci.TimelineMax=kn;Xt=new kn({sortChildren:!1,defaults:ao,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});oi.stringFilter=Zp;var ms=[],xl={},V_=[],Nf=0,W_=0,xc=function(e){return(xl[e]||V_).map(function(t){return t()})},fo=function(){var e=Date.now(),t=[];e-Nf>2&&(xc("matchMediaInit"),ms.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=Oi.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),xc("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Nf=e,xc("matchMedia"))},sm=(function(){function r(t,n){this.selector=n&&_u(n),this.data=[],this._r=[],this.isReverted=!1,this.id=W_++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Kt(n)&&(s=i,i=n,n=Kt);var a=this,o=function(){var c=Ht,u=a.selector,d;return c&&c!==a&&c.data.push(a),s&&(a.selector=_u(s)),Ht=a,d=i.apply(a,arguments),Kt(d)&&a._r.push(d),Ht=c,a.selector=u,a.isReverted=!1,d};return a.last=o,n===Kt?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=Ht;Ht=null,n(this),Ht=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof nn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof kn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof nn)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=ms.length;a--;)ms[a].id===this.id&&ms.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(fo):o.removeEventListener("change",fo)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),X_=(function(){function r(t){this.contexts=[],this.scope=t,Ht&&Ht.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){qi(n)||(n={matches:n});var a=new sm(0,s||this.scope),o=a.conditions={},l,c,u;Ht&&!a.selector&&(a.selector=Ht.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=Oi.matchMedia(n[c]),l&&(ms.indexOf(a)<0&&ms.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(fo):l.addEventListener("change",fo),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Gl={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Yp(i)})},timeline:function(e){return new kn(e)},getTweensOf:function(e,t){return Xt.getTweensOf(e,t)},getProperty:function(e,t,n,i){mn(e)&&(e=vi(e)[0]);var s=fs(e||{}).get,a=n?Np:Ip;return n==="native"&&(n=""),e&&(t?a((ei[t]&&ei[t].get||s)(e,t,n,i)):function(o,l,c){return a((ei[o]&&ei[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=vi(e),e.length>1){var i=e.map(function(u){return qn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}e=e[0]||{};var a=ei[t],o=fs(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;Qs._pt=0,d.init(e,n?u+n:u,Qs,0,[e]),d.render(1,d),Qs._pt&&kh(1,Qs)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,s=qn.to(e,ui((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return Xt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ps(e.ease,ao.ease)),Cf(ao,e||{})},config:function(e){return Cf(oi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!ei[o]&&!ci[o]&&oo(t+" effect requires "+o+" plugin.")}),mc[t]=function(o,l,c){return n(vi(o),ui(l||{},s),c)},a&&(kn.prototype[t]=function(o,l,c){return this.add(mc[t](o,qi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){mt[e]=ps(t)},parseEase:function(e,t){return arguments.length?ps(e,t):mt},getById:function(e){return Xt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new kn(e),i,s;for(n.smoothChildTiming=Hn(e.smoothChildTiming),Xt.remove(n),n._dp=0,n._time=n._tTime=Xt._time,i=Xt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof nn&&i.vars.onComplete===i._targets[0]))&&Hi(n,i,i._start-i._delay),i=s;return Hi(Xt,n,0),n},context:function(e,t){return e?new sm(e,t):Ht},matchMedia:function(e){return new X_(e)},matchMediaRefresh:function(){return ms.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||fo()},addEventListener:function(e,t){var n=xl[e]||(xl[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=xl[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:y_,wrapYoyo:E_,distribute:Hp,random:Vp,snap:Gp,normalize:M_,getUnit:Tn,clamp:__,splitColor:Kp,toArray:vi,selector:_u,mapRange:Xp,pipe:x_,unitize:S_,interpolate:b_,shuffle:zp},install:Rp,effects:mc,ticker:ii,updateRoot:kn.updateRoot,plugins:ei,globalTimeline:Xt,core:{PropTween:Vn,globals:Cp,Tween:nn,Timeline:kn,Animation:ho,getCache:fs,_removeLinkedListItem:ac,reverting:function(){return Sn},context:function(e){return e&&Ht&&(Ht.data.push(e),e._ctx=Ht),Ht},suppressOverwrites:function(e){return wh=e}}};Gn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Gl[r]=nn[r]});ii.add(kn.updateRoot);Qs=Gl.to({},{duration:0});var q_=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Y_=function(e,t){var n=e._targets,i,s,a;for(i in t)for(s=n.length;s--;)a=e._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=q_(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[s],i))},Sc=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(mn(s)&&(l={},Gn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}Y_(o,s)}}}},qn=Gl.registerPlugin({name:"attr",init:function(e,t,n,i,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)Sn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Sc("roundProps",vu),Sc("modifiers"),Sc("snap",Gp))||Gl;nn.version=kn.version=qn.version="3.15.1";Ap=1;Rh()&&ma();mt.Power0;mt.Power1;mt.Power2;mt.Power3;mt.Power4;mt.Linear;mt.Quad;mt.Cubic;mt.Quart;mt.Quint;mt.Strong;mt.Elastic;mt.Back;mt.SteppedEase;mt.Bounce;mt.Sine;mt.Expo;mt.Circ;var Uf,Ir,na,zh,us,Ff,Hh,K_=function(){return typeof window<"u"},vr={},rs=180/Math.PI,ia=Math.PI/180,Rs=Math.atan2,Of=1e8,Gh=/([A-Z])/g,$_=/(left|right|width|margin|padding|x)/i,Z_=/[\s,\(]\S/,Gi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Su=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},J_=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Q_=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},j_=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},e0=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},am=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},om=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},t0=function(e,t,n){return e.style[t]=n},n0=function(e,t,n){return e.style.setProperty(t,n)},i0=function(e,t,n){return e._gsap[t]=n},r0=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},s0=function(e,t,n,i,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},a0=function(e,t,n,i,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},Yt="transform",Wn=Yt+"Origin",o0=function r(e,t){var n=this,i=this.target,s=i.style,a=i._gsap;if(e in vr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Gi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=sr(i,o)}):this.tfm[e]=a.x?a[e]:sr(i,e),e===Wn&&(this.tfm.zOrigin=a.zOrigin);else return Gi.transform.split(",").forEach(function(o){return r.call(n,o,t)});if(this.props.indexOf(Yt)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Wn,t,"")),e=Yt}(s||t)&&this.props.push(e,t,s[e])},lm=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},l0=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Gh,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Hh(),(!s||!s.isStart)&&!n[Yt]&&(lm(n),i.zOrigin&&n[Wn]&&(n[Wn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},cm=function(e,t){var n={target:e,props:[],revert:l0,save:o0};return e._gsap||qn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},um,Mu=function(e,t){var n=Ir.createElementNS?Ir.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Ir.createElement(e);return n&&n.style?n:Ir.createElement(e)},ai=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Gh,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,ga(t)||t,1)||""},Bf="O,Moz,ms,Ms,Webkit".split(","),ga=function(e,t,n){var i=t||us,s=i.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Bf[a]+e in s););return a<0?null:(a===3?"ms":a>=0?Bf[a]:"")+e},yu=function(){K_()&&window.document&&(Uf=window,Ir=Uf.document,na=Ir.documentElement,us=Mu("div")||{style:{}},Mu("div"),Yt=ga(Yt),Wn=Yt+"Origin",us.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",um=!!ga("perspective"),Hh=qn.core.reverting,zh=1)},kf=function(e){var t=e.ownerSVGElement,n=Mu("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),na.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),na.removeChild(n),s},zf=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},hm=function(e){var t,n;try{t=e.getBBox()}catch{t=kf(e),n=1}return t&&(t.width||t.height)||n||(t=kf(e)),t&&!t.width&&!t.x&&!t.y?{x:+zf(e,["x","cx","x1"])||0,y:+zf(e,["y","cy","y1"])||0,width:0,height:0}:t},fm=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&hm(e))},Gr=function(e,t){if(t){var n=e.style,i;t in vr&&t!==Wn&&(t=Yt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Gh,"-$1").toLowerCase())):n.removeAttribute(t)}},Nr=function(e,t,n,i,s,a){var o=new Vn(e._pt,t,n,0,1,a?om:am);return e._pt=o,o.b=i,o.e=s,e._props.push(n),o},Hf={deg:1,rad:1,turn:1},c0={grid:1,flex:1},Vr=function r(e,t,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=us.style,l=$_.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",_,v,p,g;if(i===a||!s||Hf[i]||Hf[a])return s;if(a!=="px"&&!h&&(s=r(e,t,n,"px")),g=e.getCTM&&fm(e),(f||a==="%")&&(vr[t]||~t.indexOf("adius")))return _=g?e.getBBox()[l?"width":"height"]:e[u],Zt(f?s/_*d:s/100*_);if(o[l?"width":"height"]=d+(h?a:i),v=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(v=(e.ownerSVGElement||{}).parentNode),(!v||v===Ir||!v.appendChild)&&(v=Ir.body),p=v._gsap,p&&f&&p.width&&l&&p.time===ii.time&&!p.uncache)return Zt(s/p.width*d);if(f&&(t==="height"||t==="width")){var x=e.style[t];e.style[t]=d+i,_=e[u],x?e.style[t]=x:Gr(e,t)}else(f||a==="%")&&!c0[ai(v,"display")]&&(o.position=ai(e,"position")),v===e&&(o.position="static"),v.appendChild(us),_=us[u],v.removeChild(us),o.position="absolute";return l&&f&&(p=fs(v),p.time=ii.time,p.width=v[u]),Zt(h?_*s/d:_&&s?d/_*s:0)},sr=function(e,t,n,i){var s;return zh||yu(),t in Gi&&t!=="transform"&&(t=Gi[t],~t.indexOf(",")&&(t=t.split(",")[0])),vr[t]&&t!=="transform"?(s=mo(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Wl(ai(e,Wn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Vl[t]&&Vl[t](e,t,n)||ai(e,t)||Lp(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Vr(e,t,s,n)+n:s},u0=function(e,t,n,i){if(!n||n==="none"){var s=ga(t,e,1),a=s&&ai(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=ai(e,"borderTopColor"))}var o=new Vn(this._pt,e.style,t,0,1,im),l=0,c=0,u,d,h,f,_,v,p,g,x,R,M,A;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=ai(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(v=e.style[t],e.style[t]=i,i=ai(e,t)||i,v?e.style[t]=v:Gr(e,t)),u=[n,i],Zp(u),n=u[0],i=u[1],h=n.match(Js)||[],A=i.match(Js)||[],A.length){for(;d=Js.exec(i);)p=d[0],x=i.substring(l,d.index),_?_=(_+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(_=1),p!==(v=h[c++]||"")&&(f=parseFloat(v)||0,M=v.substr((f+"").length),p.charAt(1)==="="&&(p=ta(f,p)+M),g=parseFloat(p),R=p.substr((g+"").length),l=Js.lastIndex-R.length,R||(R=R||oi.units[t]||M,l===i.length&&(i+=R,o.e+=R)),M!==R&&(f=Vr(e,t,v,R)||0),o._pt={_next:o._pt,p:x||c===1?x:",",s:f,c:g-f,m:_&&_<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?om:am;return wp.test(i)&&(o.e=0),this._pt=o,o},Gf={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},h0=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Gf[n]||n,t[1]=Gf[i]||i,t.join(" ")},f0=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],vr[o]&&(l=1,o=o==="transformOrigin"?Wn:Yt),Gr(n,o);l&&(Gr(n,Yt),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",mo(n,1),a.uncache=1,lm(i)))}},Vl={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var a=e._pt=new Vn(e._pt,t,n,0,0,f0);return a.u=i,a.pr=-10,a.tween=s,e._props.push(n),1}}},po=[1,0,0,1,0,0],dm={},pm=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Vf=function(e){var t=ai(e,Yt);return pm(t)?po:t.substr(7).match(Tp).map(Zt)},Vh=function(e,t){var n=e._gsap||fs(e),i=e.style,s=Vf(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?po:s):(s===po&&!e.offsetParent&&e!==na&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,na.appendChild(e)),s=Vf(e),l?i.display=l:Gr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):na.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Eu=function(e,t,n,i,s,a){var o=e._gsap,l=s||Vh(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,h=o.yOffset||0,f=l[0],_=l[1],v=l[2],p=l[3],g=l[4],x=l[5],R=t.split(" "),M=parseFloat(R[0])||0,A=parseFloat(R[1])||0,y,m,S,D;n?l!==po&&(m=f*p-_*v)&&(S=M*(p/m)+A*(-v/m)+(v*x-p*g)/m,D=M*(-_/m)+A*(f/m)-(f*x-_*g)/m,M=S,A=D):(y=hm(e),M=y.x+(~R[0].indexOf("%")?M/100*y.width:M),A=y.y+(~(R[1]||R[0]).indexOf("%")?A/100*y.height:A)),i||i!==!1&&o.smooth?(g=M-c,x=A-u,o.xOffset=d+(g*f+x*v)-g,o.yOffset=h+(g*_+x*p)-x):o.xOffset=o.yOffset=0,o.xOrigin=M,o.yOrigin=A,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[Wn]="0px 0px",a&&(Nr(a,o,"xOrigin",c,M),Nr(a,o,"yOrigin",u,A),Nr(a,o,"xOffset",d,o.xOffset),Nr(a,o,"yOffset",h,o.yOffset)),e.setAttribute("data-svg-origin",M+" "+A)},mo=function(e,t){var n=e._gsap||new Qp(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=ai(e,Wn)||"0",u,d,h,f,_,v,p,g,x,R,M,A,y,m,S,D,E,L,N,I,U,O,Y,F,q,G,P,ce,oe,Fe,$,pe;return u=d=h=v=p=g=x=R=M=0,f=_=1,n.svg=!!(e.getCTM&&fm(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Yt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Yt]!=="none"?l[Yt]:"")),i.scale=i.rotate=i.translate="none"),m=Vh(e,n.svg),n.svg&&(n.uncache?(q=e.getBBox(),c=n.xOrigin-q.x+"px "+(n.yOrigin-q.y)+"px",F=""):F=!t&&e.getAttribute("data-svg-origin"),Eu(e,F||c,!!F||n.originIsAbsolute,n.smooth!==!1,m)),A=n.xOrigin||0,y=n.yOrigin||0,m!==po&&(L=m[0],N=m[1],I=m[2],U=m[3],u=O=m[4],d=Y=m[5],m.length===6?(f=Math.sqrt(L*L+N*N),_=Math.sqrt(U*U+I*I),v=L||N?Rs(N,L)*rs:0,x=I||U?Rs(I,U)*rs+v:0,x&&(_*=Math.abs(Math.cos(x*ia))),n.svg&&(u-=A-(A*L+y*I),d-=y-(A*N+y*U))):(pe=m[6],Fe=m[7],P=m[8],ce=m[9],oe=m[10],$=m[11],u=m[12],d=m[13],h=m[14],S=Rs(pe,oe),p=S*rs,S&&(D=Math.cos(-S),E=Math.sin(-S),F=O*D+P*E,q=Y*D+ce*E,G=pe*D+oe*E,P=O*-E+P*D,ce=Y*-E+ce*D,oe=pe*-E+oe*D,$=Fe*-E+$*D,O=F,Y=q,pe=G),S=Rs(-I,oe),g=S*rs,S&&(D=Math.cos(-S),E=Math.sin(-S),F=L*D-P*E,q=N*D-ce*E,G=I*D-oe*E,$=U*E+$*D,L=F,N=q,I=G),S=Rs(N,L),v=S*rs,S&&(D=Math.cos(S),E=Math.sin(S),F=L*D+N*E,q=O*D+Y*E,N=N*D-L*E,Y=Y*D-O*E,L=F,O=q),p&&Math.abs(p)+Math.abs(v)>359.9&&(p=v=0,g=180-g),f=Zt(Math.sqrt(L*L+N*N+I*I)),_=Zt(Math.sqrt(Y*Y+pe*pe)),S=Rs(O,Y),x=Math.abs(S)>2e-4?S*rs:0,M=$?1/($<0?-$:$):0),n.svg&&(F=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!pm(ai(e,Yt)),F&&e.setAttribute("transform",F))),Math.abs(x)>90&&Math.abs(x)<270&&(s?(f*=-1,x+=v<=0?180:-180,v+=v<=0?180:-180):(_*=-1,x+=x<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=h+a,n.scaleX=Zt(f),n.scaleY=Zt(_),n.rotation=Zt(v)+o,n.rotationX=Zt(p)+o,n.rotationY=Zt(g)+o,n.skewX=x+o,n.skewY=R+o,n.transformPerspective=M+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Wn]=Wl(c)),n.xOffset=n.yOffset=0,n.force3D=oi.force3D,n.renderTransform=n.svg?p0:um?mm:d0,n.uncache=0,n},Wl=function(e){return(e=e.split(" "))[0]+" "+e[1]},Mc=function(e,t,n){var i=Tn(t);return Zt(parseFloat(t)+parseFloat(Vr(e,"x",n+"px",i)))+i},d0=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,mm(e,t)},Zr="0deg",Aa="0px",Jr=") ",mm=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,_=n.scaleX,v=n.scaleY,p=n.transformPerspective,g=n.force3D,x=n.target,R=n.zOrigin,M="",A=g==="auto"&&e&&e!==1||g===!0;if(R&&(d!==Zr||u!==Zr)){var y=parseFloat(u)*ia,m=Math.sin(y),S=Math.cos(y),D;y=parseFloat(d)*ia,D=Math.cos(y),a=Mc(x,a,m*D*-R),o=Mc(x,o,-Math.sin(y)*-R),l=Mc(x,l,S*D*-R+R)}p!==Aa&&(M+="perspective("+p+Jr),(i||s)&&(M+="translate("+i+"%, "+s+"%) "),(A||a!==Aa||o!==Aa||l!==Aa)&&(M+=l!==Aa||A?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Jr),c!==Zr&&(M+="rotate("+c+Jr),u!==Zr&&(M+="rotateY("+u+Jr),d!==Zr&&(M+="rotateX("+d+Jr),(h!==Zr||f!==Zr)&&(M+="skew("+h+", "+f+Jr),(_!==1||v!==1)&&(M+="scale("+_+", "+v+Jr),x.style[Yt]=M||"translate(0, 0)"},p0=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,_=n.xOrigin,v=n.yOrigin,p=n.xOffset,g=n.yOffset,x=n.forceCSS,R=parseFloat(a),M=parseFloat(o),A,y,m,S,D;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ia,c*=ia,A=Math.cos(l)*d,y=Math.sin(l)*d,m=Math.sin(l-c)*-h,S=Math.cos(l-c)*h,c&&(u*=ia,D=Math.tan(c-u),D=Math.sqrt(1+D*D),m*=D,S*=D,u&&(D=Math.tan(u),D=Math.sqrt(1+D*D),A*=D,y*=D)),A=Zt(A),y=Zt(y),m=Zt(m),S=Zt(S)):(A=d,S=h,y=m=0),(R&&!~(a+"").indexOf("px")||M&&!~(o+"").indexOf("px"))&&(R=Vr(f,"x",a,"px"),M=Vr(f,"y",o,"px")),(_||v||p||g)&&(R=Zt(R+_-(_*A+v*m)+p),M=Zt(M+v-(_*y+v*S)+g)),(i||s)&&(D=f.getBBox(),R=Zt(R+i/100*D.width),M=Zt(M+s/100*D.height)),D="matrix("+A+","+y+","+m+","+S+","+R+","+M+")",f.setAttribute("transform",D),x&&(f.style[Yt]=D)},m0=function(e,t,n,i,s){var a=360,o=mn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?rs:1),c=l-i,u=i+c+"deg",d,h;return o&&(d=s.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*Of)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*Of)%a-~~(c/a)*a)),e._pt=h=new Vn(e._pt,t,n,i,c,J_),h.e=u,h.u="deg",e._props.push(n),h},Wf=function(e,t){for(var n in t)e[n]=t[n];return e},g0=function(e,t,n){var i=Wf({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,d,h,f,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Yt]=t,o=mo(n,1),Gr(n,Yt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Yt],a[Yt]=t,o=mo(n,1),a[Yt]=c);for(l in vr)c=i[l],u=o[l],c!==u&&s.indexOf(l)<0&&(f=Tn(c),_=Tn(u),d=f!==_?Vr(n,l,c,_):parseFloat(c),h=parseFloat(u),e._pt=new Vn(e._pt,o,l,d,h-d,Su),e._pt.u=_||0,e._props.push(l));Wf(o,i)};Gn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",a=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(o){return e<2?r+o:"border"+o+r});Vl[e>1?"border"+r:r]=function(o,l,c,u,d){var h,f;if(arguments.length<4)return h=a.map(function(_){return sr(o,_,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},a.forEach(function(_,v){return f[_]=h[v]=h[v]||h[(v-1)/2|0]}),o.init(l,f,d)}});var gm={name:"css",register:yu,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var a=this._props,o=e.style,l=n.vars.startAt,c,u,d,h,f,_,v,p,g,x,R,M,A,y,m,S,D;zh||yu(),this.styles=this.styles||cm(e),S=this.styles.props,this.tween=n;for(v in t)if(v!=="autoRound"&&(u=t[v],!(ei[v]&&jp(v,t,n,i,e,s)))){if(f=typeof u,_=Vl[v],f==="function"&&(u=u.call(n,i,e,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=co(u)),_)_(this,e,v,u,n)&&(m=1);else if(v.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(v)+"").trim(),u+="",Br.lastIndex=0,Br.test(c)||(p=Tn(c),g=Tn(u),g?p!==g&&(c=Vr(e,v,c,g)+g):p&&(u+=p)),this.add(o,"setProperty",c,u,i,s,0,0,v),a.push(v),S.push(v,0,o[v]);else if(f!=="undefined"){if(l&&v in l?(c=typeof l[v]=="function"?l[v].call(n,i,e,s):l[v],mn(c)&&~c.indexOf("random(")&&(c=co(c)),Tn(c+"")||c==="auto"||(c+=oi.units[v]||Tn(sr(e,v))||""),(c+"").charAt(1)==="="&&(c=sr(e,v))):c=sr(e,v),h=parseFloat(c),x=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),x&&(u=u.substr(2)),d=parseFloat(u),v in Gi&&(v==="autoAlpha"&&(h===1&&sr(e,"visibility")==="hidden"&&d&&(h=0),S.push("visibility",0,o.visibility),Nr(this,o,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),v!=="scale"&&v!=="transform"&&(v=Gi[v],~v.indexOf(",")&&(v=v.split(",")[0]))),R=v in vr,R){if(this.styles.save(v),D=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=ai(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var E=e.style.perspective;e.style.perspective=u,u=ai(e,"perspective"),E?e.style.perspective=E:Gr(e,"perspective")}d=parseFloat(u)}if(M||(A=e._gsap,A.renderTransform&&!t.parseTransform||mo(e,t.parseTransform),y=t.smoothOrigin!==!1&&A.smooth,M=this._pt=new Vn(this._pt,o,Yt,0,1,A.renderTransform,A,0,-1),M.dep=1),v==="scale")this._pt=new Vn(this._pt,A,"scaleY",A.scaleY,(x?ta(A.scaleY,x+d):d)-A.scaleY||0,Su),this._pt.u=0,a.push("scaleY",v),v+="X";else if(v==="transformOrigin"){S.push(Wn,0,o[Wn]),u=h0(u),A.svg?Eu(e,u,0,y,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==A.zOrigin&&Nr(this,A,"zOrigin",A.zOrigin,g),Nr(this,o,v,Wl(c),Wl(u)));continue}else if(v==="svgOrigin"){Eu(e,u,1,y,0,this);continue}else if(v in dm){m0(this,A,v,h,x?ta(h,x+u):u);continue}else if(v==="smoothOrigin"){Nr(this,A,"smooth",A.smooth,u);continue}else if(v==="force3D"){A[v]=u;continue}else if(v==="transform"){g0(this,u,e);continue}}else v in o||(v=ga(v)||v);if(R||(d||d===0)&&(h||h===0)&&!Z_.test(u)&&v in o)p=(c+"").substr((h+"").length),d||(d=0),g=Tn(u)||(v in oi.units?oi.units[v]:p),p!==g&&(h=Vr(e,v,c,g)),this._pt=new Vn(this._pt,R?A:o,v,h,(x?ta(h,x+d):d)-h,!R&&(g==="px"||v==="zIndex")&&t.autoRound!==!1?e0:Su),this._pt.u=g||0,R&&D!==u?(this._pt.b=c,this._pt.e=D,this._pt.r=j_):p!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=Q_);else if(v in o)u0.call(this,e,v,c,x?x+u:u);else if(v in e)this.add(e,v,c||e[v],x?x+u:u,i,s);else if(v!=="parseTransform"){Ph(v,u);continue}R||(v in o?S.push(v,0,o[v]):typeof e[v]=="function"?S.push(v,2,e[v]()):S.push(v,1,c||e[v])),a.push(v)}}m&&rm(this)},render:function(e,t){if(t.tween._time||!Hh())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:sr,aliases:Gi,getSetter:function(e,t,n){var i=Gi[t];return i&&i.indexOf(",")<0&&(t=i),t in vr&&t!==Wn&&(e._gsap.x||sr(e,"x"))?n&&Ff===n?t==="scale"?r0:i0:(Ff=n||{})&&(t==="scale"?s0:a0):e.style&&!Ah(e.style[t])?t0:~t.indexOf("-")?n0:Bh(e,t)},core:{_removeProperty:Gr,_getMatrix:Vh}};qn.utils.checkPrefix=ga;qn.core.getStyleSaver=cm;(function(r,e,t,n){var i=Gn(r+","+e+","+t,function(s){vr[s]=1});Gn(e,function(s){oi.units[s]="deg",dm[s]=1}),Gi[i[13]]=r+","+e,Gn(n,function(s){var a=s.split(":");Gi[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Gn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){oi.units[r]="px"});qn.registerPlugin(gm);var go=qn.registerPlugin(gm)||qn;go.core.Tween;function _0(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function v0(r,e,t){return e&&_0(r.prototype,e),r}var xn,Sl,zn,Ur,Fr,ra,_m,ss,sa,vm,ur,Ai,xm,Sm=function(){return xn||typeof window<"u"&&(xn=window.gsap)&&xn.registerPlugin&&xn},Mm=1,js=[],tt=[],Wi=[],Za=Date.now,bu=function(e,t){return t},x0=function(){var e=sa.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,tt),i.push.apply(i,Wi),tt=n,Wi=i,bu=function(a,o){return t[a](o)}},kr=function(e,t){return~Wi.indexOf(e)&&Wi[Wi.indexOf(e)+1][t]},Ja=function(e){return!!~vm.indexOf(e)},Cn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Rn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Po="scrollLeft",Lo="scrollTop",Tu=function(){return ur&&ur.isPressed||tt.cache++},Xl=function(e,t){var n=function i(s){if(s||s===0){Mm&&zn.history.scrollRestoration!=="manual"&&(zn.history.scrollRestoration="manual");var a=ur&&ur.isPressed;s=i.v=Math.round(s)||(ur&&ur.iOS?1:0),e(s),i.cacheID=tt.cache,a&&bu("ss",s)}else(t||tt.cache!==i.cacheID||bu("ref"))&&(i.cacheID=tt.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},Nn={s:Po,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Xl(function(r){return arguments.length?zn.scrollTo(r,on.sc()):zn.pageXOffset||Ur[Po]||Fr[Po]||ra[Po]||0})},on={s:Lo,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Nn,sc:Xl(function(r){return arguments.length?zn.scrollTo(Nn.sc(),r):zn.pageYOffset||Ur[Lo]||Fr[Lo]||ra[Lo]||0})},Bn=function(e,t){return(t&&t._ctx&&t._ctx.selector||xn.utils.toArray)(e)[0]||(typeof e=="string"&&xn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},S0=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Wr=function(e,t){var n=t.s,i=t.sc;Ja(e)&&(e=Ur.scrollingElement||Fr);var s=tt.indexOf(e),a=i===on.sc?1:2;!~s&&(s=tt.push(e)-1),tt[s+a]||Cn(e,"scroll",Tu);var o=tt[s+a],l=o||(tt[s+a]=Xl(kr(e,n),!0)||(Ja(e)?i:Xl(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,o||(l.smooth=xn.getProperty(e,"scrollBehavior")==="smooth"),l},wu=function(e,t,n){var i=e,s=e,a=Za(),o=a,l=t||50,c=Math.max(500,l*3),u=function(_,v){var p=Za();v||p-a>l?(s=i,i=_,o=a,a=p):n?i+=_:i=s+(_-s)/(p-o)*(a-o)},d=function(){s=i=n?0:i,o=a=0},h=function(_){var v=o,p=s,g=Za();return(_||_===0)&&_!==i&&u(_),a===o||g-o>c?0:(i+(n?p:-p))/((n?g:a)-v)*1e3};return{update:u,reset:d,getVelocity:h}},Ra=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Xf=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},ym=function(){sa=xn.core.globals().ScrollTrigger,sa&&sa.core&&x0()},Em=function(e){return xn=e||Sm(),!Sl&&xn&&typeof document<"u"&&document.body&&(zn=window,Ur=document,Fr=Ur.documentElement,ra=Ur.body,vm=[zn,Ur,Fr,ra],xn.utils.clamp,xm=xn.core.context||function(){},ss="onpointerenter"in ra?"pointer":"mouse",_m=Jt.isTouch=zn.matchMedia&&zn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in zn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ai=Jt.eventTypes=("ontouchstart"in Fr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Fr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Mm=0},500),Sl=1),sa||ym(),Sl};Nn.op=on;tt.cache=0;var Jt=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){Sl||Em(xn)||console.warn("Please gsap.registerPlugin(Observer)"),sa||ym();var i=n.tolerance,s=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,h=n.onStopDelay,f=n.ignore,_=n.wheelSpeed,v=n.event,p=n.onDragStart,g=n.onDragEnd,x=n.onDrag,R=n.onPress,M=n.onRelease,A=n.onRight,y=n.onLeft,m=n.onUp,S=n.onDown,D=n.onChangeX,E=n.onChangeY,L=n.onChange,N=n.onToggleX,I=n.onToggleY,U=n.onHover,O=n.onHoverEnd,Y=n.onMove,F=n.ignoreCheck,q=n.isNormalizer,G=n.onGestureStart,P=n.onGestureEnd,ce=n.onWheel,oe=n.onEnable,Fe=n.onDisable,$=n.onClick,pe=n.scrollSpeed,_e=n.capture,Ee=n.allowClicks,fe=n.lockAxis,De=n.onLockAxis;this.target=o=Bn(o)||Fr,this.vars=n,f&&(f=xn.utils.toArray(f)),i=i||1e-9,s=s||0,_=_||1,pe=pe||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(zn.getComputedStyle(ra).lineHeight)||22);var gt,Se,Ge,Ne,Ie,lt,$e,Q=this,qe=0,kt=0,Mt=n.passive||!u&&n.passive!==!1,Qe=Wr(o,Nn),Lt=Wr(o,on),yt=Qe(),k=Lt(),nt=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Ai[0]==="pointerdown",it=Ja(o),ke=o.ownerDocument||Ur,ve=[0,0,0],rt=[0,0,0],Le=0,Be=function(){return Le=Za()},C=function(ue,Z){return(Q.event=ue)&&f&&S0(ue.target,f)||Z&&nt&&ue.pointerType!=="touch"||F&&F(ue,Z)},T=function(){Q._vx.reset(),Q._vy.reset(),Se.pause(),d&&d(Q)},H=function(){var ue=Q.deltaX=Xf(ve),Z=Q.deltaY=Xf(rt),te=Math.abs(ue)>=i,le=Math.abs(Z)>=i;L&&(te||le)&&L(Q,ue,Z,ve,rt),te&&(A&&Q.deltaX>0&&A(Q),y&&Q.deltaX<0&&y(Q),D&&D(Q),N&&Q.deltaX<0!=qe<0&&N(Q),qe=Q.deltaX,ve[0]=ve[1]=ve[2]=0),le&&(S&&Q.deltaY>0&&S(Q),m&&Q.deltaY<0&&m(Q),E&&E(Q),I&&Q.deltaY<0!=kt<0&&I(Q),kt=Q.deltaY,rt[0]=rt[1]=rt[2]=0),(Ne||Ge)&&(Y&&Y(Q),Ge&&(p&&Ge===1&&p(Q),x&&x(Q),Ge=0),Ne=!1),lt&&!(lt=!1)&&De&&De(Q),Ie&&(ce(Q),Ie=!1),gt=0},he=function(ue,Z,te){ve[te]+=ue,rt[te]+=Z,Q._vx.update(ue),Q._vy.update(Z),c?gt||(gt=requestAnimationFrame(H)):H()},se=function(ue,Z){fe&&!$e&&(Q.axis=$e=Math.abs(ue)>Math.abs(Z)?"x":"y",lt=!0),$e!=="y"&&(ve[2]+=ue,Q._vx.update(ue,!0)),$e!=="x"&&(rt[2]+=Z,Q._vy.update(Z,!0)),c?gt||(gt=requestAnimationFrame(H)):H()},me=function(ue){if(!C(ue,1)){ue=Ra(ue,u);var Z=ue.clientX,te=ue.clientY,le=Z-Q.x,ne=te-Q.y,ge=Q.isDragging;Q.x=Z,Q.y=te,(ge||(le||ne)&&(Math.abs(Q.startX-Z)>=s||Math.abs(Q.startY-te)>=s))&&(Ge||(Ge=ge?2:1),ge||(Q.isDragging=!0),se(le,ne))}},xe=Q.onPress=function(re){C(re,1)||re&&re.button||(Q.axis=$e=null,Se.pause(),Q.isPressed=!0,re=Ra(re),qe=kt=0,Q.startX=Q.x=re.clientX,Q.startY=Q.y=re.clientY,Q._vx.reset(),Q._vy.reset(),Cn(q?o:ke,Ai[1],me,Mt,!0),Q.deltaX=Q.deltaY=0,R&&R(Q))},X=Q.onRelease=function(re){if(!C(re,1)){Rn(q?o:ke,Ai[1],me,!0);var ue=!isNaN(Q.y-Q.startY),Z=Q.isDragging,te=Z&&(Math.abs(Q.x-Q.startX)>3||Math.abs(Q.y-Q.startY)>3),le=Ra(re);!te&&ue&&(Q._vx.reset(),Q._vy.reset(),u&&Ee&&xn.delayedCall(.08,function(){if(Za()-Le>300&&!re.defaultPrevented){if(re.target.click)re.target.click();else if(ke.createEvent){var ne=ke.createEvent("MouseEvents");ne.initMouseEvent("click",!0,!0,zn,1,le.screenX,le.screenY,le.clientX,le.clientY,!1,!1,!1,!1,0,null),re.target.dispatchEvent(ne)}}})),Q.isDragging=Q.isGesturing=Q.isPressed=!1,d&&Z&&!q&&Se.restart(!0),Ge&&H(),g&&Z&&g(Q),M&&M(Q,te)}},ie=function(ue){return ue.touches&&ue.touches.length>1&&(Q.isGesturing=!0)&&G(ue,Q.isDragging)},de=function(){return(Q.isGesturing=!1)||P(Q)},be=function(ue){if(!C(ue)){var Z=Qe(),te=Lt();he((Z-yt)*pe,(te-k)*pe,1),yt=Z,k=te,d&&Se.restart(!0)}},b=function(ue){if(!C(ue)){ue=Ra(ue,u),ce&&(Ie=!0);var Z=(ue.deltaMode===1?l:ue.deltaMode===2?zn.innerHeight:1)*_;he(ue.deltaX*Z,ue.deltaY*Z,0),d&&!q&&Se.restart(!0)}},z=function(ue){if(!C(ue)){var Z=ue.clientX,te=ue.clientY,le=Z-Q.x,ne=te-Q.y;Q.x=Z,Q.y=te,Ne=!0,d&&Se.restart(!0),(le||ne)&&se(le,ne)}},W=function(ue){Q.event=ue,U(Q)},j=function(ue){Q.event=ue,O(Q)},ae=function(ue){return C(ue)||Ra(ue,u)&&$(Q)};Se=Q._dc=xn.delayedCall(h||.25,T).pause(),Q.deltaX=Q.deltaY=0,Q._vx=wu(0,50,!0),Q._vy=wu(0,50,!0),Q.scrollX=Qe,Q.scrollY=Lt,Q.isDragging=Q.isGesturing=Q.isPressed=!1,xm(this),Q.enable=function(re){return Q.isEnabled||(Cn(it?ke:o,"scroll",Tu),a.indexOf("scroll")>=0&&Cn(it?ke:o,"scroll",be,Mt,_e),a.indexOf("wheel")>=0&&Cn(o,"wheel",b,Mt,_e),(a.indexOf("touch")>=0&&_m||a.indexOf("pointer")>=0)&&(Cn(o,Ai[0],xe,Mt,_e),Cn(ke,Ai[2],X),Cn(ke,Ai[3],X),Ee&&Cn(o,"click",Be,!0,!0),$&&Cn(o,"click",ae),G&&Cn(ke,"gesturestart",ie),P&&Cn(ke,"gestureend",de),U&&Cn(o,ss+"enter",W),O&&Cn(o,ss+"leave",j),Y&&Cn(o,ss+"move",z)),Q.isEnabled=!0,Q.isDragging=Q.isGesturing=Q.isPressed=Ne=Ge=!1,Q._vx.reset(),Q._vy.reset(),yt=Qe(),k=Lt(),re&&re.type&&xe(re),oe&&oe(Q)),Q},Q.disable=function(){Q.isEnabled&&(js.filter(function(re){return re!==Q&&Ja(re.target)}).length||Rn(it?ke:o,"scroll",Tu),Q.isPressed&&(Q._vx.reset(),Q._vy.reset(),Rn(q?o:ke,Ai[1],me,!0)),Rn(it?ke:o,"scroll",be,_e),Rn(o,"wheel",b,_e),Rn(o,Ai[0],xe,_e),Rn(ke,Ai[2],X),Rn(ke,Ai[3],X),Rn(o,"click",Be,!0),Rn(o,"click",ae),Rn(ke,"gesturestart",ie),Rn(ke,"gestureend",de),Rn(o,ss+"enter",W),Rn(o,ss+"leave",j),Rn(o,ss+"move",z),Q.isEnabled=Q.isPressed=Q.isDragging=!1,Fe&&Fe(Q))},Q.kill=Q.revert=function(){Q.disable();var re=js.indexOf(Q);re>=0&&js.splice(re,1),ur===Q&&(ur=0)},js.push(Q),q&&Ja(o)&&(ur=Q),Q.enable(v)},v0(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Jt.version="3.15.1";Jt.create=function(r){return new Jt(r)};Jt.register=Em;Jt.getAll=function(){return js.slice()};Jt.getById=function(r){return js.filter(function(e){return e.vars.id===r})[0]};Sm()&&xn.registerPlugin(Jt);var Pe,Ys,et,At,ni,Tt,Wh,ql,_o,Qa,za,Do,En,cc,Au,Dn,qf,Yf,Ks,bm,yc,Tm,Ln,Ru,wm,Am,Rr,Cu,Xh,aa,qh,zr,Pu,Ec,Io=1,bn=Date.now,bc=bn(),xi=0,Ha=0,Kf=function(e,t,n){var i=jn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},$f=function(e,t){return t&&(!jn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},M0=function r(){return Ha&&requestAnimationFrame(r)},Zf=function(){return cc=1},Jf=function(){return cc=0},Bi=function(e){return e},Ga=function(e){return Math.round(e*1e5)/1e5||0},Rm=function(){return typeof window<"u"},Cm=function(){return Pe||Rm()&&(Pe=window.gsap)&&Pe.registerPlugin&&Pe},Ss=function(e){return!!~Wh.indexOf(e)},Pm=function(e){return(e==="Height"?qh:et["inner"+e])||ni["client"+e]||Tt["client"+e]},Lm=function(e){return kr(e,"getBoundingClientRect")||(Ss(e)?function(){return Tl.width=et.innerWidth,Tl.height=qh,Tl}:function(){return ar(e)})},y0=function(e,t,n){var i=n.d,s=n.d2,a=n.a;return(a=kr(e,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(t?Pm(s):e["client"+s])||0}},E0=function(e,t){return!t||~Wi.indexOf(e)?Lm(e):function(){return Tl}},Vi=function(e,t){var n=t.s,i=t.d2,s=t.d,a=t.a;return Math.max(0,(n="scroll"+i)&&(a=kr(e,n))?a()-Lm(e)()[s]:Ss(e)?(ni[n]||Tt[n])-Pm(i):e[n]-e["offset"+i])},No=function(e,t){for(var n=0;n<Ks.length;n+=3)(!t||~t.indexOf(Ks[n+1]))&&e(Ks[n],Ks[n+1],Ks[n+2])},jn=function(e){return typeof e=="string"},wn=function(e){return typeof e=="function"},Va=function(e){return typeof e=="number"},as=function(e){return typeof e=="object"},Ca=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Cs=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Ps=Math.abs,Dm="left",Im="top",Yh="right",Kh="bottom",gs="width",_s="height",ja="Right",eo="Left",to="Top",no="Bottom",tn="padding",mi="margin",_a="Width",$h="Height",an="px",gi=function(e){return et.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},b0=function(e){var t=gi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Qf=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},ar=function(e,t){var n=t&&gi(e)[Au]!=="matrix(1, 0, 0, 1, 0, 0)"&&Pe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Yl=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Nm=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},T0=function(e){return function(t){return Pe.utils.snap(Nm(e),t)}},Zh=function(e){var t=Pe.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,a){a===void 0&&(a=.001);var o;if(!s)return t(i);if(s>0){for(i-=a,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=a;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,s,a){a===void 0&&(a=.001);var o=t(i);return!s||Math.abs(o-i)<a||o-i<0==s<0?o:t(s<0?i-e:i+e)}},w0=function(e){return function(t,n){return Zh(Nm(e))(t,n.direction)}},Uo=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},pn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},fn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Fo=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},jf={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Oo={toggleActions:"play",anticipatePin:0},Kl={top:0,left:0,center:.5,bottom:1,right:1},Ml=function(e,t){if(jn(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Kl?Kl[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Bo=function(e,t,n,i,s,a,o,l){var c=s.startColor,u=s.endColor,d=s.fontSize,h=s.indent,f=s.fontWeight,_=At.createElement("div"),v=Ss(n)||kr(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,g=v?Tt:n.tagName==="IFRAME"?n.contentDocument.body:n,x=e.indexOf("start")!==-1,R=x?c:u,M="border-color:"+R+";font-size:"+d+";color:"+R+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((p||l)&&v?"fixed;":"absolute;"),(p||l||!v)&&(M+=(i===on?Yh:Kh)+":"+(a+parseFloat(h))+"px;"),o&&(M+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),_._isStart=x,_.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),_.style.cssText=M,_.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(_,g.children[0]):g.appendChild(_),_._offset=_["offset"+i.op.d2],yl(_,0,i,x),_},yl=function(e,t,n,i){var s={display:"block"},a=n[i?"os2":"p2"],o=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+a+_a]=1,s["border"+o+_a]=0,s[n.p]=t+"px",Pe.set(e,s)},je=[],Lu={},vo,ed=function(){return bn()-xi>34&&(vo||(vo=requestAnimationFrame(dr)))},Ls=function(){(!Ln||!Ln.isPressed||Ln.startX>Tt.clientWidth)&&(tt.cache++,Ln?vo||(vo=requestAnimationFrame(dr)):dr(),xi||ys("scrollStart"),xi=bn())},Tc=function(){Am=et.innerWidth,wm=et.innerHeight},Wa=function(e){tt.cache++,(e===!0||!En&&!Tm&&!At.fullscreenElement&&!At.webkitFullscreenElement&&(!Ru||Am!==et.innerWidth||Math.abs(et.innerHeight-wm)>et.innerHeight*.25))&&ql.restart(!0)},Ms={},A0=[],Um=function r(){return fn(Xe,"scrollEnd",r)||hs(!0)},ys=function(e){return Ms[e]&&Ms[e].map(function(t){return t()})||A0},Qn=[],Fm=function(e){for(var t=0;t<Qn.length;t+=5)(!e||Qn[t+4]&&Qn[t+4].query===e)&&(Qn[t].style.cssText=Qn[t+1],Qn[t].getBBox&&Qn[t].setAttribute("transform",Qn[t+2]||""),Qn[t+3].uncache=1)},Om=function(){tt.cache++,tt.forEach(function(e){return wn(e)&&(e.rec=e())})},Jh=function(e,t){var n;for(Dn=0;Dn<je.length;Dn++)n=je[Dn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));zr=!0,t&&Fm(t),t||ys("revert")},Bm=function(e,t){tt.cache++,(t||!In)&&tt.forEach(function(n){return wn(n)&&n.cacheID++&&(n.rec=0)}),jn(e)&&(Xh=e,et.history.scrollRestoration!==e&&(et.history.scrollRestoration=e))},In,vs=0,td,R0=function(){if(td!==vs){var e=td=vs;requestAnimationFrame(function(){return e===vs&&hs(!0)})}},km=function(){Tt.appendChild(aa),qh=!Ln&&aa.offsetHeight||et.innerHeight,Tt.removeChild(aa)},nd=function(e){return _o(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},hs=function(e,t){if(ni=At.documentElement,Tt=At.body,Wh=[et,At,ni,Tt],xi&&!e&&!zr){pn(Xe,"scrollEnd",Um);return}km(),In=Xe.isRefreshing=!0,zr||Om();var n=ys("refreshInit");bm&&Xe.sort(),t||Jh(),tt.forEach(function(i){wn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),je.slice(0).forEach(function(i){return i.refresh()}),zr=!1,je.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-a),i.refresh()}}),Pu=1,nd(!0),je.forEach(function(i){var s=Vi(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>s,o=i._startClamp&&i.start>=s;(a||o)&&i.setPositions(o?s-1:i.start,a?Math.max(o?s:i.start+1,s):i.end,!0)}),nd(!1),Pu=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),tt.forEach(function(i){wn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Bm(Xh,1),ql.pause(),vs++,In=2,dr(2),je.forEach(function(i){return wn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),In=Xe.isRefreshing=!1,ys("refresh")},Du=0,El=1,io,dr=function(e){if(e===2||!In&&!zr){Xe.isUpdating=!0,io&&io.update(0);var t=je.length,n=bn(),i=n-bc>=50,s=t&&je[0].scroll();if(El=Du>s?-1:1,In||(Du=s),i&&(xi&&!cc&&n-xi>200&&(xi=0,ys("scrollEnd")),za=bc,bc=n),El<0){for(Dn=t;Dn-- >0;)je[Dn]&&je[Dn].update(0,i);El=1}else for(Dn=0;Dn<t;Dn++)je[Dn]&&je[Dn].update(0,i);Xe.isUpdating=!1}vo=0},Iu=[Dm,Im,Kh,Yh,mi+no,mi+ja,mi+to,mi+eo,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],bl=Iu.concat([gs,_s,"boxSizing","max"+_a,"max"+$h,"position",mi,tn,tn+to,tn+ja,tn+no,tn+eo]),C0=function(e,t,n){oa(n);var i=e._gsap;if(i.spacerIsNative)oa(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},wc=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=Iu.length,a=t.style,o=e.style,l;s--;)l=Iu[s],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[Kh]=o[Yh]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[gs]=Yl(e,Nn)+an,a[_s]=Yl(e,on)+an,a[tn]=o[mi]=o[Im]=o[Dm]="0",oa(i),o[gs]=o["max"+_a]=n[gs],o[_s]=o["max"+$h]=n[_s],o[tn]=n[tn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},P0=/([A-Z])/g,oa=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,a;for((e.t._gsap||Pe.core.getCache(e.t)).uncache=1;i<n;i+=2)a=e[i+1],s=e[i],a?t[s]=a:t[s]&&t.removeProperty(s.replace(P0,"-$1").toLowerCase())}},ko=function(e){for(var t=bl.length,n=e.style,i=[],s=0;s<t;s++)i.push(bl[s],n[bl[s]]);return i.t=e,i},L0=function(e,t,n){for(var i=[],s=e.length,a=n?8:0,o;a<s;a+=2)o=e[a],i.push(o,o in t?t[o]:e[a+1]);return i.t=e.t,i},Tl={left:0,top:0},id=function(e,t,n,i,s,a,o,l,c,u,d,h,f,_){wn(e)&&(e=e(l)),jn(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?Ml("0"+e.substr(3),n):0));var v=f?f.time():0,p,g,x;if(f&&f.seek(0),isNaN(e)||(e=+e),Va(e))f&&(e=Pe.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,e)),o&&yl(o,n,i,!0);else{wn(t)&&(t=t(l));var R=(e||"0").split(" "),M,A,y,m;x=Bn(t,l)||Tt,M=ar(x)||{},(!M||!M.left&&!M.top)&&gi(x).display==="none"&&(m=x.style.display,x.style.display="block",M=ar(x),m?x.style.display=m:x.style.removeProperty("display")),A=Ml(R[0],M[i.d]),y=Ml(R[1]||"0",n),e=M[i.p]-c[i.p]-u+A+s-y,o&&yl(o,y,i,n-y<20||o._isStart&&y>20),n-=n-y}if(_&&(l[_]=e||-.001,e<0&&(e=0)),a){var S=e+n,D=a._isStart;p="scroll"+i.d2,yl(a,S,i,D&&S>20||!D&&(d?Math.max(Tt[p],ni[p]):a.parentNode[p])<=S+1),d&&(c=ar(o),d&&(a.style[i.op.p]=c[i.op.p]-i.op.m-a._offset+an))}return f&&x&&(p=ar(x),f.seek(h),g=ar(x),f._caScrollDist=p[i.p]-g[i.p],e=e/f._caScrollDist*h),f&&f.seek(v),f?e:Math.round(e)},D0=/(webkit|moz|length|cssText|inset)/i,rd=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,a,o;if(t===Tt){e._stOrig=s.cssText,o=gi(e);for(a in o)!+a&&!D0.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=n,s.left=i}else s.cssText=e._stOrig;Pe.core.getCache(e).uncache=1,t.appendChild(e)}},zm=function(e,t,n){var i=t,s=i;return function(a){var o=Math.round(e());return o!==i&&o!==s&&Math.abs(o-i)>3&&Math.abs(o-s)>3&&(a=o,n&&n()),s=i,i=Math.round(a),i}},zo=function(e,t,n){var i={};i[t.p]="+="+n,Pe.set(e,i)},sd=function(e,t){var n=Wr(e,t),i="_scroll"+t.p2,s=function a(o,l,c,u,d){var h=a.tween,f=l.onComplete,_={};c=c||n();var v=zm(n,c,function(){h.kill(),a.tween=0});return d=u&&d||0,u=u||o-c,h&&h.kill(),l[i]=o,l.inherit=!1,l.modifiers=_,_[i]=function(){return v(c+u*h.ratio+d*h.ratio*h.ratio)},l.onUpdate=function(){tt.cache++,a.tween&&dr()},l.onComplete=function(){a.tween=0,f&&f.call(h)},h=a.tween=Pe.to(e,l),h};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},pn(e,"wheel",n.wheelHandler),Xe.isTouch&&pn(e,"touchmove",n.wheelHandler),s},Xe=(function(){function r(t,n){Ys||r.register(Pe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Cu(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ha){this.update=this.refresh=this.kill=Bi;return}n=Qf(jn(n)||Va(n)||n.nodeType?{trigger:n}:n,Oo);var s=n,a=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,h=s.trigger,f=s.pin,_=s.pinSpacing,v=s.invalidateOnRefresh,p=s.anticipatePin,g=s.onScrubComplete,x=s.onSnapComplete,R=s.once,M=s.snap,A=s.pinReparent,y=s.pinSpacer,m=s.containerAnimation,S=s.fastScrollEnd,D=s.preventOverlaps,E=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Nn:on,L=!d&&d!==0,N=Bn(n.scroller||et),I=Pe.core.getCache(N),U=Ss(N),O=("pinType"in n?n.pinType:kr(N,"pinType")||U&&"fixed")==="fixed",Y=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],F=L&&n.toggleActions.split(" "),q="markers"in n?n.markers:Oo.markers,G=U?0:parseFloat(gi(N)["border"+E.p2+_a])||0,P=this,ce=n.onRefreshInit&&function(){return n.onRefreshInit(P)},oe=y0(N,U,E),Fe=E0(N,U),$=0,pe=0,_e=0,Ee=Wr(N,E),fe,De,gt,Se,Ge,Ne,Ie,lt,$e,Q,qe,kt,Mt,Qe,Lt,yt,k,nt,it,ke,ve,rt,Le,Be,C,T,H,he,se,me,xe,X,ie,de,be,b,z,W,j;if(P._startClamp=P._endClamp=!1,P._dir=E,p*=45,P.scroller=N,P.scroll=m?m.time.bind(m):Ee,Se=Ee(),zr&&Ee.rec==null&&(Ee.rec=Se),P.vars=n,i=i||n.animation,"refreshPriority"in n&&(bm=1,n.refreshPriority===-9999&&(io=P)),I.tweenScroll=I.tweenScroll||{top:sd(N,on),left:sd(N,Nn)},P.tweenTo=fe=I.tweenScroll[E.p],P.scrubDuration=function(te){ie=Va(te)&&te,ie?X?X.duration(te):X=Pe.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ie,paused:!0,onComplete:function(){return g&&g(P)}}):(X&&X.progress(1).kill(),X=0)},i&&(i.vars.lazy=!1,i._initted&&!P.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),P.animation=i.pause(),i.scrollTrigger=P,P.scrubDuration(d),me=0,l||(l=i.vars.id)),M&&((!as(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in Tt.style&&Pe.set(U?[Tt,ni]:N,{scrollBehavior:"auto"}),tt.forEach(function(te){return wn(te)&&te.target===(U?At.scrollingElement||ni:N)&&(te.smooth=!1)}),gt=wn(M.snapTo)?M.snapTo:M.snapTo==="labels"?T0(i):M.snapTo==="labelsDirectional"?w0(i):M.directional!==!1?function(te,le){return Zh(M.snapTo)(te,bn()-pe<500?0:le.direction)}:Pe.utils.snap(M.snapTo),de=M.duration||{min:.1,max:2},de=as(de)?Qa(de.min,de.max):Qa(de,de),be=Pe.delayedCall(M.delay||ie/2||.1,function(){var te=Ee(),le=bn()-pe<500,ne=fe.tween;if((le||Math.abs(P.getVelocity())<10)&&!ne&&!cc&&$!==te){var ge=(te-Ne)/Qe,He=i&&!L?i.totalProgress():ge,Ue=le?0:(He-xe)/(bn()-za)*1e3||0,ct=Pe.utils.clamp(-ge,1-ge,Ps(Ue/2)*Ue/.185),_t=ge+(M.inertia===!1?0:ct),wt,st,dt=M,Vt=dt.onStart,vt=dt.onInterrupt,Qt=dt.onComplete;if(wt=gt(_t,P),Va(wt)||(wt=_t),st=Math.max(0,Math.round(Ne+wt*Qe)),te<=Ie&&te>=Ne&&st!==te){if(ne&&!ne._initted&&ne.data<=Ps(st-te))return;M.inertia===!1&&(ct=wt-ge),fe(st,{duration:de(Ps(Math.max(Ps(_t-He),Ps(wt-He))*.185/Ue/.05||0)),ease:M.ease||"power3",data:Ps(st-te),onInterrupt:function(){return be.restart(!0)&&vt&&Cs(P,vt)},onComplete:function(){P.update(),$=Ee(),i&&!L&&(X?X.resetTo("totalProgress",wt,i._tTime/i._tDur):i.progress(wt)),me=xe=i&&!L?i.totalProgress():P.progress,x&&x(P),Qt&&Cs(P,Qt)}},te,ct*Qe,st-te-ct*Qe),Vt&&Cs(P,Vt,fe.tween)}}else P.isActive&&$!==te&&be.restart(!0)}).pause()),l&&(Lu[l]=P),h=P.trigger=Bn(h||f!==!0&&f),j=h&&h._gsap&&h._gsap.stRevert,j&&(j=j(P)),f=f===!0?h:Bn(f),jn(o)&&(o={targets:h,className:o}),f&&(_===!1||_===mi||(_=!_&&f.parentNode&&f.parentNode.style&&gi(f.parentNode).display==="flex"?!1:tn),P.pin=f,De=Pe.core.getCache(f),De.spacer?Lt=De.pinState:(y&&(y=Bn(y),y&&!y.nodeType&&(y=y.current||y.nativeElement),De.spacerIsNative=!!y,y&&(De.spacerState=ko(y))),De.spacer=nt=y||At.createElement("div"),nt.classList.add("pin-spacer"),l&&nt.classList.add("pin-spacer-"+l),De.pinState=Lt=ko(f)),n.force3D!==!1&&Pe.set(f,{force3D:!0}),P.spacer=nt=De.spacer,se=gi(f),Be=se[_+E.os2],ke=Pe.getProperty(f),ve=Pe.quickSetter(f,E.a,an),wc(f,nt,se),k=ko(f)),q){kt=as(q)?Qf(q,jf):jf,Q=Bo("scroller-start",l,N,E,kt,0),qe=Bo("scroller-end",l,N,E,kt,0,Q),it=Q["offset"+E.op.d2];var ae=Bn(kr(N,"content")||N);lt=this.markerStart=Bo("start",l,ae,E,kt,it,0,m),$e=this.markerEnd=Bo("end",l,ae,E,kt,it,0,m),m&&(W=Pe.quickSetter([lt,$e],E.a,an)),!O&&!(Wi.length&&kr(N,"fixedMarkers")===!0)&&(b0(U?Tt:N),Pe.set([Q,qe],{force3D:!0}),T=Pe.quickSetter(Q,E.a,an),he=Pe.quickSetter(qe,E.a,an))}if(m){var re=m.vars.onUpdate,ue=m.vars.onUpdateParams;m.eventCallback("onUpdate",function(){P.update(0,0,1),re&&re.apply(m,ue||[])})}if(P.previous=function(){return je[je.indexOf(P)-1]},P.next=function(){return je[je.indexOf(P)+1]},P.revert=function(te,le){if(!le)return P.kill(!0);var ne=te!==!1||!P.enabled,ge=En;ne!==P.isReverted&&(ne&&(b=Math.max(Ee(),P.scroll.rec||0),_e=P.progress,z=i&&i.progress()),lt&&[lt,$e,Q,qe].forEach(function(He){return He.style.display=ne?"none":"block"}),ne&&(En=P,P.update(ne)),f&&(!A||!P.isActive)&&(ne?C0(f,nt,Lt):wc(f,nt,gi(f),C)),ne||P.update(ne),En=ge,P.isReverted=ne)},P.refresh=function(te,le,ne,ge){if(!((En||!P.enabled)&&!le)){if(f&&te&&xi){pn(r,"scrollEnd",Um);return}!In&&ce&&ce(P),En=P,fe.tween&&!ne&&(fe.tween.kill(),fe.tween=0),X&&X.pause(),v&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(V){return V.vars.immediateRender&&V.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var He=oe(),Ue=Fe(),ct=m?m.duration():Vi(N,E),_t=Qe<=.01||!Qe,wt=0,st=ge||0,dt=as(ne)?ne.end:n.end,Vt=n.endTrigger||h,vt=as(ne)?ne.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),Qt=P.pinnedContainer=n.pinnedContainer&&Bn(n.pinnedContainer,P),gn=h&&Math.max(0,je.indexOf(P))||0,ut=gn,ht,Nt,Ft,Kn,Ut,Dt,_n,$n,Di,On,w,B,J;for(q&&as(ne)&&(B=Pe.getProperty(Q,E.p),J=Pe.getProperty(qe,E.p));ut-- >0;)Dt=je[ut],Dt.end||Dt.refresh(0,1)||(En=P),_n=Dt.pin,_n&&(_n===h||_n===f||_n===Qt)&&!Dt.isReverted&&(On||(On=[]),On.unshift(Dt),Dt.revert(!0,!0)),Dt!==je[ut]&&(gn--,ut--);for(wn(vt)&&(vt=vt(P)),vt=Kf(vt,"start",P),Ne=id(vt,h,He,E,Ee(),lt,Q,P,Ue,G,O,ct,m,P._startClamp&&"_startClamp")||(f?-.001:0),wn(dt)&&(dt=dt(P)),jn(dt)&&!dt.indexOf("+=")&&(~dt.indexOf(" ")?dt=(jn(vt)?vt.split(" ")[0]:"")+dt:(wt=Ml(dt.substr(2),He),dt=jn(vt)?vt:(m?Pe.utils.mapRange(0,m.duration(),m.scrollTrigger.start,m.scrollTrigger.end,Ne):Ne)+wt,Vt=h)),dt=Kf(dt,"end",P),Ie=Math.max(Ne,id(dt||(Vt?"100% 0":ct),Vt,He,E,Ee()+wt,$e,qe,P,Ue,G,O,ct,m,P._endClamp&&"_endClamp"))||-.001,wt=0,ut=gn;ut--;)Dt=je[ut]||{},_n=Dt.pin,_n&&Dt.start-Dt._pinPush<=Ne&&!m&&Dt.end>0&&(ht=Dt.end-(P._startClamp?Math.max(0,Dt.start):Dt.start),(_n===h&&Dt.start-Dt._pinPush<Ne||_n===Qt)&&isNaN(vt)&&(wt+=ht*(1-Dt.progress)),_n===f&&(st+=ht));if(Ne+=wt,Ie+=wt,P._startClamp&&(P._startClamp+=wt),P._endClamp&&!In&&(P._endClamp=Ie||-.001,Ie=Math.min(Ie,Vi(N,E))),Qe=Ie-Ne||(Ne-=.01)&&.001,_t&&(_e=Pe.utils.clamp(0,1,Pe.utils.normalize(Ne,Ie,b))),P._pinPush=st,lt&&wt&&(ht={},ht[E.a]="+="+wt,Qt&&(ht[E.p]="-="+Ee()),Pe.set([lt,$e],ht)),f&&!(Pu&&P.end>=Vi(N,E)))ht=gi(f),Kn=E===on,Ft=Ee(),rt=parseFloat(ke(E.a))+st,!ct&&Ie>1&&(w=(U?At.scrollingElement||ni:N).style,w={style:w,value:w["overflow"+E.a.toUpperCase()]},U&&gi(Tt)["overflow"+E.a.toUpperCase()]!=="scroll"&&(w.style["overflow"+E.a.toUpperCase()]="scroll")),wc(f,nt,ht),k=ko(f),Nt=ar(f,!0),$n=O&&Wr(N,Kn?Nn:on)(),_?(C=[_+E.os2,Qe+st+an],C.t=nt,ut=_===tn?Yl(f,E)+Qe+st:0,ut&&(C.push(E.d,ut+an),nt.style.flexBasis!=="auto"&&(nt.style.flexBasis=ut+an)),oa(C),Qt&&je.forEach(function(V){V.pin===Qt&&V.vars.pinSpacing!==!1&&(V._subPinOffset=!0)}),O&&Ee(b)):(ut=Yl(f,E),ut&&nt.style.flexBasis!=="auto"&&(nt.style.flexBasis=ut+an)),O&&(Ut={top:Nt.top+(Kn?Ft-Ne:$n)+an,left:Nt.left+(Kn?$n:Ft-Ne)+an,boxSizing:"border-box",position:"fixed"},Ut[gs]=Ut["max"+_a]=Math.ceil(Nt.width)+an,Ut[_s]=Ut["max"+$h]=Math.ceil(Nt.height)+an,Ut[mi]=Ut[mi+to]=Ut[mi+ja]=Ut[mi+no]=Ut[mi+eo]="0",Ut[tn]=ht[tn],Ut[tn+to]=ht[tn+to],Ut[tn+ja]=ht[tn+ja],Ut[tn+no]=ht[tn+no],Ut[tn+eo]=ht[tn+eo],yt=L0(Lt,Ut,A),In&&Ee(0)),i?(Di=i._initted,yc(1),i.render(i.duration(),!0,!0),Le=ke(E.a)-rt+Qe+st,H=Math.abs(Qe-Le)>1,O&&H&&yt.splice(yt.length-2,2),i.render(0,!0,!0),Di||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),yc(0)):Le=Qe,w&&(w.value?w.style["overflow"+E.a.toUpperCase()]=w.value:w.style.removeProperty("overflow-"+E.a));else if(h&&Ee()&&!m)for(Nt=h.parentNode;Nt&&Nt!==Tt;)Nt._pinOffset&&(Ne-=Nt._pinOffset,Ie-=Nt._pinOffset),Nt=Nt.parentNode;On&&On.forEach(function(V){return V.revert(!1,!0)}),P.start=Ne,P.end=Ie,Se=Ge=In?b:Ee(),!m&&!In&&!zr&&(Se<b&&Ee(b),P.scroll.rec=0),P.revert(!1,!0),pe=bn(),be&&($=-1,be.restart(!0)),En=0,i&&L&&(i._initted||z)&&i.progress()!==z&&i.progress(z||0,!0).render(i.time(),!0,!0),(_t||_e!==P.progress||m||v||i&&!i._initted)&&(i&&!L&&(i._initted||_e||i.vars.immediateRender!==!1)&&i.totalProgress(m&&Ne<-.001&&!_e?Pe.utils.normalize(Ne,Ie,0):_e,!0),P.progress=_t||(Se-Ne)/Qe===_e?0:_e),f&&_&&(nt._pinOffset=Math.round(P.progress*Le)),X&&X.invalidate(),isNaN(B)||(B-=Pe.getProperty(Q,E.p),J-=Pe.getProperty(qe,E.p),zo(Q,E,B),zo(lt,E,B-(ge||0)),zo(qe,E,J),zo($e,E,J-(ge||0))),_t&&!In&&P.update(),u&&!In&&!Mt&&(Mt=!0,u(P),Mt=!1)}},P.getVelocity=function(){return(Ee()-Ge)/(bn()-za)*1e3||0},P.endAnimation=function(){Ca(P.callbackAnimation),i&&(X?X.progress(1):i.paused()?L||Ca(i,P.direction<0,1):Ca(i,i.reversed()))},P.labelToScroll=function(te){return i&&i.labels&&(Ne||P.refresh()||Ne)+i.labels[te]/i.duration()*Qe||0},P.getTrailing=function(te){var le=je.indexOf(P),ne=P.direction>0?je.slice(0,le).reverse():je.slice(le+1);return(jn(te)?ne.filter(function(ge){return ge.vars.preventOverlaps===te}):ne).filter(function(ge){return P.direction>0?ge.end<=Ne:ge.start>=Ie})},P.update=function(te,le,ne){if(!(m&&!ne&&!te)){var ge=In===!0?b:P.scroll(),He=te?0:(ge-Ne)/Qe,Ue=He<0?0:He>1?1:He||0,ct=P.progress,_t,wt,st,dt,Vt,vt,Qt,gn;if(le&&(Ge=Se,Se=m?Ee():ge,M&&(xe=me,me=i&&!L?i.totalProgress():Ue)),p&&f&&!En&&!Io&&xi&&(!Ue&&Ne<ge+(ge-Ge)/(bn()-za)*p?Ue=1e-4:Ue===1&&Ie>ge+(ge-Ge)/(bn()-za)*p&&(Ue=.9999)),Ue!==ct&&P.enabled){if(_t=P.isActive=!!Ue&&Ue<1,wt=!!ct&&ct<1,vt=_t!==wt,Vt=vt||!!Ue!=!!ct,P.direction=Ue>ct?1:-1,P.progress=Ue,Vt&&!En&&(st=Ue&&!ct?0:Ue===1?1:ct===1?2:3,L&&(dt=!vt&&F[st+1]!=="none"&&F[st+1]||F[st],gn=i&&(dt==="complete"||dt==="reset"||dt in i))),D&&(vt||gn)&&(gn||d||!i)&&(wn(D)?D(P):P.getTrailing(D).forEach(function(Ft){return Ft.endAnimation()})),L||(X&&!En&&!Io?(X._dp._time-X._start!==X._time&&X.render(X._dp._time-X._start),X.resetTo?X.resetTo("totalProgress",Ue,i._tTime/i._tDur):(X.vars.totalProgress=Ue,X.invalidate().restart())):i&&i.totalProgress(Ue,!!(En&&(pe||te)))),f){if(te&&_&&(nt.style[_+E.os2]=Be),!O)ve(Ga(rt+Le*Ue));else if(Vt){if(Qt=!te&&Ue>ct&&Ie+1>ge&&ge+1>=Vi(N,E),A)if(!te&&(_t||Qt)){var ut=ar(f,!0),ht=ge-Ne;rd(f,Tt,ut.top+(E===on?ht:0)+an,ut.left+(E===on?0:ht)+an)}else rd(f,nt);oa(_t||Qt?yt:k),H&&Ue<1&&_t||ve(rt+(Ue===1&&!Qt?Le:0))}}M&&!fe.tween&&!En&&!Io&&be.restart(!0),o&&(vt||R&&Ue&&(Ue<1||!Ec))&&_o(o.targets).forEach(function(Ft){return Ft.classList[_t||R?"add":"remove"](o.className)}),a&&!L&&!te&&a(P),Vt&&!En?(L&&(gn&&(dt==="complete"?i.pause().totalProgress(1):dt==="reset"?i.restart(!0).pause():dt==="restart"?i.restart(!0):i[dt]()),a&&a(P)),(vt||!Ec)&&(c&&vt&&Cs(P,c),Y[st]&&Cs(P,Y[st]),R&&(Ue===1?P.kill(!1,1):Y[st]=0),vt||(st=Ue===1?1:3,Y[st]&&Cs(P,Y[st]))),S&&!_t&&Math.abs(P.getVelocity())>(Va(S)?S:2500)&&(Ca(P.callbackAnimation),X?X.progress(1):Ca(i,dt==="reverse"?1:!Ue,1))):L&&a&&!En&&a(P)}if(he){var Nt=m?ge/m.duration()*(m._caScrollDist||0):ge;T(Nt+(Q._isFlipped?1:0)),he(Nt)}W&&W(-ge/m.duration()*(m._caScrollDist||0))}},P.enable=function(te,le){P.enabled||(P.enabled=!0,pn(N,"resize",Wa),U||pn(N,"scroll",Ls),ce&&pn(r,"refreshInit",ce),te!==!1&&(P.progress=_e=0,Se=Ge=$=Ee()),le!==!1&&P.refresh())},P.getTween=function(te){return te&&fe?fe.tween:X},P.setPositions=function(te,le,ne,ge){if(m){var He=m.scrollTrigger,Ue=m.duration(),ct=He.end-He.start;te=He.start+ct*te/Ue,le=He.start+ct*le/Ue}P.refresh(!1,!1,{start:$f(te,ne&&!!P._startClamp),end:$f(le,ne&&!!P._endClamp)},ge),P.update()},P.adjustPinSpacing=function(te){if(C&&te){var le=C.indexOf(E.d)+1;C[le]=parseFloat(C[le])+te+an,C[1]=parseFloat(C[1])+te+an,oa(C)}},P.disable=function(te,le){if(te!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,le||X&&X.pause(),b=0,De&&(De.uncache=1),ce&&fn(r,"refreshInit",ce),be&&(be.pause(),fe.tween&&fe.tween.kill()&&(fe.tween=0)),!U)){for(var ne=je.length;ne--;)if(je[ne].scroller===N&&je[ne]!==P)return;fn(N,"resize",Wa),U||fn(N,"scroll",Ls)}},P.kill=function(te,le){P.disable(te,le),X&&!le&&X.kill(),l&&delete Lu[l];var ne=je.indexOf(P);ne>=0&&je.splice(ne,1),ne===Dn&&El>0&&Dn--,ne=0,je.forEach(function(ge){return ge.scroller===P.scroller&&(ne=1)}),ne||In||zr||(P.scroll.rec=0),i&&(i.scrollTrigger=null,te&&i.revert({kill:!1}),le||i.kill()),lt&&[lt,$e,Q,qe].forEach(function(ge){return ge.parentNode&&ge.parentNode.removeChild(ge)}),io===P&&(io=0),f&&(De&&(De.uncache=1),ne=0,je.forEach(function(ge){return ge.pin===f&&ne++}),ne||(De.spacer=0)),n.onKill&&n.onKill(P)},je.push(P),P.enable(!1,!1),j&&j(P),i&&i.add&&!Qe){var Z=P.update;P.update=function(){P.update=Z,tt.cache++,Ne||Ie||P.refresh()},Pe.delayedCall(.01,P.update),Qe=.01,Ne=Ie=0}else P.refresh();f&&R0()},r.register=function(n){return Ys||(Pe=n||Cm(),Rm()&&window.document&&r.enable(),Ys=Ha),Ys},r.defaults=function(n){if(n)for(var i in n)Oo[i]=n[i];return Oo},r.disable=function(n,i){Ha=0,je.forEach(function(a){return a[i?"kill":"disable"](n)}),fn(et,"wheel",Ls),fn(At,"scroll",Ls),clearInterval(Do),fn(At,"touchcancel",Bi),fn(Tt,"touchstart",Bi),Uo(fn,At,"pointerdown,touchstart,mousedown",Zf),Uo(fn,At,"pointerup,touchend,mouseup",Jf),ql.kill(),No(fn);for(var s=0;s<tt.length;s+=3)Fo(fn,tt[s],tt[s+1]),Fo(fn,tt[s],tt[s+2])},r.enable=function(){if(et=window,At=document,ni=At.documentElement,Tt=At.body,Pe){if(_o=Pe.utils.toArray,Qa=Pe.utils.clamp,Cu=Pe.core.context||Bi,yc=Pe.core.suppressOverwrites||Bi,Xh=et.history.scrollRestoration||"auto",Du=et.pageYOffset||0,Pe.core.globals("ScrollTrigger",r),Tt){Ha=1,aa=document.createElement("div"),aa.style.height="100vh",aa.style.position="absolute",km(),M0(),Jt.register(Pe),r.isTouch=Jt.isTouch,Rr=Jt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Ru=Jt.isTouch===1,pn(et,"wheel",Ls),Wh=[et,At,ni,Tt],Pe.matchMedia?(r.matchMedia=function(u){var d=Pe.matchMedia(),h;for(h in u)d.add(h,u[h]);return d},Pe.addEventListener("matchMediaInit",function(){Om(),Jh()}),Pe.addEventListener("matchMediaRevert",function(){return Fm()}),Pe.addEventListener("matchMedia",function(){hs(0,1),ys("matchMedia")}),Pe.matchMedia().add("(orientation: portrait)",function(){return Tc(),Tc})):console.warn("Requires GSAP 3.11.0 or later"),Tc(),pn(At,"scroll",Ls);var n=Tt.hasAttribute("style"),i=Tt.style,s=i.borderTopStyle,a=Pe.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=ar(Tt),on.m=Math.round(o.top+on.sc())||0,Nn.m=Math.round(o.left+Nn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Tt.setAttribute("style",""),Tt.removeAttribute("style")),Do=setInterval(ed,250),Pe.delayedCall(.5,function(){return Io=0}),pn(At,"touchcancel",Bi),pn(Tt,"touchstart",Bi),Uo(pn,At,"pointerdown,touchstart,mousedown",Zf),Uo(pn,At,"pointerup,touchend,mouseup",Jf),Au=Pe.utils.checkPrefix("transform"),bl.push(Au),Ys=bn(),ql=Pe.delayedCall(.2,hs).pause(),Ks=[At,"visibilitychange",function(){var u=et.innerWidth,d=et.innerHeight;At.hidden?(qf=u,Yf=d):(qf!==u||Yf!==d)&&Wa()},At,"DOMContentLoaded",hs,et,"load",hs,et,"resize",Wa],No(pn),je.forEach(function(u){return u.enable(0,1)}),l=0;l<tt.length;l+=3)Fo(fn,tt[l],tt[l+1]),Fo(fn,tt[l],tt[l+2])}else if(At){var c=function u(){r.enable(),At.removeEventListener("DOMContentLoaded",u)};At.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(Ec=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Do)||(Do=i)&&setInterval(ed,i),"ignoreMobileResize"in n&&(Ru=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(No(fn)||No(pn,n.autoRefreshEvents||"none"),Tm=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Bn(n),a=tt.indexOf(s),o=Ss(s);~a&&tt.splice(a,o?6:2),i&&(o?Wi.unshift(et,i,Tt,i,ni,i):Wi.unshift(s,i))},r.clearMatchMedia=function(n){je.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var a=(jn(n)?Bn(n):n).getBoundingClientRect(),o=a[s?gs:_s]*i||0;return s?a.right-o>0&&a.left+o<et.innerWidth:a.bottom-o>0&&a.top+o<et.innerHeight},r.positionInViewport=function(n,i,s){jn(n)&&(n=Bn(n));var a=n.getBoundingClientRect(),o=a[s?gs:_s],l=i==null?o/2:i in Kl?Kl[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return s?(a.left+l)/et.innerWidth:(a.top+l)/et.innerHeight},r.killAll=function(n){if(je.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Ms.killAll||[];Ms={},i.forEach(function(s){return s()})}},r})();Xe.version="3.15.1";Xe.saveStyles=function(r){return r?_o(r).forEach(function(e){if(e&&e.style){var t=Qn.indexOf(e);t>=0&&Qn.splice(t,5),Qn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Pe.core.getCache(e),Cu())}}):Qn};Xe.revert=function(r,e){return Jh(!r,e)};Xe.create=function(r,e){return new Xe(r,e)};Xe.refresh=function(r){return r?Wa(!0):(Ys||Xe.register())&&hs(!0)};Xe.update=function(r){return++tt.cache&&dr(r===!0?2:0)};Xe.clearScrollMemory=Bm;Xe.maxScroll=function(r,e){return Vi(r,e?Nn:on)};Xe.getScrollFunc=function(r,e){return Wr(Bn(r),e?Nn:on)};Xe.getById=function(r){return Lu[r]};Xe.getAll=function(){return je.filter(function(r){return r.vars.id!=="ScrollSmoother"})};Xe.isScrolling=function(){return!!xi};Xe.snapDirectional=Zh;Xe.addEventListener=function(r,e){var t=Ms[r]||(Ms[r]=[]);~t.indexOf(e)||t.push(e)};Xe.removeEventListener=function(r,e){var t=Ms[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Xe.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,a=function(c,u){var d=[],h=[],f=Pe.delayedCall(i,function(){u(d,h),d=[],h=[]}).pause();return function(_){d.length||f.restart(!0),d.push(_.trigger),h.push(_),s<=d.length&&f.progress(1)}},o;for(o in e)n[o]=o.substr(0,2)==="on"&&wn(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return wn(s)&&(s=s(),pn(Xe,"refresh",function(){return s=e.batchMax()})),_o(r).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,t.push(Xe.create(c))}),t};var ad=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},Ac=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Jt.isTouch?" pinch-zoom":""):"none",e===ni&&r(Tt,t)},Ho={auto:1,scroll:1},I0=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||Pe.core.getCache(s),o=bn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==Tt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Ho[(l=gi(s)).overflowY]||Ho[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==n&&!Ss(s)&&(Ho[(l=gi(s)).overflowY]||Ho[l.overflowX]),a._isScrollT=o}(a._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Hm=function(e,t,n,i){return Jt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&I0,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&pn(At,Jt.eventTypes[0],ld,!1,!0)},onDisable:function(){return fn(At,Jt.eventTypes[0],ld,!0)}})},N0=/(input|label|select|textarea)/i,od,ld=function(e){var t=N0.test(e.target.tagName);(t||od)&&(e._gsapAllow=!0,od=t)},U0=function(e){as(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,c=Bn(e.target)||ni,u=Pe.core.globals().ScrollSmoother,d=u&&u.get(),h=Rr&&(e.content&&Bn(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),f=Wr(c,on),_=Wr(c,Nn),v=1,p=(Jt.isTouch&&et.visualViewport?et.visualViewport.scale*et.visualViewport.width:et.outerWidth)/et.innerWidth,g=0,x=wn(i)?function(){return i(o)}:function(){return i||2.8},R,M,A=Hm(c,e.type,!0,s),y=function(){return M=!1},m=Bi,S=Bi,D=function(){l=Vi(c,on),S=Qa(Rr?1:0,l),n&&(m=Qa(0,Vi(c,Nn))),R=vs},E=function(){h._gsap.y=Ga(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},L=function(){if(M){requestAnimationFrame(y);var q=Ga(o.deltaY/2),G=S(f.v-q);if(h&&G!==f.v+f.offset){f.offset=G-f.v;var P=Ga((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",h._gsap.y=P+"px",f.cacheID=tt.cache,dr()}return!0}f.offset&&E(),M=!0},N,I,U,O,Y=function(){D(),N.isActive()&&N.vars.scrollY>l&&(f()>l?N.progress(1)&&f(l):N.resetTo("scrollY",l))};return h&&Pe.set(h,{y:"+=0"}),e.ignoreCheck=function(F){return Rr&&F.type==="touchmove"&&L()||v>1.05&&F.type!=="touchstart"||o.isGesturing||F.touches&&F.touches.length>1},e.onPress=function(){M=!1;var F=v;v=Ga((et.visualViewport&&et.visualViewport.scale||1)/p),N.pause(),F!==v&&Ac(c,v>1.01?!0:n?!1:"x"),I=_(),U=f(),D(),R=vs},e.onRelease=e.onGestureStart=function(F,q){if(f.offset&&E(),!q)O.restart(!0);else{tt.cache++;var G=x(),P,ce;n&&(P=_(),ce=P+G*.05*-F.velocityX/.227,G*=ad(_,P,ce,Vi(c,Nn)),N.vars.scrollX=m(ce)),P=f(),ce=P+G*.05*-F.velocityY/.227,G*=ad(f,P,ce,Vi(c,on)),N.vars.scrollY=S(ce),N.invalidate().duration(G).play(.01),(Rr&&N.vars.scrollY>=l||P>=l-1)&&Pe.to({},{onUpdate:Y,duration:G})}a&&a(F)},e.onWheel=function(){N._ts&&N.pause(),bn()-g>1e3&&(R=0,g=bn())},e.onChange=function(F,q,G,P,ce){if(vs!==R&&D(),q&&n&&_(m(P[2]===q?I+(F.startX-F.x):_()+q-P[1])),G){f.offset&&E();var oe=ce[2]===G,Fe=oe?U+F.startY-F.y:f()+G-ce[1],$=S(Fe);oe&&Fe!==$&&(U+=$-Fe),f($)}(G||q)&&dr()},e.onEnable=function(){Ac(c,n?!1:"x"),Xe.addEventListener("refresh",Y),pn(et,"resize",Y),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=_.smooth=!1),A.enable()},e.onDisable=function(){Ac(c,!0),fn(et,"resize",Y),Xe.removeEventListener("refresh",Y),A.kill()},e.lockAxis=e.lockAxis!==!1,o=new Jt(e),o.iOS=Rr,Rr&&!f()&&f(1),Rr&&Pe.ticker.add(Bi),O=o._dc,N=Pe.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:zm(f,f(),function(){return N.pause()})},onUpdate:dr,onComplete:O.vars.onComplete}),o};Xe.sort=function(r){if(wn(r))return je.sort(r);var e=et.pageYOffset||0;return Xe.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+et.innerHeight}),je.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Xe.observe=function(r){return new Jt(r)};Xe.normalizeScroll=function(r){if(typeof r>"u")return Ln;if(r===!0&&Ln)return Ln.enable();if(r===!1){Ln&&Ln.kill(),Ln=r;return}var e=r instanceof Jt?r:U0(r);return Ln&&Ln.target===e.target&&Ln.kill(),Ss(e.target)&&(Ln=e),e};Xe.core={_getVelocityProp:wu,_inputObserver:Hm,_scrollers:tt,_proxies:Wi,bridge:{ss:function(){xi||ys("scrollStart"),xi=bn()},ref:function(){return En}}};Cm()&&Pe.registerPlugin(Xe);var cd="1.3.32";function Gm(r,e,t){return Math.max(r,Math.min(e,t))}function F0(r,e,t){return(1-t)*r+t*e}function O0(r,e,t,n){return F0(r,e,1-Math.exp(-t*n))}function ud(r,e){return(r%e+e)%e}const B0=.05;var k0=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(r){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;const t=Gm(0,this.currentTime/this.duration,1);e=t>=1;const n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=O0(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<B0&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:n,easing:i,onStart:s,onUpdate:a}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=a}};function z0(r,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(this,n)},e)}}var H0=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(r,e,{autoResize:t=!0,debounce:n=250}={}){this.wrapper=r,this.content=e,t&&(this.debouncedResize=z0(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Vm=class{events={};emit(r,...e){const t=this.events[r]||[];for(let n=0,i=t.length;n<i;n++)t[n]?.(...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{this.events[r]=this.events[r]?.filter(t=>e!==t)}}off(r,e){this.events[r]=this.events[r]?.filter(t=>e!==t)}destroy(){this.events={}}};const hd=40,G0=.875,V0=new Set(["button","checkbox","image","reset","submit"]);function W0(r,e){return r instanceof HTMLElement?r.matches("button, summary")||r instanceof HTMLInputElement&&V0.has(r.type)?e===" ":r.isContentEditable||r.matches("input, textarea, select, video, audio, embed, object")||r.localName.includes("-")&&!r.shadowRoot:!1}function X0({key:r,shiftKey:e},t,n,i){if(e&&r!==" ")return;const s=t*G0;if(r==="ArrowUp")return{deltaX:0,deltaY:-40};if(r==="ArrowDown")return{deltaX:0,deltaY:hd};if(r==="ArrowLeft")return{deltaX:-40,deltaY:0};if(r==="ArrowRight")return{deltaX:hd,deltaY:0};if(r==="PageUp")return{deltaX:0,deltaY:-s};if(r==="PageDown")return{deltaX:0,deltaY:s};if(r===" ")return{deltaX:0,deltaY:e?-s:s};if(r==="Home")return{deltaX:0,deltaY:-n};if(r==="End")return{deltaX:0,deltaY:i-n}}const q0=100/6,Er={passive:!1};function fd(r,e){return r===1?q0:r===2?e:1}var Y0=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Vm;constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Er),this.element.addEventListener("touchstart",this.onTouchStart,Er),this.element.addEventListener("touchmove",this.onTouchMove,Er),this.element.addEventListener("touchend",this.onTouchEnd,Er)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Er),this.element.removeEventListener("touchstart",this.onTouchStart,Er),this.element.removeEventListener("touchmove",this.onTouchMove,Er),this.element.removeEventListener("touchend",this.onTouchEnd,Er)}onTouchStart=r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})};onTouchMove=r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})};onTouchEnd=r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})};onWheel=r=>{const{deltaMode:e}=r;let{deltaX:t,deltaY:n}=r;const i=fd(e,this.window.width),s=fd(e,this.window.height);t*=i,n*=s,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:r})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}};const dd=r=>Math.min(1,1.001-2**(-10*r)),Pa=new WeakMap;var K0=class Wm{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new k0;emitter=new Vm;dimensions;virtualScroll;static get(e){return Pa.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:u=.1,infinite:d=!1,orientation:h="vertical",gestureOrientation:f=h==="horizontal"?"both":"vertical",touchMultiplier:_=1,wheelMultiplier:v=1,autoResize:p=!0,prevent:g,virtualScroll:x,overscroll:R=!0,autoRaf:M=!1,anchors:A=!1,autoToggle:y=!1,allowNestedScroll:m=!1,__experimental__naiveDimensions:S=!1,naiveDimensions:D=S,stopInertiaOnNavigate:E=!1,respectReducedMotion:L=!0,smoothKeyboard:N=!1}={}){window.lenisVersion=cd,window.lenis||(window.lenis={}),window.lenis.version=cd,h==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=dd:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:u,infinite:d,gestureOrientation:f,orientation:h,touchMultiplier:_,wheelMultiplier:v,autoResize:p,prevent:g,virtualScroll:x,overscroll:R,autoRaf:M,anchors:A,autoToggle:y,allowNestedScroll:m,naiveDimensions:D,stopInertiaOnNavigate:E,respectReducedMotion:L,smoothKeyboard:N},this.dimensions=new H0(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Y0(n,{touchMultiplier:_,wheelMultiplier:v}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Pa.set(this.rootElement,this)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Pa.get(this.rootElement)===this&&Pa.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}onClick=e=>{const t=e.composedPath().flatMap(i=>{if(!(i instanceof HTMLAnchorElement&&i.href))return[];try{return[new URL(i.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){const i=t.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){const s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:a}=i,o=document.getElementById(a.slice(1))?a:a.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}};onPointerDown=e=>{e.button===1&&this.internalReset()};onPress=e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(W0(t[0],e.key))return;const n=this._pressedNode?.deref();if(t[0]===document.body&&n?.isConnected){t=[];for(let s=n;s;s=s.parentNode??s.host??null)t.push(s)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;const i=X0(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?ud(this.targetScroll,this.limit):this.targetScroll,this.limit);i&&this.onVirtualScroll({...i,event:e},t)};isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;const i=t.getRangeAt(0).getClientRects();if(i.length===0)return!1;const s=i[0],a=i[i.length-1],o=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=o,c=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=o;return l||c}onVirtualScroll=(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:n,deltaY:i,event:s}=e;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:i,event:s}),s.ctrlKey||s.lenisStopPropagation)return;const a=s.type.includes("touch"),o=s.type.includes("wheel"),l=s.type==="keydown";if(a&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";const c=n===0&&i===0;if(this.options.syncTouch&&a&&s.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}const u=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&n===0,d=this.options.allowNestedScroll==="smooth";if(c||u&&!d)return;const h=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;const f=t.slice(0,t.indexOf(this.rootElement)),_=this.options.prevent,v=y=>typeof _=="function"&&_?.(y)||y.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&y.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&y.hasAttribute?.("data-lenis-prevent-horizontal")||a&&y.hasAttribute?.("data-lenis-prevent-touch")||o&&y.hasAttribute?.("data-lenis-prevent-wheel")||l&&y.hasAttribute?.("data-lenis-prevent-keyboard"),p=f.find(y=>y instanceof HTMLElement&&(v(y)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(y,{deltaX:n,deltaY:i})));if(p){d&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!f.slice(f.indexOf(p)).some(y=>y instanceof HTMLElement&&v(y))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(u)return;const g=this.options.syncTouch&&a||this.options.smoothWheel&&o||l,x=!g&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!x){s.cancelable&&s.preventDefault();return}if(!g){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let R=i;this.options.gestureOrientation==="both"?R=Math.abs(i)>Math.abs(n)?i:n:this.options.gestureOrientation==="horizontal"&&(R=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?R:i)>0||this.animatedScroll===this.limit&&(this._adopter?R:i)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();const M=a&&this.options.syncTouch,A=a&&s.type==="touchend";A&&(R=Math.sign(R)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+R,{programmatic:!1,...M?{lerp:A?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{const t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(const n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:a=s?this.options.lerp:void 0,duration:o=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:u,force:d=!1,userData:h}={}){if(this.prefersReducedMotion&&(s?n=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let f=e,_=t;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let v=null;if(typeof f=="string"?(v=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),v||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(v=f),v){if(this.options.wrapper!==window){const A=this.rootElement.getBoundingClientRect();_-=this.isHorizontal?A.left:A.top}const p=v.getBoundingClientRect(),g=getComputedStyle(v),x=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),R=getComputedStyle(this.rootElement),M=this.isHorizontal?Number.parseFloat(R.scrollPaddingLeft):Number.parseFloat(R.scrollPaddingTop);f=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(M)?0:M)}}if(typeof f=="number"){if(f+=_,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;const v=f-this.animatedScroll;v>this.limit/2?f-=this.limit:v<-this.limit/2&&(f+=this.limit)}}else f=Gm(0,f,this.limit);if(f===this.targetScroll){c?.(this),u?.(this);return}if(this.userData=h??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=f),typeof o=="number"&&typeof l!="function"?l=dd:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,f,{duration:o,easing:l,lerp:a,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(v,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=v-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=v,this.setScroll(this.scroll),s&&(this.targetScroll=v),p||this.emit(),p&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Pa.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){const n=getComputedStyle(e),i=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,a=i&&!s?"horizontal":"vertical",o=window.lenis?.horizontal,l=new Wm({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){const i=Date.now();e._lenis||(e._lenis={});const s=e._lenis;let a,o,l,c,u,d,h,f,_,v;if(i-(s.time??0)>2e3){s.time=Date.now();const m=window.getComputedStyle(e);if(s.computedStyle=m,a=["auto","overlay","scroll"].includes(m.overflowX),o=["auto","overlay","scroll"].includes(m.overflowY),u=["auto"].includes(m.overscrollBehaviorX),d=["auto"].includes(m.overscrollBehaviorY),s.hasOverflowX=a,s.hasOverflowY=o,!(a||o))return!1;h=e.scrollWidth,f=e.scrollHeight,_=e.clientWidth,v=e.clientHeight,l=h>_,c=f>v,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=h,s.scrollHeight=f,s.clientWidth=_,s.clientHeight=v,s.hasOverscrollBehaviorX=u,s.hasOverscrollBehaviorY=d}else l=s.isScrollableX,c=s.isScrollableY,a=s.hasOverflowX,o=s.hasOverflowY,h=s.scrollWidth,f=s.scrollHeight,_=s.clientWidth,v=s.clientHeight,u=s.hasOverscrollBehaviorX,d=s.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;const p=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";let g,x,R,M,A,y;if(p==="horizontal")g=Math.round(e.scrollLeft),x=h-_,R=t,M=a,A=l,y=u;else if(p==="vertical")g=Math.round(e.scrollTop),x=f-v,R=n,M=o,A=c,y=d;else return!1;return!y&&(g>=x||g<=0)?!0:(R>0?g<x:g>0)&&M&&A}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?ud(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};const Qh="188",$0=0,pd=1,Z0=2,wl=1,J0=2,Xa=3,Es=0,Xn=1,or=2,la=0,ro=1,Nu=2,md=3,gd=4,Q0=5,$s=100,j0=101,ev=102,tv=103,nv=104,iv=200,rv=201,sv=202,av=203,Xm=204,qm=205,ov=206,lv=207,cv=208,uv=209,hv=210,fv=211,dv=212,pv=213,mv=214,Uu=0,Fu=1,Ou=2,xo=3,Bu=4,ku=5,zu=6,Hu=7,Ym=0,gv=1,_v=2,pr=0,Km=1,$m=2,Zm=3,jh=4,Jm=5,Qm=6,jm=7,eg=300,Xr=301,bs=302,Al=303,Rl=304,$l=1e3,hr=1001,Gu=1002,qt=1003,Rc=1004,_d=1005,Un=1006,vv=1007,va=1008,ri=1009,tg=1010,ng=1011,So=1012,ef=1013,Yi=1014,Ci=1015,Ki=1016,tf=1017,nf=1018,xa=1020,ig=35902,rg=35899,sg=1021,ag=1022,Pi=1023,xr=1026,lr=1027,rf=1028,sf=1029,Ts=1030,af=1031,of=1033,Cl=33776,Pl=33777,Ll=33778,Dl=33779,Vu=35840,Wu=35841,Xu=35842,qu=35843,Yu=36196,Ku=37492,$u=37496,Zu=37488,Ju=37489,Zl=37490,Qu=37491,ju=37808,eh=37809,th=37810,nh=37811,ih=37812,rh=37813,sh=37814,ah=37815,oh=37816,lh=37817,ch=37818,uh=37819,hh=37820,fh=37821,dh=36492,ph=36494,mh=36495,gh=36283,_h=36284,Jl=36285,vh=36286,xv=3200,xh=0,Sv=1,Pr="",ti="srgb",Ql="srgb-linear",jl="linear",Rt="srgb",Cc=7680,Mv=519,yv=512,Ev=513,bv=514,og=515,Tv=516,wv=517,lg=518,cg=519,Av=35044,vd="300 es",Li=2e3,Mo=2001;function Rv(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ec(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Cv(){const r=ec("canvas");return r.style.display="block",r}const xd={};function Sd(...r){const e="THREE."+r.shift();console.log(e,...r)}function ug(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function We(...r){r=ug(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Et(...r){r=ug(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function fr(...r){const e=r.join(" ");e in xd||(xd[e]=!0,We(...r))}function Pv(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Lv={[Uu]:Uu,[Ou]:zu,[Bu]:Bu,[xo]:ku,[Fu]:Fu,[zu]:Ou,[Hu]:Hu,[ku]:xo};class As{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pc=Math.PI/180,Sh=180/Math.PI;function bo(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[r&255]+Mn[r>>8&255]+Mn[r>>16&255]+Mn[r>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function ft(r,e,t){return Math.max(e,Math.min(t,r))}function Dv(r,e){return(r%e+e)%e}function Lc(r,e,t){return(1-t)*r+t*e}function Mh(r){return Math.pow(2,Math.floor(Math.log2(r)))}function lf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Iv(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const t=lf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Nv(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const t=lf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}const yf=class yf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yf.prototype.isVector2=!0;let ot=yf;class Ea{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=s[a+0],f=s[a+1],_=s[a+2],v=s[a+3];if(d!==v||l!==h||c!==f||u!==_){let p=l*h+c*f+u*_+d*v;p<0&&(h=-h,f=-f,_=-_,v=-v,p=-p);let g=1-o;if(p<.9995){const x=Math.acos(p),R=Math.sin(x);g=Math.sin(g*x)/R,o=Math.sin(o*x)/R,l=l*g+h*o,c=c*g+f*o,u=u*g+_*o,d=d*g+v*o}else{l=l*g+h*o,c=c*g+f*o,u=u*g+_*o,d=d*g+v*o;const x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[a],h=s[a+1],f=s[a+2],_=s[a+3];return e[t]=o*_+u*d+l*f-c*h,e[t+1]=l*_+u*h+c*d-o*f,e[t+2]=c*_+u*f+o*h-l*d,e[t+3]=u*_-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(s/2),h=l(n/2),f=l(i/2),_=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d-h*f*_;break;case"YXZ":this._x=h*u*d+c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d+h*f*_;break;case"ZXY":this._x=h*u*d-c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d-h*f*_;break;case"ZYX":this._x=h*u*d-c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d+h*f*_;break;case"YZX":this._x=h*u*d+c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d-h*f*_;break;case"XZY":this._x=h*u*d-c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d+h*f*_;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-s*l,this._y=i*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ef=class Ef{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Md.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=i+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dc.copy(this).projectOnVector(e),this.sub(Dc)}reflect(e){return this.sub(Dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ef.prototype.isVector3=!0;let ee=Ef;const Dc=new ee,Md=new Ea,bf=class bf{constructor(e,t,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],_=n[8],v=i[0],p=i[3],g=i[6],x=i[1],R=i[4],M=i[7],A=i[2],y=i[5],m=i[8];return s[0]=a*v+o*x+l*A,s[3]=a*p+o*R+l*y,s[6]=a*g+o*M+l*m,s[1]=c*v+u*x+d*A,s[4]=c*p+u*R+d*y,s[7]=c*g+u*M+d*m,s[2]=h*v+f*x+_*A,s[5]=h*p+f*R+_*y,s[8]=h*g+f*M+_*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+i*s*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,f=c*s-a*l,_=t*d+n*h+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=d*v,e[1]=(i*c-u*n)*v,e[2]=(o*n-i*a)*v,e[3]=h*v,e[4]=(u*t-i*l)*v,e[5]=(i*s-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ic.makeScale(e,t)),this}rotate(e){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ic.makeRotation(-e)),this}translate(e,t){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};bf.prototype.isMatrix3=!0;let Ve=bf;const Ic=new Ve,yd=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ed=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uv(){const r={enabled:!0,workingColorSpace:Ql,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Rt&&(i.r=mr(i.r),i.g=mr(i.g),i.b=mr(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(i.r=ca(i.r),i.g=ca(i.g),i.b=ca(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pr?jl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ql]:{primaries:e,whitePoint:n,transfer:jl,toXYZ:yd,fromXYZ:Ed,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:yd,fromXYZ:Ed,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),r}const pt=Uv();function mr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ca(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Ds;class Fv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ds===void 0&&(Ds=ec("canvas")),Ds.width=e.width,Ds.height=e.height;const i=Ds.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ec("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=mr(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mr(t[n]/255)*255):t[n]=mr(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ov=0;class cf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=bo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Nc(i[a].image)):s.push(Nc(i[a]))}else s=Nc(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Nc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Fv.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let Bv=0;const Uc=new ee;class Fn extends As{constructor(e=Fn.DEFAULT_IMAGE,t=Fn.DEFAULT_MAPPING,n=hr,i=hr,s=Un,a=va,o=Pi,l=ri,c=Fn.DEFAULT_ANISOTROPY,u=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=bo(),this.name="",this.source=new cf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $l:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case Gu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $l:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case Gu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=eg;Fn.DEFAULT_ANISOTROPY=1;const Tf=class Tf{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=ft(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],_=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(_+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(c+1)/2,M=(f+1)/2,A=(g+1)/2,y=(u+h)/4,m=(d+v)/4,S=(_+p)/4;return R>M&&R>A?R<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(R),i=y/n,s=m/n):M>A?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=y/i,s=S/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=m/s,i=S/s),this.set(n,i,s,t),this}let x=Math.sqrt((p-_)*(p-_)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(d-v)/x,this.z=(h-u)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tf.prototype.isVector4=!0;let Bt=Tf;class kv extends As{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];const i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Fn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new cf(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends kv{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class hg extends Fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=qt,this.minFilter=qt,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zv extends Fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=qt,this.minFilter=qt,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const sc=class sc{constructor(e,t,n,i,s,a,o,l,c,u,d,h,f,_,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,u,d,h,f,_,v,p)}set(e,t,n,i,s,a,o,l,c,u,d,h,f,_,v,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=_,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sc().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Is.setFromMatrixColumn(e,0).length(),s=1/Is.setFromMatrixColumn(e,1).length(),a=1/Is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=a*u,f=a*d,_=o*u,v=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+_*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=_+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,_=c*u,v=c*d;t[0]=h+v*o,t[4]=_*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-_,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,_=c*u,v=c*d;t[0]=h-v*o,t[4]=-a*d,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,f=a*d,_=o*u,v=o*d;t[0]=l*u,t[4]=_*c-f,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,_=o*l,v=o*c;t[0]=l*u,t[4]=v-h*d,t[8]=_*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+_,t[10]=h-v*d}else if(e.order==="XZY"){const h=a*l,f=a*c,_=o*l,v=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=a*u,t[9]=f*d-_,t[2]=_*d-f,t[6]=o*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hv,e,Gv)}lookAt(e,t,n){const i=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),br.crossVectors(n,Zn),br.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),br.crossVectors(n,Zn)),br.normalize(),Go.crossVectors(Zn,br),i[0]=br.x,i[4]=Go.x,i[8]=Zn.x,i[1]=br.y,i[5]=Go.y,i[9]=Zn.y,i[2]=br.z,i[6]=Go.z,i[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],_=n[2],v=n[6],p=n[10],g=n[14],x=n[3],R=n[7],M=n[11],A=n[15],y=i[0],m=i[4],S=i[8],D=i[12],E=i[1],L=i[5],N=i[9],I=i[13],U=i[2],O=i[6],Y=i[10],F=i[14],q=i[3],G=i[7],P=i[11],ce=i[15];return s[0]=a*y+o*E+l*U+c*q,s[4]=a*m+o*L+l*O+c*G,s[8]=a*S+o*N+l*Y+c*P,s[12]=a*D+o*I+l*F+c*ce,s[1]=u*y+d*E+h*U+f*q,s[5]=u*m+d*L+h*O+f*G,s[9]=u*S+d*N+h*Y+f*P,s[13]=u*D+d*I+h*F+f*ce,s[2]=_*y+v*E+p*U+g*q,s[6]=_*m+v*L+p*O+g*G,s[10]=_*S+v*N+p*Y+g*P,s[14]=_*D+v*I+p*F+g*ce,s[3]=x*y+R*E+M*U+A*q,s[7]=x*m+R*L+M*O+A*G,s[11]=x*S+R*N+M*Y+A*P,s[15]=x*D+R*I+M*F+A*ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],_=e[3],v=e[7],p=e[11],g=e[15],x=l*f-c*h,R=o*f-c*d,M=o*h-l*d,A=a*f-c*u,y=a*h-l*u,m=a*d-o*u;return t*(v*x-p*R+g*M)-n*(_*x-p*A+g*y)+i*(_*R-v*A+g*m)-s*(_*M-v*y+p*m)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+i*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],_=e[12],v=e[13],p=e[14],g=e[15],x=t*o-n*a,R=t*l-i*a,M=t*c-s*a,A=n*l-i*o,y=n*c-s*o,m=i*c-s*l,S=u*v-d*_,D=u*p-h*_,E=u*g-f*_,L=d*p-h*v,N=d*g-f*v,I=h*g-f*p,U=x*I-R*N+M*L+A*E-y*D+m*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/U;return e[0]=(o*I-l*N+c*L)*O,e[1]=(i*N-n*I-s*L)*O,e[2]=(v*m-p*y+g*A)*O,e[3]=(h*y-d*m-f*A)*O,e[4]=(l*E-a*I-c*D)*O,e[5]=(t*I-i*E+s*D)*O,e[6]=(p*M-_*m-g*R)*O,e[7]=(u*m-h*M+f*R)*O,e[8]=(a*N-o*E+c*S)*O,e[9]=(n*E-t*N-s*S)*O,e[10]=(_*y-v*M+g*x)*O,e[11]=(d*M-u*y-f*x)*O,e[12]=(o*D-a*L-l*S)*O,e[13]=(t*L-n*D+i*S)*O,e[14]=(v*R-_*A-p*x)*O,e[15]=(u*A-d*R+h*x)*O,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,h=s*c,f=s*u,_=s*d,v=a*u,p=a*d,g=o*d,x=l*c,R=l*u,M=l*d,A=n.x,y=n.y,m=n.z;return i[0]=(1-(v+g))*A,i[1]=(f+M)*A,i[2]=(_-R)*A,i[3]=0,i[4]=(f-M)*y,i[5]=(1-(h+g))*y,i[6]=(p+x)*y,i[7]=0,i[8]=(_+R)*m,i[9]=(p-x)*m,i[10]=(1-(h+v))*m,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Is.set(i[0],i[1],i[2]).length();const o=Is.set(i[4],i[5],i[6]).length(),l=Is.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Mi.copy(this);const c=1/a,u=1/o,d=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=d,Mi.elements[9]*=d,Mi.elements[10]*=d,t.setFromRotationMatrix(Mi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=Li,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i);let _,v;if(l)_=s/(a-s),v=a*s/(a-s);else if(o===Li)_=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Mo)_=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Li,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i);let _,v;if(l)_=1/(a-s),v=a/(a-s);else if(o===Li)_=-2/(a-s),v=-(a+s)/(a-s);else if(o===Mo)_=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};sc.prototype.isMatrix4=!0;let Gt=sc;const Is=new ee,Mi=new Gt,Hv=new ee(0,0,0),Gv=new ee(1,1,1),br=new ee,Go=new ee,Zn=new ee,bd=new Gt,Td=new Ea;class qr{constructor(e=0,t=0,n=0,i=qr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Td.setFromEuler(this),this.setFromQuaternion(Td,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qr.DEFAULT_ORDER="XYZ";class fg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vv=0;const wd=new ee,Ns=new Ea,Qi=new Gt,Vo=new ee,La=new ee,Wv=new ee,Xv=new Ea,Ad=new ee(1,0,0),Rd=new ee(0,1,0),Cd=new ee(0,0,1),Pd={type:"added"},qv={type:"removed"},Us={type:"childadded",child:null},Fc={type:"childremoved",child:null};let Oc=!0,Bc=!0;class Yn extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yn.DEFAULT_UP.clone();const e=new ee,t=new qr,n=new Ea,i=new ee(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Ve}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Oc,this.matrixWorldAutoUpdate=Bc,this.matrixWorldNeedsUpdate=!1,this.layers=new fg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(Ad,e)}rotateY(e){return this.rotateOnAxis(Rd,e)}rotateZ(e){return this.rotateOnAxis(Cd,e)}translateOnAxis(e,t){return wd.copy(e).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ad,e)}translateY(e){return this.translateOnAxis(Rd,e)}translateZ(e){return this.translateOnAxis(Cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(La,Vo,this.up):Qi.lookAt(Vo,La,this.up),this.quaternion.setFromRotationMatrix(Qi),i&&(Qi.extractRotation(i.matrixWorld),Ns.setFromRotationMatrix(Qi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pd),Us.child=e,this.dispatchEvent(Us),Us.child=null):Et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qv),Fc.child=e,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pd),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,e,Wv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,Xv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc=e}}Yn.DEFAULT_UP=new ee(0,1,0);class Wo extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yv={type:"move"};class kc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&h>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yv)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Wo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const dg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function zc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=pt.workingColorSpace){if(e=Dv(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=zc(a,s,e+1/3),this.g=zc(a,s,e),this.b=zc(a,s,e-1/3)}return pt.colorSpaceToWorking(this,i),this}setStyle(e,t=ti){function n(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){const n=dg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return pt.workingToColorSpace(yn.copy(this),e),Math.round(ft(yn.r*255,0,255))*65536+Math.round(ft(yn.g*255,0,255))*256+Math.round(ft(yn.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(yn.copy(this),t);const n=yn.r,i=yn.g,s=yn.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=ti){pt.workingToColorSpace(yn.copy(this),e);const t=yn.r,n=yn.g,i=yn.b;return e!==ti?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(Qr),yi.s===0&&(yi.h=Qr.h),Qr.s===0&&(Qr.h=yi.h);const n=Lc(yi.h,Qr.h,t),i=Lc(yi.s,Qr.s,t),s=Lc(yi.l,Qr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Ke;Ke.NAMES=dg;class Kv extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qr,this.environmentIntensity=1,this.environmentRotation=new qr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ei=new ee,ji=new ee,Hc=new ee,er=new ee,Fs=new ee,Os=new ee,Ld=new ee,Gc=new ee,Vc=new ee,Wc=new ee,Xc=new Bt,qc=new Bt,Yc=new Bt;class Lr{constructor(e=new ee,t=new ee,n=new ee){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ei.subVectors(e,t),i.cross(Ei);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ei.subVectors(i,t),ji.subVectors(n,t),Hc.subVectors(e,t);const a=Ei.dot(Ei),o=Ei.dot(ji),l=Ei.dot(Hc),c=ji.dot(ji),u=ji.dot(Hc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,_=(a*u-o*l)*h;return s.set(1-f-_,_,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,er.x),l.addScaledVector(a,er.y),l.addScaledVector(o,er.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Xc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,n),Yc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Xc,s.x),a.addScaledVector(qc,s.y),a.addScaledVector(Yc,s.z),a}static isFrontFacing(e,t,n,i){return Ei.subVectors(n,t),ji.subVectors(e,t),Ei.cross(ji).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Ei.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Lr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Lr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Lr.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Lr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Lr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;Fs.subVectors(i,n),Os.subVectors(s,n),Gc.subVectors(e,n);const l=Fs.dot(Gc),c=Os.dot(Gc);if(l<=0&&c<=0)return t.copy(n);Vc.subVectors(e,i);const u=Fs.dot(Vc),d=Os.dot(Vc);if(u>=0&&d<=u)return t.copy(i);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Fs,a);Wc.subVectors(e,s);const f=Fs.dot(Wc),_=Os.dot(Wc);if(_>=0&&f<=_)return t.copy(s);const v=f*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Os,o);const p=u*_-f*d;if(p<=0&&d-u>=0&&f-_>=0)return Ld.subVectors(s,i),o=(d-u)/(d-u+(f-_)),t.copy(i).addScaledVector(Ld,o);const g=1/(p+v+h);return a=v*g,o=h*g,t.copy(n).addScaledVector(Fs,a).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class To{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bi):bi.fromBufferAttribute(s,a),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Da),qo.subVectors(this.max,Da),Bs.subVectors(e.a,Da),ks.subVectors(e.b,Da),zs.subVectors(e.c,Da),!Kc($v,Bs,ks,zs,qo)))return!1;Tr.subVectors(ks,Bs),wr.subVectors(zs,ks),jr.subVectors(Bs,zs);let t=[0,-Tr.z,Tr.y,0,-wr.z,wr.y,0,-jr.z,jr.y,Tr.z,0,-Tr.x,wr.z,0,-wr.x,jr.z,0,-jr.x,-Tr.y,Tr.x,0,-wr.y,wr.x,0,-jr.y,jr.x,0];return Kc(t,Bs,ks,zs,qo)?(Yo.crossVectors(Tr,wr),t=[Yo.x,Yo.y,Yo.z],Kc(t,Bs,ks,zs,qo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const tr=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],bi=new ee,Xo=new To,Bs=new ee,ks=new ee,zs=new ee,Tr=new ee,wr=new ee,jr=new ee,Da=new ee,qo=new ee,Yo=new ee,es=new ee,$v=[1,0,0,0,1,0,0,0,1];function Kc(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){es.fromArray(r,s);const o=i.x*Math.abs(es.x)+i.y*Math.abs(es.y)+i.z*Math.abs(es.z),l=e.dot(es),c=t.dot(es),u=n.dot(es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const jt=new ee,Ko=new ot;let Zv=0;class xs extends As{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Av,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?lf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ko.fromBufferAttribute(this,t),Ko.applyMatrix3(e),this.setXY(t,Ko.x,Ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Iv(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nv(e,this.array)}}class pg extends xs{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class mg extends xs{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class li extends xs{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Jv=new To,Ia=new ee,$c=new ee;class uc{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Jv.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);const t=Ia.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ia,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add($c)),this.expandByPoint(Ia.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Qv=0;const fi=new Gt,Zc=new Yn,Hs=new ee,Jn=new To,Na=new To,Ni=new ee,$o=new ee,Zo=new ee;class Zi extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qv++}),this.uuid=bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rv(e)?mg:pg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return Zc.lookAt(e),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new li(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new To);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?($o.addVectors(this.boundingBox.min,Jn.min),Zo.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint($o),this.boundingBox.expandByPoint(Zo)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){const n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Na.setFromBufferAttribute(o),this.morphTargetsRelative?($o.addVectors(Jn.min,Na.min),Zo.addVectors(Jn.max,Na.max),Jn.expandByPoint($o),Jn.expandByPoint(Zo)):(Jn.expandByPoint(Na.min),Jn.expandByPoint(Na.max))}Jn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Ni.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ni));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ni.fromBufferAttribute(o,c),l&&(Hs.fromBufferAttribute(e,c),Ni.add(Hs)),i=Math.max(i,n.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xs(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new ee,l[D]=new ee;const u=new ee,d=new ee,h=new ee,f=new ot,_=new ot,v=new ot,p=new ee,g=new ee;function x(D,E,L){c[D]=c[E]=c[L]=1,u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,L),f.fromBufferAttribute(s,D),_.fromBufferAttribute(s,E),v.fromBufferAttribute(s,L),d.sub(u),h.sub(u),_.sub(f),v.sub(f);const N=1/(_.x*v.y-v.x*_.y);isFinite(N)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(h,-_.y).multiplyScalar(N),g.copy(h).multiplyScalar(_.x).addScaledVector(d,-v.x).multiplyScalar(N),o[D].add(p),o[E].add(p),o[L].add(p),l[D].add(g),l[E].add(g),l[L].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let D=0,E=R.length;D<E;++D){const L=R[D],N=L.start,I=L.count;for(let U=N,O=Math.min(e.count,N+I);U<O;U+=3)x(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const M=new ee,A=new ee,y=new ee,m=new ee;function S(D){y.fromBufferAttribute(i,D),m.copy(y);const E=o[D];M.copy(E),M.sub(y.multiplyScalar(y.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),A.crossVectors(m,E);const N=A.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,N)}for(let D=0,E=n.count;D<E;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xs(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const i=new ee,s=new ee,a=new ee,o=new ee,l=new ee,c=new ee,u=new ee,d=new ee;if(e)for(let h=0,f=e.count;h<f;h+=3){const _=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,_),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ni.fromBufferAttribute(e,t),Ni.normalize(),e.setXYZ(t,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,_=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let g=0;g<u;g++)h[_++]=c[f++]}return new xs(h,u,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Zi,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jc=new ee,jv=new ee,ex=new Ve;class Cr{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Jc.subVectors(n,t).cross(jv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(Jc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ex.getNormalMatrix(e),i=this.coplanarPoint(Jc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let tx=0;class ba extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=bo(),this.name="",this.type="Material",this.blending=ro,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xm,this.blendDst=qm,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cc,this.stencilZFail=Cc,this.stencilZPass=Cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Cr().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const nr=new ee,Qc=new ee,Jo=new ee,Qo=new ee;class gg{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,t),nr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Qc.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),Qo.copy(this.origin).sub(Qc);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Jo),o=Qo.dot(this.direction),l=-Qo.dot(Jo),c=Qo.lengthSq(),u=Math.abs(1-a*a);let d,h,f,_;if(u>0)if(d=a*l-o,h=a*o-l,_=s*u,d>=0)if(h>=-_)if(h<=_){const v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-_?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=_?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Qc).addScaledVector(Jo,h),f}intersectSphere(e,t){if(e.radius<0)return null;nr.subVectors(e.center,this.origin);const n=nr.dot(this.direction),i=nr.dot(nr)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,t,n,i,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,_=t.x-a.x,v=t.y-a.y,p=t.z-a.z,g=n.x-a.x,x=n.y-a.y,R=n.z-a.z,M=Math.abs(l),A=Math.abs(c),y=Math.abs(u);let m,S,D,E,L,N,I,U,O,Y,F,q;if(M>=A&&M>=y?(D=l,N=d,O=_,q=g,l>=0?(m=c,S=u,E=h,L=f,I=v,U=p,Y=x,F=R):(m=u,S=c,E=f,L=h,I=p,U=v,Y=R,F=x)):A>=y?(D=c,N=h,O=v,q=x,c>=0?(m=u,S=l,E=f,L=d,I=p,U=_,Y=R,F=g):(m=l,S=u,E=d,L=f,I=_,U=p,Y=g,F=R)):(D=u,N=f,O=p,q=R,u>=0?(m=l,S=c,E=d,L=h,I=_,U=v,Y=g,F=x):(m=c,S=l,E=h,L=d,I=v,U=_,Y=x,F=g)),D===0)return null;const G=m/D,P=S/D,ce=1/D,oe=E-G*N,Fe=L-P*N,$=I-G*O,pe=U-P*O,_e=Y-G*q,Ee=F-P*q,fe=_e*pe-Ee*$,De=oe*Ee-Fe*_e,gt=$*Fe-pe*oe;if(i){if(fe<0||De<0||gt<0)return null}else if((fe<0||De<0||gt<0)&&(fe>0||De>0||gt>0))return null;const Se=fe+De+gt;if(Se===0)return null;const Ge=ce*(fe*N+De*O+gt*q);return(Se>0?Ge<0:Ge>0)?null:this.at(Ge/Se,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nx extends ba{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qr,this.combine=Ym,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dd=new Gt,ts=new gg,jo=new uc,Id=new ee,el=new ee,tl=new ee,nl=new ee,Nd=new ee,Ud=new ee,Fd=new ee,il=new ot,rl=new ot,sl=new ot,jc=new Bt,al=new Bt,Od=new ee,ol=new ee;class Sr extends Yn{constructor(e=new Zi,t=new nx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const i=this.geometry,s=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(a&&l){al.setScalar(0);for(let c=0,u=a.length;c<u;c++){const d=l[c];d!==0&&(jc.fromBufferAttribute(a[c],t),o?al.addScaledVector(jc,d):al.addScaledVector(jc.sub(n),d))}n.add(al)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),ts.copy(e.ray).recast(e.near),!(jo.containsPoint(ts.origin)===!1&&(ts.intersectSphere(jo,Id)===null||ts.origin.distanceToSquared(Id)>(e.far-e.near)**2))&&(Dd.copy(s).invert(),ts.copy(e.ray).applyMatrix4(Dd),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=h.length;_<v;_++){const p=h[_],g=a[p.materialIndex],x=Math.max(p.start,f.start),R=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,A=R;M<A;M+=3){const y=o.getX(M),m=o.getX(M+1),S=o.getX(M+2);i=ll(this,g,e,n,c,u,d,y,m,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=_,g=v;p<g;p+=3){const x=o.getX(p),R=o.getX(p+1),M=o.getX(p+2);i=ll(this,a,e,n,c,u,d,x,R,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=h.length;_<v;_++){const p=h[_],g=a[p.materialIndex],x=Math.max(p.start,f.start),R=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,A=R;M<A;M+=3){const y=M,m=M+1,S=M+2;i=ll(this,g,e,n,c,u,d,y,m,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=_,g=v;p<g;p+=3){const x=p,R=p+1,M=p+2;i=ll(this,a,e,n,c,u,d,x,R,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function ix(r,e,t,n,i,s,a,o){let l;if(e.side===Xn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===Es,o),l===null)return null;ol.copy(o),ol.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(ol);return c<t.near||c>t.far?null:{distance:c,point:ol.clone(),object:r}}function ll(r,e,t,n,i,s,a,o,l,c){r.getVertexAttribute("position",o,el),r.getVertexAttribute("position",l,tl),r.getVertexAttribute("position",c,nl);const u=ix(r,e,t,n,el,tl,nl,Od);if(u){const d=new ee;Lr.getBarycoord(Od,el,tl,nl,d),i&&(r.getVertexAttribute("uv",o,il),r.getVertexAttribute("uv",l,rl),r.getVertexAttribute("uv",c,sl),u.uv=new ot().addScaledVector(il,d.x).addScaledVector(rl,d.y).addScaledVector(sl,d.z)),s&&(r.getVertexAttribute("uv1",o,il),r.getVertexAttribute("uv1",l,rl),r.getVertexAttribute("uv1",c,sl),u.uv1=new ot().addScaledVector(il,d.x).addScaledVector(rl,d.y).addScaledVector(sl,d.z)),a&&(r.getVertexAttribute("normal",o,Nd),r.getVertexAttribute("normal",l,Ud),r.getVertexAttribute("normal",c,Fd),u.normal=new ee().addScaledVector(Nd,d.x).addScaledVector(Ud,d.y).addScaledVector(Fd,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new ee,materialIndex:0};Lr.getNormal(el,tl,nl,h.normal),u.face=h,u.barycoord=d}return u}class uf extends Fn{constructor(e=null,t=1,n=1,i,s,a,o,l,c=qt,u=qt,d,h){super(null,a,o,l,c,u,i,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ns=new uc,rx=new ot(.5,.5),cl=new ee;class yo{constructor(e=new Cr,t=new Cr,n=new Cr,i=new Cr,s=new Cr,a=new Cr){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Li,n=!1){const i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],_=s[8],v=s[9],p=s[10],g=s[11],x=s[12],R=s[13],M=s[14],A=s[15];if(i[0].setComponents(c-a,f-u,g-_,A-x).normalize(),i[1].setComponents(c+a,f+u,g+_,A+x).normalize(),i[2].setComponents(c+o,f+d,g+v,A+R).normalize(),i[3].setComponents(c-o,f-d,g-v,A-R).normalize(),n)i[4].setComponents(l,h,p,M).normalize(),i[5].setComponents(c-l,f-h,g-p,A-M).normalize();else if(i[4].setComponents(c-l,f-h,g-p,A-M).normalize(),t===Li)i[5].setComponents(c+l,f+h,g+p,A+M).normalize();else if(t===Mo)i[5].setComponents(l,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);const t=rx.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(cl.x=i.normal.x>0?e.max.x:e.min.x,cl.y=i.normal.y>0?e.max.y:e.min.y,cl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Bd=new Gt;class hf{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const s=t[i];Bd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new yo),n[i].setFromProjectionMatrix(Bd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new yo),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new hf().copy(this)}}class sx extends ba{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const kd=new Gt,yh=new gg,ul=new uc,hl=new ee;class ax extends Yn{constructor(e=new Zi,t=new sx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(i),ul.radius+=s,e.ray.intersectsSphere(ul)===!1)return;kd.copy(i).invert(),yh.copy(e.ray).applyMatrix4(kd);const o=s/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let _=h,v=f;_<v;_++){const p=c.getX(_);hl.fromBufferAttribute(d,p),zd(hl,p,l,i,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let _=h,v=f;_<v;_++)hl.fromBufferAttribute(d,_),zd(hl,_,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function zd(r,e,t,n,i,s,a){const o=yh.distanceSqToPoint(r);if(o<t){const l=new ee;yh.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class _g extends Fn{constructor(e=[],t=Xr,n,i,s,a,o,l,c,u){super(e,t,n,i,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Sa extends Fn{constructor(e,t,n=Yi,i,s,a,o=qt,l=qt,c,u=xr,d=1){if(u!==xr&&u!==lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,i,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class vg extends Sa{constructor(e,t=Yi,n=Xr,i,s,a=qt,o=qt,l,c=xr){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class xg extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wo extends Zi{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,f=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,i,a,2),_("x","z","y",1,-1,e,n,-t,i,a,3),_("x","y","z",1,-1,e,t,n,i,s,4),_("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new li(c,3)),this.setAttribute("normal",new li(u,3)),this.setAttribute("uv",new li(d,2));function _(v,p,g,x,R,M,A,y,m,S,D){const E=M/m,L=A/S,N=M/2,I=A/2,U=y/2,O=m+1,Y=S+1;let F=0,q=0;const G=new ee;for(let P=0;P<Y;P++){const ce=P*L-I;for(let oe=0;oe<O;oe++){const Fe=oe*E-N;G[v]=Fe*x,G[p]=ce*R,G[g]=U,c.push(G.x,G.y,G.z),G[v]=0,G[p]=0,G[g]=y>0?1:-1,u.push(G.x,G.y,G.z),d.push(oe/m),d.push(1-P/S),F+=1}}for(let P=0;P<S;P++)for(let ce=0;ce<m;ce++){const oe=h+ce+O*P,Fe=h+ce+O*(P+1),$=h+(ce+1)+O*(P+1),pe=h+(ce+1)+O*P;l.push(oe,Fe,pe),l.push(Fe,$,pe),q+=6}o.addGroup(f,q,D),f+=q,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ao extends Zi{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,h=t/l,f=[],_=[],v=[],p=[];for(let g=0;g<u;g++){const x=g*h-a;for(let R=0;R<c;R++){const M=R*d-s;_.push(M,-x,0),v.push(0,0,1),p.push(R/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const R=x+c*g,M=x+c*(g+1),A=x+1+c*(g+1),y=x+1+c*g;f.push(R,M,y),f.push(M,A,y)}this.setIndex(f),this.setAttribute("position",new li(_,3)),this.setAttribute("normal",new li(v,3)),this.setAttribute("uv",new li(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ma(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];if(Hd(i))i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Hd(i[0])){const s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Pn(r){const e={};for(let t=0;t<r.length;t++){const n=Ma(r[t]);for(const i in n)e[i]=n[i]}return e}function Hd(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function ox(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Sg(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const lx={clone:Ma,merge:Pn};var cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mr extends ba{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cx,this.fragmentShader=ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ma(e.uniforms),this.uniformsGroups=ox(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(i.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(i.value);break;case"v3":this.uniforms[n].value=new ee().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class hx extends Mr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class fx extends ba{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dx extends ba{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class px extends ba{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mg extends Yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class mx extends Mg{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const eu=new Gt,Gd=new ee,Vd=new ee;class gx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yo,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),Vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eu,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===Mo||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const fl=new ee,dl=new Ea,Ui=new ee;class yg extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fl,dl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,dl,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(fl,dl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,dl,Ui.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}}const Ar=new ee,Wd=new ot,Xd=new ot;class Ri extends yg{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sh*2*Math.atan(Math.tan(Pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,Wd,Xd),t.subVectors(Xd,Wd)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Pc*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Eg extends yg{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _x extends gx{constructor(){super(new Eg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tu extends Mg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yn.DEFAULT_UP),this.updateMatrix(),this.target=new Yn,this.shadow=new _x}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Gs=-90,Vs=1;class ff extends Yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ri(Gs,Vs,e,t);i.layers=this.layers,this.add(i);const s=new Ri(Gs,Vs,e,t);s.layers=this.layers,this.add(s);const a=new Ri(Gs,Vs,e,t);a.layers=this.layers,this.add(a);const o=new Ri(Gs,Vs,e,t);o.layers=this.layers,this.add(o);const l=new Ri(Gs,Vs,e,t);l.layers=this.layers,this.add(l);const c=new Ri(Gs,Vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class vx extends Ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function qd(r,e,t,n){const i=xx(n);switch(t){case sg:return r*e;case rf:return r*e/i.components*i.byteLength;case sf:return r*e/i.components*i.byteLength;case Ts:return r*e*2/i.components*i.byteLength;case af:return r*e*2/i.components*i.byteLength;case ag:return r*e*3/i.components*i.byteLength;case Pi:return r*e*4/i.components*i.byteLength;case of:return r*e*4/i.components*i.byteLength;case Cl:case Pl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Dl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Wu:case qu:return Math.max(r,16)*Math.max(e,8)/4;case Vu:case Xu:return Math.max(r,8)*Math.max(e,8)/2;case Yu:case Ku:case Zu:case Ju:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case $u:case Zl:case Qu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ju:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case th:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case nh:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case ih:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case rh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case sh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case ah:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case oh:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case lh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ch:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case uh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case hh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case fh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case dh:case ph:case mh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case gh:case _h:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Jl:case vh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xx(r){switch(r){case ri:case tg:return{byteLength:1,components:1};case So:case ng:case Ki:return{byteLength:2,components:1};case tf:case nf:return{byteLength:2,components:4};case Yi:case ef:case Ci:return{byteLength:4,components:1};case ig:case rg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qh}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qh);function bg(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Sx(r){const e=new WeakMap;function t(l,c){const u=l.array,d=l.usage,h=u.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=r.HALF_FLOAT;else if(u instanceof Uint16Array)_=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=r.SHORT;else if(u instanceof Uint32Array)_=r.UNSIGNED_INT;else if(u instanceof Int32Array)_=r.INT;else if(u instanceof Int8Array)_=r.BYTE;else if(u instanceof Uint8Array)_=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){const d=c.array,h=c.updateRanges;if(r.bindBuffer(u,l),h.length===0)r.bufferSubData(u,0,d);else{h.sort(i);let f=0;for(let _=1;_<h.length;_++){const v=h[f],p=h[_];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,h[f]=p)}h.length=f+1;for(let _=0,v=h.length;_<v;_++){const p=h[_];r.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(r.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var Mx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ax=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ix=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Nx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ux=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Wx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Xx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,eS=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,tS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,iS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uS=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,fS=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,dS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pS=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gS=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_S=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,vS=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,xS=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,SS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,MS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ES=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,AS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,RS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,CS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,PS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,LS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,DS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,IS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NS=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,US=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,OS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,VS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,WS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,XS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,KS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$S=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ZS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,JS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,QS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,iM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,rM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,sM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,aM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,uM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,xM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const SM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,AM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,RM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,CM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,IM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,NM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,UM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,OM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,HM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,GM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,VM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,XM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,YM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$M=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ZM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,JM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,QM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Je={alphahash_fragment:Mx,alphahash_pars_fragment:yx,alphamap_fragment:Ex,alphamap_pars_fragment:bx,alphatest_fragment:Tx,alphatest_pars_fragment:wx,aomap_fragment:Ax,aomap_pars_fragment:Rx,batching_pars_vertex:Cx,batching_vertex:Px,begin_vertex:Lx,beginnormal_vertex:Dx,bsdfs:Ix,iridescence_fragment:Nx,bumpmap_pars_fragment:Ux,clipping_planes_fragment:Fx,clipping_planes_pars_fragment:Ox,clipping_planes_pars_vertex:Bx,clipping_planes_vertex:kx,color_fragment:zx,color_pars_fragment:Hx,color_pars_vertex:Gx,color_vertex:Vx,common:Wx,defaultnormal_vertex:Xx,displacementmap_pars_vertex:qx,displacementmap_vertex:Yx,emissivemap_fragment:Kx,emissivemap_pars_fragment:$x,colorspace_fragment:Zx,colorspace_pars_fragment:Jx,envmap_fragment:Qx,envmap_common_pars_fragment:jx,envmap_pars_fragment:eS,envmap_pars_vertex:tS,envmap_physical_pars_fragment:fS,envmap_vertex:nS,fog_vertex:iS,fog_pars_vertex:rS,fog_fragment:sS,fog_pars_fragment:aS,gradientmap_pars_fragment:oS,lightmap_pars_fragment:lS,lights_lambert_fragment:cS,lights_lambert_pars_fragment:uS,lights_pars_begin:hS,lights_toon_fragment:dS,lights_toon_pars_fragment:pS,lights_phong_fragment:mS,lights_phong_pars_fragment:gS,lights_physical_fragment:_S,lights_physical_pars_fragment:vS,lights_fragment_begin:xS,lights_fragment_maps:SS,lights_fragment_end:MS,lightprobes_pars_fragment:yS,logdepthbuf_fragment:ES,logdepthbuf_pars_fragment:bS,logdepthbuf_pars_vertex:TS,logdepthbuf_vertex:wS,map_fragment:AS,map_pars_fragment:RS,map_particle_fragment:CS,map_particle_pars_fragment:PS,metalnessmap_fragment:LS,metalnessmap_pars_fragment:DS,morphinstance_vertex:IS,morphcolor_vertex:NS,morphnormal_vertex:US,morphtarget_pars_vertex:FS,morphtarget_vertex:OS,normal_fragment_begin:BS,normal_fragment_maps:kS,normal_pars_fragment:zS,normal_pars_vertex:HS,normal_vertex:GS,normalmap_pars_fragment:VS,clearcoat_normal_fragment_begin:WS,clearcoat_normal_fragment_maps:XS,clearcoat_pars_fragment:qS,iridescence_pars_fragment:YS,opaque_fragment:KS,packing:$S,premultiplied_alpha_fragment:ZS,project_vertex:JS,dithering_fragment:QS,dithering_pars_fragment:jS,roughnessmap_fragment:eM,roughnessmap_pars_fragment:tM,shadowmap_pars_fragment:nM,shadowmap_pars_vertex:iM,shadowmap_vertex:rM,shadowmask_pars_fragment:sM,skinbase_vertex:aM,skinning_pars_vertex:oM,skinning_vertex:lM,skinnormal_vertex:cM,specularmap_fragment:uM,specularmap_pars_fragment:hM,tonemapping_fragment:fM,tonemapping_pars_fragment:dM,transmission_fragment:pM,transmission_pars_fragment:mM,uv_pars_fragment:gM,uv_pars_vertex:_M,uv_vertex:vM,worldpos_vertex:xM,background_vert:SM,background_frag:MM,backgroundCube_vert:yM,backgroundCube_frag:EM,cube_vert:bM,cube_frag:TM,depth_vert:wM,depth_frag:AM,distance_vert:RM,distance_frag:CM,equirect_vert:PM,equirect_frag:LM,linedashed_vert:DM,linedashed_frag:IM,meshbasic_vert:NM,meshbasic_frag:UM,meshlambert_vert:FM,meshlambert_frag:OM,meshmatcap_vert:BM,meshmatcap_frag:kM,meshnormal_vert:zM,meshnormal_frag:HM,meshphong_vert:GM,meshphong_frag:VM,meshphysical_vert:WM,meshphysical_frag:XM,meshtoon_vert:qM,meshtoon_frag:YM,points_vert:KM,points_frag:$M,shadow_vert:ZM,shadow_frag:JM,sprite_vert:QM,sprite_frag:jM};class df extends Xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new _g(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new wo(5,5,5),s=new Mr({name:"CubemapFromEquirect",uniforms:Ma(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:la});s.uniforms.tEquirect.value=t;const a=new Sr(i,s),o=t.minFilter;return t.minFilter===va&&(t.minFilter=Un),new ff(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}class Tg{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ff(1,10,null),this._boxMesh=new Sr(new wo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Xr||e.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function tc(r,e,t){return new df(r,{minFilter:va,generateMipmaps:e,type:Ki,colorSpace:Ql,depthBuffer:t})}function Ta(r,e,t){return new Mr({name:r,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:Xn,blending:la,depthTest:!1,depthWrite:!1})}function Yd(r){return Ta(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Kd(r){return Ta(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const ey=256,$d=256,ty=512;class ny{constructor(e){this._cubeMapGenerator=new Tg(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Mh(6/s),16),ey),o=Math.min(2*a,$d),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tc(a,!1,!1),n.texture.minFilter=Un);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=iy());const h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,i=e.mapping===Xr||e.mapping===bs?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Mh(i),$d),ty);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function iy(){return Ta("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const we={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},ki={basic:{uniforms:Pn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Pn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Pn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Pn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Pn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Pn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Pn([we.points,we.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Pn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Pn([we.common,we.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Pn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Pn([we.sprite,we.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Pn([we.common,we.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Pn([we.lights,we.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ki.physical={uniforms:Pn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const pl={r:0,b:0,g:0},ry=new Gt,wg=new Ve;wg.set(-1,0,0,0,1,0,0,0,1);function sy(r,e,t,n,i,s){const a=new Ke(0);let o=i===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,_=null;function v(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){const m=y.mapping;(m===Xr||m===bs||m===Al||m===Rl)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(A):y=e.get(y)}return y}function p(A){const y=A.background;let m=f.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(A,m));const S=A.backgroundBlurriness;if(m.texture!==y||m.version!==y.pmremVersion||m.blurriness!==S){const D=y.image;if(!(D&&(y.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new ny(r)),m.renderTarget=_.fromTexture(y,S,m.renderTarget),m.texture!==y&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),y.addEventListener("dispose",m.onTextureDispose),m.texture=y),m.version=y.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function g(A){let y=!1;const m=v(A);m===null?R(a,o):m&&m.isColor&&(R(m,1),y=!0);const S=r.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(A,y){const m=v(y);m&&m.isCubeTexture?(c===void 0&&(c=new Sr(new wo(1,1,1),new Mr({name:"BackgroundCubeMaterial",uniforms:Ma(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ry.makeRotationFromEuler(y.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wg),c.material.toneMapped=pt.getTransfer(m.colorSpace)!==Rt,(u!==m||d!==m.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=m,d=m.version,h=r.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Sr(new Ao(2,2),new Mr({name:"BackgroundMaterial",uniforms:Ma(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=pt.getTransfer(m.colorSpace)!==Rt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||d!==m.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=m,d=m.version,h=r.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function R(A,y){A.getRGB(pl,Sg(r)),t.buffers.color.setClear(pl.r,pl.g,pl.b,y,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),o=y,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,R(a,o)},render:g,addToRenderList:x,dispose:M}}function ay(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null);let s=i,a=!1;function o(L,N,I,U,O){let Y=!1;const F=d(L,U,I,N);s!==F&&(s=F,c(s.object)),Y=f(L,U,I,O),Y&&_(L,U,I,O),O!==null&&e.update(O,r.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(L,N,I,U),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function u(L){return r.deleteVertexArray(L)}function d(L,N,I,U){const O=U.wireframe===!0;let Y=n[N.id];Y===void 0&&(Y={},n[N.id]=Y);const F=L.isInstancedMesh===!0?L.id:0;let q=Y[F];q===void 0&&(q={},Y[F]=q);let G=q[I.id];G===void 0&&(G={},q[I.id]=G);let P=G[O];return P===void 0&&(P=h(l()),G[O]=P),P}function h(L){const N=[],I=[],U=[];for(let O=0;O<t;O++)N[O]=0,I[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:U,object:L,attributes:{},index:null}}function f(L,N,I,U){const O=s.attributes,Y=N.attributes;let F=0;const q=I.getAttributes();for(const G in q)if(q[G].location>=0){const ce=O[G];let oe=Y[G];if(oe===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(oe=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(oe=L.instanceColor)),ce===void 0||ce.attribute!==oe||oe&&ce.data!==oe.data)return!0;F++}return s.attributesNum!==F||s.index!==U}function _(L,N,I,U){const O={},Y=N.attributes;let F=0;const q=I.getAttributes();for(const G in q)if(q[G].location>=0){let ce=Y[G];ce===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor));const oe={};oe.attribute=ce,ce&&ce.data&&(oe.data=ce.data),O[G]=oe,F++}s.attributes=O,s.attributesNum=F,s.index=U}function v(){const L=s.newAttributes;for(let N=0,I=L.length;N<I;N++)L[N]=0}function p(L){g(L,0)}function g(L,N){const I=s.newAttributes,U=s.enabledAttributes,O=s.attributeDivisors;I[L]=1,U[L]===0&&(r.enableVertexAttribArray(L),U[L]=1),O[L]!==N&&(r.vertexAttribDivisor(L,N),O[L]=N)}function x(){const L=s.newAttributes,N=s.enabledAttributes;for(let I=0,U=N.length;I<U;I++)N[I]!==L[I]&&(r.disableVertexAttribArray(I),N[I]=0)}function R(L,N,I,U,O,Y,F){F===!0?r.vertexAttribIPointer(L,N,I,O,Y):r.vertexAttribPointer(L,N,I,U,O,Y)}function M(L,N,I,U){v();const O=U.attributes,Y=I.getAttributes(),F=N.defaultAttributeValues;for(const q in Y){const G=Y[q];if(G.location>=0){let P=O[q];if(P===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(P=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(P=L.instanceColor)),P!==void 0){const ce=P.normalized,oe=P.itemSize,Fe=e.get(P);if(Fe===void 0)continue;const $=Fe.buffer,pe=Fe.type,_e=Fe.bytesPerElement,Ee=pe===r.INT||pe===r.UNSIGNED_INT||P.gpuType===ef;if(P.isInterleavedBufferAttribute){const fe=P.data,De=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,gt=P.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Se=0;Se<G.locationSize;Se++)g(G.location+Se,fe.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Se=0;Se<G.locationSize;Se++)p(G.location+Se);r.bindBuffer(r.ARRAY_BUFFER,$);for(let Se=0;Se<G.locationSize;Se++)R(G.location+Se,oe/G.locationSize,pe,ce,De*_e,(gt+oe/G.locationSize*Se)*_e,Ee)}else{if(P.isInstancedBufferAttribute){for(let fe=0;fe<G.locationSize;fe++)g(G.location+fe,P.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let fe=0;fe<G.locationSize;fe++)p(G.location+fe);r.bindBuffer(r.ARRAY_BUFFER,$);for(let fe=0;fe<G.locationSize;fe++)R(G.location+fe,oe/G.locationSize,pe,ce,oe*_e,oe/G.locationSize*fe*_e,Ee)}}else if(F!==void 0){const ce=F[q];if(ce!==void 0)switch(ce.length){case 2:r.vertexAttrib2fv(G.location,ce);break;case 3:r.vertexAttrib3fv(G.location,ce);break;case 4:r.vertexAttrib4fv(G.location,ce);break;default:r.vertexAttrib1fv(G.location,ce)}}}}x()}function A(){D();for(const L in n){const N=n[L];for(const I in N){const U=N[I];for(const O in U){const Y=U[O];for(const F in Y)u(Y[F].object),delete Y[F];delete U[O]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;const N=n[L.id];for(const I in N){const U=N[I];for(const O in U){const Y=U[O];for(const F in Y)u(Y[F].object),delete Y[F];delete U[O]}}delete n[L.id]}function m(L){for(const N in n){const I=n[N];for(const U in I){const O=I[U];if(O[L.id]===void 0)continue;const Y=O[L.id];for(const F in Y)u(Y[F].object),delete Y[F];delete O[L.id]}}}function S(L){for(const N in n){const I=n[N],U=L.isInstancedMesh===!0?L.id:0,O=I[U];if(O!==void 0){for(const Y in O){const F=O[Y];for(const q in F)u(F[q].object),delete F[q];delete O[Y]}delete I[U],Object.keys(I).length===0&&delete n[N]}}}function D(){E(),a=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function oy(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function ly(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(m){return!(m!==Pi&&n.convert(m)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){const S=m===Ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==ri&&m!==Ci&&!S&&n.convert(m)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),R=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=r.getParameter(r.MAX_SAMPLES),y=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:R,maxFragmentUniforms:M,maxSamples:A,samples:y}}function cy(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new Cr,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const _=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,g=r.get(d);if(!i||_===null||_.length===0||s&&!p)s?u(null):c();else{const x=s?0:n,R=x*4;let M=g.clippingState||null;l.value=M,M=u(_,h,R,f);for(let A=0;A!==R;++A)M[A]=t[A];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,_){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=l.value,_!==!0||p===null){const g=f+v*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let R=0,M=f;R!==v;++R,M+=4)a.copy(d[R]).applyMatrix4(x,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}const Zd=256,uy=3,hy=20,Ag=256,Rg=16,fy=3,dy=new ee,py=new Ke;class nc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tg(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=dy}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(py));const p=new ff(n,i,u);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=_,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zd,Mh(e))}_fromTexture(e,t){e.mapping===Xr||e.mapping===bs?this._setSize(e.image.length===0?Zd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=tc(e,!1,!1),n=Math.log2(e)-uy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=my(),this._integrationMaterial=gy());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Rg);for(let a=0;a<=n;a++){const o=nc.lodToRoughness(a,n);if(a>n-fy)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Ag*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_y());const n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function my(){return Ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ag}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function gy(){return Ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _y(){return Ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function vy(r){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):s(h)}function s(h){if(h&&h.isTexture){const f=h.mapping;if(f===Al||f===Rl)if(e.has(h)){const _=e.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const v=new df(_.height);return v.fromEquirectangularTexture(r,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,_=f===Al||f===Rl,v=f===Xr||f===bs;if(_||v){let p=t.get(h);const g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new nc(r)),p=_?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const x=h.image;return _&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new nc(r)),p=_?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===Al?h.mapping=Xr:f===Rl&&(h.mapping=bs),h}function l(h){let f=0;const _=6;for(let v=0;v<_;v++)h[v]!==void 0&&f++;return f===_}function c(h){const f=h.target;f.removeEventListener("dispose",c);const _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function xy(r){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&fr("WebGLRenderer: "+n+" extension not supported."),i}}}function Sy(r,e,t,n){const i={},s=new WeakMap,a=new FinalizationRegistry(_=>delete i[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete i[_.id],a.unregister(_);const v=s.get(_);v&&(e.remove(v),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(_){const v=_.attributes;for(const p in v)e.update(v[p],r.ARRAY_BUFFER)}function d(_){const v=_.index,p=_.attributes.position;let g=0;if(p===void 0)return;const x=v!==null?v.count:p.count-1,R=p.count>=65535?mg:pg,M=new R(Math.ceil(x/3)*6,1),A=M.array;if(v!==null){const m=v.array;g=v.version;for(let S=0,D=0;S<x;S+=3){const E=m[S+0],L=m[S+1],N=m[S+2];A[D++]=E,A[D++]=L,A[D++]=L,A[D++]=N,A[D++]=N,A[D++]=E}}else{g=p.version;for(let m=0,S=0;m<x;m+=3){const D=m+0,E=m+1,L=m+2;A[S++]=D,A[S++]=E,A[S++]=E,A[S++]=L,A[S++]=L,A[S++]=D}}M.version=g;const y=s.get(_);y&&e.remove(y),s.set(_,M)}function h(_){const v=s.get(_);if(v){const p=_.index;p!==null&&v.version<p.version&&d(_)}else d(_);return s.get(_)}function f(){for(const _ in i){const v=i[_].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function My(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(r.drawElementsInstanced(n,h,s,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let v=0;for(let p=0;p<f;p++)v+=h[p];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function yy(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:Et("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ey(r,e,t){const n=new WeakMap,i=new Bt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let E=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",E)};var f=E;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],R=o.morphAttributes.color||[];let M=0;_===!0&&(M=1),v===!0&&(M=2),p===!0&&(M=3);let A=o.attributes.position.count*M,y=1;A>e.maxTextureSize&&(y=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const m=new Float32Array(A*y*4*d),S=new hg(m,A,y,d);S.type=Ci,S.needsUpdate=!0;const D=M*4;for(let L=0;L<d;L++){const N=g[L],I=x[L],U=R[L],O=A*y*4*L;for(let Y=0;Y<N.count;Y++){const F=Y*D;_===!0&&(i.fromBufferAttribute(N,Y),m[O+F+0]=i.x,m[O+F+1]=i.y,m[O+F+2]=i.z,m[O+F+3]=0),v===!0&&(i.fromBufferAttribute(I,Y),m[O+F+4]=i.x,m[O+F+5]=i.y,m[O+F+6]=i.z,m[O+F+7]=0),p===!0&&(i.fromBufferAttribute(U,Y),m[O+F+8]=i.x,m[O+F+9]=i.y,m[O+F+10]=i.z,m[O+F+11]=U.itemSize===4?i.w:1)}}h={count:d,texture:S,size:new ot(A,y)},n.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const v=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function by(r,e,t,n,i){let s=new WeakMap;function a(c){const u=i.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Ty={[Km]:"LINEAR_TONE_MAPPING",[$m]:"REINHARD_TONE_MAPPING",[Zm]:"CINEON_TONE_MAPPING",[jh]:"ACES_FILMIC_TONE_MAPPING",[Qm]:"AGX_TONE_MAPPING",[jm]:"NEUTRAL_TONE_MAPPING",[Jm]:"CUSTOM_TONE_MAPPING"};function wy(r,e,t,n,i,s){const a=new Xi(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Zi;u.setAttribute("position",new li([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new li([0,2,0,0,2,0],2));const d=new hx({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Sr(u,d),f=new Eg(-1,1,1,-1,0,1);let _=null,v=null,p=!1,g,x=null,R=[],M=!1,A=performance.now();this.setSize=function(y,m){a.setSize(y,m),o!==null&&o.setSize(y,m),l!==null&&l.setSize(y,m);for(let S=0;S<R.length;S++){const D=R[S];D.setSize&&D.setSize(y,m)}},this.setEffects=function(y){R=y,M=R.length>0&&R[0].isRenderPass===!0;const m=a.width,S=a.height;R.length>0&&o===null&&(o=new Xi(m,S,{type:Ki,depthBuffer:!1,stencilBuffer:!1}),l=new Xi(m,S,{type:Ki,depthBuffer:!1,stencilBuffer:!1}));const D=i===!0&&R.some(E=>E.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Sa(m,S),s===!0&&(c.format=lr,c.type=xa)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let E=0;E<R.length;E++){const L=R[E];L.setSize&&L.setSize(m,S),D&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(y,m){if(p||y.toneMapping===pr&&R.length===0)return!1;if(x=m,m!==null){const S=m.width,D=m.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return M===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=pr,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=g,p=!0;const m=performance.now(),S=(m-A)/1e3;A=m;let D=a,E=o;for(let L=0;L<R.length;L++){const N=R[L];N.enabled!==!1&&(N.render(y,E,D,S),N.needsSwap!==!1&&(D=E,E=E===o?l:o))}if(_!==y.outputColorSpace||v!==y.toneMapping){_=y.outputColorSpace,v=y.toneMapping,d.defines={},pt.getTransfer(_)===Rt&&(d.defines.SRGB_TRANSFER="");const L=Ty[v];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,y.setRenderTarget(x),y.render(h,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const Cg=new Fn,Pg=new Sa(1,1),Lg=new vg(1),Dg=new hg,Ig=new zv,Ng=new _g,Jd=[],Qd=[],jd=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function wa(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Jd[i];if(s===void 0&&(s=new Float32Array(i),Jd[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function ln(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function cn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function hc(r,e){let t=Qd[e];t===void 0&&(t=new Int32Array(e),Qd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Ay(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Ry(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;r.uniform2fv(this.addr,e),cn(t,e)}}function Cy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;r.uniform3fv(this.addr,e),cn(t,e)}}function Py(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;r.uniform4fv(this.addr,e),cn(t,e)}}function Ly(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;tp.set(n),r.uniformMatrix2fv(this.addr,!1,tp),cn(t,n)}}function Dy(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;ep.set(n),r.uniformMatrix3fv(this.addr,!1,ep),cn(t,n)}}function Iy(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;jd.set(n),r.uniformMatrix4fv(this.addr,!1,jd),cn(t,n)}}function Ny(r,e){const t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Uy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;r.uniform2iv(this.addr,e),cn(t,e)}}function Fy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;r.uniform3iv(this.addr,e),cn(t,e)}}function Oy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;r.uniform4iv(this.addr,e),cn(t,e)}}function By(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ky(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;r.uniform2uiv(this.addr,e),cn(t,e)}}function zy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;r.uniform3uiv(this.addr,e),cn(t,e)}}function Hy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;r.uniform4uiv(this.addr,e),cn(t,e)}}function fc(r){return r.version===0&&(r.compareFunction=cg,r.needsUpdate=!0),r}function Gy(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=fc(Pg):s=Cg,t.setTexture2D(e||s,i)}function Vy(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ig,i)}function Wy(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=fc(Lg):s=Ng,t.setTextureCube(e||s,i)}function Xy(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Dg,i)}function qy(r){switch(r){case 5126:return Ay;case 35664:return Ry;case 35665:return Cy;case 35666:return Py;case 35674:return Ly;case 35675:return Dy;case 35676:return Iy;case 5124:case 35670:return Ny;case 35667:case 35671:return Uy;case 35668:case 35672:return Fy;case 35669:case 35673:return Oy;case 5125:return By;case 36294:return ky;case 36295:return zy;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return Xy}}function Yy(r,e){r.uniform1fv(this.addr,e)}function Ky(r,e){const t=wa(e,this.size,2);r.uniform2fv(this.addr,t)}function $y(r,e){const t=wa(e,this.size,3);r.uniform3fv(this.addr,t)}function Zy(r,e){const t=wa(e,this.size,4);r.uniform4fv(this.addr,t)}function Jy(r,e){const t=wa(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Qy(r,e){const t=wa(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function jy(r,e){const t=wa(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function eE(r,e){r.uniform1iv(this.addr,e)}function tE(r,e){r.uniform2iv(this.addr,e)}function nE(r,e){r.uniform3iv(this.addr,e)}function iE(r,e){r.uniform4iv(this.addr,e)}function rE(r,e){r.uniform1uiv(this.addr,e)}function sE(r,e){r.uniform2uiv(this.addr,e)}function aE(r,e){r.uniform3uiv(this.addr,e)}function oE(r,e){r.uniform4uiv(this.addr,e)}function lE(r,e,t){const n=this.cache,i=e.length,s=hc(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=fc(Pg):a=Cg;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function cE(r,e,t){const n=this.cache,i=e.length,s=hc(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Ig,s[a])}function uE(r,e,t){const n=this.cache,i=e.length,s=hc(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=fc(Lg):a=Ng;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function hE(r,e,t){const n=this.cache,i=e.length,s=hc(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Dg,s[a])}function fE(r){switch(r){case 5126:return Yy;case 35664:return Ky;case 35665:return $y;case 35666:return Zy;case 35674:return Jy;case 35675:return Qy;case 35676:return jy;case 5124:case 35670:return eE;case 35667:case 35671:return tE;case 35668:case 35672:return nE;case 35669:case 35673:return iE;case 5125:return rE;case 36294:return sE;case 36295:return aE;case 36296:return oE;case 35678:case 36198:case 36298:case 36306:case 35682:return lE;case 35679:case 36299:case 36307:return cE;case 35680:case 36300:case 36308:case 36293:return uE;case 36289:case 36303:case 36311:case 36292:return hE}}class dE{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qy(t.type)}}class pE{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fE(t.type)}}class mE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const nu=/(\w+)(\])?(\[|\.)?/g;function np(r,e){r.seq.push(e),r.map[e.id]=e}function gE(r,e,t){const n=r.name,i=n.length;for(nu.lastIndex=0;;){const s=nu.exec(n),a=nu.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){np(t,c===void 0?new dE(o,r,e):new pE(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new mE(o),np(t,d)),t=d}}}class Il{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);gE(o,l,this)}const i=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function ip(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const _E=37297;let vE=0;function xE(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const rp=new Ve;function SE(r){pt._getMatrix(rp,pt.workingColorSpace,r);const e=`mat3( ${rp.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(r)){case jl:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function sp(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+xE(r.getShaderSource(e),o)}else return s}function ME(r,e){const t=SE(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const yE={[Km]:"Linear",[$m]:"Reinhard",[Zm]:"Cineon",[jh]:"ACESFilmic",[Qm]:"AgX",[jm]:"Neutral",[Jm]:"Custom"};function EE(r,e){const t=yE[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ml=new ee;function bE(){pt.getLuminanceCoefficients(ml);const r=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TE(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function wE(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function AE(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function qa(r){return r!==""}function ap(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function op(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const RE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(r){return r.replace(RE,CE)}function CE(r,e){const t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Eh(t)}const PE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(r){return r.replace(PE,LE)}function LE(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function cp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const DE={[wl]:"SHADOWMAP_TYPE_PCF",[Xa]:"SHADOWMAP_TYPE_VSM"};function IE(r){return DE[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const NE={[bs]:"ENVMAP_MODE_REFRACTION"};function UE(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":NE[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const FE={[Ym]:"ENVMAP_BLENDING_MULTIPLY",[gv]:"ENVMAP_BLENDING_MIX",[_v]:"ENVMAP_BLENDING_ADD"};function OE(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":FE[r.combine]||"ENVMAP_BLENDING_NONE"}function BE(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=IE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=UE(t),d=OE(t),h=TE(t),f=wE(s),_=i.createProgram();let v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qa).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qa).join(`
`),p.length>0&&(p+=`
`)):(v=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),p=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pr?"#define TONE_MAPPING":"",t.toneMapping!==pr?Je.tonemapping_pars_fragment:"",t.toneMapping!==pr?EE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,ME("linearToOutputTexel",t.outputColorSpace),bE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),a=Eh(a),a=ap(a,t),a=op(a,t),o=Eh(o),o=ap(o,t),o=op(o,t),a=lp(a),o=lp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=g+v+a,R=g+p+o,M=ip(i,i.VERTEX_SHADER,x),A=ip(i,i.FRAGMENT_SHADER,R);i.attachShader(_,M),i.attachShader(_,A),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function y(E){if(r.debug.checkShaderErrors){const L=i.getProgramInfoLog(_)||"",N=i.getShaderInfoLog(M)||"",I=i.getShaderInfoLog(A)||"",U=L.trim(),O=N.trim(),Y=I.trim();let F=!0,q=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,M,A);else{const G=sp(i,M,"vertex"),P=sp(i,A,"fragment");Et("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+G+`
`+P)}else U!==""?We("WebGLProgram: Program Info Log:",U):(O===""||Y==="")&&(q=!1);q&&(E.diagnostics={runnable:F,programLog:U,vertexShader:{log:O,prefix:v},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(M),i.deleteShader(A),m=new Il(i,_),S=AE(i,_)}let m;this.getUniforms=function(){return m===void 0&&y(this),m};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(_,_E)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vE++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=A,this}let kE=0;class zE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new HE(e),t.set(e,n)),n}}class HE{constructor(e){this.id=kE++,this.code=e,this.usedTimes=0}}function GE(r){return r===Ts||r===Zl||r===Jl}function VE(r,e,t,n,i,s){const a=new fg,o=new zE,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,S,D,E,L,N){const I=E.fog,U=L.geometry,O=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?E.environment:null,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=e.get(m.envMap||O,Y),q=h[m.type];let G=n.precision;m.precision!==null&&(G=n.getMaxPrecision(m.precision),G!==m.precision&&We("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead."));const P=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ce=P!==void 0?P.length:0;let oe=0;U.morphAttributes.position!==void 0&&(oe=1),U.morphAttributes.normal!==void 0&&(oe=2),U.morphAttributes.color!==void 0&&(oe=3);let Fe,$,pe,_e;if(q){const ne=ki[q];Fe=ne.vertexShader,$=ne.fragmentShader}else{Fe=m.vertexShader,$=m.fragmentShader;const ne=o.getVertexShaderStage(m),ge=o.getFragmentShaderStage(m);o.update(m,ne,ge),pe=ne.id,_e=ge.id}const Ee=r.getRenderTarget(),fe=r.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,gt=L.isBatchedMesh===!0,Se=!!m.map,Ge=!!m.matcap,Ne=!!F,Ie=Ne&&F.isPMREMTexture===!0,lt=!!m.aoMap,$e=!!m.lightMap,Q=!!m.bumpMap&&m.wireframe===!1,qe=!!m.normalMap,kt=!!m.displacementMap,Mt=!!m.emissiveMap,Qe=!!m.metalnessMap,Lt=!!m.roughnessMap,yt=m.anisotropy>0,k=m.clearcoat>0,nt=m.diffuseRoughness>0,it=m.dispersion>0,ke=m.retroreflectivity>0,ve=m.iridescence>0,rt=m.sheen>0,Le=m.transmission>0,Be=yt&&!!m.anisotropyMap,C=k&&!!m.clearcoatMap,T=k&&!!m.clearcoatNormalMap,H=k&&!!m.clearcoatRoughnessMap,he=nt&&!!m.diffuseRoughnessMap,se=ve&&!!m.iridescenceMap,me=ve&&!!m.iridescenceThicknessMap,xe=rt&&!!m.sheenColorMap,X=rt&&!!m.sheenRoughnessMap,ie=!!m.specularMap,de=!!m.specularColorMap,be=!!m.specularIntensityMap,b=Le&&!!m.transmissionMap,z=Le&&!!m.thicknessMap,W=!!m.gradientMap,j=!!m.alphaMap,ae=m.alphaTest>0,re=!!m.alphaHash,ue=!!m.extensions;let Z=pr;m.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(Z=r.toneMapping);const te=Ie?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,le={shaderID:q,shaderType:m.type,shaderName:m.name,vertexShader:Fe,fragmentShader:$,defines:m.defines,customVertexShaderID:pe,customFragmentShaderID:_e,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:gt,batchingColor:gt&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,outputColorSpace:Ee===null?r.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Se,matcap:Ge,envMap:Ne,envMapMode:Ne&&F.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?te.length-1:null,envMapSize:Ie?te[0].width:null,aoMap:lt,lightMap:$e,bumpMap:Q,normalMap:qe,displacementMap:kt,emissiveMap:Mt,normalMapObjectSpace:qe&&m.normalMapType===Sv,normalMapTangentSpace:qe&&m.normalMapType===xh,packedNormalMap:qe&&m.normalMapType===xh&&GE(m.normalMap.format),metalnessMap:Qe,roughnessMap:Lt,anisotropy:yt,anisotropyMap:Be,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:nt,diffuseRoughnessMap:he,dispersion:it,retroreflection:ke,iridescence:ve,iridescenceMap:se,iridescenceThicknessMap:me,sheen:rt,sheenColorMap:xe,sheenRoughnessMap:X,specularMap:ie,specularColorMap:de,specularIntensityMap:be,transmission:Le,transmissionMap:b,thicknessMap:z,gradientMap:W,opaque:m.transparent===!1&&m.blending===ro&&m.alphaToCoverage===!1,alphaMap:j,alphaTest:ae,alphaHash:re,combine:m.combine,mapUv:Se&&f(m.map.channel),aoMapUv:lt&&f(m.aoMap.channel),lightMapUv:$e&&f(m.lightMap.channel),bumpMapUv:Q&&f(m.bumpMap.channel),normalMapUv:qe&&f(m.normalMap.channel),displacementMapUv:kt&&f(m.displacementMap.channel),emissiveMapUv:Mt&&f(m.emissiveMap.channel),metalnessMapUv:Qe&&f(m.metalnessMap.channel),roughnessMapUv:Lt&&f(m.roughnessMap.channel),anisotropyMapUv:Be&&f(m.anisotropyMap.channel),clearcoatMapUv:C&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:me&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:X&&f(m.sheenRoughnessMap.channel),specularMapUv:ie&&f(m.specularMap.channel),specularColorMapUv:de&&f(m.specularColorMap.channel),specularIntensityMapUv:be&&f(m.specularIntensityMap.channel),transmissionMapUv:b&&f(m.transmissionMap.channel),thicknessMapUv:z&&f(m.thicknessMap.channel),alphaMapUv:j&&f(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(qe||yt),vertexNormals:!!U.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Se||j),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||U.attributes.normal===void 0&&qe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:oe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(ne=>ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:Z,decodeVideoTexture:Se&&m.map.isVideoTexture===!0&&pt.getTransfer(m.map.colorSpace)===Rt,decodeVideoTextureEmissive:Mt&&m.emissiveMap.isVideoTexture===!0&&pt.getTransfer(m.emissiveMap.colorSpace)===Rt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===or,flipSided:m.side===Xn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ue&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&m.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function v(m){const S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(const D in m.defines)S.push(D),S.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(p(S,m),g(S,m)),S.push(m.customProgramCacheKey),S.join()}function p(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function g(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function x(m){const S=h[m.type];let D;if(S){const E=ki[S];D=lx.clone(E.uniforms)}else D=m.uniforms;return D}function R(m,S){let D=u.get(S);return D!==void 0?++D.usedTimes:(D=new BE(r,S,m,i),c.push(D),u.set(S,D)),D}function M(m){if(--m.usedTimes===0){const S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function y(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:x,acquireProgram:R,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:y}}function WE(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function XE(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function up(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function hp(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,_,v,p,g){let x=r[e];return x===void 0?(x={id:h.id,object:h,geometry:f,material:_,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:g},r[e]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=_,x.materialVariant=a(h),x.groupOrder=v,x.renderOrder=h.renderOrder,x.z=p,x.group=g),e++,x}function l(h,f,_,v,p,g,x){x.reversedDepth===!0&&(p=-p);const R=o(h,f,_,v,p,g);_.transmission>0?n.push(R):_.transparent===!0?i.push(R):t.push(R)}function c(h,f,_,v,p,g){const x=o(h,f,_,v,p,g);_.transmission>0?n.unshift(x):_.transparent===!0?i.unshift(x):t.unshift(x)}function u(h,f){t.length>1&&t.sort(h||XE),n.length>1&&n.sort(f||up),i.length>1&&i.sort(f||up)}function d(){for(let h=e,f=r.length;h<f;h++){const _=r[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:u}}function qE(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new hp,r.set(n,[a])):i>=s.length?(a=new hp,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function YE(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ee,color:new Ke};break;case"SpotLight":t={position:new ee,direction:new ee,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return r[e.id]=t,t}}}function KE(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let $E=0;function ZE(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function JE(r){const e=new YE,t=KE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new ee,s=new Gt,a=new Gt;function o(c){let u=0,d=0,h=0,f=0,_=0,v=0,p=0,g=0,x=0,R=0,M=0,A=0,y=0,m=0,S=0,D=0;c.sort(ZE);for(let L=0,N=c.length;L<N;L++){const I=c[L],U=I.color,O=I.intensity,Y=I.distance;let F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ts?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=U.r*O,d+=U.g*O,h+=U.b*O;else if(I.isSunLight){const q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const G=I.shadow,P=t.get(I);P.shadowIntensity=G.intensity,P.shadowBias=G.bias,P.shadowNormalBias=G.normalBias,P.shadowRadius=G.radius,P.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[_]=P,n.sunShadowMap[_]=F;const ce=G.getViewportCount();for(let oe=0;oe<ce;oe++)n.sunShadowMatrix[v+oe]=G.getMatrix(oe),n.sunShadowCascade[v+oe]=G._cascadeData[oe];v+=ce,_++}n.sun[f]=q,f++}else if(I.isDirectionalLight){const q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const G=I.shadow,P=t.get(I);P.shadowIntensity=G.intensity,P.shadowBias=G.bias,P.shadowNormalBias=G.normalBias,P.shadowRadius=G.radius,P.shadowMapSize=G.mapSize,n.directionalShadow[p]=P,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=I.shadow.matrix,A++}n.directional[p]=q,p++}else if(I.isSpotLight){const q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(U).multiplyScalar(O),q.distance=Y,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[x]=q;const G=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,G.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[x]=G.matrix,I.castShadow){const P=t.get(I);P.shadowIntensity=G.intensity,P.shadowBias=G.bias,P.shadowNormalBias=G.normalBias,P.shadowRadius=G.radius,P.shadowMapSize=G.mapSize,n.spotShadow[x]=P,n.spotShadowMap[x]=F,m++}x++}else if(I.isRectAreaLight){const q=e.get(I);q.color.copy(U).multiplyScalar(O),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[R]=q,R++}else if(I.isPointLight){const q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){const G=I.shadow,P=t.get(I);P.shadowIntensity=G.intensity,P.shadowBias=G.bias,P.shadowNormalBias=G.normalBias,P.shadowRadius=G.radius,P.shadowMapSize=G.mapSize,P.shadowCameraNear=G.camera.near,P.shadowCameraFar=G.camera.far,n.pointShadow[g]=P,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=q,g++}else if(I.isHemisphereLight){const q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(O),q.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[M]=q,M++}}R>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const E=n.hash;(E.sunLength!==f||E.directionalLength!==p||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==R||E.hemiLength!==M||E.numSunShadows!==_||E.numDirectionalShadows!==A||E.numPointShadows!==y||E.numSpotShadows!==m||E.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=R,n.point.length=g,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,E.sunLength=f,E.directionalLength=p,E.pointLength=g,E.spotLength=x,E.rectAreaLength=R,E.hemiLength=M,E.numSunShadows=_,E.numDirectionalShadows=A,E.numPointShadows=y,E.numSpotShadows=m,E.numSpotMaps=S,n.version=$E++)}function l(c,u){let d=0,h=0,f=0,_=0,v=0,p=0;const g=u.matrixWorldInverse;for(let x=0,R=c.length;x<R;x++){const M=c[x];if(M.isSunLight){const A=n.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),d++}else if(M.isDirectionalLight){const A=n.directional[h];A.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),h++}else if(M.isSpotLight){const A=n.spot[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),_++}else if(M.isRectAreaLight){const A=n.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),a.identity(),s.copy(M.matrixWorld),s.premultiply(g),a.extractRotation(s),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function fp(r){const e=new JE(r),t=[],n=[],i=[];function s(d){u.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function QE(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new fp(r),e.set(i,[o])):s>=a.length?(o=new fp(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const jE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tb=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],nb=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],dp=new Gt,Ua=new ee,iu=new ee;function ib(r,e,t){let n=new yo;const i=new ot,s=new ot,a=new Bt,o=new dx,l=new px,c={},u=t.maxTextureSize,d={[Es]:Xn,[Xn]:Es,[or]:or},h=new Mr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:jE,fragmentShader:eb}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const _=new Zi;_.setAttribute("position",new xs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Sr(_,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let g=this.type;this.render=function(y,m,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===J0&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wl);const D=r.getRenderTarget(),E=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),N=r.state;N.setBlending(la),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const I=g!==this.type;I&&m.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(O=>O.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,O=y.length;U<O;U++){const Y=y[U],F=Y.shadow;if(F===void 0){We("WebGLShadowMap:",Y,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const q=F.getFrameExtents();i.multiply(q),s.copy(F.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/q.x),i.x=s.x*q.x,F.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/q.y),i.y=s.y*q.y,F.mapSize.y=s.y));const G=r.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Xa){if(Y.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Xi(i.x,i.y,{format:Ts,type:Ki,minFilter:Un,magFilter:Un,generateMipmaps:!1}),F.map.texture.name=Y.name+".shadowMap",F.map.depthTexture=new Sa(i.x,i.y,Ci),F.map.depthTexture.name=Y.name+".shadowMapDepth",F.map.depthTexture.format=xr,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=qt,F.map.depthTexture.magFilter=qt}else Y.isPointLight?(F.map=new df(i.x),F.map.depthTexture=new vg(i.x,Yi)):(F.map=new Xi(i.x,i.y),F.map.depthTexture=new Sa(i.x,i.y,Yi)),F.map.depthTexture.name=Y.name+".shadowMap",F.map.depthTexture.format=xr,this.type===wl?(F.map.depthTexture.compareFunction=G?lg:og,F.map.depthTexture.minFilter=Un,F.map.depthTexture.magFilter=Un):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=qt,F.map.depthTexture.magFilter=qt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);const P=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();Y.isPointLight!==!0&&F.updateMatrices(Y,S);const ce=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let oe=0;oe<P;oe++){const Fe=F.getCamera(oe);if(Y.isPointLight){const $=F.camera,pe=F.matrix,_e=Y.distance||$.far;_e!==$.far&&($.far=_e,$.updateProjectionMatrix()),Ua.setFromMatrixPosition(Y.matrixWorld),$.position.copy(Ua),iu.copy($.position),iu.add(tb[oe]),$.up.copy(nb[oe]),$.lookAt(iu),$.updateMatrixWorld(),pe.makeTranslation(-Ua.x,-Ua.y,-Ua.z),dp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),F._frustum.setFromProjectionMatrix(dp,$.coordinateSystem,$.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)r.setRenderTarget(F.map,oe),r.clear();else{oe===0&&(r.setRenderTarget(F.map),r.clear());const $=F.getViewport(oe);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),N.viewport(a)}n=F.getFrustum(oe),M(m,S,Fe,Y,ce,this.type)}F.isPointLightShadow!==!0&&this.type===Xa&&x(F,S),F.needsUpdate=!1}g=this.type,p.needsUpdate=!1,r.setRenderTarget(D,E,L)};function x(y,m){const S=e.update(v);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Xi(i.x,i.y,{format:Ts,type:Ki}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,r.setRenderTarget(y.mapPass),r.clear(),r.renderBufferDirect(m,null,S,h,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,r.setRenderTarget(y.map),r.clear(),r.renderBufferDirect(m,null,S,f,v,null)}function R(y,m,S,D){let E=null;const L=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)E=L;else if(E=S.isPointLight===!0?l:o,r.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const N=E.uuid,I=m.uuid;let U=c[N];U===void 0&&(U={},c[N]=U);let O=U[I];O===void 0&&(O=E.clone(),U[I]=O,m.addEventListener("dispose",A)),E=O}if(E.visible=m.visible,E.wireframe=m.wireframe,D===Xa?E.side=m.shadowSide!==null?m.shadowSide:m.side:E.side=m.shadowSide!==null?m.shadowSide:d[m.side],E.alphaMap=m.alphaMap,E.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,E.map=m.map,E.clipShadows=m.clipShadows,E.clippingPlanes=m.clippingPlanes,E.clipIntersection=m.clipIntersection,E.displacementMap=m.displacementMap,E.displacementScale=m.displacementScale,E.displacementBias=m.displacementBias,E.wireframeLinewidth=m.wireframeLinewidth,E.linewidth=m.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const N=r.properties.get(E);N.light=S}return E}function M(y,m,S,D,E,L){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===Xa)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);const U=e.update(y),O=y.material;if(Array.isArray(O)){const Y=U.groups;for(let F=0,q=Y.length;F<q;F++){const G=Y[F],P=O[G.materialIndex];if(P&&P.visible){const ce=R(y,P,D,L);y.onBeforeShadow(r,y,m,S,U,ce,G),r.renderBufferDirect(S,null,U,ce,y,G),y.onAfterShadow(r,y,m,S,U,ce,G)}}}else if(O.visible){const Y=R(y,O,D,L);y.onBeforeShadow(r,y,m,S,U,Y,null),r.renderBufferDirect(S,null,U,Y,y,null),y.onAfterShadow(r,y,m,S,U,Y,null)}}const I=y.children;for(let U=0,O=I.length;U<O;U++)M(I[U],m,S,D,E,L)}function A(y){y.target.removeEventListener("dispose",A);for(const S in c){const D=c[S],E=y.target.uuid;E in D&&(D[E].dispose(),delete D[E])}}}function rb(r,e){function t(){let b=!1;const z=new Bt;let W=null;const j=new Bt(0,0,0,0);return{setMask:function(ae){W!==ae&&!b&&(r.colorMask(ae,ae,ae,ae),W=ae)},setLocked:function(ae){b=ae},setClear:function(ae,re,ue,Z,te){te===!0&&(ae*=Z,re*=Z,ue*=Z),z.set(ae,re,ue,Z),j.equals(z)===!1&&(r.clearColor(ae,re,ue,Z),j.copy(z))},reset:function(){b=!1,W=null,j.set(-1,0,0,0)}}}function n(){let b=!1,z=!1,W=null,j=null,ae=null;return{setReversed:function(re){if(z!==re){const ue=e.get("EXT_clip_control");re?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),z=re;const Z=ae;ae=null,this.setClear(Z)}},getReversed:function(){return z},setTest:function(re){re?fe(r.DEPTH_TEST):De(r.DEPTH_TEST)},setMask:function(re){W!==re&&!b&&(r.depthMask(re),W=re)},setFunc:function(re){if(z&&(re=Lv[re]),j!==re){switch(re){case Uu:r.depthFunc(r.NEVER);break;case Fu:r.depthFunc(r.ALWAYS);break;case Ou:r.depthFunc(r.LESS);break;case xo:r.depthFunc(r.LEQUAL);break;case Bu:r.depthFunc(r.EQUAL);break;case ku:r.depthFunc(r.GEQUAL);break;case zu:r.depthFunc(r.GREATER);break;case Hu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}j=re}},setLocked:function(re){b=re},setClear:function(re){ae!==re&&(ae=re,z&&(re=1-re),r.clearDepth(re))},reset:function(){b=!1,W=null,j=null,ae=null,z=!1}}}function i(){let b=!1,z=null,W=null,j=null,ae=null,re=null,ue=null,Z=null,te=null;return{setTest:function(le){b||(le?fe(r.STENCIL_TEST):De(r.STENCIL_TEST))},setMask:function(le){z!==le&&!b&&(r.stencilMask(le),z=le)},setFunc:function(le,ne,ge){(W!==le||j!==ne||ae!==ge)&&(r.stencilFunc(le,ne,ge),W=le,j=ne,ae=ge)},setOp:function(le,ne,ge){(re!==le||ue!==ne||Z!==ge)&&(r.stencilOp(le,ne,ge),re=le,ue=ne,Z=ge)},setLocked:function(le){b=le},setClear:function(le){te!==le&&(r.clearStencil(le),te=le)},reset:function(){b=!1,z=null,W=null,j=null,ae=null,re=null,ue=null,Z=null,te=null}}}const s=new t,a=new n,o=new i;let l={};const c=new WeakMap;let u={},d={},h={},f=new WeakMap,_=[],v=null,p=!1,g=null,x=null,R=null,M=null,A=null,y=null,m=null,S=new Ke(0,0,0),D=0,E=!1,L=null,N=null,I=null,U=null,O=null;const Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,q=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=q>=2);let P=null,ce={};const oe=r.getParameter(r.SCISSOR_BOX),Fe=r.getParameter(r.VIEWPORT),$=new Bt().fromArray(oe),pe=new Bt().fromArray(Fe);function _e(b,z,W,j){const ae=new Uint8Array(4),re=r.createTexture();r.bindTexture(b,re),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ue=0;ue<W;ue++)b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?r.texImage3D(z,0,r.RGBA,1,1,j,0,r.RGBA,r.UNSIGNED_BYTE,ae):r.texImage2D(z+ue,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ae);return re}const Ee={};Ee[r.TEXTURE_2D]=_e(r.TEXTURE_2D,r.TEXTURE_2D,1),Ee[r.TEXTURE_CUBE_MAP]=_e(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[r.TEXTURE_2D_ARRAY]=_e(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ee[r.TEXTURE_3D]=_e(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(r.DEPTH_TEST),a.setFunc(xo),qe(!1),kt(pd),fe(r.CULL_FACE),$e(la);function fe(b){u[b]!==!0&&(r.enable(b),u[b]=!0)}function De(b){u[b]!==!1&&(r.disable(b),u[b]=!1)}function gt(b,z){return b===r.FRAMEBUFFER?h[r.DRAW_FRAMEBUFFER]===z&&h[r.READ_FRAMEBUFFER]===z?!1:(r.bindFramebuffer(r.FRAMEBUFFER,z),h[r.DRAW_FRAMEBUFFER]=z,h[r.READ_FRAMEBUFFER]=z,!0):h[b]===z?!1:(r.bindFramebuffer(b,z),h[b]=z,!0)}function Se(b){return b===r.FRAMEBUFFER&&(b=r.DRAW_FRAMEBUFFER),h[b]||null}function Ge(b,z){let W=_,j=!1;if(b){W=f.get(z),W===void 0&&(W=[],f.set(z,W));const ae=b.textures;if(W.length!==ae.length||W[0]!==r.COLOR_ATTACHMENT0){for(let re=0,ue=ae.length;re<ue;re++)W[re]=r.COLOR_ATTACHMENT0+re;W.length=ae.length,j=!0}}else W[0]!==r.BACK&&(W[0]=r.BACK,j=!0);j&&r.drawBuffers(W)}function Ne(b){return v!==b?(r.useProgram(b),v=b,!0):!1}const Ie={[$s]:r.FUNC_ADD,[j0]:r.FUNC_SUBTRACT,[ev]:r.FUNC_REVERSE_SUBTRACT};Ie[tv]=r.MIN,Ie[nv]=r.MAX;const lt={[iv]:r.ZERO,[rv]:r.ONE,[sv]:r.SRC_COLOR,[Xm]:r.SRC_ALPHA,[hv]:r.SRC_ALPHA_SATURATE,[cv]:r.DST_COLOR,[ov]:r.DST_ALPHA,[av]:r.ONE_MINUS_SRC_COLOR,[qm]:r.ONE_MINUS_SRC_ALPHA,[uv]:r.ONE_MINUS_DST_COLOR,[lv]:r.ONE_MINUS_DST_ALPHA,[fv]:r.CONSTANT_COLOR,[dv]:r.ONE_MINUS_CONSTANT_COLOR,[pv]:r.CONSTANT_ALPHA,[mv]:r.ONE_MINUS_CONSTANT_ALPHA};function $e(b,z,W,j,ae,re,ue,Z,te,le){if(b===la){p===!0&&(De(r.BLEND),p=!1);return}if(p===!1&&(fe(r.BLEND),p=!0),b!==Q0){if(b!==g||le!==E){if((x!==$s||A!==$s)&&(r.blendEquation(r.FUNC_ADD),x=$s,A=$s),le)switch(b){case ro:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Nu:r.blendFunc(r.ONE,r.ONE);break;case md:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case gd:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Et("WebGLState: Invalid blending: ",b);break}else switch(b){case ro:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Nu:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case md:Et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gd:Et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Et("WebGLState: Invalid blending: ",b);break}R=null,M=null,y=null,m=null,S.set(0,0,0),D=0,g=b,E=le}return}ae=ae||z,re=re||W,ue=ue||j,(z!==x||ae!==A)&&(r.blendEquationSeparate(Ie[z],Ie[ae]),x=z,A=ae),(W!==R||j!==M||re!==y||ue!==m)&&(r.blendFuncSeparate(lt[W],lt[j],lt[re],lt[ue]),R=W,M=j,y=re,m=ue),(Z.equals(S)===!1||te!==D)&&(r.blendColor(Z.r,Z.g,Z.b,te),S.copy(Z),D=te),g=b,E=!1}function Q(b,z){b.side===or?De(r.CULL_FACE):fe(r.CULL_FACE);let W=b.side===Xn;z&&(W=!W),qe(W),b.blending===ro&&b.transparent===!1?$e(la):$e(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),a.setFunc(b.depthFunc),a.setTest(b.depthTest),a.setMask(b.depthWrite),s.setMask(b.colorWrite);const j=b.stencilWrite;o.setTest(j),j&&(o.setMask(b.stencilWriteMask),o.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),o.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),Qe(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?fe(r.SAMPLE_ALPHA_TO_COVERAGE):De(r.SAMPLE_ALPHA_TO_COVERAGE)}function qe(b){L!==b&&(b?r.frontFace(r.CW):r.frontFace(r.CCW),L=b)}function kt(b){b!==$0?(fe(r.CULL_FACE),b!==N&&(b===pd?r.cullFace(r.BACK):b===Z0?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):De(r.CULL_FACE),N=b}function Mt(b){b!==I&&(F&&r.lineWidth(b),I=b)}function Qe(b,z,W){b?(fe(r.POLYGON_OFFSET_FILL),(U!==z||O!==W)&&(U=z,O=W,a.getReversed()&&(z=-z,W=-W),r.polygonOffset(z,W))):De(r.POLYGON_OFFSET_FILL)}function Lt(b){b?fe(r.SCISSOR_TEST):De(r.SCISSOR_TEST)}function yt(b){b===void 0&&(b=r.TEXTURE0+Y-1),P!==b&&(r.activeTexture(b),P=b)}function k(b,z,W){W===void 0&&(P===null?W=r.TEXTURE0+Y-1:W=P);let j=ce[W];j===void 0&&(j={type:void 0,texture:void 0},ce[W]=j),(j.type!==b||j.texture!==z)&&(P!==W&&(r.activeTexture(W),P=W),r.bindTexture(b,z||Ee[b]),j.type=b,j.texture=z)}function nt(){const b=ce[P];b!==void 0&&b.type!==void 0&&(r.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function it(){try{r.compressedTexImage2D(...arguments)}catch(b){Et("WebGLState:",b)}}function ke(){try{r.compressedTexImage3D(...arguments)}catch(b){Et("WebGLState:",b)}}function ve(){try{r.texSubImage2D(...arguments)}catch(b){Et("WebGLState:",b)}}function rt(){try{r.texSubImage3D(...arguments)}catch(b){Et("WebGLState:",b)}}function Le(){try{r.compressedTexSubImage2D(...arguments)}catch(b){Et("WebGLState:",b)}}function Be(){try{r.compressedTexSubImage3D(...arguments)}catch(b){Et("WebGLState:",b)}}function C(){try{r.texStorage2D(...arguments)}catch(b){Et("WebGLState:",b)}}function T(){try{r.texStorage3D(...arguments)}catch(b){Et("WebGLState:",b)}}function H(){try{r.texImage2D(...arguments)}catch(b){Et("WebGLState:",b)}}function he(){try{r.texImage3D(...arguments)}catch(b){Et("WebGLState:",b)}}function se(b){return d[b]!==void 0?d[b]:r.getParameter(b)}function me(b,z){d[b]!==z&&(r.pixelStorei(b,z),d[b]=z)}function xe(b){$.equals(b)===!1&&(r.scissor(b.x,b.y,b.z,b.w),$.copy(b))}function X(b){pe.equals(b)===!1&&(r.viewport(b.x,b.y,b.z,b.w),pe.copy(b))}function ie(b,z){let W=c.get(z);W===void 0&&(W=new WeakMap,c.set(z,W));let j=W.get(b);j===void 0&&(j=r.getUniformBlockIndex(z,b.name),r.uniformBlockBinding(z,j,j),W.set(b,j))}function de(b,z,W){const ae=c.get(z).get(b);l[ae]!==W&&(r.bindBufferBase(r.UNIFORM_BUFFER,ae,W),l[ae]=W)}function be(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ce={},h={},l={},f=new WeakMap,_=[],v=null,p=!1,g=null,x=null,R=null,M=null,A=null,y=null,m=null,S=new Ke(0,0,0),D=0,E=!1,L=null,N=null,I=null,U=null,O=null,$.set(0,0,r.canvas.width,r.canvas.height),pe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:fe,disable:De,bindFramebuffer:gt,getBoundFramebuffer:Se,drawBuffers:Ge,useProgram:Ne,setBlending:$e,setMaterial:Q,setFlipSided:qe,setCullFace:kt,setLineWidth:Mt,setPolygonOffset:Qe,setScissorTest:Lt,activeTexture:yt,bindTexture:k,unbindTexture:nt,compressedTexImage2D:it,compressedTexImage3D:ke,texImage2D:H,texImage3D:he,pixelStorei:me,getParameter:se,updateUBOMapping:ie,uniformBlockBinding:de,texStorage2D:C,texStorage3D:T,texSubImage2D:ve,texSubImage3D:rt,compressedTexSubImage2D:Le,compressedTexSubImage3D:Be,scissor:xe,viewport:X,reset:be}}function sb(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap,d=new Set;let h;const f=new WeakMap,_=new Set,v=new FinalizationRegistry(C=>_.delete(C));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return p?new OffscreenCanvas(C,T):ec("canvas")}function x(C,T,H){let he=1;const se=Be(C);if((se.width>H||se.height>H)&&(he=H/Math.max(se.width,se.height)),he<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const me=Math.floor(he*se.width),xe=Math.floor(he*se.height);h===void 0&&(h=g(me,xe));const X=T?g(me,xe):h;return X.width=me,X.height=xe,X.getContext("2d").drawImage(C,0,0,me,xe),We("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+me+"x"+xe+")."),X}else return"data"in C&&We("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function R(C){return C.type===Ci&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){r.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(C,T,H,he,se,me=!1){if(C!==null){if(r[C]!==void 0)return r[C];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xe;he&&(xe=e.get("EXT_texture_norm16"),xe||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=T;if(T===r.RED&&(H===r.FLOAT&&(X=r.R32F),H===r.HALF_FLOAT&&(X=r.R16F),H===r.UNSIGNED_BYTE&&(X=r.R8),H===r.UNSIGNED_SHORT&&xe&&(X=xe.R16_EXT),H===r.SHORT&&xe&&(X=xe.R16_SNORM_EXT)),T===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(X=r.R8UI),H===r.UNSIGNED_SHORT&&(X=r.R16UI),H===r.UNSIGNED_INT&&(X=r.R32UI),H===r.BYTE&&(X=r.R8I),H===r.SHORT&&(X=r.R16I),H===r.INT&&(X=r.R32I)),T===r.RG&&(H===r.FLOAT&&(X=r.RG32F),H===r.HALF_FLOAT&&(X=r.RG16F),H===r.UNSIGNED_BYTE&&(X=r.RG8),H===r.UNSIGNED_SHORT&&xe&&(X=xe.RG16_EXT),H===r.SHORT&&xe&&(X=xe.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(X=r.RG8UI),H===r.UNSIGNED_SHORT&&(X=r.RG16UI),H===r.UNSIGNED_INT&&(X=r.RG32UI),H===r.BYTE&&(X=r.RG8I),H===r.SHORT&&(X=r.RG16I),H===r.INT&&(X=r.RG32I)),T===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(X=r.RGB8UI),H===r.UNSIGNED_SHORT&&(X=r.RGB16UI),H===r.UNSIGNED_INT&&(X=r.RGB32UI),H===r.BYTE&&(X=r.RGB8I),H===r.SHORT&&(X=r.RGB16I),H===r.INT&&(X=r.RGB32I)),T===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(X=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(X=r.RGBA16UI),H===r.UNSIGNED_INT&&(X=r.RGBA32UI),H===r.BYTE&&(X=r.RGBA8I),H===r.SHORT&&(X=r.RGBA16I),H===r.INT&&(X=r.RGBA32I)),T===r.RGB&&(H===r.UNSIGNED_SHORT&&xe&&(X=xe.RGB16_EXT),H===r.SHORT&&xe&&(X=xe.RGB16_SNORM_EXT),H===r.UNSIGNED_INT_5_9_9_9_REV&&(X=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(X=r.R11F_G11F_B10F)),T===r.RGBA){const ie=me?jl:pt.getTransfer(se);H===r.FLOAT&&(X=r.RGBA32F),H===r.HALF_FLOAT&&(X=r.RGBA16F),H===r.UNSIGNED_BYTE&&(X=ie===Rt?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT&&xe&&(X=xe.RGBA16_EXT),H===r.SHORT&&xe&&(X=xe.RGBA16_SNORM_EXT),H===r.UNSIGNED_SHORT_4_4_4_4&&(X=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(X=r.RGB5_A1)}return(X===r.R16F||X===r.R32F||X===r.RG16F||X===r.RG32F||X===r.RGBA16F||X===r.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function m(C,T){let H;return C?T===null||T===Yi||T===xa?H=r.DEPTH24_STENCIL8:T===Ci?H=r.DEPTH32F_STENCIL8:T===So&&(H=r.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yi||T===xa?H=r.DEPTH_COMPONENT24:T===Ci?H=r.DEPTH_COMPONENT32F:T===So&&(H=r.DEPTH_COMPONENT16),H}function S(C,T){return R(C)===!0||C.isFramebufferTexture&&C.minFilter!==qt&&C.minFilter!==Un?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function D(C){const T=new WeakRef(C);n.get(C).__ref=T,_.add(T),v.register(C,T,T)}function E(C){const T=n.get(C).__ref;T!==void 0&&(_.delete(T),v.unregister(T))}function L(C){I(C.target)}function N(C){U(C.target)}function I(C){C.removeEventListener("dispose",L),E(C),Y(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function U(C){C.removeEventListener("dispose",N),E(C),q(C)}function O(){for(const C of _){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):I(T))}_.clear(),d.clear()}function Y(C){const T=n.get(C);if(T.__webglInit===void 0)return;const H=C.source,he=f.get(H);if(he){const se=he[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&F(C),Object.keys(he).length===0&&f.delete(H)}n.remove(C)}function F(C){const T=n.get(C);r.deleteTexture(T.__webglTexture);const H=C.source,he=f.get(H);delete he[T.__cacheKey],a.memory.textures--}function q(C){const T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const H=C.depthTexture;if(H&&H.renderTarget===C&&I(H),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let me=0;me<T.__webglFramebuffer[se].length;me++)r.deleteFramebuffer(T.__webglFramebuffer[se][me]);else r.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)r.deleteFramebuffer(T.__webglFramebuffer[se]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const he=C.textures;for(let se=0,me=he.length;se<me;se++){const xe=n.get(he[se]);xe.__webglTexture&&(r.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(he[se])}n.remove(C)}let G=0;function P(){G=0}function ce(){return G}function oe(C){G=C}function Fe(){const C=G;return C>=i.maxTextures&&We("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,C}function $(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function pe(C,T){const H=n.get(C);if(C.isVideoTexture&&rt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){const he=C.image;if(he===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{$e(H,C,T);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+T)}function _e(C,T){const H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){$e(H,C,T);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+T)}function Ee(C,T){const H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){$e(H,C,T);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+T)}function fe(C,T){const H=n.get(C);if(C.version>0&&H.__version!==C.version){Q(H,C,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+T)}const De={[$l]:r.REPEAT,[hr]:r.CLAMP_TO_EDGE,[Gu]:r.MIRRORED_REPEAT},gt={[qt]:r.NEAREST,[Rc]:r.NEAREST_MIPMAP_NEAREST,[_d]:r.NEAREST_MIPMAP_LINEAR,[Un]:r.LINEAR,[vv]:r.LINEAR_MIPMAP_NEAREST,[va]:r.LINEAR_MIPMAP_LINEAR},Se={[yv]:r.NEVER,[cg]:r.ALWAYS,[Ev]:r.LESS,[og]:r.LEQUAL,[bv]:r.EQUAL,[lg]:r.GEQUAL,[Tv]:r.GREATER,[wv]:r.NOTEQUAL};function Ge(C,T){let H=T.magFilter,he=T.minFilter;if(T.type===Ci&&T.format!==xr&&T.format!==lr&&e.has("OES_texture_float_linear")===!1&&((H!==qt||he!==qt&&he!==Rc)&&fr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=qt,he=he!==qt&&he!==Un&&T.mipmaps.length>0?Rc:qt),r.texParameteri(C,r.TEXTURE_WRAP_S,De[T.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,De[T.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,De[T.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,gt[H]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,gt[he]),T.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qt||T.minFilter!==_d&&T.minFilter!==va||T.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const se=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ne(C,T){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",L),D(T));const he=T.source;let se=f.get(he);se===void 0&&(se={},f.set(he,se));const me=$(T);if(me!==C.__cacheKey){se[me]===void 0&&(se[me]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),se[me].usedTimes++;const xe=se[C.__cacheKey];xe!==void 0&&(se[C.__cacheKey].usedTimes--,xe.usedTimes===0&&F(T)),C.__cacheKey=me,C.__webglTexture=se[me].texture}return H}function Ie(C,T,H){return Math.floor(Math.floor(C/H)/T)}function lt(C,T,H,he){const me=C.updateRanges;if(me.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,H,he,T.data);else{me.sort((be,b)=>be.start-b.start);let xe=0;for(let be=1;be<me.length;be++){const b=me[xe],z=me[be],W=b.start+b.count,j=Ie(z.start,T.width,4),ae=Ie(b.start,T.width,4);z.start<=W+1&&j===ae&&Ie(z.start+z.count-1,T.width,4)===j?b.count=Math.max(b.count,z.start+z.count-b.start):(++xe,me[xe]=z)}me.length=xe+1;const X=t.getParameter(r.UNPACK_ROW_LENGTH),ie=t.getParameter(r.UNPACK_SKIP_PIXELS),de=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let be=0,b=me.length;be<b;be++){const z=me[be],W=Math.floor(z.start/4),j=Math.ceil(z.count/4),ae=W%T.width,re=Math.floor(W/T.width),ue=j,Z=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(r.UNPACK_SKIP_ROWS,re),t.texSubImage2D(r.TEXTURE_2D,0,ae,re,ue,Z,H,he,T.data)}C.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,X),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(r.UNPACK_SKIP_ROWS,de)}}function $e(C,T,H){let he=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=r.TEXTURE_3D);const se=Ne(C,T),me=T.source;t.bindTexture(he,C.__webglTexture,r.TEXTURE0+H);const xe=n.get(me);if(me.version!==xe.__version||se===!0){if(t.activeTexture(r.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Z=pt.getPrimaries(pt.workingColorSpace),te=T.colorSpace===Pr?null:pt.getPrimaries(T.colorSpace),le=T.colorSpace===Pr||Z===te?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let ie=x(T.image,!1,i.maxTextureSize);ie=Le(T,ie);const de=s.convert(T.format,T.colorSpace),be=s.convert(T.type);let b=y(T.internalFormat,de,be,T.normalized,T.colorSpace,T.isVideoTexture);Ge(he,T);let z;const W=T.mipmaps,j=T.isVideoTexture!==!0,ae=xe.__version===void 0||se===!0,re=me.dataReady,ue=S(T,ie);if(T.isDepthTexture)b=m(T.format===lr,T.type),ae&&(j?t.texStorage2D(r.TEXTURE_2D,1,b,ie.width,ie.height):t.texImage2D(r.TEXTURE_2D,0,b,ie.width,ie.height,0,de,be,null));else if(T.isDataTexture)if(W.length>0){j&&ae&&t.texStorage2D(r.TEXTURE_2D,ue,b,W[0].width,W[0].height);for(let Z=0,te=W.length;Z<te;Z++)z=W[Z],j?re&&t.texSubImage2D(r.TEXTURE_2D,Z,0,0,z.width,z.height,de,be,z.data):t.texImage2D(r.TEXTURE_2D,Z,b,z.width,z.height,0,de,be,z.data);T.generateMipmaps=!1}else j?(ae&&t.texStorage2D(r.TEXTURE_2D,ue,b,ie.width,ie.height),re&&lt(T,ie,de,be)):t.texImage2D(r.TEXTURE_2D,0,b,ie.width,ie.height,0,de,be,ie.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){j&&ae&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ue,b,W[0].width,W[0].height,ie.depth);for(let Z=0,te=W.length;Z<te;Z++)if(z=W[Z],T.format!==Pi)if(de!==null)if(j){if(re)if(T.layerUpdates.size>0){const le=qd(z.width,z.height,T.format,T.type);for(const ne of T.layerUpdates){const ge=z.data.subarray(ne*le/z.data.BYTES_PER_ELEMENT,(ne+1)*le/z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,ne,z.width,z.height,1,de,ge)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,z.width,z.height,ie.depth,de,z.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Z,b,z.width,z.height,ie.depth,0,z.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?re&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,z.width,z.height,ie.depth,de,be,z.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Z,b,z.width,z.height,ie.depth,0,de,be,z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{j&&ae&&t.texStorage2D(r.TEXTURE_2D,ue,b,W[0].width,W[0].height);for(let Z=0,te=W.length;Z<te;Z++)z=W[Z],T.format!==Pi?de!==null?j?re&&t.compressedTexSubImage2D(r.TEXTURE_2D,Z,0,0,z.width,z.height,de,z.data):t.compressedTexImage2D(r.TEXTURE_2D,Z,b,z.width,z.height,0,z.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?re&&t.texSubImage2D(r.TEXTURE_2D,Z,0,0,z.width,z.height,de,be,z.data):t.texImage2D(r.TEXTURE_2D,Z,b,z.width,z.height,0,de,be,z.data)}else if(T.isDataArrayTexture)if(j){if(ae&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ue,b,ie.width,ie.height,ie.depth),re)if(T.layerUpdates.size>0){const Z=qd(ie.width,ie.height,T.format,T.type);for(const te of T.layerUpdates){const le=ie.data.subarray(te*Z/ie.data.BYTES_PER_ELEMENT,(te+1)*Z/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,te,ie.width,ie.height,1,de,be,le)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,de,be,ie.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,b,ie.width,ie.height,ie.depth,0,de,be,ie.data);else if(T.isData3DTexture)j?(ae&&t.texStorage3D(r.TEXTURE_3D,ue,b,ie.width,ie.height,ie.depth),re&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,de,be,ie.data)):t.texImage3D(r.TEXTURE_3D,0,b,ie.width,ie.height,ie.depth,0,de,be,ie.data);else if(T.isFramebufferTexture){if(ae)if(j)t.texStorage2D(r.TEXTURE_2D,ue,b,ie.width,ie.height);else{let Z=ie.width,te=ie.height;for(let le=0;le<ue;le++)t.texImage2D(r.TEXTURE_2D,le,b,Z,te,0,de,be,null),Z>>=1,te>>=1}}else if(T.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){const Z=r.canvas;if(Z.getAttribute("content")!=="drawable"&&Z.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==Z){Z.appendChild(ie),d.add(T),Z.onpaint=ge=>{const He=ge.changedElements;for(const Ue of d)He.includes(Ue.image)&&(Ue.needsUpdate=!0)},Z.requestPaint();return}let te;try{te=Z.getElementImageDefaultSize(ie)}catch(ge){if(ge.name!=="InvalidStateError")throw ge;Z.requestPaint();return}const le=Math.ceil(te.width),ne=Math.ceil(te.height);if(le===0||ne===0)return;(ae||C.__width!==le||C.__height!==ne)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,le,ne,0,r.RGBA,r.UNSIGNED_BYTE,null),C.__width=le,C.__height=ne),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,ie,{width:le,height:ne}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(W.length>0){if(j&&ae){const Z=Be(W[0]);t.texStorage2D(r.TEXTURE_2D,ue,b,Z.width,Z.height)}for(let Z=0,te=W.length;Z<te;Z++)z=W[Z],j?re&&t.texSubImage2D(r.TEXTURE_2D,Z,0,0,de,be,z):t.texImage2D(r.TEXTURE_2D,Z,b,de,be,z);T.generateMipmaps=!1}else if(j){if(ae){const Z=Be(ie);t.texStorage2D(r.TEXTURE_2D,ue,b,Z.width,Z.height)}re&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,de,be,ie)}else t.texImage2D(r.TEXTURE_2D,0,b,de,be,ie);R(T)&&T.mipmapsAutoUpdate===!0&&M(he),xe.__version=me.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Q(C,T,H){if(T.image.length!==6)return;const he=Ne(C,T),se=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+H);const me=n.get(se);if(se.version!==me.__version||he===!0){t.activeTexture(r.TEXTURE0+H);const xe=pt.getPrimaries(pt.workingColorSpace),X=T.colorSpace===Pr?null:pt.getPrimaries(T.colorSpace),ie=T.colorSpace===Pr||xe===X?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const de=T.isCompressedTexture||T.image[0].isCompressedTexture,be=T.image[0]&&T.image[0].isDataTexture,b=[];for(let ne=0;ne<6;ne++)!de&&!be?b[ne]=x(T.image[ne],!0,i.maxCubemapSize):b[ne]=be?T.image[ne].image:T.image[ne],b[ne]=Le(T,b[ne]);const z=b[0],W=s.convert(T.format,T.colorSpace),j=s.convert(T.type);let ae=y(T.internalFormat,W,j,T.normalized,T.colorSpace);const re=T.isVideoTexture!==!0,ue=me.__version===void 0||he===!0,Z=se.dataReady;let te=S(T,z);Ge(r.TEXTURE_CUBE_MAP,T);let le;if(T.isDepthTexture){if(ae=m(T.format===lr,T.type),ue)if(re)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ae,z.width,z.height);else for(let ne=0;ne<6;ne++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ae,z.width,z.height,0,W,j,null)}else if(de){re&&ue&&t.texStorage2D(r.TEXTURE_CUBE_MAP,te,ae,z.width,z.height);for(let ne=0;ne<6;ne++){le=b[ne].mipmaps;for(let ge=0;ge<le.length;ge++){const He=le[ge];T.format!==Pi?W!==null?re?Z&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge,0,0,He.width,He.height,W,He.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge,ae,He.width,He.height,0,He.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?Z&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge,0,0,He.width,He.height,W,j,He.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge,ae,He.width,He.height,0,W,j,He.data)}}}else{if(le=T.mipmaps,re&&ue){le.length>0&&te++;const ne=Be(b[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,te,ae,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(be){re?Z&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,b[ne].width,b[ne].height,W,j,b[ne].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ae,b[ne].width,b[ne].height,0,W,j,b[ne].data);for(let ge=0;ge<le.length;ge++){const Ue=le[ge].image[ne].image;re?Z&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge+1,0,0,Ue.width,Ue.height,W,j,Ue.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge+1,ae,Ue.width,Ue.height,0,W,j,Ue.data)}}else{re?Z&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,W,j,b[ne]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ae,W,j,b[ne]);for(let ge=0;ge<le.length;ge++){const He=le[ge];re?Z&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge+1,0,0,W,j,He.image[ne]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge+1,ae,W,j,He.image[ne])}}}R(T)&&T.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),me.__version=se.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function qe(C,T,H,he,se,me){const xe=s.convert(H.format,H.colorSpace),X=s.convert(H.type),ie=y(H.internalFormat,xe,X,H.normalized,H.colorSpace),de=n.get(T),be=n.get(H);if(be.__renderTarget=T,!de.__hasExternalTextures){const b=Math.max(1,T.width>>me),z=Math.max(1,T.height>>me);se===r.TEXTURE_3D||se===r.TEXTURE_2D_ARRAY?t.texImage3D(se,me,ie,b,z,T.depth,0,xe,X,null):t.texImage2D(se,me,ie,b,z,0,xe,X,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),ve(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,he,se,be.__webglTexture,0,ke(T)):(se===r.TEXTURE_2D||se>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,he,se,be.__webglTexture,me),t.bindFramebuffer(r.FRAMEBUFFER,null)}function kt(C,T,H){if(r.bindRenderbuffer(r.RENDERBUFFER,C),T.depthBuffer){const he=T.depthTexture,se=he&&he.isDepthTexture?he.type:null,me=m(T.stencilBuffer,se),xe=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ve(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ke(T),me,T.width,T.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,ke(T),me,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,me,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,C)}else{const he=T.textures;for(let se=0;se<he.length;se++){const me=he[se],xe=s.convert(me.format,me.colorSpace),X=s.convert(me.type),ie=y(me.internalFormat,xe,X,me.normalized,me.colorSpace);ve(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ke(T),ie,T.width,T.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,ke(T),ie,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ie,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Mt(C,T,H){const he=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=n.get(T.depthTexture);se.__renderTarget=T;const me=he?T.depthTexture.image[0]:T.depthTexture.image;(!se.__webglTexture||me.width!==T.width||me.height!==T.height)&&(me.width=T.width,me.height=T.height,T.depthTexture.needsUpdate=!0),he?fe(T.depthTexture,0):pe(T.depthTexture,0);const xe=se.__webglTexture,X=ke(T),ie=he?r.TEXTURE_CUBE_MAP_POSITIVE_X+H:r.TEXTURE_2D,de=T.depthTexture.format===lr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===xr)ve(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,de,ie,xe,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,de,ie,xe,0);else if(T.depthTexture.format===lr)ve(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,de,ie,xe,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,de,ie,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(C){const T=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const he=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){const se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",se)};he.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=he}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let he=0;he<6;he++)Mt(T.__webglFramebuffer[he],C,he);else C.texture.mipmaps.length>0?Mt(T.__webglFramebuffer[0],C,0):Mt(T.__webglFramebuffer,C,0);else if(H){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=r.createRenderbuffer(),kt(T.__webglDepthbuffer[he],C,!1);else{const se=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer[he];r.bindRenderbuffer(r.RENDERBUFFER,me),r.framebufferRenderbuffer(r.FRAMEBUFFER,se,r.RENDERBUFFER,me)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),kt(T.__webglDepthbuffer,C,!1);else{const se=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,me),r.framebufferRenderbuffer(r.FRAMEBUFFER,se,r.RENDERBUFFER,me)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Lt(C,T,H){const he=n.get(C);T!==void 0&&qe(he.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&Qe(C)}function yt(C){const T=C.texture,H=n.get(C),he=n.get(T);C.addEventListener("dispose",N),D(C);const se=C.textures,me=C.isWebGLCubeRenderTarget===!0,xe=se.length>1;if(xe||(he.__webglTexture===void 0&&(he.__webglTexture=r.createTexture()),he.__version=T.version,a.memory.textures++),me){H.__webglFramebuffer=[];for(let X=0;X<6;X++)if(T.mipmaps.length>0){H.__webglFramebuffer[X]=[];for(let ie=0;ie<T.mipmaps.length;ie++)H.__webglFramebuffer[X][ie]=r.createFramebuffer()}else H.__webglFramebuffer[X]=r.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let X=0;X<T.mipmaps.length;X++)H.__webglFramebuffer[X]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(xe)for(let X=0,ie=se.length;X<ie;X++){const de=n.get(se[X]);de.__webglTexture===void 0&&(de.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&ve(C)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let X=0;X<se.length;X++){const ie=se[X];H.__webglColorRenderbuffer[X]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[X]);const de=s.convert(ie.format,ie.colorSpace),be=s.convert(ie.type),b=y(ie.internalFormat,de,be,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),z=ke(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,z,b,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+X,r.RENDERBUFFER,H.__webglColorRenderbuffer[X])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),kt(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(me){t.bindTexture(r.TEXTURE_CUBE_MAP,he.__webglTexture),Ge(r.TEXTURE_CUBE_MAP,T);for(let X=0;X<6;X++)if(T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)qe(H.__webglFramebuffer[X][ie],C,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,ie);else qe(H.__webglFramebuffer[X],C,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);R(T)?M(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let X=0,ie=se.length;X<ie;X++){const de=se[X],be=n.get(de);let b=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(b=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(b,be.__webglTexture),Ge(b,de),qe(H.__webglFramebuffer,C,de,r.COLOR_ATTACHMENT0+X,b,0),R(de)&&M(b)}t.unbindTexture()}else{let X=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(X=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(X,he.__webglTexture),Ge(X,T),T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)qe(H.__webglFramebuffer[ie],C,T,r.COLOR_ATTACHMENT0,X,ie);else qe(H.__webglFramebuffer,C,T,r.COLOR_ATTACHMENT0,X,0);R(T)?M(X):T.mipmaps.length>0&&r.texParameteri(X,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Qe(C)}function k(C){const T=C.textures;for(let H=0,he=T.length;H<he;H++){const se=T[H];if(R(se)&&se.mipmapsAutoUpdate===!0){const me=A(C),xe=n.get(se).__webglTexture;t.bindTexture(me,xe),M(me),t.unbindTexture()}}}const nt=[];function it(C){if(C.samples>0){if(ve(C)===!1){const T=C.textures,H=C.width,he=C.height;let se=r.COLOR_BUFFER_BIT;const me=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xe=n.get(C),X=T.length>1;if(X)for(let de=0;de<T.length;de++)t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let de=0;de<T.length;de++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=r.STENCIL_BUFFER_BIT)),X){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,xe.__webglColorRenderbuffer[de]);const be=n.get(T[de]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,be,0)}r.blitFramebuffer(0,0,H,he,0,0,H,he,se,r.NEAREST),l===!0&&(nt.length=0,nt.push(r.COLOR_ATTACHMENT0+de),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&nt.push(me),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),X)for(let de=0;de<T.length;de++){t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,xe.__webglColorRenderbuffer[de]);const be=n.get(T[de]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,be,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function ke(C){return Math.min(i.maxSamples,C.samples)}function ve(C){const T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function rt(C){const T=a.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function Le(C,T){const H=C.colorSpace,he=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Ql&&H!==Pr&&(pt.getTransfer(H)===Rt?(he!==Pi||se!==ri)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Et("WebGLTextures: Unsupported texture color space:",H)),T}function Be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=P,this.getTextureUnits=ce,this.setTextureUnits=oe,this.setTexture2D=pe,this.setTexture2DArray=_e,this.setTexture3D=Ee,this.setTextureCube=fe,this.rebindTextures=Lt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=ve,this.dispose=O}function ab(r,e){function t(n,i=Pr){let s;const a=pt.getTransfer(i);if(n===ri)return r.UNSIGNED_BYTE;if(n===tf)return r.UNSIGNED_SHORT_4_4_4_4;if(n===nf)return r.UNSIGNED_SHORT_5_5_5_1;if(n===ig)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===rg)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===tg)return r.BYTE;if(n===ng)return r.SHORT;if(n===So)return r.UNSIGNED_SHORT;if(n===ef)return r.INT;if(n===Yi)return r.UNSIGNED_INT;if(n===Ci)return r.FLOAT;if(n===Ki)return r.HALF_FLOAT;if(n===sg)return r.ALPHA;if(n===ag)return r.RGB;if(n===Pi)return r.RGBA;if(n===xr)return r.DEPTH_COMPONENT;if(n===lr)return r.DEPTH_STENCIL;if(n===rf)return r.RED;if(n===sf)return r.RED_INTEGER;if(n===Ts)return r.RG;if(n===af)return r.RG_INTEGER;if(n===of)return r.RGBA_INTEGER;if(n===Cl||n===Pl||n===Ll||n===Dl)if(a===Rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Cl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ll)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Cl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ll)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vu||n===Wu||n===Xu||n===qu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yu||n===Ku||n===$u||n===Zu||n===Ju||n===Zl||n===Qu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Yu||n===Ku)return a===Rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$u)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zu)return s.COMPRESSED_R11_EAC;if(n===Ju)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Zl)return s.COMPRESSED_RG11_EAC;if(n===Qu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ju||n===eh||n===th||n===nh||n===ih||n===rh||n===sh||n===ah||n===oh||n===lh||n===ch||n===uh||n===hh||n===fh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ju)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eh)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===th)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nh)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ih)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rh)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sh)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ah)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oh)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lh)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ch)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uh)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hh)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fh)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dh||n===ph||n===mh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===dh)return a===Rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ph)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gh||n===_h||n===Jl||n===vh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===gh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===_h)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xa?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class cb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new xg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Mr({vertexShader:ob,fragmentShader:lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Sr(new Ao(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ub extends As{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,_=null;const v=typeof XRWebGLBinding<"u",p=new cb,g={},x=t.getContextAttributes();let R=null,M=null;const A=[],y=[],m=new ot;let S=null,D=null;const E=new Ri;E.viewport=new Bt;const L=new Ri;L.viewport=new Bt;const N=[E,L],I=new vx;let U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let pe=A[$];return pe===void 0&&(pe=new kc,A[$]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function($){let pe=A[$];return pe===void 0&&(pe=new kc,A[$]=pe),pe.getGripSpace()},this.getHand=function($){let pe=A[$];return pe===void 0&&(pe=new kc,A[$]=pe),pe.getHandSpace()};function Y($){const pe=y.indexOf($.inputSource);if(pe===-1)return;const _e=A[pe];_e!==void 0&&(_e.update($.inputSource,$.frame,c||a),_e.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",q);for(let $=0;$<A.length;$++){const pe=y[$];pe!==null&&(y[$]=null,A[$].disconnect(pe))}U=null,O=null,p.reset();for(const $ in g)delete g[$];if(e.setRenderTarget(R),f=null,h=null,d=null,i=null,M=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),D!==null){const $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(R=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",F),i.addEventListener("inputsourceschange",q),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ee=null,fe=null;x.depth&&(fe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=x.stencil?lr:xr,Ee=x.stencil?xa:Yi);const De={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(De),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Xi(h.textureWidth,h.textureHeight,{format:Pi,type:ri,depthTexture:new Sa(h.textureWidth,h.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const _e={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Xi(f.framebufferWidth,f.framebufferHeight,{format:Pi,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Fe.setContext(i),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q($){for(let pe=0;pe<$.removed.length;pe++){const _e=$.removed[pe],Ee=y.indexOf(_e);Ee>=0&&(y[Ee]=null,A[Ee].disconnect(_e))}for(let pe=0;pe<$.added.length;pe++){const _e=$.added[pe];let Ee=y.indexOf(_e);if(Ee===-1){for(let De=0;De<A.length;De++)if(De>=y.length){y.push(_e),Ee=De;break}else if(y[De]===null){y[De]=_e,Ee=De;break}if(Ee===-1)break}const fe=A[Ee];fe&&fe.connect(_e)}}function G($,pe){pe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(pe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let pe=$.near,_e=$.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(_e=p.depthFar)),I.near=L.near=E.near=pe,I.far=L.far=E.far=_e,(U!==I.near||O!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,O=I.far),I.layers.mask=$.layers.mask|6,E.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;const Ee=$.parent,fe=I.cameras;G(I,Ee);for(let De=0;De<fe.length;De++)G(fe[De],Ee);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),P($,I,Ee)};function P($,pe,_e){_e===null?$.matrix.copy(pe.matrixWorld):($.matrix.copy(_e.matrixWorld),$.matrix.invert(),$.matrix.multiply(pe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(pe.projectionMatrix),$.projectionMatrixInverse.copy(pe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Sh*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function($){return g[$]};let ce=null;function oe($,pe){if(u=pe.getViewerPose(c||a),_=pe,u!==null){const _e=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ee=!1;_e.length!==I.cameras.length&&(I.cameras.length=0,Ee=!0);for(let Se=0;Se<_e.length;Se++){const Ge=_e[Se];let Ne=null;if(f!==null)Ne=f.getViewport(Ge);else{const lt=d.getViewSubImage(h,Ge);Ne=lt.viewport,Se===0&&(e.setRenderTargetTextures(M,lt.colorTexture,lt.depthStencilTexture),e.setRenderTarget(M))}let Ie=N[Se];Ie===void 0&&(Ie=new Ri,Ie.layers.enable(Se),Ie.viewport=new Bt,N[Se]=Ie),Ie.matrix.fromArray(Ge.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Ge.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Se===0&&(I.matrix.copy(Ie.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ee===!0&&I.cameras.push(Ie)}const fe=i.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const Se=d.getDepthInformation(_e[0]);Se&&Se.isValid&&Se.texture&&p.init(Se,i.renderState)}if(fe&&fe.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Se=0;Se<_e.length;Se++){const Ge=_e[Se].camera;if(Ge){let Ne=g[Ge];Ne||(Ne=new xg,g[Ge]=Ne);const Ie=d.getCameraImage(Ge);Ne.sourceTexture=Ie}}}}for(let _e=0;_e<A.length;_e++){const Ee=y[_e],fe=A[_e];Ee!==null&&fe!==void 0&&fe.update(Ee,pe,c||a)}ce&&ce($,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),_=null}const Fe=new bg;Fe.setAnimationLoop(oe),this.setAnimationLoop=function($){ce=$},this.dispose=function(){}}}const hb=new Gt,Ug=new Ve;Ug.set(-1,0,0,0,1,0,0,0,1);function fb(r,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Sg(r)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,x,R,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),d(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),h(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(s(p,g),_(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),v(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,R):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Xn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Xn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const x=e.get(g),R=x.envMap,M=x.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(hb.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ug),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,R){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=R*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function db(r,e,t,n){let i={},s={};function a(x,R){const M=R.program;n.uniformBlockBinding(x,M,i[x.id])}function o(x,R){let M=i[x.id];M===void 0&&(_(x),M=l(x),i[x.id]=M,x.addEventListener("dispose",p));const A=R.program;n.updateUBOMapping(x,A);const y=e.render.frame;s[x.id]!==y&&(c(x),s[x.id]=y)}function l(x){const R=r.createBuffer(),M=x.__size,A=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,R),r.bufferData(r.UNIFORM_BUFFER,M,A),r.bindBuffer(r.UNIFORM_BUFFER,null),R}function c(x){const R=i[x.id],M=x.uniforms,A=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,R);for(let y=0,m=M.length;y<m;y++){const S=M[y];if(Array.isArray(S))for(let D=0,E=S.length;D<E;D++)u(S[D],y,D,A);else u(S,y,0,A)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(x,R,M,A){if(h(x,R,M,A)===!0){const y=x.__offset,m=x.value;if(Array.isArray(m)){let S=0;for(let D=0;D<m.length;D++){const E=m[D],L=v(E,!0);d(E,x.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,x.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,y,x.__data)}}function d(x,R,M){typeof x=="number"||typeof x=="boolean"?R[M]=x:x.isMatrix3?(R[M]=x.elements[0],R[M+1]=x.elements[1],R[M+2]=x.elements[2],R[M+3]=0,R[M+4]=x.elements[3],R[M+5]=x.elements[4],R[M+6]=x.elements[5],R[M+7]=0,R[M+8]=x.elements[6],R[M+9]=x.elements[7],R[M+10]=x.elements[8],R[M+11]=0):ArrayBuffer.isView(x)?R.set(x.subarray(0,R.length-M),M):x.toArray(R,M)}function h(x,R,M,A){const y=x.value,m=R+"_"+M;if(Array.isArray(y)){A[m]===void 0&&(A[m]=[]);const S=A[m];let D=!1;for(let E=0;E<y.length;E++)f(y[E],S,E)===!0&&(D=!0);return D}return f(y,A,m)}function f(x,R,M){if(R[M]===void 0)return typeof x=="number"||typeof x=="boolean"?R[M]=x:ArrayBuffer.isView(x)?R[M]=x.slice():R[M]=x.clone(),!0;{const A=R[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return R[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function _(x){const R=x.uniforms;let M=0;const A=16;for(let m=0,S=R.length;m<S;m++){const D=Array.isArray(R[m])?R[m]:[R[m]];for(let E=0,L=D.length;E<L;E++){const N=D[E],I=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(R[m])||Array.isArray(N.value);let O=M;for(let F=0,q=I.length;F<q;F++){const G=I[F],P=v(G,U),ce=M%A,oe=ce%P.boundary,Fe=ce+oe;M+=oe,Fe!==0&&A-Fe<P.storage&&(M+=A-Fe),F===0&&(O=M),M+=P.storage}const Y=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Y((M-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}const y=M%A;return y>0&&(M+=A-y),x.__size=M,x.__cache={},this}function v(x,R){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):We("WebGLRenderer: Unsupported uniform value type.",x),R===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(x){const R=x.target;R.removeEventListener("dispose",p),r.deleteBuffer(i[R.id]),delete i[R.id],delete s[R.id]}function g(){for(const x in i)r.deleteBuffer(i[x]);i={},s={}}return{bind:a,update:o,dispose:g}}const pb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Fi=null;function mb(){return Fi===null&&(Fi=new uf(pb,16,16,Ts,Ki),Fi.name="DFG_LUT",Fi.minFilter=Un,Fi.magFilter=Un,Fi.wrapS=hr,Fi.wrapT=hr,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}class gb{constructor(e={}){const{canvas:t=Cv(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=ri}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const v=f,p=new Set([of,af,sf]),g=new Set([ri,Yi,So,xa,tf,nf]),x=new Uint32Array(4),R=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,y=null;const m=[],S=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let L=!1,N=null,I=null,U=null,O=null;this._outputColorSpace=ti;let Y=0,F=0,q=null,G=-1,P=null;const ce=new Bt,oe=new Bt;let Fe=null;const $=new Ke(0);let pe=0,_e=t.width,Ee=t.height,fe=1,De=null,gt=null;const Se=new Bt(0,0,_e,Ee),Ge=new Bt(0,0,_e,Ee);let Ne=!1;const Ie=new yo,lt=new hf;let $e=!1,Q=!1;const qe=new Gt,kt=new ee,Mt=new Bt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Lt=!1;function yt(){return q===null?fe:1}let k=n;function nt(w,B){return t.getContext(w,B)}let it,ke,ve,rt,Le,Be,C,T,H,he,se,me,xe,X,ie,de,be,b,z,W,j,ae,re;try{const w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Qh}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",ne,!1),k===null){const B="webgl2";if(k=nt(B,w),k===null)throw nt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(w){throw t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Et("WebGLRenderer: "+w.message),w}function ue(){it=new xy(k),it.init(),j=new ab(k,it),ke=new ly(k,it,e,j),ve=new rb(k,it),ke.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),I=k.createFramebuffer(),U=k.createFramebuffer(),O=k.createFramebuffer(),rt=new yy(k),Le=new WE,Be=new sb(k,it,ve,Le,ke,j,rt),C=new vy(E),T=new Sx(k),ae=new ay(k,T),H=new Sy(k,T,rt,ae),he=new by(k,H,T,ae,rt),b=new Ey(k,ke,Be),ie=new cy(Le),se=new VE(E,C,it,ke,ae,ie),me=new fb(E,Le),xe=new qE,X=new QE(it),be=new sy(E,C,ve,he,_,l),de=new ib(E,he,ke),re=new db(k,rt,ke,ve),z=new oy(k,it,rt),W=new My(k,it,rt),rt.programs=se.programs,E.capabilities=ke,E.extensions=it,E.properties=Le,E.renderLists=xe,E.shadowMap=de,E.state=ve,E.info=rt}v!==ri&&(D=new wy(v,t.width,t.height,o,i,s));const Z=new ub(E,k);this.xr=Z,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const w=it.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=it.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(w){w===void 0||w===fe||(fe=w,this.setSize(_e,Ee,!1))},this.getSize=function(w){return w.set(_e,Ee)},this.setSize=function(w,B,J=!0){if(Z.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=w,Ee=B,t.width=Math.floor(w*fe),t.height=Math.floor(B*fe),J===!0&&(t.style.width=w+"px",t.style.height=B+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(_e*fe,Ee*fe).floor()},this.setDrawingBufferSize=function(w,B,J){_e=w,Ee=B,fe=J,t.width=Math.floor(w*J),t.height=Math.floor(B*J),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(v===ri){Et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ce)},this.getViewport=function(w){return w.copy(Se)},this.setViewport=function(w,B,J,V){w.isVector4?Se.set(w.x,w.y,w.z,w.w):Se.set(w,B,J,V),ve.viewport(ce.copy(Se).multiplyScalar(yt()).round())},this.getScissor=function(w){return w.copy(Ge)},this.setScissor=function(w,B,J,V){w.isVector4?Ge.set(w.x,w.y,w.z,w.w):Ge.set(w,B,J,V),ve.scissor(oe.copy(Ge).multiplyScalar(yt()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(w){ve.setScissorTest(Ne=w)},this.setOpaqueSort=function(w){De=w},this.setTransparentSort=function(w){gt=w},this.getClearColor=function(w){return w.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,J=!0){let V=0;if(w){let K=!1;if(q!==null){const ye=q.texture.format;K=p.has(ye)}if(K){const ye=q.texture.type,Re=g.has(ye),Me=be.getClearColor(),Te=be.getClearAlpha(),Oe=Me.r,ze=Me.g,Ze=Me.b;Re?(x[0]=Oe,x[1]=ze,x[2]=Ze,x[3]=Te,k.clearBufferuiv(k.COLOR,0,x)):(R[0]=Oe,R[1]=ze,R[2]=Ze,R[3]=Te,k.clearBufferiv(k.COLOR,0,R))}else V|=k.COLOR_BUFFER_BIT}B&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),D!==null&&D.dispose(),be.dispose(),xe.dispose(),X.dispose(),Be.dispose(),Le.dispose(),C.dispose(),he.dispose(),H.dispose(),ae.dispose(),re.dispose(),se.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",st),Z.removeEventListener("sessionend",dt),Vt.stop()};function te(w){w.preventDefault(),Sd("WebGLRenderer: Context Lost."),L=!0}function le(){Sd("WebGLRenderer: Context Restored."),L=!1;const w=rt.autoReset,B=de.enabled,J=de.autoUpdate,V=de.needsUpdate,K=de.type;ue(),rt.autoReset=w,de.enabled=B,de.autoUpdate=J,de.needsUpdate=V,de.type=K}function ne(w){Et("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ge(w){const B=w.target;B.removeEventListener("dispose",ge),He(B)}function He(w){Ue(w),Le.remove(w)}function Ue(w){const B=Le.get(w).programs;B!==void 0&&(B.forEach(function(J){se.releaseProgram(J)}),(w.isShaderMaterial||w.isNodeMaterial)&&se.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,J,V,K,ye){B===null&&(B=Qe);const Re=K.isMesh&&K.matrixWorld.determinantAffine()<0,Me=_n(w,B,J,V,K);ve.setMaterial(V,Re);let Te=J.index,Oe=1;if(V.wireframe===!0){if(Te=H.getWireframeAttribute(J),Te===void 0)return;Oe=2}const ze=J.drawRange,Ze=J.attributes.position;let Ae=ze.start*Oe,Ye=(ze.start+ze.count)*Oe;ye!==null&&(Ae=Math.max(Ae,ye.start*Oe),Ye=Math.min(Ye,(ye.start+ye.count)*Oe)),Te!==null?(Ae=Math.max(Ae,0),Ye=Math.min(Ye,Te.count)):Ze!=null&&(Ae=Math.max(Ae,0),Ye=Math.min(Ye,Ze.count));const zt=Ye-Ae;if(zt<0||zt===1/0)return;ae.setup(K,V,Me,J,Te);let Ct,bt=z;if(Te!==null&&(Ct=T.get(Te),bt=W,bt.setIndex(Ct)),K.isMesh)V.wireframe===!0?(ve.setLineWidth(V.wireframeLinewidth*yt()),bt.setMode(k.LINES)):bt.setMode(k.TRIANGLES);else if(K.isLine){let un=V.linewidth;un===void 0&&(un=1),ve.setLineWidth(un*yt()),K.isLineSegments?bt.setMode(k.LINES):K.isLineLoop?bt.setMode(k.LINE_LOOP):bt.setMode(k.LINE_STRIP)}else K.isPoints?bt.setMode(k.POINTS):K.isSprite&&bt.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(it.get("WEBGL_multi_draw"))bt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const un=K._multiDrawStarts,Ce=K._multiDrawCounts,vn=K._multiDrawCount,xt=Te?T.get(Te).bytesPerElement:1,Ji=Le.get(V).currentProgram.getUniforms();for(let rn=0;rn<vn;rn++)Ji.setValue(k,"_gl_DrawID",rn),bt.render(un[rn]/xt,Ce[rn])}else if(K.isInstancedMesh)bt.renderInstances(Ae,zt,K.count);else if(J.isInstancedBufferGeometry){const un=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ce=Math.min(J.instanceCount,un);bt.renderInstances(Ae,zt,Ce)}else bt.render(Ae,zt)};function ct(w,B,J,V){N!==null&&w.isNodeMaterial&&N.setObject(V,w),$e===!0&&ie.setState(w,J,!1),w.transparent===!0&&w.side===or&&w.forceSinglePass===!1?(w.side=Xn,w.needsUpdate=!0,Ft(w,B,V),w.side=Es,w.needsUpdate=!0,Ft(w,B,V),w.side=or):Ft(w,B,V)}this.compile=function(w,B,J=null){J===null&&(J=w),N!==null&&N.renderStart(w,B,J),y=X.get(J),y.init(B),S.push(y),J.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),w!==J&&w.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),y.setupLights(),N!==null&&N.updateLights(y.state.lightsArray),Q=this.localClippingEnabled,$e=ie.init(this.clippingPlanes,Q),$e===!0&&ie.setGlobalState(this.clippingPlanes,B),N!==null&&de.render(y.state.shadowsArray,J,B);const V=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const ye=K.material;if(ye)if(Array.isArray(ye))for(let Re=0;Re<ye.length;Re++){const Me=ye[Re];ct(Me,J,B,K),V.add(Me)}else ct(ye,J,B,K),V.add(ye)}),y=S.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(w,B,J=null){const V=this.compile(w,B,J);return new Promise(K=>{function ye(){if(V.forEach(function(Re){const Te=Le.get(Re).currentProgram;(Te===void 0||Te.isReady())&&V.delete(Re)}),V.size===0){K(w);return}setTimeout(ye,10)}it.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let _t=null;function wt(w){_t&&_t(w)}function st(){Vt.stop()}function dt(){Vt.start()}const Vt=new bg;Vt.setAnimationLoop(wt),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(w){_t=w,Z.setAnimationLoop(w),w===null?Vt.stop():Vt.start()},Z.addEventListener("sessionstart",st),Z.addEventListener("sessionend",dt),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){Et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(w,B);const J=Z.enabled===!0&&Z.isPresenting===!0,V=D!==null&&(q===null||J)&&D.begin(E,q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,B,q),y=X.get(w,S.length),y.init(B),y.state.textureUnits=Be.getTextureUnits(),S.push(y),qe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?lt.setFromArrayCamera(B):Ie.setFromProjectionMatrix(qe,Li,B.reversedDepth),Q=this.localClippingEnabled,$e=ie.init(this.clippingPlanes,Q),A=xe.get(w,m.length),A.init(),m.push(A),this.info.render.frame++,Z.enabled===!0&&Z.isPresenting===!0){const Re=E.xr.getDepthSensingMesh();Re!==null&&vt(Re,B,-1/0,E.sortObjects)}vt(w,B,0,E.sortObjects),A.finish(),N!==null&&N.updateLights(y.state.lightsArray),E.sortObjects===!0&&A.sort(De,gt),Lt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Lt&&be.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),$e===!0&&ie.beginShadows();const K=y.state.shadowsArray;if(de.render(K,w,B),$e===!0&&ie.endShadows(),(V&&D.hasRenderPass())===!1){const Re=A.opaque,Me=A.transmissive;if(y.setupLights(),B.isArrayCamera){const Te=B.cameras;if(Me.length>0)for(let Oe=0,ze=Te.length;Oe<ze;Oe++){const Ze=Te[Oe];gn(Re,Me,w,Ze)}Lt&&be.render(w);for(let Oe=0,ze=Te.length;Oe<ze;Oe++){const Ze=Te[Oe];Qt(A,w,Ze,Ze.viewport)}}else Me.length>0&&gn(Re,Me,w,B),Lt&&be.render(w),Qt(A,w,B)}q!==null&&F===0&&(Be.updateMultisampleRenderTarget(q),Be.updateRenderTargetMipmap(q)),V&&D.end(E),w.isScene===!0&&w.onAfterRender(E,w,B),ae.resetDefaultState(),G=-1,P=null,S.pop(),S.length>0?(y=S[S.length-1],Be.setTextureUnits(y.state.textureUnits),$e===!0&&ie.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,N!==null&&N.renderEnd()};function vt(w,B,J,V){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){const Re=B.isArrayCamera?lt:Ie;if(!w.frustumCulled||w.intersectsFrustum(Re)){V&&Mt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(qe);const Me=he.update(w),Te=w.material;Te.visible&&A.push(w,Me,Te,J,Mt.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){const Re=B.isArrayCamera?lt:Ie;if(!w.frustumCulled||w.intersectsFrustum(Re)){const Me=he.update(w),Te=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Mt.copy(w.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Mt.copy(Me.boundingSphere.center)),Mt.applyMatrix4(w.matrixWorld).applyMatrix4(qe)),Array.isArray(Te)){const Oe=Me.groups;for(let ze=0,Ze=Oe.length;ze<Ze;ze++){const Ae=Oe[ze],Ye=Te[Ae.materialIndex];Ye&&Ye.visible&&A.push(w,Me,Ye,J,Mt.z,Ae,B)}}else Te.visible&&A.push(w,Me,Te,J,Mt.z,null,B)}}}const ye=w.children;for(let Re=0,Me=ye.length;Re<Me;Re++)vt(ye[Re],B,J,V)}function Qt(w,B,J,V){const{opaque:K,transmissive:ye,transparent:Re}=w;y.setupLightsView(J),$e===!0&&ie.setGlobalState(E.clippingPlanes,J),V&&ve.viewport(ce.copy(V)),K.length>0&&ut(K,B,J),ye.length>0&&ut(ye,B,J),Re.length>0&&ut(Re,B,J),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function gn(w,B,J,V){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[V.id]===void 0){const Ae=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[V.id]=new Xi(1,1,{generateMipmaps:!0,type:Ae?Ki:ri,minFilter:va,samples:Math.max(4,ke.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const ye=y.state.transmissionRenderTarget[V.id],Re=V.viewport||ce;ye.setSize(Re.z*E.transmissionResolutionScale,Re.w*E.transmissionResolutionScale);const Me=E.getRenderTarget(),Te=E.getActiveCubeFace(),Oe=E.getActiveMipmapLevel();E.setRenderTarget(ye),E.getClearColor($),pe=E.getClearAlpha(),pe<1&&E.setClearColor(16777215,.5),E.clear(),Lt&&be.render(J);const ze=E.toneMapping;E.toneMapping=pr;const Ze=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),$e===!0&&ie.setGlobalState(E.clippingPlanes,V),ut(w,J,V),Be.updateMultisampleRenderTarget(ye),Be.updateRenderTargetMipmap(ye),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ye=0,zt=B.length;Ye<zt;Ye++){const Ct=B[Ye],{object:bt,geometry:un,material:Ce,group:vn}=Ct;if(Ce.side===or&&bt.layers.test(V.layers)){const xt=Ce.side;Ce.side=Xn,Ce.needsUpdate=!0,ht(bt,J,V,un,Ce,vn),Ce.side=xt,Ce.needsUpdate=!0,Ae=!0}}Ae===!0&&(Be.updateMultisampleRenderTarget(ye),Be.updateRenderTargetMipmap(ye))}E.setRenderTarget(Me,Te,Oe),E.setClearColor($,pe),Ze!==void 0&&(V.viewport=Ze),E.toneMapping=ze}function ut(w,B,J){const V=B.isScene===!0?B.overrideMaterial:null;for(let K=0,ye=w.length;K<ye;K++){const Re=w[K],{object:Me,geometry:Te,group:Oe}=Re;let ze=Re.material;ze.allowOverride===!0&&V!==null&&(ze=V),Me.layers.test(J.layers)&&ht(Me,B,J,Te,ze,Oe)}}function ht(w,B,J,V,K,ye){N!==null&&K.isNodeMaterial&&N.setObject(w,K),w.onBeforeRender(E,B,J,V,K,ye),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(E,B,J,V,w,ye),K.transparent===!0&&K.side===or&&K.forceSinglePass===!1?(K.side=Xn,K.needsUpdate=!0,E.renderBufferDirect(J,B,V,K,w,ye),K.side=Es,K.needsUpdate=!0,E.renderBufferDirect(J,B,V,K,w,ye),K.side=or):E.renderBufferDirect(J,B,V,K,w,ye),w.onAfterRender(E,B,J,V,K,ye)}function Nt(w){let B=0;for(const J of w)J.texture!==null&&B++;return B}function Ft(w,B,J){B.isScene!==!0&&(B=Qe);const V=Le.get(w),K=y.state.lights,ye=y.state.shadowsArray,Re=K.state.version,Me=se.getParameters(w,K.state,ye,B,J,y.state.lightProbeGridArray),Te=se.getProgramCacheKey(Me);let Oe=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;const ze=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=C.get(w.envMap||V.environment,ze),V.envMapRotation=V.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",ge),Oe=new Map,V.programs=Oe,V.programVariants=new Map);let Ze=Oe.get(Te);if(Ze!==void 0){if(V.currentProgram===Ze&&V.lightsStateVersion===Re)return Dt(w,Me),Ze}else Me.uniforms=se.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,J,Me),w.onBeforeCompile(Me,E),Ze=se.acquireProgram(Me,Te),Oe.set(Te,Ze),V.uniforms=Me.uniforms;const Ae=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ae.clippingPlanes=ie.uniform),Dt(w,Me),V.needsLights=Di(w),V.lightsStateVersion=Re,V.needsLights&&(Ae.ambientLightColor.value=K.state.ambient,Ae.sunLights.value=K.state.sun,Ae.sunLightShadows.value=K.state.sunShadow,Ae.directionalLights.value=K.state.directional,Ae.directionalLightShadows.value=K.state.directionalShadow,Ae.spotLights.value=K.state.spot,Ae.spotLightShadows.value=K.state.spotShadow,Ae.rectAreaLights.value=K.state.rectArea,Ae.ltc_1.value=K.state.rectAreaLTC1,Ae.ltc_2.value=K.state.rectAreaLTC2,Ae.pointLights.value=K.state.point,Ae.pointLightShadows.value=K.state.pointShadow,Ae.hemisphereLights.value=K.state.hemi,Ae.sunShadowMatrix.value=K.state.sunShadowMatrix,Ae.sunShadowCascade.value=K.state.sunShadowCascade,Ae.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ae.spotLightMatrix.value=K.state.spotLightMatrix,Ae.spotLightMap.value=K.state.spotLightMap,Ae.pointShadowMatrix.value=K.state.pointShadowMatrix),V.numLightProbeGrids=Nt(y.state.lightProbeGridArray),V.currentProgram=Ze,V.uniformsList=null,Ze}function Kn(w,B,J,V,K){const ye=Le.get(w),Re=ye.currentProgram.id+","+V+","+K;let Me=ye.programVariants.get(Re);return Me===void 0?(Me=Ft(w,B,J),ye.programVariants.set(Re,Me)):(ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=V,ye.toneMapping=K),Me}function Ut(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=Il.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Dt(w,B){const J=Le.get(w);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function _n(w,B,J,V,K){B.isScene!==!0&&(B=Qe),Be.resetTextureUnits();const ye=B.fog,Re=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,Me=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:pt.workingColorSpace,Te=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Oe=C.get(V.envMap||Re,Te),ze=V.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ze=!!J.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ae=!!J.morphAttributes.position,Ye=!!J.morphAttributes.normal,zt=!!J.morphAttributes.color;let Ct=pr;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ct=E.toneMapping);const bt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,un=bt!==void 0?bt.length:0,Ce=Le.get(V),vn=y.state.lights;if($e===!0&&(Q===!0||w!==P)){const Ot=w===P&&V.id===G;ie.setState(V,w,Ot)}let xt=!1,Ji=!1;V.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==vn.state.version||K.isBatchedMesh&&Ce.batching===!1||!K.isBatchedMesh&&Ce.batching===!0||K.isBatchedMesh&&Ce.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ce.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ce.instancing===!1||!K.isInstancedMesh&&Ce.instancing===!0||K.isSkinnedMesh&&Ce.skinning===!1||!K.isSkinnedMesh&&Ce.skinning===!0||K.isInstancedMesh&&Ce.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ce.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ce.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ce.instancingMorph===!1&&K.morphTexture!==null||Ce.envMap!==Oe||V.fog===!0&&Ce.fog!==ye||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ie.numPlanes||Ce.numIntersection!==ie.numIntersection)||Ce.vertexAlphas!==ze||Ce.vertexTangents!==Ze||Ce.morphTargets!==Ae||Ce.morphNormals!==Ye||Ce.morphColors!==zt||Ce.morphTargetsCount!==un||Ce.numLightProbeGrids!==Nt(y.state.lightProbeGridArray)?xt=!0:(Ce.outputColorSpace!==Me||Ce.toneMapping!==Ct)&&(Ji=!0):(xt=!0,Ce.__version=V.version);let rn=Ce.currentProgram;(xt===!0||Ji===!0)&&(rn=Ji===!0?Kn(V,B,K,Me,Ct):Ft(V,B,K),N&&V.isNodeMaterial&&N.onUpdateProgram(V,rn,Ce));let Ro=!1,yr=!1,$r=!1;const St=rn.getUniforms(),hn=Ce.uniforms;if(ve.useProgram(rn.program)&&(Ro=!0,yr=!0,$r=!0),V.id!==G&&(G=V.id,yr=!0),Ro||P!==w){ve.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),St.setValue(k,"projectionMatrix",w.projectionMatrix),St.setValue(k,"viewMatrix",w.matrixWorldInverse);const sn=St.map.cameraPosition;sn!==void 0&&sn.setValue(k,kt.setFromMatrixPosition(w.matrixWorld)),ke.logarithmicDepthBuffer&&St.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&St.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),P!==w&&(P=w,yr=!0,$r=!0)}if(Ce.needsLights&&(vn.state.sunShadowMap.length>0&&St.setValue(k,"sunShadowMap",vn.state.sunShadowMap,Be),vn.state.directionalShadowMap.length>0&&St.setValue(k,"directionalShadowMap",vn.state.directionalShadowMap,Be),vn.state.spotShadowMap.length>0&&St.setValue(k,"spotShadowMap",vn.state.spotShadowMap,Be),vn.state.pointShadowMap.length>0&&St.setValue(k,"pointShadowMap",vn.state.pointShadowMap,Be)),K.isSkinnedMesh){St.setOptional(k,K,"bindMatrix"),St.setOptional(k,K,"bindMatrixInverse");const Ot=K.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),St.setValue(k,"boneTexture",Ot.boneTexture,Be))}K.isBatchedMesh&&(St.setOptional(k,K,"batchingTexture"),St.setValue(k,"batchingTexture",K._matricesTexture,Be),St.setOptional(k,K,"batchingIdTexture"),St.setValue(k,"batchingIdTexture",K._indirectTexture,Be),St.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&St.setValue(k,"batchingColorTexture",K._colorsTexture,Be));const Si=J.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&b.update(K,J,rn),(yr||Ce.receiveShadow!==K.receiveShadow)&&(Ce.receiveShadow=K.receiveShadow,St.setValue(k,"receiveShadow",K.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&(hn.envMapIntensity.value=B.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=mb()),yr){if(St.setValue(k,"toneMappingExposure",E.toneMappingExposure),Ce.needsLights&&$n(hn,$r),ye&&V.fog===!0&&me.refreshFogUniforms(hn,ye),me.refreshMaterialUniforms(hn,V,fe,Ee,y.state.transmissionRenderTarget[w.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const Ot=M;let sn=0;for(const Ii of y.state.lightProbeGridArray)Ii.texture!==null&&(Ot.textures[sn]=Ii.texture,Ot.min[sn]=Ii.boundingBox.min,Ot.max[sn]=Ii.boundingBox.max,Ot.resolution[sn]=Ii.resolution,Ot.intensity[sn]=Ii.intensity,sn++);for(const Ii in Ot)Ot[Ii].length=sn;hn.probesSH.value=Ot.textures,hn.probesMin.value=Ot.min,hn.probesMax.value=Ot.max,hn.probesResolution.value=Ot.resolution,hn.probesIntensity.value=Ot.intensity}Il.upload(k,Ut(Ce),hn,Be)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Il.upload(k,Ut(Ce),hn,Be),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&St.setValue(k,"center",K.center),St.setValue(k,"modelViewMatrix",K.modelViewMatrix),St.setValue(k,"normalMatrix",K.normalMatrix),St.setValue(k,"modelMatrix",K.matrixWorld),V.uniformsGroups!==void 0){const Ot=V.uniformsGroups;for(let sn=0,Ii=Ot.length;sn<Ii;sn++){const wf=Ot[sn];re.update(wf,rn),re.bind(wf,rn)}}return rn}function $n(w,B){w.ambientLightColor.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Di(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(w,B,J){const V=Le.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Le.get(w.texture).__webglTexture=B,Le.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:J,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){const J=Le.get(w);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,J=0){q=w,Y=B,F=J;let V=null,K=!1,ye=!1;if(w){const Me=Le.get(w);if(Me.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(k.FRAMEBUFFER,Me.__webglFramebuffer),ce.copy(w.viewport),oe.copy(w.scissor),Fe=w.scissorTest,ve.viewport(ce),ve.scissor(oe),ve.setScissorTest(Fe),G=-1;return}else if(Me.__webglFramebuffer===void 0)Be.setupRenderTarget(w);else if(Me.__hasExternalTextures)Be.rebindTextures(w,Le.get(w.texture).__webglTexture,Le.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ze=w.depthTexture;if(Me.__boundDepthTexture!==ze){if(ze!==null&&Le.has(ze)&&(w.width!==ze.image.width||w.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(w)}}const Te=w.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ye=!0);const Oe=Le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Oe[B])?V=Oe[B][J]:V=Oe[B],K=!0):w.samples>0&&Be.useMultisampledRTT(w)===!1?V=Le.get(w).__webglMultisampledFramebuffer:Array.isArray(Oe)?V=Oe[J]:V=Oe,ce.copy(w.viewport),oe.copy(w.scissor),Fe=w.scissorTest}else ce.copy(Se).multiplyScalar(fe).round(),oe.copy(Ge).multiplyScalar(fe).round(),Fe=Ne;if(J!==0&&(V=I),ve.bindFramebuffer(k.FRAMEBUFFER,V)&&ve.drawBuffers(w,V),ve.viewport(ce),ve.scissor(oe),ve.setScissorTest(Fe),K){const Me=Le.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,Me.__webglTexture,J)}else if(ye){const Me=B;for(let Te=0;Te<w.textures.length;Te++){const Oe=Le.get(w.textures[Te]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Te,Oe.__webglTexture,J,Me)}}else if(w!==null&&J!==0){const Me=Le.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Me.__webglTexture,J)}G=-1};function On(w){const B=Le.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=ke.textureFormatReadable(w.format),B.__typeReadable=ke.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,J,V,K,ye,Re,Me=0){if(!(w&&w.isWebGLRenderTarget)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(Te=Te[Re]),Array.isArray(Te)&&(Te=Te[0]),Te){const Oe=ve.getBoundFramebuffer(k.READ_FRAMEBUFFER);ve.bindFramebuffer(k.READ_FRAMEBUFFER,Te);try{const ze=w.textures[Me],Ze=ze.format,Ae=ze.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me);const Ye=On(ze);if(Ye.__formatReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-V&&J>=0&&J<=w.height-K&&k.readPixels(B,J,V,K,j.convert(Ze),j.convert(Ae),ye)}finally{ve.bindFramebuffer(k.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(w,B,J,V,K,ye,Re,Me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(Te=Te[Re]),Array.isArray(Te)&&(Te=Te[0]),Te)if(B>=0&&B<=w.width-V&&J>=0&&J<=w.height-K){const Oe=ve.getBoundFramebuffer(k.READ_FRAMEBUFFER);ve.bindFramebuffer(k.READ_FRAMEBUFFER,Te);const ze=w.textures[Me],Ze=ze.format,Ae=ze.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me);const Ye=On(ze);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const zt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,zt),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(B,J,V,K,j.convert(Ze),j.convert(Ae),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(k.READ_FRAMEBUFFER,Oe);const Ct=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Pv(k,Ct,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,zt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(zt),k.deleteSync(Ct),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,J=0){const V=Math.pow(2,-J),K=Math.floor(w.image.width*V),ye=Math.floor(w.image.height*V),Re=B!==null?B.x:0,Me=B!==null?B.y:0;Be.setTexture2D(w,0),ve.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Re,Me,K,ye),ve.unbindTexture()},this.copyTextureToTexture=function(w,B,J=null,V=null,K=0,ye=0){let Re,Me,Te,Oe,ze,Ze,Ae,Ye,zt;const Ct=w.isCompressedTexture?w.mipmaps[ye]:w.image;if(J!==null)Re=J.max.x-J.min.x,Me=J.max.y-J.min.y,Te=J.isBox3?J.max.z-J.min.z:1,Oe=J.min.x,ze=J.min.y,Ze=J.isBox3?J.min.z:0;else{const St=Math.pow(2,-K);Re=Math.floor(w.width*St),Me=Math.floor(w.height*St),w.isDataArrayTexture?Te=Ct.depth:w.isData3DTexture?Te=Math.floor(Ct.depth*St):Te=1,Oe=0,ze=0,Ze=0}V!==null?(Ae=V.x,Ye=V.y,zt=V.z):(Ae=0,Ye=0,zt=0);const bt=j.convert(B.format),un=j.convert(B.type);let Ce;B.isData3DTexture?(Be.setTexture3D(B,0),Ce=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Be.setTexture2DArray(B,0),Ce=k.TEXTURE_2D_ARRAY):(Be.setTexture2D(B,0),Ce=k.TEXTURE_2D),ve.activeTexture(k.TEXTURE0),ve.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),ve.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ve.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);const vn=ve.getParameter(k.UNPACK_ROW_LENGTH),xt=ve.getParameter(k.UNPACK_IMAGE_HEIGHT),Ji=ve.getParameter(k.UNPACK_SKIP_PIXELS),rn=ve.getParameter(k.UNPACK_SKIP_ROWS),Ro=ve.getParameter(k.UNPACK_SKIP_IMAGES);ve.pixelStorei(k.UNPACK_ROW_LENGTH,Ct.width),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ct.height),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,Oe),ve.pixelStorei(k.UNPACK_SKIP_ROWS,ze),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,Ze);const yr=w.isDataArrayTexture||w.isData3DTexture,$r=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const St=Le.get(w),hn=Le.get(B),Si=Le.get(St.__renderTarget),Ot=Le.get(hn.__renderTarget);ve.bindFramebuffer(k.READ_FRAMEBUFFER,Si.__webglFramebuffer),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let sn=0;sn<Te;sn++)yr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(w).__webglTexture,K,Ze+sn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(B).__webglTexture,ye,zt+sn)),k.blitFramebuffer(Oe,ze,Oe+Re,ze+Me,Ae,Ye,Ae+Re,Ye+Me,k.DEPTH_BUFFER_BIT,k.NEAREST);ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||Le.has(w)){const St=Le.get(w),hn=Le.get(B);ve.bindFramebuffer(k.READ_FRAMEBUFFER,U),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,O);for(let Si=0;Si<Te;Si++)yr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,St.__webglTexture,K,Ze+Si):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,St.__webglTexture,K),$r?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,hn.__webglTexture,ye,zt+Si):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,hn.__webglTexture,ye),K!==0?k.blitFramebuffer(Oe,ze,Oe+Re,ze+Me,Ae,Ye,Ae+Re,Ye+Me,k.COLOR_BUFFER_BIT,k.NEAREST):$r?k.copyTexSubImage3D(Ce,ye,Ae,Ye,zt+Si,Oe,ze,Re,Me):k.copyTexSubImage2D(Ce,ye,Ae,Ye,Oe,ze,Re,Me);ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else $r?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(Ce,ye,Ae,Ye,zt,Re,Me,Te,bt,un,Ct.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Ce,ye,Ae,Ye,zt,Ct.width,Ct.height,Te,bt,Ct.data):k.texSubImage3D(Ce,ye,Ae,Ye,zt,Re,Me,Te,bt,un,Ct):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,Ae,Ye,Re,Me,bt,un,Ct.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,Ae,Ye,Ct.width,Ct.height,bt,Ct.data):k.texSubImage2D(k.TEXTURE_2D,ye,Ae,Ye,Re,Me,bt,un,Ct);ve.pixelStorei(k.UNPACK_ROW_LENGTH,vn),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xt),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,Ji),ve.pixelStorei(k.UNPACK_SKIP_ROWS,rn),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,Ro),ye===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Ce),ve.unbindTexture()},this.initRenderTarget=function(w){Le.get(w).__webglFramebuffer===void 0&&Be.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Be.setTextureCube(w,0):w.isData3DTexture?Be.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Be.setTexture2DArray(w,0):Be.setTexture2D(w,0),ve.unbindTexture()},this.resetState=function(){Y=0,F=0,q=null,ve.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}const Ti=[{id:"frosthorn",name:"Frosthorn",color:"#63bace",art:"getaway",frame:[.445,.497,.734,.532],pivot:[.051,-.001],project:"Frosthorn mod",note:"A mountain mob that guards its calf with a pair of ice horns.",moves:["Idle","Walk","Trot","Glacier Smash","Blizzard Call","Greeting","Frost Play"]},{id:"crimson-mantis",name:"Crimson Mantis",color:"#ed4534",framing:{2:[.475,.5,.866,.764]},frame:[.543,.477,.728,.755],pivot:[0,0],project:"Creature study",note:"A six-legged hunter that braces on four legs and strikes with its front claws.",moves:["Idle","Walk","Strike"]},{id:"fennec",name:"Fennec",color:"#edab50",art:"desert-diamond",framing:{2:[.47,.584,.712,.62]},frame:[.475,.467,.818,.622],pivot:[0,-.006],project:"Fennec mod",note:"A desert fox that sniffs out suspicious sand and naps with its chin on its paws.",moves:["Idle","Walk","Sleep"]},{id:"lava-leviathan",name:"Lava Leviathan",color:"#ff6a21",art:"last-pearl",poster:{scale:1.21,base:.82},frame:[.57,.469,.778,.799],pivot:[-.047,-.049,.0225],project:"Last Pearl",note:"A monster that erupts from a lake of lava during a chase through the Nether.",moves:["Idle","Eruption"]},{id:"woolly-mammoth",name:"Woolly Mammoth",color:"#9bafa2",framing:{2:[.482,.548,.78,.5]},frame:[.424,.455,.8,.51],pivot:[.066,-.007],project:"Wildlife study",note:"A shaggy mammoth with curved tusks and a trunk that curls up to catch a scent.",moves:["Catch a scent","Walk","Rest"]},{id:"amethyst-drake",name:"Amethyst Drake",color:"#9967e9",framing:{1:[.49,.463,.812,.754],2:[.465,.556,.876,.58],3:[.525,.574,.73,.54],4:[.52,.69,.75,.48]},frame:[.532,.608,.702,.47],pivot:[.017,-.019],project:"Expression study",note:"A pocket-sized dragon with a ridge of purple crystals and a very small roar.",moves:["Idle","Happy hop","Tiny roar","Yawn","Sleep"]}],_b=[["Shape","I block out the silhouette, from hooves to horns."],["Texture","I paint snow, ice and fur one pixel at a time."],["Rig","I place pivots so each joint can carry weight."],["Motion","I give each step a little weight and a little attitude."]],zi=144,Fg=360/zi,pp=(r,e)=>(r%e+e)%e,mp=(r,e)=>Math.min(e,Math.max(-e,r));function vb(r,e){const t=e/zi*Math.PI*2,[n,i,s=0]=r.pivot,a=1-Math.cos(t);return[r.frame[0]+n*a+i*Math.sin(t),r.frame[1]+s*a]}function xb(r,e){if(e)return[0,60,120,240][Math.round(r)];if(r<=2)return Math.round(r*60);const t=Math.min(1,(r-2)/.86);return Math.round(120+120*(t+t*t*(1-t)))}class Sb{constructor(){this.reset()}reset(){this.position=this.goal=this.velocity=this.releaseAt=0,this.inspecting=this.returning=!1}input(e,t,n=0){this.inspecting=!0,this.returning=!1,this.goal=e,this.velocity=mp(n,360),this.lastInput=t,this.releaseAt=t+720}release(e){this.inspecting&&(e-this.lastInput>90&&(this.velocity=0),this.releaseAt=e+720)}update(e,t,n,i,s){if(this.inspecting){if(this.returning&&(!i||n)&&(this.goal=this.position,this.returning=!1),n)this.releaseAt=e+720;else if(!s&&!this.returning){const a=Math.exp(-t*12);this.goal+=this.velocity/12*(1-a),this.velocity*=a}if(i&&!n&&e>=this.releaseAt&&!this.returning&&(this.start=this.position,this.goal=Math.round(this.start/360)*360,this.velocity=0,this.duration=320+Math.abs(this.goal-this.start)*4.9,this.returning=!0),this.returning){const a=s?1:Math.min(1,(e-this.releaseAt)/this.duration);this.position=this.start+(this.goal-this.start)*a*a*(3-2*a),a>=1&&this.reset()}else{const a=(this.goal-this.position)*(1-Math.exp(-t*24));this.position=s?this.goal:this.position+mp(a,620*t)}}}get index(){return pp(Math.round(this.position/Fg),zi)}get degrees(){const e=this.returning?this.position:this.goal,t=pp(e+180,360)-180;return t===-180&&e>0?180:t}shot(e,t,n){return this.inspecting?(t?"turn-":"clay-turn-")+this.index:t?e?String(n):"turn-0":e?"clay-idle":"clay-turn-0"}}class Mb{constructor(){this.reset()}reset(){this.candidate=this.active=this.side=0,this.since=0}update(e,t,n,i){if(this.active){if(i("process/look-"+(this.active>0?1:0))>=1990||e-this.since>6e3)return this.active=0,"frosthorn/0"}else{const s=Math.abs(t)<.22?0:Math.sign(t);s!==this.candidate&&(this.candidate=s,this.since=e),s===0?this.side=0:n&&s!==this.side&&e-this.since>=130&&(this.active=this.side=s,this.since=e)}return this.active?"process/look-"+(this.active>0?1:0):"frosthorn/0"}}class yb{constructor(e){this.size=e,this.page=0,this.target=0,this.position=0}indexAt(e){return(Math.round(e)%this.size+this.size)%this.size}nearest(e){return e+this.size*Math.round((this.position-e)/this.size)}follow(e){this.target+=e-this.page,this.page=e}step(e){this.target=Math.round(this.target)+e}settle(e){const t=this.target-e,n=Math.abs(t)<.2?0:Math.max(1,Math.round(Math.abs(t)));this.target=e+Math.sign(t)*n}advance(e,t){const n=this.target-this.position;return t||Math.abs(n)<1e-4?this.position=this.target:this.position+=n*(1-Math.exp(-e*12)),this.indexAt(this.position)}}function Eb(r,e){const{ctrlKey:t,metaKey:n,shiftKey:i,deltaMode:s,deltaX:a,deltaY:o}=r;if(t||n)return 0;const l=Math.abs(a)>Math.abs(o);return!l&&!i?0:(l?a:o)*(s===2?e:s===1?18:1)/e}const ru=["a6b5d6","c6d6ed","d8e5f5","e7f1fc","f3faff","ffffff"],su=["273041","274855","31666b","48877f","6fada1","92b3c2","bcdae4","e3effb","f8fcff"],gr=[{name:"powder",palette:ru,rows:["3333444333322333","3344454433333323","3444443322333344","3343322223333443","3332223334443333","3223344444433333","4333444533223344","4333343333222344","3233333322133333","3222333333344433","3321334444455443","4333344454433444","4433343333333344","3433223332233333","3333333322234433","3344433333334433"]},{name:"snowbank",palette:ru,rows:["4445554444444555","4544444445544444","3444443333444443","3333444333344333","2333443333333332","3323333322333223","4332222233232234","3333223333333344","2233333444433332","1223333443332221","2122233332221122","2221223322212233","3322112221123333","3332221122233233","2233322222332222","1122222122211221"]},{name:"scree",palette:[...ru,"3e455b","505668","626a82","787c95","8f96ab"],rows:["4444554444444455","3444444433455444","3334333333444333","2233433222343322","1023332190122101","89023207880710a8","7870107786776897","6778678967888876","978997877789a978","8878877677788778","7676678898877677","7788877897678877","899a987677899789","7788876788876778","6787678987766787","7677778776898876"]},{name:"spruce",palette:su,rows:["76...87765...776","676.678877567876","5576756676576775","3.5643455.567553","...432332..5452.","..34212233..321.",".433120121343112","32.21.3412330233","1..1.434312.2432","...4432232.33312","..332.12.1222..1",".232..2...11.43.",".21..32....23432",".1...2....332123","....11...21..1.2",".........1......"]},{name:"needles",palette:su,rows:["...67...1..765..","..6776.12.67765.",".56356321453676.","34.24532233.5653","2..124322112.341","1.21.210.233..22",".341..112.133..1","432120123..12...","21.332023431..2.","1..121.34234123.","..21..331.434312",".433.32..32.231.","33.211..32...12.","2...1..22..2..1.",".......1..21....","..........1....."]},{name:"rime",palette:su,rows:["..65.6775...764.","5665778754.66756","6777776653234567","767787655.325677","534576675..57766",".235766766678654",".1235677788775.3","5.234667877753.4","5665577787654334","676677876652.255","787776665433..76","6776554676566677","5654.35777788776",".32..23667877554","32.4..2556765..2","1.65..565.54..42"]},{name:"bark",palette:["342739","493445","604253","755361","906c70","ab837e"],rows:["2124431232130423","3024321332131432","3023321323121532","3023212313021431","2023213312021421","2142114420122321","2143214420132312","2133203320132323","3132103320122323","3232102310123432","3242112310213531","2342113421213431","2342023421212421","1332024421201421","1222034322201422","1123134312211433"]}];function bb(r){const e=r.palette.map(t=>[...t.match(/../g).map(n=>parseInt(n,16)),255]);return new Uint8Array(r.rows.flatMap(t=>[...t].flatMap(n=>n==="."?[0,0,0,0]:e[parseInt(n,16)])))}const ls=gr.findIndex(r=>r.name==="spruce"),Ws=gr.findIndex(r=>r.name==="needles"),Tb=gr.findIndex(r=>r.name==="rime"),au=gr.findIndex(r=>r.name==="bark"),pf=-.345,gp=Math.cos(pf),_p=Math.sin(pf);function Og(r,e){return[gp*r+_p*e,-_p*r+gp*e]}function Xs(r,e){const[t,n]=Og(r,e),i=Math.abs(t);if(n>2.28+Math.max(-.62,Math.min(.5,t*.29)))return n>3.5?-1.375:-.875;if(n>1.8&&i>2.8)return-.375;if(i<2.72&&n>-2.35)return 0;if(n>-3.75)return t<=-5.3?n>0?.5:.875:t>=4.75?n>-.5?.5:.75:t<-3.7?n>.4?.125:n<-1?.625:.5:t>3.25?n>0?.125:n>-1.75?.375:.625:t>2.45&&n<-.4?.125:t<-2.55&&n<-.2?.25:n<-2.35?.125:0;const s=Math.min(1.75,Math.max(0,(i-2.8)*.28)),a=Math.cos(.81*t+n*.27)*.34+Math.sin(1.6*t-n*.53)*.22;return Math.round(8*(s*.35+a*.52-Math.min(3.7,(-n-3.3)*.94)))/8}function wb(){const r=new Uint8Array(gr.length*16*16*4);gr.forEach((t,n)=>r.set(bb(t),n*16*16*4));const e=new uf(r,16,16*gr.length,Pi);return e.magFilter=e.minFilter=qt,e.colorSpace=ti,e.generateMipmaps=!1,e.needsUpdate=!0,e}function vp(){const r=[],e=[],t=[],n=[];function i(o,l,c,u,d,h,f=1,_=1,v=0){const p=r.length/3,g=[[0,0],[0,f],[_,f],[_,0]];[o,l,c,u].forEach(([x,R,M],A)=>{const[y,m]=g[(A+v)%4];e.push(1e-4+y*.9998,(d+1e-4+m*.9998)/gr.length),r.push(x,R,M);const S=h[A]??h;t.push(S,S,S)}),n.push(p,p+1,p+2,p,p+2,p+3)}function s(o,l,c,u,d,h,f,_,v=null,p=0){const g=o-u/2,x=o+u/2,R=l+u/2,M=l-u/2,A=[[g,c,M],[g,c,R],[x,c,R],[x,c,M]],y=h>=ls,m=h===ls?Tb:y?h:0,S=y?1:Math.min(u,1);i(...A,m,_||f,S,S,p);for(let D=0;D<4;D++){const E=v?.[D]??d;if(E>=c)continue;const L=A[D],N=A[(D+1)%4],I=v?.55:.8;i(L,[L[0],E,L[2]],[N[0],E,N[2]],N,h,[1,I,I,1].map(U=>U*f),y?1:Math.min(1,c-E),S)}}function a(o){const l=new Zi;l.setAttribute("position",new li(r,3)),l.setAttribute("uv",new li(e,2)),l.setAttribute("color",new li(t,3)),l.setIndex(n),l.computeVertexNormals();const c=new Sr(l,o);return c.rotation.y=pf,c.receiveShadow=!0,c.renderOrder=-4,c}return{block:s,mesh:a}}function Ab(r,e){const t={uLight:{value:1},uTint:{value:new Ke(9523711)},uShadow:{value:1},uBeam:{value:0}},n=new fx({map:wb(),vertexColors:!0,roughness:1,metalness:0,alphaTest:.5,transparent:!0});n.onBeforeCompile=u=>{Object.assign(u.uniforms,t),u.vertexShader=`varying vec3 vWorld;
`+u.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),u.fragmentShader=`varying vec3 vWorld;uniform float uLight,uShadow,uBeam;uniform vec3 uTint;
`+u.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 q=vWorld.xz;
        float edge=length(q*vec2(.74,1.));
        float radius=length(q*vec2(.77,1.32));
        float focus=1.-smoothstep(.75,4.2,edge);
        float contact=smoothstep(.58,2.1,radius);
        float distanceFog=smoothstep(4.75,13.3,-q.y);
        float nearEdge=1.-smoothstep(1.45,3.53,q.y);
        float fringe=1.-smoothstep(2.7,9.8,abs(q.x));
        vec3 twilight=mix(vec3(.041,.027,.088),vec3(.4,.42,.65),focus);
        float bounce=smoothstep(-.18,1.15,vWorld.y)*.4+.6;
        outgoingLight*=twilight*mix(1.,.08+.92*contact,uShadow)*(.68+.32*bounce);
        outgoingLight+=uTint*.093*diffuseColor.rgb*(1.-focus)*bounce;
        // Bounce cold sky light into the needles, leaving the trunk in shadow.
        float tile=floor(vMapUv.y * ${gr.length}.0);
        if(tile>=${ls}.0 && tile<${au}.0) {
          outgoingLight+=diffuseColor.rgb*vec3(.21,.34,.47)*(.91+.17*normal.x);
        }
        if(tile==${au}.0) outgoingLight+=diffuseColor.rgb*vec3(.23,.15,.18);
        vec3 mist=mix(vec3(.018,.008,.052),vec3(.22,.088,.45),fringe);
        outgoingLight=mix(outgoingLight,mist,distanceFog*.77);
        outgoingLight*=uLight*nearEdge*(.29+.71*fringe);
        outgoingLight+=uBeam*vec3(.32,.29,.55)*(1.-smoothstep(.20,1.52,length(q)))*diffuseColor.rgb;
        diffuseColor.a=(1.-smoothstep(14.,18.,-q.y))*smoothstep(.05,.85,uLight+uBeam);
        #include <opaque_fragment>`)};const i=vp(),s=vp(),a=e?15:22;for(let u=-a;u<=a;u++)for(let d=-23;d<=12;d++){const[h,f]=Og(u,d);if(f>5.7||f<-18||Math.abs(h)>18)continue;const _=Xs(u,d),v=[Xs(u-1,d),Xs(u,d+1),Xs(u+1,d),Xs(u,d-1)],p=v.map((R,M)=>1-.68*Math.min(1,Math.max(0,Math.max(R,v[(M+3)%4])-_)*1.3)),g=Math.abs(u+3*d+u*d)%4,x=_-Math.min(...v)>.68?2:1;i.block(u,d,_,1,0,x,.9,p,v,g)}function o(u,d,h,f,_){const v=Xs(u,d)-.125;for(let x=_-h*.5;x>v;x-=h)s.block(u,d,x,h*.625,Math.max(x-h,v),au,.83);const p=(x,R,M,A,y=1,m=1)=>{const S=_-h*M;S<=v||s.block(u+x*h,d+R*h,S,h*y,S-h*y,A,m)};p(0,0,0,ls);const g=(x,R,M)=>{p(0,0,x,Ws,1,.63);for(let A=0;A<4;A++){const y=[1,0,-1,0][A],m=[0,1,0,-1][A],S=(A+f+M)%4,D=[.15,.49,.3,.2][S],E=R===2&&S!==3;p(y,m,x+D,E||S===3?Ws:ls,1,E?.81:1),E&&p(2*y,2*m,x+D+.46,S===2?Ws:ls),R===2&&S!==1&&p(y-m,m+y,x+D+.3,S===0?ls:Ws)}};g(.86,1,1),p(0,0,1.8,Ws,1,.72),g(2.55,2,0),p(0,0,3.52,Ws,1,.64),g(4.36,2,2),f&&g(6.1,1,0)}for(const u of[[-10,-2,.34,0,2.55],[-8,-3,.22,0,1.74],[-7,-4,.16,1,.29],[-8,-7,.245,1,1],[-7,-7,.205,1,-.12],[-5,-6,.215,1,.02],[-7,-10,.35,0,-.27],[-5,-10,.29,0,-.69],[-4,-8,.185,1,-.53],[-3,-9,.19,0,-.89],[1,-8,.215,0,.49],[2,-8,.25,1,-.13],[3,-8,.195,0,1.15],[4,-7,.22,0,.61],[5,-8,.245,1,1.18],[6,-10,.315,1,2.25],[8,-9,.5,0,2.4],[8,-12,.5,1,2.1],[3,-12,.27,1,-.08],[-1,-12,.24,1,-.26]])o(...u);const l=i.mesh(n),c=s.mesh(n);return c.renderOrder=-3,r.add(l,c),{uniforms:t,trees:c,terrain:l}}const os=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),dn=(r,e,t)=>{const n=os((t-r)/(e-r));return n*n*(3-2*n)},en=(r,e,t)=>r+(e-r)*t;function Rb(r){return()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296}const Nl=Rb(120);function Cb(){const r=new Uint8Array(65536);for(let t=0;t<r.length;t++)r[t]=Nl()*255;const e=new uf(r,256,256,rf);return e.wrapS=e.wrapT=$l,e.magFilter=e.minFilter=Un,e.needsUpdate=!0,e}function Pb(r,e){const t=new Mr({transparent:!0,depthWrite:!1,uniforms:{noise:{value:e},time:{value:0},intensity:{value:1},tint:{value:new Ke},shift:{value:0},spot:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.99998,1.);}",fragmentShader:`varying vec2 v;
    uniform sampler2D noise;
    uniform float time,intensity,shift,spot;
    uniform vec3 tint;
    float n(vec2 p){return texture2D(noise,p/256.).r;}
    float haze(vec2 q){return n(q)*.48+n(q*2.2)*.29+n(q*5.)*.15+n(q*10.)*.08;}
    void main(){
      vec2 p=v; p.x+=shift;
      float field=haze(p*vec2(6.,10.)+vec2(time*.27,0.));
      float wisp=haze(p*vec2(8.,26.)+vec2(-time*.16,field*3.));
      float val=mix(field,wisp,.69);
      float cone=exp(-pow(abs(p.x-.56+.42*p.y)/(.36-.21*p.y),2.));
      float cloud=exp(-abs(p.y-.37)*6.)*(.8+.6*cone);
      float streak=n(vec2((p.x+.43*p.y)*28.,12.+time*.08));
      float fog=(val*val+.06)*(cloud*1.66+cone*(.09+.53*streak));
      vec3 col=mix(tint,vec3(.79,.73,1.),cone*.32+.06);
      float pool=1.-smoothstep(.08,.215,abs(v.x-.5)/(.21+1.-v.y));
      float beam=pool*spot*(.08+.24*val)*smoothstep(.08,.4,v.y);
      gl_FragColor=vec4(mix(col,vec3(.85,.78,1.),spot),clamp(fog*intensity*.89+beam,0.,.79));
    }`}),n=new Sr(new Ao(2,2),t);return n.frustumCulled=!1,n.renderOrder=-10,r.add(n),t.uniforms}function Lb(r,e){const t=e?70:185,n=[];for(let o=0;o<t;o++)n.push((Nl()-.5)*13,Nl()*6,Nl()*7-5);const i=new Zi;i.setAttribute("position",new li(n,3));const s=new Mr({transparent:!0,blending:Nu,depthWrite:!1,uniforms:{t:{value:0},power:{value:1},color:{value:new Ke(15130367)}},vertexShader:`uniform float t; varying float brightness; void main(){
    vec3 p=position; p.x+=sin(t*.39+p.y*14.)*.3;p.y=mod(p.y-t*(.18+.08*sin(p.z*13.)),6.);
    vec4 pos=modelViewMatrix*vec4(p,1.);
    brightness=(.52+.46*sin(p.z*23.+t*.69))*(.9-smoothstep(2.,8.,abs(p.x)));
    gl_PointSize=1.4+(3.4+p.z*.49)*brightness;
    gl_Position=projectionMatrix*pos;
    }`,fragmentShader:`uniform float power; uniform vec3 color;varying float brightness;
    void main(){gl_FragColor=vec4(color,brightness*.77*power);}`}),a=new ax(i,s);return a.renderOrder=4,r.add(a),s.uniforms}function Db(r){const e=matchMedia("(max-width:740px)").matches,t=new gb({canvas:r,alpha:!0,antialias:!0,powerPreference:"high-performance"});t.toneMapping=jh,t.toneMappingExposure=1.05;const n=new Kv,i=new Ke(15590655),s=new Ri(32,1,.1,90),a=Cb(),o=Pb(n,a),l=Ab(n,e),c=Lb(n,e),u=new tu(16512255,2.45);u.position.set(-4.8,7.2,4);const d=new mx(14278655,6776465,1.2),h=new tu(10048511,4.1);h.position.set(2.2,1.7,-5);const f=new tu(12900095,1.15);f.position.set(5,2,-1),n.add(u,d,h,f);function _(){const p=innerWidth,g=r.clientHeight;t.setPixelRatio(Math.min(devicePixelRatio,e?1.55:1.75,Math.sqrt(29e5/(p*g)))),t.setSize(p,g,!1),s.aspect=p/g,s.updateProjectionMatrix()}_();function v(p,g,x,R,M=9721855){u.intensity=g*2.44,d.intensity=.78*g,h.intensity=6.1*g,f.intensity=.89*g,h.color.set(M).lerp(i,.22),o.time.value=p,o.shift.value=R,o.intensity.value=x,o.tint.value.set(M).convertLinearToSRGB(),l.uniforms.uTint.value.set(M),l.uniforms.uLight.value=g,l.trees.visible=g>.3,c.power.value=x,c.t.value=p}return{renderer:t,camera:s,scene:n,key:u,fill:d,rim:h,cold:f,resize:_,light:v,floor:l,haze:o,motes:c,render:()=>t.render(n,s)}}const Ib={year:2026,kind:"Key art",role:"Key art"},Nb={year:2026,kind:"Creature",role:"Modeling, textures, animation"},Ub={year:2026,kind:"Creature",role:"Modeling, textures, animation"},Fb={year:2026,kind:"Creature",role:"Modeling, textures, animation"},Ob={year:2026,kind:"Creature",role:"Modeling, textures, animation"},Bb={year:2026,kind:"Skin",role:"Skin design"},kb={year:2026,kind:"Creature",role:"Modeling, textures, animation"},zb={year:2026,kind:"Character",role:"Modeling and textures"},Hb={year:2026,kind:"Character",role:"Modeling, textures, animation"},Gb={year:2026,kind:"Portrait",role:"Character rendering"},Vb={year:2026,kind:"Character",role:"Modeling and textures"},Wb={year:2026,kind:"Character",role:"Modeling and textures"},Xb={year:2026,kind:"Character",role:"Modeling and textures"},qb={year:2026,kind:"Environment",role:"Environment design"},Yb={year:2026,kind:"Vehicle",role:"Modeling and textures"},Kb={year:2026,kind:"Furniture",role:"Modeling and textures"},$b={year:2026,kind:"Creature",role:"Modeling, textures, animation"},Zb={year:2026,kind:"Creature",role:"Modeling, textures, animation"},Jb={year:2026,kind:"Key art",role:"Key art"},Qb={year:2026,kind:"Creature",role:"Modeling, textures, animation"},jb={year:2026,kind:"Creature",role:"Modeling, textures, animation"},Bg={getaway:Ib,"baby-frosthorn":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},frosthorn:Nb,frostweaver:Ub,"froststep-boots":{year:2026,kind:"Item textures",role:"Pixel art"},"winter-chime":{year:2026,kind:"Item textures",role:"Pixel art"},"frostsilk-wrap":{year:2026,kind:"Item textures",role:"Pixel art"},"desert-diamond":{year:2026,kind:"Key art",role:"Key art"},raccoon:Fb,fennec:Ob,"red-panda":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},"amethyst-drake":{year:2026,kind:"Creature",role:"Modeling and textures"},"end-jellyfish":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},"amethyst-tortoise":{year:2026,kind:"Creature",role:"Modeling and textures"},"chorus-strider":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},"spire-stalker":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},"snow-miku-winter":{year:2026,kind:"Key art",role:"Key art"},"kasane-teto":{year:2026,kind:"Character",role:"Modeling, textures, animation"},"snow-miku":{year:2026,kind:"Character",role:"Modeling and textures"},"usada-pekora":{year:2026,kind:"Character",role:"Modeling and textures"},"death-note":{year:2026,kind:"Key art",role:"Key art"},"light-yagami":{year:2026,kind:"Skin",role:"Skin design"},ryuk:Bb,"deer-at-sunset":{year:2026,kind:"Key art",role:"Creature rendering"},"golden-goat":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},"american-bison":{year:2026,kind:"Creature",role:"Modeling and textures"},"alpine-marmot":{year:2026,kind:"Creature",role:"Modeling and textures"},"guinea-pig":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},"woolly-mammoth":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},"harp-seal-pup":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},penguin:kb,"mercy-rising":{year:2026,kind:"Key art",role:"Key art"},tracer:zb,mercy:Hb,"breaking-bad":{year:2026,kind:"Key art",role:"Key art"},"desert-rv":{year:2026,kind:"Vehicle",role:"Modeling and textures"},"walter-white":{year:2026,kind:"Character",role:"Modeling and textures"},"chorus-koi":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},"abyssal-ray":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},"reef-serpent":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},gunslinger:Gb,"arthur-morgan":{year:2026,kind:"Character",role:"Modeling and textures"},"arthur-morgan-jacket":{year:2026,kind:"Character",role:"Modeling and textures"},scytale:Vb,"princess-irulan":{year:2026,kind:"Character",role:"Modeling and textures"},chani:Wb,"paul-atreides":{year:2026,kind:"Character",role:"Modeling and textures"},"alia-atreides":{year:2026,kind:"Character",role:"Modeling and textures"},stilgar:Xb,lakeside:qb,pickup:Yb,sideboard:Kb,"oak-armchair":{year:2026,kind:"Furniture",role:"Modeling and textures"},"candle-stand":{year:2026,kind:"Furniture",role:"Modeling and textures"},"stone-fireplace":{year:2026,kind:"Furniture",role:"Modeling and textures"},"oak-chest":{year:2026,kind:"Furniture",role:"Modeling and textures"},"writing-desk":{year:2026,kind:"Furniture",role:"Modeling and textures"},"last-pearl":{year:2026,kind:"Key art",role:"Key art"},emberling:$b,"lava-leviathan":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},"ember-beetle":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},"first-flight":{year:2026,kind:"Key art",role:"Key art"},stormlet:Zb,"baby-ice-dragon":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},"cloud-sheep":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},"garden-snail":{year:2026,kind:"Creature",role:"Modeling and textures"},"queen-bee":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},"crimson-mantis":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},"glowstone-grub":{year:2026,kind:"Creature",role:"Modeling, textures, animation"},temple:Jb,seraph:Qb,anubis:jb,"creation-of-adam":{year:2026,kind:"Illustration",role:"3D illustration"}},eT=[{layout:"featured",scene:{id:"getaway",title:"Frosthorn Getaway",alt:"Ivan carries a calf away from a charging Frosthorn in a snowy forest.",width:1472,height:828},pieces:[{id:"baby-frosthorn",title:"Frosthorn Calf",alt:"An ivory calf resting on its knees, with tiny horns made of ice."},{id:"frosthorn",title:"Frosthorn",alt:"A shaggy adult Frosthorn with curved ice horns and a ridge of blue crystals."},{id:"frostweaver",title:"Frostweaver Snow Spider",alt:"A snow spider with crystal spines across its back and bright blue eyes."},{id:"froststep-boots",title:"Froststep Boots",alt:"Blue boots, stalks of frosted wheat and a tuft of frost wool."},{id:"winter-chime",title:"Winter Chime",alt:"An icy blue chime in a gold frame next to the faceted Rime Heart."},{id:"frostsilk-wrap",title:"Frostsilk Wrap",alt:"A loop of blue frost silk and a roll of ivory cloth."}]},{layout:"right",scene:{id:"desert-diamond",title:"Desert Diamond",alt:"A fennec offers Ivan a diamond in the desert.",width:1472,height:828},pieces:[{id:"raccoon",title:"Raccoon",post:"2120759677701198218",alt:"A gray raccoon with a masked face and ringed tail."},{id:"fennec",title:"Fennec",post:"2135058772775334064",alt:"A golden desert fox with pink ears and a dark tail tip."},{id:"red-panda",title:"Red Panda",post:"2121468939502784708",alt:"A red panda with a long striped tail and cream cheeks."}]},{layout:"row",pieces:[{id:"amethyst-drake",title:"Amethyst Drake",alt:"A small charcoal dragon with amethyst crystals along its back."},{id:"end-jellyfish",title:"End Jellyfish",post:"2136144894200852764",alt:"A floating violet jellyfish with a glowing core and delicate tentacles."},{id:"amethyst-tortoise",title:"Amethyst Tortoise",alt:"A charcoal tortoise with amethyst crystals growing from its shell."},{id:"chorus-strider",title:"Chorus Strider",alt:"A slender purple creature with long legs and branching antlers."},{id:"spire-stalker",title:"Spire Stalker",post:"2124376749127454951",alt:"A long-legged dark creature with violet eyes."}]},{layout:"column",scene:{id:"snow-miku-winter",title:"Snow Hatsune Miku",alt:"Snow Miku raises a green onion beneath a starry winter sky.",width:1152,height:1152},pieces:[{id:"kasane-teto",title:"Kasane Teto",post:"2132158660965212469",alt:"A red-haired character with twin drills holding a baguette."},{id:"snow-miku",title:"Snow Miku",post:"2132884225498206469",alt:"A winter outfit with ice-blue hair and long pigtails."},{id:"usada-pekora",title:"Usada Pekora",post:"2132521577874874390",alt:"A blue-haired character with rabbit ears and twin braids."}]},{layout:"column",scene:{id:"death-note",title:"Death Note",alt:"Light Yagami holds the Death Note as Ryuk reaches out with an apple in front of a crimson rose window.",width:1152,height:1152},pieces:[{id:"light-yagami",title:"Light Yagami",alt:"Light Yagami skin in a tan school blazer with a red tie."},{id:"ryuk",title:"Ryuk",alt:"Ryuk skin with bright yellow eyes, a wide grin and a feathered collar."}]},{layout:"left",scene:{id:"deer-at-sunset",title:"Deer at Sunset",alt:"A blocky deer with upright, square-tipped antlers stands in a meadow at sunset.",width:1152,height:648},pieces:[{id:"golden-goat",title:"Golden Goat",alt:"A golden kid with a red collar and a flame at the tip of its tail."},{id:"american-bison",title:"American Bison",alt:"A broad brown bison with a shaggy hump and short curved horns."}]},{layout:"row",pieces:[{id:"alpine-marmot",title:"Alpine Marmot",alt:"A round brown marmot with a golden stripe along its back."},{id:"guinea-pig",title:"Guinea Pig",alt:"A tricolor guinea pig chewing on a green leaf."},{id:"woolly-mammoth",title:"Woolly Mammoth",post:"2124012600157413723",alt:"A shaggy brown mammoth with curved ivory tusks."},{id:"harp-seal-pup",title:"Harp Seal Pup",alt:"A smiling white harp seal pup with rosy cheeks."},{id:"penguin",title:"Penguin",post:"2122891445275078704",alt:"A golden-crested penguin with a red beak."}]},{layout:"column",scene:{id:"mercy-rising",title:"Mercy Rising",alt:"Mercy spreads her wings in a sunlit sandstone archway.",width:1472,height:828},pieces:[{id:"tracer",title:"Tracer",post:"2136873012716581177",alt:"Tracer in a bright orange jumpsuit with dual pistols and blue armor."},{id:"mercy",title:"Mercy",alt:"Mercy in gold and white armor with mechanical wings and a staff."}]},{layout:"column",scene:{id:"breaking-bad",title:"Breaking Bad",alt:"Walter White stands in front of the RV in a Minecraft desert.",width:1472,height:828},pieces:[{id:"desert-rv",title:"The RV",alt:"A cream motorhome with rust-colored stripes and dark tinted windows."},{id:"walter-white",title:"Walter White",alt:"Walter White in a green shirt with a pistol raised in his right hand."}]},{layout:"row",pieces:[{id:"chorus-koi",title:"Chorus Koi",alt:"A lilac fish with trailing pink fins and a pale, square face."},{id:"abyssal-ray",title:"Abyssal Ray",alt:"A deep blue ray with sweeping wings, a forked tail and glowing cyan stripes."},{id:"reef-serpent",title:"Reef Serpent",post:"2126728470931841390",alt:"A coral serpent with a turquoise crest and rippling fins."}]},{layout:"wardrobe",scene:{id:"gunslinger",title:"The Gunslinger",alt:"Arthur Morgan tips his cowboy hat against a deep blue backdrop.",width:960,height:960},pieces:[{id:"arthur-morgan",title:"Arthur Morgan",alt:"Arthur Morgan in a blue shirt and suspenders, holding his wide-brimmed hat by his side."},{id:"arthur-morgan-jacket",title:"Arthur Morgan in a Jacket",alt:"Arthur Morgan in a tan leather jacket, holding his black cowboy hat out in front of him."}]},{layout:"lineup",pieces:[{id:"scytale",title:"Scytale",alt:"Scytale with pale hair, a high collar and a split cape over a dark suit."},{id:"princess-irulan",title:"Princess Irulan",alt:"Princess Irulan in a pale blue hood and a long, layered robe."},{id:"chani",title:"Chani",alt:"Chani in a stillsuit with a windswept scarf, shoulder guards and a sheath at her hip."},{id:"paul-atreides",title:"Paul Atreides",alt:"Paul Atreides wearing a crossed brown robe and a blue wrap tied around his wrist."},{id:"alia-atreides",title:"Alia Atreides",alt:"Alia Atreides with dark curls falling over a white mantle and dress."},{id:"stilgar",title:"Stilgar",alt:"Stilgar in a dark blue helmet and scarf, with a rolled pack across his back."}]},{layout:"right",scene:{id:"lakeside",title:"Lakeside House",alt:"A Minecraft screenshot of a lakeside home with a teal roof and a blue pickup in the driveway.",width:1472,height:828},pieces:[{id:"pickup",title:"Lakeside Pickup",alt:"A weathered teal pickup with a white roof and black wheels."},{id:"sideboard",title:"Lakeside Furniture",alt:"A sideboard with a radio and a lamp, beside a potted plant."}]},{layout:"row",pieces:[{id:"oak-armchair",title:"Oak Armchair",alt:"A wooden chair with a deep red upholstered seat and back."},{id:"candle-stand",title:"Candle Stand",alt:"A small oak table topped with a burning candle."},{id:"stone-fireplace",title:"Stone Fireplace",alt:"A brick fireplace with glowing coals and a tall stone chimney."},{id:"oak-chest",title:"Oak Chest",alt:"A square oak chest with iron bands and a metal latch."},{id:"writing-desk",title:"Writing Desk",alt:"A long oak desk with an inkwell, feather and letter."}]},{layout:"column",scene:{id:"last-pearl",title:"Last Pearl",alt:"Ivan escapes a lava leviathan with an ender pearl in hand.",width:1472,height:828},pieces:[{id:"emberling",title:"Emberling",alt:"A tiny flame with splayed arms, a fiery crown and glowing yellow eyes."},{id:"lava-leviathan",title:"Lava Leviathan",post:"2126000693861380357",alt:"A horned beast with molten orange light between dark scales."},{id:"ember-beetle",title:"Ember Beetle",alt:"A dark six-legged beetle with glowing orange seams."}]},{layout:"column",scene:{id:"first-flight",title:"First Flight",alt:"Ivan greets a purple hatchling in the End.",width:1472,height:828},pieces:[{id:"stormlet",title:"Stormlet",alt:"A floating storm cloud with blue eyes, a jagged tail and two icy horns."},{id:"baby-ice-dragon",title:"Baby Ice Dragon",post:"2131073418216821173",alt:"A blue hatchling peeking through a cracked ice shell."},{id:"cloud-sheep",title:"Cloud Sheep",alt:"A floating white sheep with curled horns and sky-blue wool."}]},{layout:"row",pieces:[{id:"garden-snail",title:"Garden Snail",post:"2120397669789323313",alt:"A cream snail with a large honey-colored shell."},{id:"queen-bee",title:"Queen Bee",post:"2123640833001894200",alt:"A golden bee with translucent wings."},{id:"crimson-mantis",title:"Crimson Mantis",post:"2135782494851027244",alt:"A red mantis with curled antennae and amber eyes."},{id:"glowstone-grub",title:"Glowstone Grub",alt:"A little golden grub with a luminous segmented shell."}]},{layout:"left",scene:{id:"temple",title:"Temple of Anubis",alt:"Anubis stands between flaming braziers in a dark sandstone temple.",width:1472,height:828},pieces:[{id:"seraph",title:"Seraph",alt:"Six white and gold wings surround a floating angel crowned with rings of light."},{id:"anubis",title:"Anubis",alt:"A jackal-headed guardian with gold and sandstone armor."}]},{layout:"panorama",scene:{id:"creation-of-adam",title:"The Creation of Adam",alt:"Two blocky figures reach toward one another across a cracked, painted ceiling.",width:1920,height:872},pieces:[]}],kg=eT.flatMap(({scene:r,pieces:e})=>r?[r,...e]:e),zg=({post:r})=>r?"https://x.com/heroivaan/status/"+r:null,tT=(r,e=!1)=>"/"+(e?"scenes/":"pieces/")+r.id+".png",mf=(r,e=document.baseURI)=>globalThis.portfolioMedia?.[r]??new URL("."+r,e).href;function nT(r,e){const t=new Map(kg.map(E=>["project/"+E.id,E])),n=r.querySelector(".index-rows"),i=r.querySelector("figure"),s=i.querySelector(".index-frame"),a=i.querySelector("strong"),o=i.querySelector("small"),l=i.querySelector("a"),c=i.querySelector("button"),u=s.querySelector("span"),d=[...n.querySelectorAll(".index-row")],h=d.map(E=>t.get(E.id));r.setAttribute("aria-labelledby","archive-title"),n.setAttribute("role","toolbar"),n.setAttribute("aria-orientation","vertical"),n.setAttribute("aria-describedby","index-help"),r.querySelector("#index-help").hidden=!1,i.hidden=!1,r.classList.add("is-interactive");let f=-1,_=-1,v=0,p,g;function x(E){if(clearTimeout(p),f===E)return;d[f]?.classList.remove("is-current"),d[E].classList.add("is-current"),f=E;const L=h[E],N=tT(L,!!L.width),I=zg(L);a.textContent=L.title,o.textContent=Bg[L.id].role,l.hidden=!I,I?l.href=I:l.removeAttribute("href"),u.hidden=!0,i.setAttribute("aria-busy","true");const U=new Image;g=U,U.alt=L.alt,U.draggable=!1,U.className=L.width?"index-still":"index-cutout",U.decoding="async",U.onload=U.onerror=()=>{g===U&&(s.querySelector("img")?.remove(),U.naturalWidth?s.append(U):u.hidden=!1,i.removeAttribute("aria-busy"))},U.src=mf(N)}function R(E){d[_]?.setAttribute("aria-pressed","false"),_=E,c.hidden=E<0,E>=0&&d[E].setAttribute("aria-pressed","true")}function M(E=!0){const L=d[_];R(-1),E&&L&&!n.contains(document.activeElement)&&(L.focus({preventScroll:!0}),L.scrollIntoView({block:"nearest",behavior:"instant"}))}c.onclick=E=>M(E.detail===0);function A(E){d[v].tabIndex=-1,d[E].tabIndex=0,v=E}d.forEach((E,L)=>{const N=E.classList.contains("has-actor");E.tabIndex=L?-1:0,E.setAttribute("role","button"),E.setAttribute("aria-label",(N?"View project, ":"Pin preview, ")+h[L].title),N||(E.setAttribute("aria-pressed","false"),E.setAttribute("aria-controls","index-preview")),E.addEventListener("pointerenter",I=>{I.pointerType==="touch"||_!==-1||i.querySelector(":focus-visible")||(clearTimeout(p),p=setTimeout(()=>x(L),48))}),E.addEventListener("pointerleave",()=>clearTimeout(p)),E.onfocus=()=>{A(L),_===-1&&x(L),E.matches(":focus-visible")&&E.scrollIntoView({block:"nearest",behavior:"instant"})},E.onclick=I=>{if(I.metaKey||I.ctrlKey||I.altKey||I.shiftKey||I.button!==0)return;I.preventDefault(),I.stopPropagation(),A(L),x(L);const U=h[L].id;R(N||_===L?-1:L),N&&e(U)}});let y="",m=0;r.addEventListener("keydown",E=>{if(E.key==="Escape"&&_!==-1){M();return}if(E.altKey||E.ctrlKey||E.metaKey||!n.contains(E.target))return;if(E.key===" "){E.preventDefault(),E.repeat||E.target.click();return}const L=d.length-1;let N={ArrowUp:Math.max(0,v-1),ArrowDown:Math.min(L,v+1),Home:0,End:L}[E.key];if(/^[a-z0-9]$/i.test(E.key)){const I=E.key.toLowerCase();y=E.timeStamp-m>700?I:y+I,m=E.timeStamp,N=h.findIndex(U=>U.title.toLowerCase().startsWith(y))}d[N]&&(E.preventDefault(),_!==-1&&_!==N&&R(-1),d[N].focus({preventScroll:!0}),x(N))});function S(){const E=d.findIndex(L=>"#"+L.id===location.hash);E<0||(R(-1),A(E),x(E))}window.addEventListener("hashchange",S),S();const D=new IntersectionObserver(([E])=>{E.isIntersecting&&(D.disconnect(),f<0&&x(v))},{rootMargin:"100px"});D.observe(i)}function Hg(r){const e=new Image;e.alt="",e.draggable=!1,e.decoding="sync";const t={image:e,ready:!1,retryAt:0},n=()=>{t.retryAt=performance.now()+1500},i=()=>{e.naturalWidth?t.ready=!0:n()};return e.onerror=n,e.decode||(e.onload=i),e.src=r,e.decode&&e.decode().then(i,n),t}const wi=15,Fa=51,Oa=95;function iT(r,e,t,n=Hg){const i=r.ownerDocument.createElement("canvas"),s=i.getContext("2d"),a=new Map;let o=wi,l=-1,c=!1,u=wi,d=.75;if(!s)return r.hidden=!0,{update:()=>!0,reset(){}};let h=2048;function f(){i.clientWidth&&(h=Math.min(2048,Math.round(i.clientWidth*Math.max(2,window.devicePixelRatio))))}i.width=i.height=1,typeof ResizeObserver<"u"&&(new ResizeObserver(f).observe(i),window.addEventListener("resize",f)),i.setAttribute("aria-hidden","true"),r.append(i);function _(M){c=M,u=M?Oa:wi,d=0,r.setAttribute("aria-label",M?"Let "+e+" sleep":"Wake "+e)}r.onclick=()=>_(!c);function v(M){let A=a.get(M);return(!A||A.retryAt&&performance.now()>=A.retryAt)&&(A=n(t(M)),a.set(M,A)),A}function p(M,A){const y=Math.floor(M/2),m=v(y);for(const S of a.keys()){const D=(S-y)*A;(A?D<-1||D>2:S!==y)&&a.delete(S)}if(A)for(let S=1;S<=2;S++){const D=y+A*S;D>=0&&D<=Math.floor(Oa/2)&&v(D)}if(!m.ready)return!1;if(l!==M||i.width!==h){i.width!==h&&(i.width=i.height=h),s.globalCompositeOperation="copy",s.imageSmoothingQuality="high";const S=h/2048;s.drawImage(m.image,0,M%2*1440,1920,1440,48*S,336*S,1920*S,1440*S),l<0&&(r.hidden=!1),l=M}return!0}function g(){return c?o<wi?54:o<Fa?32:26:o>Fa?36:o>wi?27:12}function x(M,A){if(A){const E=c?Fa:wi,L=p(E,0);return L&&(o=E),u=c?Oa:wi,d=0,L}o===u&&(d=Math.max(0,d-M),d||(u===Oa?u=Fa:u===Fa?_(!1):u=u===wi?0:wi));const y=Math.sign(u-o),m=Math.min(Math.abs(u-o),g()*M),S=o+y*m,D=y||(o===0?1:-1);p(Math.round(S),D)&&(S===u&&S!==o&&(d=u===wi?1.45:u===Oa?.54:.18),o=S)}function R(){a.clear(),_(!1),o=wi,d=.75,l=-1,i.width=i.height=1}return{update:x,reset:R}}go.registerPlugin(Xe);const at=r=>document.querySelector(r),qs=document.body,ou=at("#stage"),lu=(r,e)=>{r.inert===e&&(r.inert=!e)},rT=(r,e)=>(r%e+e)%e,cu={passive:!0},di=(r,e)=>{r.style.opacity=e},sT=(r,e,t,n,i,s,a,o=1.55)=>{r.position.set(0,o+s*a,s),r.lookAt(0,o,0),r.setViewOffset(e,t,e*(.5-n),t*(.5-i),e,t)};function aT({room:r,art:e,media:t,skip:n,reduce:i,greet:s}){const a=at("#process"),o=at(".cinema"),l=at("#work"),c=at(".rail"),u=at("#contact"),d=at("#archive"),h=at(".phase-steps"),f=at("#phase-scroller"),_=at(".detail"),v=at(".turn input"),p=at(".motion-list"),g=at(".pause"),x=at(".texture"),R=at(".title-plane"),M=at(".reticle"),A=at(".wash"),y=at(".open-ui"),m=at(".grain").style.backgroundImage;qs.style.setProperty("--grain",m);let S;function D(){S?.destroy(),S=i()?null:new K0({lerp:.114,smoothWheel:!0,allowNestedScroll:!0,overscroll:!0}),S?.on("scroll",Xe.update)}D(),addEventListener("motionchange",()=>{D(),Xe.refresh()});function E(b,z=!1){const W=Math.round(b);S?S.scrollTo(W,{immediate:z,duration:.82,easing:j=>1-(1-j)**4}):window.scrollTo({top:W,behavior:"instant"})}function L(b,z=!1){const W=document.getElementById(b);if(!W)return;const j=b==="top"?0:W.getBoundingClientRect().top+window.scrollY;E(b.startsWith("project/")?j-innerHeight*.55:j,z)}const N=Xe.create({trigger:a,start:"top top",end:"bottom bottom",invalidateOnRefresh:!0}),I=Xe.create({trigger:l,start:"top top",end:"bottom bottom",invalidateOnRefresh:!0}),U=Ti.length,O=new yb(U);l.setAttribute("aria-roledescription","carousel");const Y=document.createElement("div");Y.className="project-ground",_.prepend(Y);const F=_b.map(([b],z)=>{const W=f.children[z],j=document.createElement("button");return j.title=b,j.setAttribute("aria-label",b+" stage"),j.onclick=()=>E(en(N.start,N.end,z/3)),h.append(j),{el:W,b:j}});let q=-1;function G(b,z){const W=Math.round(b);W!==q&&(q=W,F.forEach(({el:j,b:ae},re)=>{j.setAttribute("aria-hidden",String(re!==W)),ae.classList.toggle("selected",re===W),ae.setAttribute("aria-pressed",String(re===W))})),F.forEach(({el:j},ae)=>{const re=z?W-ae:os((b-ae)*2,-1,1),ue=dn(.47,1,Math.abs(re));j.style.visibility=ae===W?"visible":"hidden",ae===W&&(j.style.transform="translateY("+-16*re*ue+"%)",j.style.clipPath="inset(0 0 "+ue*50+"% 0)",j.style.opacity=1-ue*.52)})}const P=Ti.map((b,z)=>{const W=document.createElement("button");return W.className="poster"+(b.name.includes(" ")?"":" single"),W.dataset.id=b.id,W.setAttribute("aria-label","Open "+b.name),W.style.setProperty("--cover",b.color),b.art||W.classList.add("studio-shot"),W.innerHTML=`<div class="paper"></div><div class="still"></div>
     <h3>${b.name.replace(" ","<br>")}</h3><div class="shadow"></div><img alt="" draggable="false">`,c.append(W),W.onclick=j=>{Fe||Se.open||(z===ce?Le(z):(nt(),O.target=O.nearest(z),Mt(z)))},{b:W,still:W.querySelector(".still"),img:W.querySelector("img")}});let ce=-1,oe=null,Fe=!1,$=!1,pe=0;const _e=new Sb;let Ee=!1,fe=!1,De=0,gt=0;const Se={open:!1,value:0},Ge=at(".reel-status"),Ne=at(".gallery-title"),Ie=at(".controls"),lt=at(".return"),$e=new Ke,Q=new Ke,qe=b=>en(I.start,I.end,b/U),kt=b=>Math.round(os((b-I.start)/(I.end-I.start))*U);function Mt(b){e.preload(Ti[b].id+"/turn-0")}function Qe(){Ee||(Ee=!0,P.forEach(({img:b,still:z},W)=>{const j=Ti[W];b.src=t("/motion/"+j.id+"/turn-0.webp");const[ae,re,ue,Z]=j.frame,te=j.poster?.scale??Math.min(.87/ue,.53*1.4/Z),le=j.poster?1-te*j.poster.base/1.4:.594-te*re/1.4;b.style.width=te*100+"%",b.style.left=(.5-te*ae)*100+"%",b.style.top=le*100+"%",z.style.setProperty("--still",'url("'+t(j.art?"/scenes/"+j.art+".png":"/pieces/"+j.id+".png")+'")')}))}function Lt(b){if(b===ce)return;const z=ce;ce=b;const W=Ti[b];Q.set(W.color),(z===-1||i())&&$e.copy(Q),A.style.setProperty("--art",'url("'+t(W.art?"/scenes/"+W.art+".png":"/pieces/"+W.id+".png")+'")'),fe&&Ge&&(Ge.textContent=W.name+", "+(b+1)+" of "+U),P.forEach(({b:j},ae)=>{j.classList.toggle("active",ae===b),j.tabIndex=ae===b?0:-1,j.setAttribute("aria-current",ae===b?"true":"false")}),c.contains(document.activeElement)&&P[b].b.focus({preventScroll:!0}),Mt(b)}let yt,k;function nt(){clearTimeout(yt),yt=null,E(os(window.scrollY,I.start,I.end),!0),O.follow(kt(scrollY))}function it(b){nt(),O.step(b),Mt(O.indexAt(O.target))}at("#prev").onclick=()=>it(-1),at("#next").onclick=()=>it(1),at(".open-project").onclick=()=>Le(ce);function ke(){_e.reset(),$=!1,v.value=0}function ve(b){ke(),pe=b,x.setAttribute("aria-pressed","true"),rt(!1)}p.onchange=()=>ve(p.selectedIndex);function rt(b){g.setAttribute("aria-pressed",String(b)),g.title=b?"Play animation":"Stop animation",g.setAttribute("aria-label",g.title)}addEventListener("motionchange",()=>{ke(),Se.open&&rt(i())});function Le(b,z=!1){if(b<0||Se.open)return;Qe(),Lt(b),Mt(b),gt=z?window.scrollY:0,z&&E(qe(b),!0),nt(),O.target=O.position=O.nearest(b),De=scrollY;const W=Ti[b];Se.open=!0,e.preload(W.id+"/turn-1"),e.preload(W.id+"/turn-"+(zi-1)),qs.classList.add("inspecting"),ke(),_.inert=!1,c.inert=!1,P.forEach(({b:ue})=>ue.inert=!0),at(".project-type").textContent=W.project+" · "+Bg[W.id].year,at(".project-info h2").textContent=W.name,at(".project-info p").textContent=W.note,at(".project-info").scrollTop=0;const j=zg(kg.find(ue=>ue.id===W.id)),ae=at(".story-link");ae&&(ae.href="./projects/"+W.id+"/");const re=at(".source-link");re.hidden=!j,j&&(re.href=j),x.setAttribute("aria-pressed","true"),pe=0,rt(i()),p.replaceChildren(...W.moves.map((ue,Z)=>new Option(ue,Z))),lt.lastChild.textContent=z?" All work":" Selected work",go.to(Se,{value:1,duration:i()?0:.72,ease:"power3.inOut",overwrite:!0}),lt.focus({preventScroll:!0})}function Be(b=!1){Se.open&&(Se.open=!1,_.inert=!0,c.inert=!1,P.forEach(({b:z})=>z.inert=!1),ke(),pe=0,qs.classList.remove("inspecting"),go.to(Se,{value:0,duration:b||i()?0:.55,ease:"power3.inOut",overwrite:!0}),b||(gt?(E(gt,!0),document.getElementById("project/"+Ti[ce].id)?.focus({preventScroll:!0})):P[ce].b.focus({preventScroll:!0})),gt=0)}lt.onclick=()=>Be(),x.onclick=()=>{const b=x.getAttribute("aria-pressed")==="true";x.setAttribute("aria-pressed",String(!b)),p.selectedIndex=b?0:pe},g.onclick=()=>{const b=g.getAttribute("aria-pressed")==="true";b&&ke(),rt(!b)},v.onpointerdown=()=>{$=!0};function C(){$&&($=!1,_e.release(performance.now()))}addEventListener("pointerup",C),addEventListener("pointercancel",C),addEventListener("blur",C),v.oninput=()=>_e.input(+v.value,performance.now());function T(b){b.button!==0||!b.isPrimary||b.target.closest(".project-info,.turn,button:not(.poster),a")||(oe={x:b.clientX,y:b.clientY,last:b.clientX,pos:O.position,base:_e.position,time:b.timeStamp,velocity:0,id:b.pointerId,moved:!1},_e.velocity=0)}c.addEventListener("pointerdown",T),addEventListener("pointermove",b=>{if(!oe||b.pointerId!==oe.id)return;const z=b.clientX-oe.x;if(!(!oe.moved&&Math.abs(z)<6)){if(!oe.moved&&Math.abs(b.clientY-oe.y)>Math.abs(z)){oe=null;return}if(oe.moved||(Se.open||nt(),c.setPointerCapture(b.pointerId),c.classList.add("dragging")),oe.moved=!0,Se.open){const W=oe.base+z*285/Math.min(innerWidth*.74,620),j=Math.max(.004,(b.timeStamp-oe.time)/1e3),ae=(b.clientX-oe.last)*285/(Math.min(innerWidth*.74,620)*j);oe.time=b.timeStamp,oe.velocity=en(oe.velocity,os(ae,-500,500),1-Math.exp(-j*25)),_e.input(W,performance.now(),oe.velocity),oe.last=b.clientX}else O.target=oe.pos-z/(P[0].b.offsetWidth*.86)}},cu);function H(b){!oe||b.pointerId!==oe.id||(oe.moved&&(Se.open?_e.release(performance.now()):O.settle(Math.round(oe.pos)),Fe=!0,setTimeout(()=>Fe=!1,120)),oe=null,c.classList.remove("dragging"))}addEventListener("pointerup",H),addEventListener("pointercancel",H),addEventListener("blur",()=>{oe&&H({pointerId:oe.id})}),c.addEventListener("lostpointercapture",b=>{b.target===c&&H(b)}),o.addEventListener("wheel",b=>{if(!fe||oe||Se.open||!at("#nav").inert)return;const z=Eb(b,P[0].b.offsetWidth*.8);z&&(b.cancelable&&b.preventDefault(),b.stopPropagation(),yt||(nt(),k=Math.round(O.target)),O.target+=z,clearTimeout(yt),yt=setTimeout(()=>{O.settle(k),yt=null},130))},{passive:!1}),window.addEventListener("keydown",b=>{if(at("#nav").inert){if(Se.open&&b.key==="Escape"){Be();return}if(!(!fe||b.target.matches("input, select")||b.target.closest("#archive, #youtube")||b.altKey||b.ctrlKey||b.metaKey)&&(b.key==="ArrowRight"||b.key==="ArrowLeft")){b.preventDefault();const z=b.key==="ArrowRight"?1:-1;Se.open?_e.input((_e.returning?_e.position:_e.goal)+z*Fg,performance.now()):it(z)}}}),nT(d,b=>Le(Ti.findIndex(z=>z.id===b),!0)),at(".down").onclick=()=>L("process"),document.addEventListener("click",b=>{const z=b.target.closest('a[href^="#"]');if(!z||b.metaKey||b.ctrlKey||b.altKey||b.shiftKey)return;b.preventDefault(),n(),Be(!0);const W=z.hash.slice(1);location.hash!==z.hash&&history.pushState(null,"",z.hash),L(W);const j=document.getElementById(W);j&&(j.tabIndex=-1,j.focus({preventScroll:!0}))});function he(){if(!location.hash)return;Be(!0);const b=location.hash.slice(1);if(b.startsWith("work/")){const z=Ti.findIndex(W=>W.id===b.slice(5));if(z<0)return L("archive",!0);E(qe(z),!0),Le(z);return}L(b,!0)}location.hash&&document.readyState!=="complete"&&performance.getEntriesByType("navigation")[0]?.type==="reload"&&(Xe.clearScrollMemory("manual"),addEventListener("pageshow",()=>requestAnimationFrame(()=>{Xe.clearScrollMemory("auto")}),{once:!0})),addEventListener("hashchange",he),Xe.refresh(),requestAnimationFrame(()=>{S?.resize(),he()});const se=iT(at(".wake"),"Fennec",b=>t("/motion/fennec/footer-"+b+".webp"));let me=!1;const xe=b=>{const z=window.scrollY<20&&Math.abs(b.clientX/innerWidth-.5)<.22&&Math.abs(b.clientY/innerHeight-.54)<.23&&b.target.closest("button,a,aside")==null;if(b.type==="click"&&z&&at("#nav").inert){s();return}if(b.pointerType==="touch"||innerWidth<800||i())return;const W=Se.open&&b.clientX<innerWidth*.55&&b.target.closest(".rail"),j=!Se.open&&b.target.closest(".rail")&&!b.target.closest(".poster.active"),ae=W?"Rotate":j?"Drag":z?"Play":"";me!==ae&&(M.textContent=ae,di(M,ae?1:0),me=ae),ae&&(M.style.transform="translate3d("+(b.clientX+16)+"px,"+(b.clientY+17)+"px,0)")};addEventListener("pointermove",xe,cu),addEventListener("click",xe),addEventListener("scroll",()=>{me=!1,di(M,0)},cu);let X="";function ie(b,z,W,j,ae,re){const ue=innerWidth,Z=re>ue,te=P[0].b.offsetHeight;P.forEach(({b:le,img:ne},ge)=>{const He=O.nearest(ge)-O.position,Ue=Math.abs(He);le.style.visibility=Ue>=U/2-.02?"hidden":"";const ct=ge===b,_t=os(Ue),wt=-86*Ue,st=He*j*(ae-.063*Math.min(2,Ue)),dt=-Math.sign(He)*_t*(Z?33:27),Vt=(Z?11:17)*Ue*Ue,vt=`translate3d(${st}px,${Vt}px,${wt}px) rotateY(${dt}deg) rotateZ(${He*2.2}deg)`;le.style.transform=ct&&z?`translate3d(${st*(1-z)}px,${-re*.04*z}px,0) scale(${1+z*(Math.max(ue/j,re/te)*1.1-1)})`:vt,le.style.zIndex=String(50-Math.round(Ue*8)),le.style.filter="brightness("+(1-.44*_t)+") blur("+_t*.48+"px)",di(le,(ct?1-dn(.08,.88,z):1-dn(0,.33,z))*(1-dn(U/2-.6,U/2,Ue))),di(ne,ct&&W>=.999?0:1)})}let de="";function be({dt:b,elapsed:z,px:W,py:j,minimal:ae,now:re,pose:ue}){const Z=innerWidth,te=ou.clientHeight,le=te>Z,ne=scrollY,ge=(ne-I.start)/te,He=(ne-I.end)/te,Ue=(ne-u.offsetTop)/te,ct=os((ne-N.start)/(N.end-N.start))*3,_t=dn(0,N.start,ne),wt=dn(-.92,-.04,ge),st=Ue>-.96,dt=ge>-1.01&&ge<-.14,Vt=He>.16&&He<1.01;fe=ge>=-.14&&He<=.16;const vt=He>.16&&!st,Qt=st?"end":vt?"archive":fe?"poster":"studio";if(Se.open&&Math.abs(ne-De)>12&&Be(!0),X!==Qt&&(X==="end"&&se.reset(),X=Qt,qs.classList.toggle("presenting",fe),qs.classList.toggle("ending",st),(vt||st)&&(e.hide(),r&&r.renderer.clear()),fe||(yt&&(clearTimeout(yt),yt=null),O.target=Math.round(O.target),r&&(r.renderer.domElement.style.opacity=""))),lu(Ie,fe&&!Se.open),Se.open||lu(c,fe),lu(y,ne<te*.63),ge>-1.65&&!Ee&&Qe(),ge>=-1&&ge<.1&&ce===-1&&Lt(0),qs.classList.toggle("dark-ink",Ue>-.038),dt||Vt){O.follow(dt?0:U);const ut=O.advance(0,!0),ht=ut+"-"+Z+"-"+te;ht!==de&&(de=ht,Lt(ut),ie(ut,0,0,P[0].b.offsetWidth,le?.84:.94,te),o.style.setProperty("--tone",Ti[ut].color),di(Ne,1),di(Ie,1),di(_,0))}else de="";if(st&&se.update(b,ae),vt||st)return!1;const gn=Qt==="studio";if(r&&(r.floor.trees.visible=r.floor.terrain.visible=gn,r.camera.view?.enabled&&r.camera.clearViewOffset(),gn||(r.haze.intensity.value=r.motes.power.value=0)),gn){const ut=1-dn(.015,.72,_t);if(di(R,ut),R.style.translate="0 "+-_t*34+"vh",di(y,1-dn(0,.28,_t)),(_t>0||q<0)&&G(ct,ae),ou.style.filter=wt&&!ae?"blur("+wt*13+"px)":"",r){const Ft=_t,Kn=le?Math.max(14.2,11.25*te/Z):Math.max(10.28,17.9*te/Z);if(_t>0){const Ut=r.camera,Dt=Math.sin(ct*1.7)*.32,_n=1.55,$n=en(Ut.position.z,Kn+Dt,Ft),Di=en(.5,le?.5:.704,Ft),On=en(.5,le?.644:.515,Ft);sT(Ut,Z,te,Di,On,$n,en(.184,.235+.052*Math.sin(ct*1.83),Ft),en(en(1.76,1.52,dn(.98,.62,Z/te)),_n,Ft))}_t>.48&&r.light(z,1,.86,.02*W,9852415)}const ht=xb(ct,ae);!ae&&ct>2.3&&ct<2.86&&e.preload("process/walk");const Nt=ct>=2.86&&!ae?"process/walk":"process/angle-"+ht;return e.opening(_t>.47?Nt:ue,Z,te,W,j,_t),!0}if(ou.style.filter="",fe){const ut=Se.open,ht=Se.value;ut||O.follow(kt(ne));const Nt=O.advance(b,ae||oe?.moved||yt);Lt(Nt),$e.lerp(Q,ae?1:1-Math.exp(-b*7)),o.style.setProperty("--tone","#"+$e.getHexString());const Ft=Ti[Nt],Kn=P[0].b.offsetWidth,Ut=P[0].b.offsetHeight,Dt=le?.545:.54,_n=le?.84:.94,$n=O.position-Math.round(O.position);Math.abs($n)>.17&&Mt(rT(Nt+Math.sign($n),U));let Di=1-dn(.008,.048,Math.abs($n));const On=ge<0?-ge:He>0?-He:0;Di=en(Di*(1-dn(.025,.14,Math.abs(On))),1,dn(0,.18,ht));const w=-$n*Kn*(_n-.063*Math.abs($n));di(Ne,1-ht),di(Ie,1-ht),di(_,dn(.35,.97,ht));const B=ut?g.getAttribute("aria-pressed")==="false":!ae,J=!ut||x.getAttribute("aria-pressed")==="true";ut&&(_e.update(re,b,$||!!oe,B,ae),$||(v.value=_e.degrees));const V=_e.shot(B,J,ut?pe:0),K=Ft.id,ye=K+"/"+V,Re=e.select(ye),Me=Re?.startsWith(K+"/")?Re.slice(K.length+1):V;let[Te,Oe,ze,Ze]=Ft.framing?.[Me]??Ft.frame;if(Me.includes("turn-")&&ut){const Ji=Number(Me.slice(Me.lastIndexOf("-")+1)),rn=vb(Ft,Ji);Te=rn[0],Oe=rn[1]}const Ae=Ft.poster,Ye=Ae?Kn*Ae.scale:Math.min(Kn*.87/ze,Ut*.53/Ze),zt=le?Math.min(Z*.76/ze,te*.263/Ze):Math.min(Z*.438/ze,te*.58/Ze),Ct=en(Z*.5+w,le?Z*.5:Z*.29,ht),bt=(Ae?o.clientHeight:te)*Dt+Ut/2,un=Ae?bt-(Ae.base-Oe)*Ye:te*Dt+Ut*.094,Ce=en(un,te*(le?.279:.51),ht)+On*te,vn=Ae&&ht<1?bt+On*te+ht*te:null,xt=e.place(ye,Ct,Ce,en(Ye,zt,ht),Te,Oe,Di,vn);ie(Nt,ht,xt,Kn,_n,te)}return!1}return{update:be,scrollTick:b=>S?.raf(b)}}const is=r=>r.startsWith("process/")?"frosthorn":r.split("/")[0],Gg=/((?:clay-)?turn-|angle-)(\d+)$/,uu=r=>Gg.test(r)||r.endsWith("/nap");function oT(r,e,t=()=>!1){const n=r.querySelector("img"),i=L=>e("/motion/"+L+".webp"),s=new Image;s.className="cast-shadow",s.alt="",r.prepend(s);const a=document.createElement("canvas"),o=a.getContext("2d"),l=document.createElement("div");l.className="plates",n.replaceWith(l),l.append(n);let c=n,u=null,d=0,h="frosthorn/turn-0";const f=L=>h===L?performance.now()-d:0,_=new Map,v=new Map;function p(L){const N=uu(L),I=N?_:v,U=I.get(L);if(U&&(I.delete(L),!U.retryAt||performance.now()<U.retryAt))return I.set(L,U),U;if(N&&_.size>=6){let Y=0;for(const F of _.values())if(!F.ready&&!F.retryAt&&++Y>=6)return{ready:!1}}const O=Hg(i(L));if(I.set(L,O),I.size>(N?12:3)){const Y=N?[...I.keys()].find(q=>I.get(q).ready||I.get(q).retryAt):I.keys().next().value,F=I.get(Y);!F.image.complete&&F.image!==c&&F.image.removeAttribute("src"),I.delete(Y)}return O}function g(){u&&(u.remove(),u.style.opacity=c.style.opacity="",u=null,l.classList.remove("mixing"))}function x(){if(!u)return;const L=(performance.now()-d)/115;if(L>=1||t())return g();c.style.opacity=L,u.style.opacity=1-L}function R(L,N){if(h===L||!N.ready)return!1;const I=uu(L),U=I&&o?a:N.image;if(U!==c&&g(),U===a){const O=N.image.naturalWidth;a.width!==O&&(a.width=a.height=O),o.globalCompositeOperation="copy",o.drawImage(N.image,0,0)}return U!==c&&(!t()&&is(h)===is(L)&&L!=="process/build"&&h!=="process/build"&&(!I||L==="process/angle-0"&&!uu(h))?(u=c,l.classList.add("mixing"),U.style.opacity="0",l.append(U)):c.replaceWith(U),c=U),h=L,d=performance.now(),!0}let M="",A=0;function y(L,N,I){let U=M===L?N-A:0;if(M=L,A=N,I&&Math.abs(U)>zi/2&&(U-=Math.sign(U)*zi),!U||t()||Math.abs(U)>12)return;let O=4;for(const q of _.values())!q.ready&&!q.retryAt&&O--;if(O<=0)return;const Y=Math.sign(U),F=Y*Math.min(4,Math.abs(U));for(const q of new Set([Y,F,F*2,F*3])){const G=I?(N+q+zi)%zi:N+q;if(!_.has(L+G)&&(I||G>=0&&G<=240)&&(p(L+G),--O<=0))break}}function m(L,N){const I=L.lastIndexOf("-")+1,U=L.slice(0,I),O=Number(L.slice(I)),Y=U.endsWith("turn-");if(!R(L,N)){const F=ce=>{const oe=O-ce;return Y&&Math.abs(oe)>zi/2?oe-Math.sign(oe)*zi:oe},q=h.startsWith(U)?F(Number(h.slice(I))):1/0;let G=Math.abs(q),P;for(const[ce,oe]of _){if(!ce.startsWith(U)||!oe.ready)continue;const Fe=F(Number(ce.slice(I)));if(Number.isFinite(q)&&Fe*q<0)continue;const $=Math.abs(Fe);$<G&&(G=$,P=ce)}P&&(h.startsWith(U)||G<=3)&&R(P,_.get(P))}y(U,O,Y)}function S(L){if(x(),L===h)return h;const N=p(L);if(Gg.test(L)?m(L,N):(M="",R(L,N)),is(h)!==is(L)){const I=is(L)+"/turn-0";R(I,p(I))}return h}function D(L,N,I,U,O=.445,Y=.497,F=1,q=null){const G=devicePixelRatio||1,P=Fe=>Math.round(Fe*G)/G,ce=P(I-Y*U);r.style.width=P(U)+"px",r.style.transform="translate3d("+P(N-O*U)+"px,"+ce+"px,0)",r.style.clipPath=q==null?"":"inset(0 0 "+Math.max(0,ce+P(U)-P(q))+"px 0)",r.hidden&&(r.hidden=!1);const oe=is(h)===is(L)?F:0;return r.style.opacity=oe,oe}function E(L,N,I,U,O,Y=0){s.hasAttribute("src")||(s.src=i("frosthorn/shadow")),s.style.opacity=Math.max(0,1-2.25*Y);const F=I>N,q=.5+Y*(F?0:.204),G=F?.513:.55,P=G+Y*((F?.644:.515)-G),ce=Math.min(N*1.11,I*.99),oe=F?Math.min(N*1.09,I*.82):Math.min(N*.72,I*.95);S(L),D(L,N*q-U*5,I*P-O*4,ce+(oe-ce)*Y)}return{place:D,opening:E,select:S,activeFor:f,preload:p,hide(){g(),r.hidden=!0}}}const hi=r=>document.querySelector(r),dc=document.body,gl=hi("#stage"),xp=hi("#film"),Sp=hi(".title-plane"),Mp=hi(".name"),gf=matchMedia("(prefers-reduced-motion: reduce)"),Vg=hi("#motion");let cs=null;try{cs=JSON.parse(localStorage.getItem("heroivan.reduced"))}catch{}const $i=()=>cs??gf.matches;function _f(){Vg.setAttribute("aria-pressed",String($i())),dc.classList.toggle("reduce",$i()),dispatchEvent(new Event("motionchange"))}_f();gf.addEventListener("change",_f);Vg.onclick=()=>{cs=!$i(),cs===gf.matches&&(cs=null);try{cs==null?localStorage.removeItem("heroivan.reduced"):localStorage.setItem("heroivan.reduced",JSON.stringify(cs))}catch{}_f()};Jg(hi("#youtube"),$i);const ua=oT(hi(".subject-art"),mf,$i),ea=hi("#menu"),ya=hi("#nav");function vf(r){ya.inert=!r,dc.classList.toggle("menu-open",r),ea.setAttribute("aria-expanded",String(r)),ea.querySelector("span").textContent=r?"Close":"Menu",ea.setAttribute("aria-label",r?"Close menu":"Menu"),hi("main").inert=r,r?(Yr(),ya.querySelector("a").focus({preventScroll:!0})):ea.focus({preventScroll:!0})}ea.onclick=()=>vf(ya.inert);ea.setAttribute("aria-label","Menu");document.addEventListener("click",r=>{!ya.inert&&r.target.closest("a")&&vf(!1)});let $t=null,ic=!1,cr=!1,ha=!1,hu=0,xf=performance.now(),bh=xf;const Ul=new Mb;let Wg=-5e3;const rr={x:0,y:0,px:0,py:0};function Sf(){$t?.resize();const r=innerWidth,e=Mp.offsetWidth;e&&Mp.style.setProperty("--stretch",Math.min(r*.925,innerHeight*2.07)/e)}addEventListener("resize",Sf);document.fonts.ready.then(Sf);Sf();const rc=document.createElement("canvas");rc.width=rc.height=192;const Xg=rc.getContext("2d"),Zs=Xg.createImageData(192,192);for(let r=0;r<Zs.data.length;r+=4)Zs.data[r]=Zs.data[r+1]=Zs.data[r+2]=Math.random()*255,Zs.data[r+3]=255;Xg.putImageData(Zs,0,0);hi(".grain").style.backgroundImage="url("+rc.toDataURL()+")";let so=$i()||!!location.hash||scrollY>0;function Yr(){so=!0,ic&&qg()}function qg(){cr||(cr=!0,dc.classList.remove("opening"),$t&&($t.floor.uniforms.uShadow.value=1,$t.key.position.x=-4.8),!so&&!$i()&&go.from(".open-ui > *",{clipPath:"inset(0 0 100% 0)",duration:.6,stagger:.055,ease:"power3.out",clearProps:"clipPath"}))}hi(".skip-intro").onclick=Yr;addEventListener("wheel",Yr,{passive:!0});addEventListener("touchstart",Yr,{passive:!0});addEventListener("keydown",r=>{cr||Yr(),r.key==="Escape"&&!ya.inert&&(r.stopImmediatePropagation(),vf(!1))});addEventListener("pointermove",r=>{r.pointerType==="mouse"&&(Wg=performance.now()),rr.x=2*r.clientX/innerWidth-1,rr.y=2*r.clientY/innerHeight-1;const e=r.target.closest(".magnet");if(e&&!$i()){const t=e.getBoundingClientRect();e.style.setProperty("--mx",(r.clientX-t.x-t.width*.5)*.15+"px"),e.style.setProperty("--my",(r.clientY-t.y-t.height*.5)*.22+"px")}},{passive:!0});document.addEventListener("pointerout",r=>{const e=r.target.closest(".magnet");!e||e.contains(r.relatedTarget)||(e.style.removeProperty("--mx"),e.style.removeProperty("--my"))});const Mf=hi(".play");let Yg;function Kg(){clearTimeout(Yg),ha=!1,Mf.classList.remove("active")}function $g(){!cr||ha||(Ul.reset(),Mf.classList.add("active"),ha=!0,Yg=setTimeout(Kg,24e3))}Mf.onclick=$g;let Th;function Zg(r){requestAnimationFrame(Zg);const e=Math.max(0,Math.min((r-bh)/1e3,.06));if(bh=r,!ic)return;Th?.scrollTick(r),ha&&(scrollY>innerHeight*.48||ua.activeFor("frosthorn/5")>=5980)&&Kg();const t=$i();t||(hu+=e),t&&!cr&&ic&&Yr();const n=1-Math.exp(-e*5.8);rr.px=en(rr.px,t?0:rr.x,n),rr.py=en(rr.py,t?0:rr.y,n);const{px:i,py:s}=rr,a=cr?4:Math.max(0,r-xf)*.001;!cr&&a>=2.7&&qg();const o=dn(.4,2.65,a),l=dn(1.26,2.5,a),c=gl.clientWidth/gl.clientHeight,u=dn(.98,.62,c),d=i*.014;if(Sp.style.transform=`translate3d(${-i*10}px,${-s*5+(1-l)*56}px,0) scale(${1.1-.1*l})`,Sp.style.clipPath=l<1?`inset(${(1-l)*64}% 0 0)`:"none",gl.style.setProperty("--lit",o),$t){const{camera:_}=$t,v=en(1.76,1.52,u),p=Math.max(11.35,9.7/c),g=v+p*en(.184,.125,u),x=dn(0,2.74,a);_.position.set(i*.25,en(1.8,g,1-(1-x)**2)+s*.17,en(4.9,p,1-(1-x)**2)),_.lookAt(0,en(.81,v,x),0),$t.light(hu,.55+.45*o,.07+.93*o,d),$t.haze.spot.value=$t.floor.uniforms.uBeam.value=1-dn(.63,1.83,a),cr||($t.floor.trees.visible=a>1.25,$t.key.position.x=-2.6-2.2*o,$t.floor.uniforms.uLight.value=.05+.95*o,$t.floor.uniforms.uShadow.value=o)}if(!cr){ua.opening("process/build",innerWidth,gl.clientHeight,i,s),$t?.render();return}const h=!t&&!ha&&(scrollY<20||Ul.active&&scrollY<innerHeight*.5)&&ya.inert;h||Ul.reset();const f=ha?"frosthorn/5":t?"frosthorn/turn-0":h?Ul.update(r,i,r-Wg<500,ua.activeFor):"frosthorn/0";Th.update({dt:e,elapsed:hu,px:i,py:s,minimal:t,now:r,pose:f})&&$t?.render()}function lT(){const r=so?null:ua.preload("process/build");r&&(r.image.fetchPriority="high");const e=performance.now()+1100;try{if(!xp.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}))throw Error("WebGL 2 unavailable");$t=Db(xp),$t.renderer.compile($t.scene,$t.camera)}catch(n){console.warn("Using a static backdrop.",n.message),$t=null,dc.classList.add("fallback")}Th=aT({room:$t,art:ua,media:mf,skip:Yr,reduce:$i,greet:$g});function t(n){if(!so&&!r.ready&&n<e){requestAnimationFrame(t);return}ic=!0,so||!r.ready||n>=e?Yr():ua.preload("frosthorn/0"),bh=xf=n,Zg(n)}requestAnimationFrame(t)}lT();
