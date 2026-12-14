import{G as se,M as le,C as J,a as _e,b as et,c as L,B as ht,F as $t,V as fe,d as St,T as Pt,e as Ct,S as It,I as Rs,f as Xs,g as kt,h as tn,O as An,i as ie,j as Ee,A as He,P as ao,k as xe,D as Ls,l as Pe,m as Qt,n as Ve,o as be,p as io,q as Do,r as ve,L as uo,s as Lt,t as Bt,u as Qs,v as cn,w as yo,R as mo,x as Ks,y as Po,z as on,E as nn,Q as $s,H as js,J as Bs,N as Js,W as e0,K as t0,U as o0,X as Fs,Y as n0,Z as s0,_ as a0,$ as On,a0 as i0,a1 as r0}from"./three-CjG2e7Et.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function o(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(n){if(n.ep)return;n.ep=!0;const a=o(n);fetch(n.href,a)}})();const _n=[76,79,83,86,83,79,74,78,81,83,78,74,72,76,79,83,81,76,71,74,78,81,78,74],c0={0:52,3:59,6:50,9:57,12:48,15:55,18:47,21:54},l0=430;let Tt=null,to=null,Vt=null,Xo=null,Qo=null,So=0,Co=!1,Ot=null;function dt(e){return 440*2**((e-69)/12)}function f0(){return typeof window>"u"?null:window.AudioContext||window.webkitAudioContext||null}function ks(){return!(!Co||Ot&&Ot.getAttribute("aria-pressed")==="false")}function Es(){if(Tt)return Tt;const e=f0();if(!e)return null;const t=new e,o=t.createGain();o.gain.value=1;const s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=4200,s.Q.value=.7,s.connect(o);try{const n=t.createDelay(1);n.delayTime.value=.28;const a=t.createDelay(1);a.delayTime.value=.43;const c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=2350;const r=t.createGain();r.gain.value=.26;const i=t.createGain();i.gain.value=.22;const m=t.createGain();m.gain.value=.12,s.connect(n),n.connect(c),c.connect(r),r.connect(n),c.connect(i),i.connect(o),s.connect(a),a.connect(m),m.connect(o)}catch{}return o.connect(t.destination),Tt=t,to=o,Vt=s,Tt}function Vn(e){if(Xo)return Xo;const t=Math.max(1,Math.floor(e.sampleRate*.35)),o=e.createBuffer(1,t,e.sampleRate),s=o.getChannelData(0);for(let n=0;n<t;n++)s[n]=Math.random()*2-1;return Xo=o,Xo}function ko(e){for(const t of e)try{t.disconnect()}catch{}}function Mt(e,t,o,s,n,{isBass:a=!1,attack:c=.008,overtoneScale:r=1}={}){if(!Vt||s<=0)return;const i=[],m=e.createOscillator(),u=e.createGain();if(m.type="sine",m.frequency.setValueAtTime(t,o),u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(s,o+c),u.gain.exponentialRampToValueAtTime(1e-4,o+n),m.connect(u).connect(Vt),m.start(o),m.stop(o+n+.04),i.push(m,u),!a&&r>0){const h=e.createOscillator(),d=e.createGain();h.type="sine",h.frequency.setValueAtTime(t*2,o),d.gain.setValueAtTime(1e-4,o),d.gain.linearRampToValueAtTime(s*.24*r,o+.006),d.gain.exponentialRampToValueAtTime(1e-4,o+n*.52),h.connect(d).connect(Vt),h.start(o),h.stop(o+n*.56+.03),i.push(h,d);const w=e.createOscillator(),M=e.createGain();w.type="sine",w.frequency.setValueAtTime(t*2.996,o),M.gain.setValueAtTime(1e-4,o),M.gain.linearRampToValueAtTime(s*.095*r,o+.004),M.gain.exponentialRampToValueAtTime(1e-4,o+Math.min(.32,n*.22)),w.connect(M).connect(Vt),w.start(o),w.stop(o+Math.min(.36,n*.25)+.03),i.push(w,M)}else if(a){const h=e.createOscillator(),d=e.createGain();h.type="triangle",h.frequency.setValueAtTime(t,o),d.gain.setValueAtTime(1e-4,o),d.gain.linearRampToValueAtTime(s*.16,o+.035),d.gain.exponentialRampToValueAtTime(1e-4,o+n*.72),h.connect(d).connect(Vt),h.start(o),h.stop(o+n*.76+.03),i.push(h,d)}m.onended=()=>ko(i)}function qn(){if(!(!ks()||!Tt))try{const e=Tt.currentTime,t=So%3===0,o=So%6===0,s=_n[So],n=o?.056:t?.046:.034;Mt(Tt,dt(s),e,n,1.72,{attack:.007,overtoneScale:t?1.05:.85});const a=c0[So];typeof a=="number"&&Mt(Tt,dt(a),e+.006,o?.038:.028,2.05,{isBass:!0,attack:.026}),So=(So+1)%_n.length}catch{}}function d0(e){Ot=e||null;let t=!1,o=!1;function s(n){Co=!!n,Ot&&(Ot.setAttribute("aria-pressed",String(Co)),Ot.title=Co?"暂停音乐":"播放音乐",Ot.setAttribute("aria-label",Ot.title));try{if(Co){const a=Es();if(!a)return;to&&(to.gain.cancelScheduledValues(a.currentTime),to.gain.setTargetAtTime(1,a.currentTime,.035)),a.resume?.()?.catch?.(()=>{}),clearInterval(Qo),qn(),Qo=setInterval(qn,l0)}else clearInterval(Qo),Qo=null,Tt&&(to&&(to.gain.cancelScheduledValues(Tt.currentTime),to.gain.setTargetAtTime(0,Tt.currentTime,.025)),Tt.suspend?.()?.catch?.(()=>{}))}catch{}}return Ot&&(Ot.onclick=()=>{t=!0;const n=!Co;o=!n,s(n)}),()=>{!t&&!o&&(t=!0,s(!0))}}function so(e){if(ks())try{const t=Es();if(!t||!Vt)return;t.state==="suspended"&&t.resume?.()?.catch?.(()=>{});const o=t.currentTime;switch(e){case"ignite":{[67,71,74,78,79,83,86].forEach((n,a)=>{Mt(t,dt(n),o+a*.062,.032+a*.003,1.35,{attack:.008,overtoneScale:1.15})});break}case"openBox":{Mt(t,dt(74),o,.036,.95,{overtoneScale:1}),Mt(t,dt(81),o+.055,.044,1.1,{overtoneScale:1.2}),Mt(t,dt(86),o+.11,.038,1.25,{overtoneScale:1.3});const s=t.createBufferSource();s.buffer=Vn(t);const n=t.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(3200,o),n.Q.value=1.6;const a=t.createGain();a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(.022,o+.025),a.gain.exponentialRampToValueAtTime(1e-4,o+.14),s.connect(n).connect(a).connect(Vt),s.start(o),s.stop(o+.16),s.onended=()=>ko([s,n,a]);break}case"placeToy":{const s=t.createOscillator(),n=t.createGain();s.type="sine",s.frequency.setValueAtTime(dt(76),o),s.frequency.exponentialRampToValueAtTime(dt(83),o+.065),n.gain.setValueAtTime(1e-4,o),n.gain.linearRampToValueAtTime(.05,o+.008),n.gain.exponentialRampToValueAtTime(1e-4,o+.28),s.connect(n).connect(Vt),s.start(o),s.stop(o+.3),s.onended=()=>ko([s,n]),Mt(t,dt(86),o+.055,.034,.65,{overtoneScale:.9});break}case"fortune":{[81,83,86,88,93].forEach((n,a)=>{Mt(t,dt(n),o+a*.044,.028,.85,{attack:.005,overtoneScale:1.25})});break}case"wishSend":{[74,78,81,83,86,90,93].forEach((n,a)=>{Mt(t,dt(n),o+a*.052,.026+a*.002,1.15,{attack:.007,overtoneScale:1.1})});break}case"wishArrive":{[67,74,78,81,83].forEach((n,a)=>{Mt(t,dt(n),o+a*.024,a===0?.036:.032,1.9,{attack:.014,overtoneScale:1.2})});break}case"keepsake":{Mt(t,dt(83),o,.034,.95,{overtoneScale:1}),Mt(t,dt(88),o+.085,.04,1.15,{overtoneScale:1.1});break}case"firework":{const s=t.createOscillator(),n=t.createBiquadFilter(),a=t.createGain();s.type="sine",s.frequency.setValueAtTime(118,o),s.frequency.exponentialRampToValueAtTime(42,o+.22),n.type="lowpass",n.frequency.value=210,a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(.058,o+.012),a.gain.exponentialRampToValueAtTime(1e-4,o+.26),s.connect(n).connect(a).connect(to||t.destination),s.start(o),s.stop(o+.28),s.onended=()=>ko([s,n,a]);const c=t.createBufferSource();c.buffer=Vn(t);const r=t.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1600,o),r.Q.value=.9;const i=t.createGain();i.gain.setValueAtTime(1e-4,o),i.gain.linearRampToValueAtTime(.024,o+.02),i.gain.exponentialRampToValueAtTime(1e-4,o+.24),c.connect(r).connect(i).connect(Vt),c.start(o),c.stop(o+.26),c.onended=()=>ko([c,r,i]),[91,95,98,93,100].forEach((u,h)=>{Mt(t,dt(u),o+.04+h*.058+h%2*.015,.021,.48,{attack:.004,overtoneScale:.8})});break}default:break}}catch{}}const Xt=[{id:"town",badge:"冬夜拾光 · 一",title:"雪夜小镇",caption:"钟楼指针停在平安夜前夕，整条石板街都亮着温柔的窗灯。",palette:["#182d49","#ffd485","#e8eef8"]},{id:"aurora",badge:"冬夜拾光 · 二",title:"极光森林",caption:"翡翠极光像丝带垂落松林之上，连风吹过雪枝都放轻了脚步。",palette:["#0d3b3e","#58f2b8","#f6e7b8"]},{id:"cabin",badge:"冬夜拾光 · 三",title:"雪中木屋",caption:"屋檐挂满晶莹冰柱，门前留着一串踩进新雪里的归家脚印。",palette:["#24344e","#ffab5c","#f2f6fc"]},{id:"hearth",badge:"冬夜拾光 · 四",title:"暖炉微光",caption:"松木柴火噼啪作响，手心里捧着一整杯刚熬好的肉桂热红酒。",palette:["#3d1e1c","#ff9d47","#ffe8be"]},{id:"starry",badge:"冬夜拾光 · 五",title:"冬夜星空",caption:"抬头看那片深蓝银河，每一颗亮起的星都替你记着今年的好事。",palette:["#0b1630","#ffe38e","#93c8ff"]}],Ne=Math.PI*2,Un=4.27,bn=.42,Sn=3.22,ln=[{id:"town",tierIdx:2,theta:-.5},{id:"aurora",tierIdx:3,theta:.48},{id:"cabin",tierIdx:4,theta:-.06},{id:"hearth",tierIdx:2,theta:2.52},{id:"starry",tierIdx:3,theta:-1.42}];function p0(e,t){let o=(e-t)%Ne;return o>Math.PI&&(o-=Ne),o<-Math.PI&&(o+=Ne),Math.abs(o)}function Hn(e,t){for(let o=0;o<ln.length;o++){const s=ln[o];if(s.tierIdx===e&&p0(t,s.theta)<.28)return!0}return!1}function u0(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}const Ft=[{yBase:.44,yTop:1.24,rOuter:1.26,rInner:.14,lobes:11,twist:.12,droop:.15,snowLift:.044},{yBase:.88,yTop:1.64,rOuter:1.12,rInner:.13,lobes:10,twist:.44,droop:.14,snowLift:.041},{yBase:1.3,yTop:2.02,rOuter:.98,rInner:.12,lobes:10,twist:.78,droop:.13,snowLift:.039},{yBase:1.7,yTop:2.38,rOuter:.83,rInner:.1,lobes:9,twist:1.15,droop:.115,snowLift:.036},{yBase:2.08,yTop:2.72,rOuter:.69,rInner:.09,lobes:8,twist:1.54,droop:.1,snowLift:.033},{yBase:2.44,yTop:3.04,rOuter:.54,rInner:.08,lobes:8,twist:1.96,droop:.085,snowLift:.03},{yBase:2.78,yTop:3.34,rOuter:.39,rInner:.06,lobes:7,twist:2.42,droop:.07,snowLift:.026},{yBase:3.1,yTop:3.74,rOuter:.24,rInner:.015,lobes:6,twist:2.91,droop:.05,snowLift:.022}];function Ds(e,t){const o=t-e.twist,s=Math.cos(o*e.lobes),n=Math.cos(o*e.lobes*2+.35)*.16,a=Math.sin(o*3+e.twist*2.1)*.045;return(s>=0?Math.pow(s,.86):-Math.pow(-s,1.14))+n+a}function Ut(e,t,o){const s=Ds(e,t),n=Math.pow(o,.86),a=1+.145*s*Math.pow(o,1.25),c=ie.lerp(e.rInner,e.rOuter,n)*a,r=ie.lerp(e.yTop,e.yBase,Math.pow(o,.92)),i=e.yTop-e.yBase,m=Math.sin(o*Math.PI)*.058*i*(.38+.62*Math.max(0,s)),u=-e.droop*Math.pow(o,2.15)*(.52+.48*s),h=r+m+u;return{x:Math.sin(t)*c,y:h,z:Math.cos(t)*c,r:c,w:s}}function Nn(e,t){let o=.12;for(let s=0;s<Ft.length;s++){const n=Ft[s],a=n.yBase-n.droop*.9;if(e>n.yTop+.02||e<a)continue;const c=ie.clamp((n.yTop-e)/Math.max(.01,n.yTop-a),0,1),r=Ut(n,t,c);r.r>o&&(o=r.r)}return o}function Bn(e,t,o){e.computeVertexNormals();const s=e.getAttribute("normal"),n=o+1;for(let a=0;a<t;a++){const c=a*n,r=a*n+o,i=s.getX(c)+s.getX(r),m=s.getY(c)+s.getY(r),u=s.getZ(c)+s.getZ(r),h=Math.hypot(i,m,u)||1;s.setXYZ(c,i/h,m/h,u/h),s.setXYZ(r,i/h,m/h,u/h)}s.needsUpdate=!0}function h0(){const t=document.createElement("canvas");t.width=128,t.height=128;const o=t.getContext("2d"),s=128*.5,n=o.createRadialGradient(s,s,0,s,s,s);n.addColorStop(0,"rgba(255, 252, 236, 1.0)"),n.addColorStop(.18,"rgba(255, 230, 165, 0.88)"),n.addColorStop(.45,"rgba(255, 184, 78, 0.36)"),n.addColorStop(.75,"rgba(255, 142, 36, 0.09)"),n.addColorStop(1,"rgba(255, 120, 20, 0.0)"),o.fillStyle=n,o.fillRect(0,0,128,128);const a=new Ct(t);return a.colorSpace=It,a.needsUpdate=!0,a}function w0(){const t=document.createElement("canvas");t.width=256,t.height=256;const o=t.getContext("2d"),s=256*.5,n=256*.5,a=o.createRadialGradient(s,n,256*.08,s,n,256*.5);a.addColorStop(0,"#5a1019"),a.addColorStop(.42,"#7d1622"),a.addColorStop(.84,"#921c29"),a.addColorStop(1,"#6a121c"),o.fillStyle=a,o.fillRect(0,0,256,256),o.strokeStyle="rgba(255, 224, 178, 0.08)",o.lineWidth=1.4;for(let m=0;m<48;m++){const u=m/48*Ne;o.beginPath(),o.moveTo(s+Math.cos(u)*256*.12,n+Math.sin(u)*256*.12),o.lineTo(s+Math.cos(u)*256*.49,n+Math.sin(u)*256*.49),o.stroke()}const c=(m,u,h)=>{o.strokeStyle=h,o.lineWidth=u,o.beginPath(),o.arc(s,n,m,0,Ne),o.stroke()};c(256*.37,3.2,"rgba(232, 193, 112, 0.72)"),c(256*.435,2.2,"rgba(244, 212, 138, 0.55)"),o.fillStyle="rgba(248, 222, 156, 0.78)";const r=24;for(let m=0;m<r;m++){const u=m/r*Ne,h=256*.402,d=s+Math.cos(u)*h,w=n+Math.sin(u)*h;o.save(),o.translate(d,w),o.rotate(u),o.beginPath(),o.moveTo(0,-3.2),o.lineTo(2.4,0),o.lineTo(0,3.2),o.lineTo(-2.4,0),o.closePath(),o.fill(),o.restore()}const i=new Ct(t);return i.colorSpace=It,i.needsUpdate=!0,i}function m0(e){const t=new se;t.name="tree-skirt";const o=48,s=[.18,.28,.44,.62,.78,.9,.945,.93],n=[.068,.082,.072,.056,.036,.018,.004,0],a=[],c=[],r=[],i=o+1;for(let y=0;y<s.length;y++){const S=s[y],B=n[y],b=Math.max(0,(y-1)/(s.length-2));for(let g=0;g<=o;g++){const C=g===o?0:g/o*Ne,p=Math.sin(C*12)*.022*b+Math.cos(C*6+.5)*.012*b,k=S+p,W=y===s.length-1?0:Math.max(0,Math.sin(C*12)*.009*b),P=Math.sin(C)*k,D=Math.cos(C)*k;a.push(P,B+W,D);const T=k/.97*.49;c.push(.5+Math.sin(C)*T,.5+Math.cos(C)*T)}}for(let y=0;y<s.length-1;y++)for(let S=0;S<o;S++){const B=y*i+S,b=(y+1)*i+S,g=(y+1)*i+S+1,C=y*i+S+1;r.push(B,b,C,b,g,C)}const m=e.geo(new ht);m.setAttribute("position",new $t(a,3)),m.setAttribute("uv",new $t(c,2)),m.setIndex(r),Bn(m,s.length,o);const u=e.tex(w0()),h=e.mat(new le({map:u,roughness:.9,metalness:.04})),d=new L(m,h);d.receiveShadow=!0,d.castShadow=!1,t.add(d);const w=[];for(let y=0;y<48;y++){const S=y/48*Ne,b=.935+(Math.sin(S*12)*.022+Math.cos(S*6+.5)*.012),g=.019+Math.max(0,Math.sin(S*12)*.006);w.push(new fe(Math.sin(S)*b,g,Math.cos(S)*b))}const M=new St(w,!0),I=e.geo(new Pt(M,56,.017,6,!0)),f=e.mat(new le({color:15122800,roughness:.34,metalness:.65})),l=new L(I,f);return l.receiveShadow=!0,t.add(l),t}function g0(e){const t=e.geo(new _e(.055,.21,3.56,14,7)),o=t.getAttribute("position");for(let a=0;a<o.count;a++){const c=o.getX(a),r=o.getY(a),i=o.getZ(a),m=(r+1.78)/3.56,u=Math.atan2(c,i),h=m<.14?1+.18*Math.pow(1-m/.14,2):1,d=1+.045*Math.sin(u*7+m*4.5);o.setX(a,c*h*d),o.setZ(a,i*h*d)}t.computeVertexNormals();const s=e.mat(new le({color:6043939,roughness:.9,metalness:.02})),n=new L(t,s);return n.position.y=1.8,n.castShadow=!0,n.receiveShadow=!0,n.name="tree-trunk",n}function y0(e,t,o,s){const n=e.lobes*4,a=n+1,c=.046+(1-t/Ft.length)*.036,r=[0,.24,.5,.76,.95,1,.91,.36],i=r.length,m=[],u=[],h=[],d=t/(Ft.length-1),w=new J(998186),M=new J(1794884),I=new J(3116126),f=new J;for(let S=0;S<i;S++){const B=r[S];for(let b=0;b<=n;b++){const g=b===n?0:b/n*Ne;let C,p,k,W;if(S<=4){const P=Ut(e,g,B);C=P.x,p=P.y,k=P.z,W=P.w}else if(S===5){const P=Ut(e,g,1),D=1.01;C=P.x*D,p=P.y-c*.42,k=P.z*D,W=P.w}else if(S===6){const P=Ut(e,g,.94),D=.9;C=P.x*D,p=P.y-c*.88,k=P.z*D,W=P.w}else{const P=Ut(e,g,.42),D=Math.max(e.rInner,P.r*.58);C=Math.sin(g)*D,p=e.yBase+.015,k=Math.cos(g)*D,W=P.w}if(m.push(C,p,k),S>=6)f.copy(w).multiplyScalar(.82);else{const P=ie.clamp((W+.9)/1.9,0,1),D=Math.pow(B,.8);f.copy(w).lerp(M,.32+.48*P+.16*d),f.lerp(I,D*(.28+.48*P+.14*d))}u.push(f.r,f.g,f.b)}}for(let S=0;S<i-1;S++)for(let B=0;B<n;B++){const b=S*a+B,g=(S+1)*a+B,C=(S+1)*a+B+1,p=S*a+B+1;h.push(b,g,p,g,C,p)}const l=s.geo(new ht);l.setAttribute("position",new $t(m,3)),l.setAttribute("color",new $t(u,3)),l.setIndex(h),Bn(l,i,n);const y=new L(l,o);return y.castShadow=!0,y.receiveShadow=!0,y}function v0(e,t,o,s){const n=e.lobes*4,a=n+1,c=[0,.28,.62,.88,1],r=c.length,i=[],m=[],u=[],h=new J(16186111),d=new J(12967156),w=new J;for(let f=0;f<r;f++){const l=c[f];for(let y=0;y<=n;y++){const S=y===n?0:y/n*Ne,B=Ds(e,S),b=ie.clamp((B+.55)/1.55,0,1),g=Math.sin(S*(e.lobes+3)+t*2.1)*.022,C=ie.clamp(.91-b*.19+g,.68,.93),p=ie.lerp(C,1.008,l),k=Ut(e,S,Math.min(p,1));let W,P=1;if(f===0)W=-.004,P=.996;else if(f===r-1)W=e.snowLift*.16*(.25+.75*b)-.01,P=1.006+.012*b;else{const T=Math.sin(l*Math.PI*.94);W=e.snowLift*(.24+.88*T)*(.28+.72*b),P=1.002+.01*T*b}i.push(k.x*P,k.y+W,k.z*P);const D=ie.clamp(.36+.54*b*Math.sin(l*Math.PI*.85+.15),0,1);w.copy(d).lerp(h,D),m.push(w.r,w.g,w.b)}}for(let f=0;f<r-1;f++)for(let l=0;l<n;l++){const y=f*a+l,S=(f+1)*a+l,B=(f+1)*a+l+1,b=f*a+l+1;u.push(y,S,b,S,B,b)}const M=s.geo(new ht);M.setAttribute("position",new $t(i,3)),M.setAttribute("color",new $t(m,3)),M.setIndex(u),Bn(M,r,n);const I=new L(M,o);return I.castShadow=!1,I.receiveShadow=!0,I}function x0(e,t,o,s){const n=new se;n.name="fairy-garlands";const a=[],c=96,r=5.25;for(let T=0;T<=c;T++){const O=T/c,K=.55+O*Ne*r,$=.5+O*3.04,oe=-.042*Math.pow(Math.sin(K*4.5+O*5.2),2)*(1-O*.45),V=$+oe,j=Nn(V,K)+.062;a.push(new fe(Math.sin(K)*j,V,Math.cos(K)*j))}const i=new St(a),m=s.geo(new Pt(i,136,.0082,3,!1)),u=s.mat(new le({color:11964232,roughness:.4,metalness:.74})),h=new L(m,u);n.add(h);const d=[],w=128,M=new fe;for(let T=0;T<w;T++){const O=(T+.5)/w;i.getPointAt(O,M);const K=.015,$=Math.hypot(M.x,M.z)||1,oe=M.x+M.x/$*K,V=M.y-.006,j=M.z+M.z/$*K,ue=ie.clamp((V-bn)/Sn,0,1);d.push({x:oe,y:V,z:j,hNorm:ue,phase:o()*Ne,warmth:o(),size:.92+o()*.34})}for(let T=0;T<Ft.length-1;T++){const O=Ft[T],K=T<3?4:3;for(let $=0;$<K;$++){const oe=Math.floor(($+.5)/K*O.lobes),V=O.twist+(oe+.25)/O.lobes*Ne,j=Ut(O,V,.9),ue=j.x*1.058,A=j.y+.032,Q=j.z*1.058,F=ie.clamp((A-bn)/Sn,0,1);d.push({x:ue,y:A,z:Q,hNorm:F,phase:o()*Ne,warmth:o(),size:.98+o()*.28})}}const I={uTime:{value:0},uIgnition:{value:0},uProgress:{value:0},uWavePos:{value:-1},uWaveStrength:{value:0}},f=s.geo(new Rs(.029,0)),l=new Float32Array(d.length*3);for(let T=0;T<d.length;T++)l[T*3+0]=d[T].hNorm,l[T*3+1]=d[T].phase,l[T*3+2]=d[T].warmth;f.setAttribute("aLightMeta",new Xs(l,3));const y=s.mat(new kt({uniforms:I,vertexShader:`
        attribute vec3 aLightMeta;
        uniform float uTime;
        uniform float uIgnition;
        uniform float uProgress;
        uniform float uWavePos;
        uniform float uWaveStrength;
        varying float vLit;
        varying float vWarmth;
        varying float vWaveFlash;
        varying vec3 vNormalView;
        void main() {
          float h = aLightMeta.x;
          float phase = aLightMeta.y;
          vWarmth = aLightMeta.z;

          float sweep = 1.0 - smoothstep(uProgress * 1.14 - 0.14, uProgress * 1.14, h);
          float litBase = clamp(sweep * max(uIgnition, smoothstep(0.02, 0.2, uProgress)), 0.0, 1.0);
          float twinkle = 0.84 + 0.16 * sin(uTime * (2.2 + vWarmth * 1.6) + phase);

          // Brief crest spark right at the rising treeProgress lighting wave
          float crestDist = abs(h - (uProgress * 1.12 - 0.05));
          float crest = exp(-crestDist * crestDist * 130.0) * smoothstep(0.01, 0.08, uProgress) * (1.0 - smoothstep(0.94, 1.0, uProgress));

          // Joyful shimmer wave from triggerEffect()
          float waveDist = abs(h - uWavePos);
          float wave = exp(-waveDist * waveDist * 48.0) * uWaveStrength * (0.75 + 0.25 * sin(uTime * 16.0 + phase));
          vWaveFlash = wave + crest * 0.85;

          vLit = litBase * twinkle;

          float scaleBoost = 1.0 + vLit * 0.22 + vWaveFlash * 0.42;
          vec3 scaledPos = position * scaleBoost;
          vNormalView = normalize(normalMatrix * mat3(instanceMatrix) * normal);
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(scaledPos, 1.0);
        }
      `,fragmentShader:`
        varying float vLit;
        varying float vWarmth;
        varying float vWaveFlash;
        varying vec3 vNormalView;
        void main() {
          float facing = max(0.0, vNormalView.z);
          // Sleepy warm-amber glass bead (~5% soft ember) at ignition = 0
          vec3 asleepCol = vec3(0.24, 0.19, 0.15) * (0.55 + 0.45 * facing) + vec3(0.18, 0.11, 0.04) * pow(facing, 2.0);
          // Radiant warm champagne / honey-gold bulb when lit
          vec3 honey = vec3(1.0, 0.78, 0.32);
          vec3 champagne = vec3(1.0, 0.94, 0.68);
          vec3 filament = vec3(1.0, 0.99, 0.92);
          vec3 litBaseCol = mix(honey, champagne, vWarmth);
          vec3 litCol = mix(litBaseCol, filament, pow(facing, 1.35) * 0.78) * 1.55;

          float glowMix = clamp(vLit + vWaveFlash * 0.95, 0.0, 1.0);
          vec3 col = mix(asleepCol, litCol, glowMix);
          col += vec3(1.0, 0.95, 0.80) * vWaveFlash * 0.65;
          gl_FragColor = vec4(col, 1.0);
        }
      `})),S=new tn(f,y,d.length),B=new An;for(let T=0;T<d.length;T++){const O=d[T];B.position.set(O.x,O.y,O.z),B.scale.setScalar(O.size),B.updateMatrix(),S.setMatrixAt(T,B.matrix)}S.instanceMatrix.needsUpdate=!0,n.add(S);const b=e?14:28,g=d.length+b,C=new Float32Array(g*3),p=new Float32Array(g*4);for(let T=0;T<d.length;T++){const O=d[T];C[T*3+0]=O.x,C[T*3+1]=O.y,C[T*3+2]=O.z,p[T*4+0]=O.hNorm,p[T*4+1]=O.phase,p[T*4+2]=.78+O.size*.3,p[T*4+3]=O.warmth}for(let T=0;T<b;T++){const K=.56+(T+.5)/b*2.86,$=T*2.39996+.4,oe=Nn(K,$)*(.76+o()*.14),V=d.length+T;C[V*3+0]=Math.sin($)*oe,C[V*3+1]=K,C[V*3+2]=Math.cos($)*oe,p[V*4+0]=ie.clamp((K-bn)/Sn,0,1),p[V*4+1]=o()*Ne,p[V*4+2]=.95+o()*.45,p[V*4+3]=o()*.4}const k=s.geo(new ht);k.setAttribute("position",new Ee(C,3)),k.setAttribute("aMeta",new Ee(p,4));const W={uMap:{value:t},uTime:{value:0},uIgnition:{value:0},uProgress:{value:0},uPointScale:{value:1},uWavePos:{value:-1},uWaveStrength:{value:0}},P=s.mat(new kt({uniforms:W,transparent:!0,depthWrite:!1,blending:He,vertexShader:`
        attribute vec4 aMeta;
        uniform float uTime;
        uniform float uIgnition;
        uniform float uProgress;
        uniform float uPointScale;
        uniform float uWavePos;
        uniform float uWaveStrength;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          float h = aMeta.x;
          float phase = aMeta.y;
          float baseSize = aMeta.z;
          float warmth = aMeta.w;

          float sweep = 1.0 - smoothstep(uProgress * 1.14 - 0.14, uProgress * 1.14, h);
          float lit = clamp(sweep * max(uIgnition, smoothstep(0.02, 0.2, uProgress)), 0.0, 1.0);
          float twinkle = 0.76 + 0.24 * sin(uTime * (2.0 + warmth * 1.8) + phase);

          float crestDist = abs(h - (uProgress * 1.12 - 0.05));
          float crest = exp(-crestDist * crestDist * 110.0) * smoothstep(0.01, 0.08, uProgress) * (1.0 - smoothstep(0.94, 1.0, uProgress));

          float waveDist = abs(h - uWavePos);
          float wave = exp(-waveDist * waveDist * 42.0) * uWaveStrength * (0.75 + 0.25 * sin(uTime * 15.0 + phase));

          // Soft ~5% sleepy ember at ignition = 0, rich warm golden bloom when lit
          float power = 0.045 + lit * 0.96 * twinkle + crest * 0.65 + wave * 1.05;
          vAlpha = clamp(power, 0.0, 1.35);

          vec3 amber = vec3(1.0, 0.70, 0.26);
          vec3 ivory = vec3(1.0, 0.94, 0.68);
          vColor = mix(amber, ivory, warmth * 0.65 + wave * 0.35 + crest * 0.3);

          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPos;
          float sizeBoost = 0.72 + lit * 0.58 + wave * 0.62 + crest * 0.42;
          gl_PointSize = clamp(baseSize * sizeBoost * uPointScale * (340.0 / max(1.5, -mvPos.z)), 2.0, 96.0);
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          float a = tex.a * vAlpha;
          if (a < 0.004) discard;
          gl_FragColor = vec4(vColor * tex.rgb, a);
        }
      `})),D=new ao(k,P);return D.renderOrder=3,n.add(D),{group:n,bulbUniforms:I,glowUniforms:W}}function M0(e){const t=[],o=[],s=[],n=r=>{const i=t.length/3,m=10,u=.048,h=.026,d=.016;for(let w=0;w<=m;w++){const M=w/m*Ne,I=r*(.012+u*(.5+.5*Math.cos(M))),f=h*Math.sin(M),l=d*.5*(.4+.6*Math.sin(M*.5)),y=-l;t.push(I,f,l,I,f,y);const S=r*Math.cos(M)*.5,B=Math.sin(M);o.push(S,B,.6,S,B,-.6)}for(let w=0;w<m;w++){const M=i+w*2,I=M+1,f=M+2,l=M+3;s.push(M,I,f,I,l,f)}},a=r=>{const i=t.length/3,m=r*.008,u=r*.044,h=-.004,d=-.064,w=.012;t.push(m-w*.5,h,.006,m+w*.5,h,.006,u-w*.65,d,.01,u+w*.65,d,.01),o.push(0,0,1,0,0,1,0,0,1,0,0,1),s.push(i,i+2,i+1,i+1,i+2,i+3)};n(1),n(-1),a(1),a(-1);const c=e.geo(new ht);return c.setAttribute("position",new $t(t,3)),c.setAttribute("normal",new $t(o,3)),c.setIndex(s),c.computeVertexNormals(),c}function b0(e,t){const o=new se;o.name="tree-ornaments";const s=[],n=[],a=[],c=[],r=[],i=[7,7,6,5,4,4,3];let m=0;for(let S=0;S<i.length;S++){const B=Ft[S],b=i[S],g=new Set;for(let C=0;C<b;C++){let p=Math.round((C+S%2*.35)/b*B.lobes)%B.lobes;for(;g.has(p);)p=(p+1)%B.lobes;g.add(p);const k=B.twist+p/B.lobes*Ne;if(Hn(S,k))continue;const W=Ut(B,k,.96),P=1-S*.042,D=(.068+e()*.018)*P,T=W.x*.992,O=W.y-(S===0?.004:.02),K=W.z*.992,$=Math.sin(k),oe=Math.cos(k),V=T+$*.014,j=O-D*.88,ue=K+oe*.014,A={x:V,y:j,z:ue,r:D},Q=m%3;Q===0?s.push(A):Q===1?n.push(A):a.push(A),c.push({x:V,y:j+D*.92,z:ue,scale:D}),m++}if(S>=1&&S<=5){let C=0;for(let p=0;p<B.lobes&&C<2;p++){if(g.has(p)||(p+S)%2!==0)continue;const k=B.twist+p/B.lobes*Ne;if(Hn(S,k))continue;const W=Ut(B,k,.84);r.push({x:W.x*1.028,y:W.y+B.snowLift*.65+.012,z:W.z*1.028,theta:k,scale:.96-S*.06}),C++}}}const u=t.geo(new xe(1,10,7)),h=t.mat(new le({color:15385972,metalness:.88,roughness:.18,emissive:3875846,emissiveIntensity:.05})),d=t.mat(new le({color:11082279,metalness:.28,roughness:.3,emissive:2884873,emissiveIntensity:.05})),w=t.mat(new le({color:16182489,metalness:.18,roughness:.24,emissive:3023637,emissiveIntensity:.04})),M=(S,B)=>{const b=new tn(u,B,S.length),g=new An;for(let C=0;C<S.length;C++){const p=S[C];g.position.set(p.x,p.y,p.z),g.scale.setScalar(p.r),g.updateMatrix(),b.setMatrixAt(C,g.matrix)}b.instanceMatrix.needsUpdate=!0,b.castShadow=!0,b.receiveShadow=!0,o.add(b)};M(s,h),M(n,d),M(a,w);const I=t.geo(new _e(.24,.3,.28,6)),f=t.mat(new le({color:15253862,metalness:.9,roughness:.22})),l=new tn(I,f,c.length),y=new An;for(let S=0;S<c.length;S++){const B=c[S];y.position.set(B.x,B.y,B.z),y.scale.setScalar(B.scale),y.updateMatrix(),l.setMatrixAt(S,y.matrix)}if(l.instanceMatrix.needsUpdate=!0,o.add(l),r.length>0){const S=M0(t),B=t.mat(new le({color:15912829,metalness:.72,roughness:.28,emissive:3876360,emissiveIntensity:.06,side:Ls})),b=new tn(S,B,r.length);for(let g=0;g<r.length;g++){const C=r[g];y.position.set(C.x,C.y,C.z),y.rotation.set(-.28,C.theta,0),y.scale.setScalar(C.scale),y.updateMatrix(),b.setMatrixAt(g,y.matrix)}b.instanceMatrix.needsUpdate=!0,o.add(b)}return{group:o,materials:[h,d,w]}}function S0(e){const s=document.createElement("canvas");s.width=128,s.height=160;const n=s.getContext("2d"),[a,c,r]=e.palette,i=n.createLinearGradient(0,0,0,160);i.addColorStop(0,a),i.addColorStop(.68,a),i.addColorStop(1,r),n.fillStyle=i,n.fillRect(0,0,128,160);const m=n.createRadialGradient(128*.5,160*.44,4,128*.5,160*.44,128*.56);if(m.addColorStop(0,c),m.addColorStop(1,"rgba(0,0,0,0)"),n.globalAlpha=.55,n.fillStyle=m,n.fillRect(0,0,128,160),n.globalAlpha=1,e.id==="town")n.fillStyle=r,n.beginPath(),n.moveTo(0,122),n.quadraticCurveTo(64,108,128,120),n.lineTo(128,160),n.lineTo(0,160),n.closePath(),n.fill(),n.fillStyle="#253957",n.fillRect(50,56,28,66),n.beginPath(),n.moveTo(46,56),n.lineTo(64,30),n.lineTo(82,56),n.closePath(),n.fill(),n.fillRect(16,86,30,36),n.fillRect(82,82,30,40),n.fillStyle=c,n.beginPath(),n.arc(64,68,7,0,Ne),n.fill(),n.fillRect(24,96,8,10),n.fillRect(92,92,9,10),n.fillRect(59,92,10,14);else if(e.id==="aurora"){n.strokeStyle=c,n.lineWidth=14,n.lineCap="round",n.globalAlpha=.72,n.beginPath(),n.moveTo(8,52),n.bezierCurveTo(42,22,82,74,120,34),n.stroke(),n.lineWidth=6,n.strokeStyle=r,n.beginPath(),n.moveTo(14,58),n.bezierCurveTo(48,30,86,78,118,42),n.stroke(),n.globalAlpha=1,n.fillStyle="#092424";for(let d=0;d<4;d++){const w=18+d*30;n.beginPath(),n.moveTo(w,76+d%2*10),n.lineTo(w-18,134),n.lineTo(w+18,134),n.closePath(),n.fill()}n.fillStyle=r,n.fillRect(0,130,128,30)}else e.id==="cabin"?(n.fillStyle=r,n.beginPath(),n.moveTo(0,118),n.quadraticCurveTo(64,106,128,118),n.lineTo(128,160),n.lineTo(0,160),n.closePath(),n.fill(),n.fillStyle="#5e351f",n.fillRect(32,76,64,44),n.fillStyle=r,n.beginPath(),n.moveTo(22,80),n.lineTo(64,46),n.lineTo(106,80),n.closePath(),n.fill(),n.fillStyle=c,n.fillRect(44,88,16,16),n.fillRect(68,88,16,16),n.beginPath(),n.arc(96,30,10,0,Ne),n.fill()):e.id==="hearth"?(n.fillStyle="#2a1312",n.fillRect(14,34,100,108),n.fillStyle="#180909",n.beginPath(),n.arc(64,96,34,Math.PI,0),n.lineTo(98,134),n.lineTo(30,134),n.closePath(),n.fill(),n.fillStyle=c,n.beginPath(),n.moveTo(42,130),n.quadraticCurveTo(64,62,86,130),n.closePath(),n.fill(),n.fillStyle=r,n.beginPath(),n.moveTo(52,130),n.quadraticCurveTo(64,86,76,130),n.closePath(),n.fill()):(n.fillStyle=r,n.beginPath(),n.moveTo(0,128),n.quadraticCurveTo(64,104,128,126),n.lineTo(128,160),n.lineTo(0,160),n.closePath(),n.fill(),n.strokeStyle=c,n.lineWidth=2.5,n.beginPath(),n.moveTo(24,52),n.lineTo(88,28),n.stroke(),n.fillStyle=c,n.beginPath(),n.arc(88,28,6,0,Ne),n.fill());n.fillStyle="rgba(255, 250, 232, 0.85)";const u=[[18,22],[36,34],[54,18],[98,22],[110,44],[26,62],[104,66]];for(let d=0;d<u.length;d++)n.beginPath(),n.arc(u[d][0],u[d][1],d%2===0?2:1.3,0,Ne),n.fill();n.strokeStyle="rgba(246, 214, 136, 0.65)",n.lineWidth=3,n.strokeRect(4,4,120,152);const h=new Ct(s);return h.colorSpace=It,h.needsUpdate=!0,h}function P0(e){const t=new se;t.name="tree-keepsakes";const o=[],s={},n=[],a=e.geo(new Pe(.184,.224,.022)),c=e.geo(new Qt(.15,.188)),r=e.geo(new Ve(.017,.0042,6,12)),i=e.geo(new _e(.0032,.0032,.056,5)),m=e.geo(new xe(.0085,6,5)),u=e.geo(new Pe(.24,.28,.16)),h=e.mat(new et({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}));for(let d=0;d<Xt.length;d++){const w=Xt[d],M=ln.find(F=>F.id===w.id)||ln[d],I=Ft[M.tierIdx],f=M.theta,l=Ut(I,f,.94),y=Math.sin(f),S=Math.cos(f),B=l.r+.095,b=y*B,g=l.y-.042,C=S*B,p=new se;p.name=`keepsake-pivot-${w.id}`,p.position.set(b,g+.118,C),p.rotation.y=f,p.rotation.x=-.06,t.add(p);const k=e.mat(new be({color:15912056,metalness:.88,roughness:.2,clearcoat:.52,clearcoatRoughness:.14,emissive:13208356,emissiveIntensity:.06})),W=new L(i,k);W.position.set(0,.022,-.012),W.rotation.x=.28,p.add(W);const P=new L(r,k);P.position.set(0,0,0),p.add(P);const D=new L(a,k);D.position.set(0,-.118,0),D.castShadow=!0,D.receiveShadow=!0,p.add(D);const T=[[-.08,-.02],[.08,-.02],[-.08,-.216],[.08,-.216]];for(let F=0;F<T.length;F++){const G=new L(m,k);G.position.set(T[F][0],T[F][1],.011),p.add(G)}const O=e.tex(S0(w)),K=e.mat(new le({map:O,roughness:.34,metalness:.06,emissive:16777215,emissiveMap:O,emissiveIntensity:.26})),$=new L(c,K);$.position.set(0,-.118,.0122),p.add($);const oe=`keepsake:${w.id}`,V=new L(u,h);V.position.set(0,-.118,.02),V.userData.hotspotId=oe,V.name=`keepsake-hit-${w.id}`,p.add(V),o.push(V);const j=1.85,ue=b+y*j,A=g+.16,Q=C+S*j;s[oe]={id:oe,keepsakeId:w.id,badge:w.badge,title:w.title,body:w.caption,actionLabel:"翻看下一张",focusTarget:[Number(b.toFixed(3)),Number(g.toFixed(3)),Number(C.toFixed(3))],cameraPos:[Number(ue.toFixed(3)),Number(A.toFixed(3)),Number(Q.toFixed(3))]},n.push({hotspotId:oe,pivot:p,frameMat:k,artMat:K,phase:d*1.35+.4,highlight:0})}return{group:t,keepsakePickables:o,keepsakeHotspots:s,entries:n}}function C0(e){const t=[],o=(l,y,S)=>{t.push(l[0],l[1],l[2],y[0],y[1],y[2],S[0],S[1],S[2])},i=[],m=[],u=[],h=[];for(let l=0;l<10;l++){const y=l*Math.PI/5,S=Math.sin(y),B=Math.cos(y),b=l%2===0?.305:.13,g=l%2===0?.184:.074,C=(b+g)*.5;i.push([S*b,B*b,0]),m.push([S*g,B*g,0]),u.push([S*C,B*C,.044]),h.push([S*C,B*C,-.044])}for(let l=0;l<10;l++){const y=(l+1)%10;o(i[l],u[l],i[y]),o(u[l],u[y],i[y]),o(u[l],m[l],u[y]),o(m[l],m[y],u[y]),o(i[l],i[y],h[l]),o(h[l],i[y],h[y]),o(h[l],h[y],m[l]),o(m[l],h[y],m[y])}const d=.212,w=.118,M=.095,I=.024;for(let l=0;l<5;l++){const y=(l*2+1)*Math.PI/5,S=[Math.sin(y)*d,Math.cos(y)*d,0],B=[Math.sin(y-M)*w,Math.cos(y-M)*w,0],b=[Math.sin(y+M)*w,Math.cos(y+M)*w,0],g=[Math.sin(y)*(w+.02),Math.cos(y)*(w+.02),I],C=[Math.sin(y)*(w+.02),Math.cos(y)*(w+.02),-I];o(B,g,S),o(g,b,S),o(B,S,C),o(C,S,b)}const f=e.geo(new ht);return f.setAttribute("position",new $t(t,3)),f.computeVertexNormals(),f}function I0(e){const t=new se;t.name="tree-star-topper",t.position.set(0,3.96,0);const o=e.mat(new be({color:15912056,metalness:.92,roughness:.16,clearcoat:.55,clearcoatRoughness:.12,emissive:14259750,emissiveIntensity:.05})),s=e.mat(new le({color:1860931,roughness:.78,metalness:.03,emissive:3483144,emissiveIntensity:0})),n=e.mat(new le({color:15923199,roughness:.66,metalness:.03,emissive:1979732,emissiveIntensity:.08})),a=e.geo(new io(.042,.175,5)),c=e.geo(new xe(.017,6,5));for(let P=0;P<6;P++){const D=P/6*Ne+.26,T=new se;T.position.set(Math.sin(D)*.058,-.255,Math.cos(D)*.058),T.rotation.set(Math.cos(D)*.42,0,-Math.sin(D)*.42);const O=new L(a,s);O.position.y=.068,T.add(O);const K=new L(c,n);K.position.y=.145,K.scale.set(1.1,.75,1.1),T.add(K),t.add(T)}const r=new L(e.geo(new Ve(.068,.0085,7,18)),o);r.position.y=-.215,r.rotation.set(Math.PI*.5+.14,0,0),t.add(r);const i=new L(e.geo(new Ve(.054,.0072,7,16)),o);i.position.y=-.182,i.rotation.set(Math.PI*.5-.12,0,.4),t.add(i);const m=e.mat(new be({color:16774097,roughness:.18,metalness:.15,clearcoat:.9,emissive:16765556,emissiveIntensity:.22})),u=e.geo(new xe(.0185,8,6));for(let P=0;P<6;P++){const D=P/6*Ne+.52,T=new L(u,m);T.position.set(Math.sin(D)*.072,-.195+P%2*.016,Math.cos(D)*.072),t.add(T)}const h=new se;t.add(h);const d=C0(e),w=new L(d,o);w.castShadow=!1,h.add(w);const M=e.geo(new xe(.014,7,5)),I=e.geo(new _e(.0038,.0038,.068,5));for(let P=0;P<5;P++){const D=P*2*Math.PI/5,T=new L(M,o);T.position.set(Math.sin(D)*.305,Math.cos(D)*.305,0),h.add(T);const O=(P*2+1)*Math.PI/5,K=new L(I,o);K.position.set(Math.sin(O)*.056,Math.cos(O)*.056,0),K.rotation.z=-O,h.add(K)}const f=e.geo(new Do(.066,0)),l=e.mat(new be({color:16770208,roughness:.08,metalness:.1,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.9,emissive:16764782,emissiveIntensity:.36})),y=new L(f,l);y.scale.set(.92,1.08,.74),h.add(y);const S={uTime:{value:0},uStrength:{value:.18},uScale:{value:1}},B=e.geo(new Qt(1.85,1.85)),b=e.mat(new kt({uniforms:S,transparent:!0,depthWrite:!1,blending:He,vertexShader:`
        uniform float uScale;
        varying vec2 vUv;
        void main() {
          vUv = uv * 2.0 - 1.0;
          vec4 mvCenter = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          mvCenter.z -= 0.05;
          mvCenter.xy += position.xy * uScale;
          gl_Position = projectionMatrix * mvCenter;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uStrength;
        varying vec2 vUv;
        void main() {
          float d = length(vUv);
          if (d > 1.0) discard;

          float ang = atan(vUv.y, vUv.x);
          float slowRot = uTime * 0.16;
          // Crisp 4-way primary starburst cross-rays + 4 delicate diagonal secondary rays
          float r4 = pow(abs(cos((ang + slowRot) * 2.0)), 22.0);
          float r4b = pow(abs(sin((ang - slowRot * 0.65) * 2.0)), 28.0) * 0.52;
          float rayMask = smoothstep(0.05, 0.18, d) * exp(-d * 3.1) * (1.0 - smoothstep(0.68, 1.0, d));
          float rays = (r4 + r4b) * rayMask;

          float core = exp(-d * d * 22.0) * 0.42;
          float halo = exp(-d * 4.5) * (1.0 - smoothstep(0.55, 1.0, d)) * 0.34;

          float intensity = (core + halo + rays * 1.15) * uStrength;
          vec3 col = mix(vec3(1.0, 0.68, 0.24), vec3(1.0, 0.95, 0.74), clamp(rays * 0.75 + core * 0.9, 0.0, 1.0));
          gl_FragColor = vec4(col, clamp(intensity, 0.0, 0.90));
        }
      `})),g=new L(B,b);g.renderOrder=4,t.add(g);const C={uScale:{value:.2},uOpacity:{value:0},uProgress:{value:0}},p=e.geo(new Qt(1.7,1.7)),k=e.mat(new kt({uniforms:C,transparent:!0,depthWrite:!1,blending:He,vertexShader:`
        uniform float uScale;
        varying vec2 vUv;
        void main() {
          vUv = uv * 2.0 - 1.0;
          vec4 mvCenter = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          mvCenter.z += 0.08;
          mvCenter.xy += position.xy * uScale;
          gl_Position = projectionMatrix * mvCenter;
        }
      `,fragmentShader:`
        uniform float uOpacity;
        uniform float uProgress;
        varying vec2 vUv;
        void main() {
          float d = length(vUv);
          if (d > 1.0 || uOpacity <= 0.002) discard;

          // Crisp primary golden-ivory ring + delicate inner echo ring
          float ring1 = exp(-pow((d - 0.78) * 14.0, 2.0));
          float ring2 = exp(-pow((d - 0.56) * 18.0, 2.0)) * 0.48 * (1.0 - uProgress * 0.5);
          float shimmer = 0.85 + 0.15 * sin(atan(vUv.y, vUv.x) * 8.0 + uProgress * 9.0);
          float alpha = (ring1 * shimmer + ring2) * uOpacity * (1.0 - smoothstep(0.9, 1.0, d));
          if (alpha <= 0.003) discard;

          vec3 col = mix(vec3(1.0, 0.76, 0.34), vec3(1.0, 0.97, 0.84), clamp(ring1 * 0.85, 0.0, 1.0));
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
        }
      `})),W=new L(p,k);return W.visible=!1,W.renderOrder=5,t.add(W),{group:t,starPivot:h,starMetalMat:o,jewelMesh:y,jewelMat:l,pearlBudMat:m,nestPineMat:s,haloUniforms:S,wishRingMesh:W,wishRingUniforms:C}}function T0(e,t,o,s){const n=e?36:70,a=new Float32Array(n*4),c=new Float32Array(n*3),r=new Float32Array(n);for(let d=0;d<n;d++){const w=o(),M=o()*Ne,I=ie.lerp(1.68,.45,w)+(o()-.5)*.36,f=.045+o()*.055;a[d*4+0]=M,a[d*4+1]=Math.max(.32,I),a[d*4+2]=w,a[d*4+3]=f,c[d*3+0]=Math.sin(M)*I,c[d*3+1]=.25+w*4.05,c[d*3+2]=Math.cos(M)*I,r[d]=.26+o()*.28}const i=s.geo(new ht);i.setAttribute("position",new Ee(c,3)),i.setAttribute("aSeed",new Ee(a,4)),i.setAttribute("aSize",new Ee(r,1));const m={uMap:{value:t},uTime:{value:0},uIgnition:{value:0},uEffectBoost:{value:0},uPointScale:{value:1}},u=s.mat(new kt({uniforms:m,transparent:!0,depthWrite:!1,blending:He,vertexShader:`
        attribute vec4 aSeed;
        attribute float aSize;
        uniform float uTime;
        uniform float uIgnition;
        uniform float uEffectBoost;
        uniform float uPointScale;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          float baseAngle = aSeed.x;
          float baseR = aSeed.y;
          float yOff = aSeed.z;
          float speed = aSeed.w;

          float hNorm = fract(yOff + uTime * speed);
          float y = 0.22 + hNorm * 4.12;
          float swirl = baseAngle + uTime * (0.14 + speed * 1.4) + sin(uTime * 0.7 + baseAngle) * 0.16;
          float r = mix(baseR, baseR * 0.52, hNorm) + sin(uTime * 1.1 + yOff * 12.0) * 0.06;

          vec3 pos = vec3(sin(swirl) * r, y, cos(swirl) * r);
          float edgeFade = smoothstep(0.0, 0.14, hNorm) * (1.0 - smoothstep(0.84, 1.0, hNorm));
          float twinkle = 0.55 + 0.45 * sin(uTime * 3.1 + baseAngle * 5.0);

          float vis = mix(0.12, 0.72, uIgnition) + uEffectBoost * 0.45;
          vAlpha = edgeFade * twinkle * vis;
          vColor = mix(vec3(0.76, 0.88, 1.0), vec3(1.0, 0.86, 0.50), clamp(uIgnition + uEffectBoost * 0.7, 0.0, 1.0));

          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPos;
          gl_PointSize = clamp(aSize * (1.0 + uEffectBoost * 0.35) * uPointScale * (300.0 / max(1.5, -mvPos.z)), 2.0, 36.0);
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          float a = tex.a * vAlpha;
          if (a < 0.004) discard;
          gl_FragColor = vec4(vColor * tex.rgb, a);
        }
      `})),h=new ao(i,u);return h.renderOrder=4,h.name="tree-stardust",{points:h,uniforms:m}}function A0({compact:e=!1}={}){const t=u0(20251225),o=[],s=[],n=[],a={geo:A=>(o.push(A),A),mat:A=>(s.push(A),A),tex:A=>(n.push(A),A)},c=new se;c.name="christmas-tree",c.add(m0(a)),c.add(g0(a));const r=a.mat(new le({vertexColors:!0,roughness:.78,metalness:.03,emissive:new J(3811851),emissiveIntensity:0})),i=new J(2045526),m=new J(3943964),u=a.mat(new le({vertexColors:!0,roughness:.68,metalness:.04,emissive:i.clone(),emissiveIntensity:.09})),h=new se;h.name="tree-foliage";for(let A=0;A<Ft.length;A++)h.add(y0(Ft[A],A,r,a)),h.add(v0(Ft[A],A,u,a));c.add(h);const d=a.tex(h0()),w=x0(e,d,t,a);c.add(w.group);const M=b0(t,a);c.add(M.group);const I=P0(a);c.add(I.group);const f=I0(a);c.add(f.group);const l=T0(e,d,t,a);c.add(l.points);const y=a.geo(new _e(.18,1.48,Un-.05,12,1)),S=a.mat(new et({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})),B=new L(y,S);B.position.y=(Un-.05)*.5,B.userData.hotspotId="tree",B.name="tree-hit-target",c.add(B);const b=e?1.75:2,g=()=>{const A=typeof window<"u"&&window.innerHeight||800,Q=typeof window<"u"?Math.min(window.devicePixelRatio||1,b):1;return A*Q/900};let C=g();const p=()=>{C=g()};typeof window<"u"&&window.addEventListener("resize",p,{passive:!0});let k=!1,W=-1,P=1,D=!1,T=-1,O=0;const K=1.85,$=2.2;function oe(){k=!0,W=O,P=1}function V(){D=!0,T=O,k=!0,W=O,P=-1}function j(A=0,Q=0,F=0,{activeHotspot:G=null,hoveredHotspot:_=null}={}){O=A;const v=ie.clamp(Q,0,1),E=ie.clamp(F,0,1);let Z=-1,H=0,he=0,we=0;if(k){const pe=A-W;if(pe>=K||pe<0)k=!1;else{const ge=pe/K;if(Z=P>0?-.08+ge*1.24:1.12-ge*1.24,H=Math.sin(Math.min(1,ge/.85)*Math.PI),P>0){const qe=Math.abs(ge-.74);he=Math.exp(-qe*qe*55)}we=Math.sin(ge*Math.PI)}}let Me=0;if(D){const pe=A-T;if(pe>=$||pe<0)D=!1,f.wishRingMesh.visible=!1,f.wishRingUniforms.uOpacity.value=0;else{const ge=pe/$,qe=1-Math.pow(1-ge,2.4),De=Math.min(1,ge/.08),ke=Math.pow(Math.max(0,1-ge),1.45);f.wishRingMesh.visible=!0,f.wishRingUniforms.uScale.value=.2+qe*1.65,f.wishRingUniforms.uOpacity.value=De*ke*.95,f.wishRingUniforms.uProgress.value=ge,Me=Math.sin(Math.min(1,ge/.55)*Math.PI)*Math.exp(-ge*1.35),he=Math.max(he,Me*1.15),we=Math.max(we,Math.sin(ge*Math.PI)*.95)}}w.bulbUniforms.uTime.value=A,w.bulbUniforms.uIgnition.value=v,w.bulbUniforms.uProgress.value=E,w.bulbUniforms.uWavePos.value=Z,w.bulbUniforms.uWaveStrength.value=H,w.glowUniforms.uTime.value=A,w.glowUniforms.uIgnition.value=v,w.glowUniforms.uProgress.value=E,w.glowUniforms.uPointScale.value=C,w.glowUniforms.uWavePos.value=Z,w.glowUniforms.uWaveStrength.value=H,r.emissiveIntensity=E*.22+H*.09,u.emissive.copy(i).lerp(m,v*.85),u.emissiveIntensity=.09+v*.06+H*.06;const de=.04+E*.16+H*.12;for(let pe=0;pe<M.materials.length;pe++)M.materials[pe].emissiveIntensity=de;const me=ie.smoothstep(E,.78,1),Ce=.5+.5*Math.sin(A*2);f.starPivot.rotation.y=Math.sin(A*.65)*.18,f.jewelMesh.rotation.y=A*.85,f.group.scale.setScalar(1+he*.14),f.starMetalMat.emissiveIntensity=.04+Ce*.02+me*.12+he*.18,f.jewelMat.emissiveIntensity=.28+Ce*.12+me*(1.28+Ce*.24)+he*1.15,f.pearlBudMat.emissiveIntensity=.14+Ce*.08+me*(1.05+Ce*.2)+he*.75,f.nestPineMat.emissiveIntensity=E*.22+H*.09,f.haloUniforms.uTime.value=A,f.haloUniforms.uStrength.value=.16+Ce*.04+me*(.82+Ce*.12)+he*.65,f.haloUniforms.uScale.value=.84+me*.36+he*.34;for(let pe=0;pe<I.entries.length;pe++){const ge=I.entries[pe],qe=G===ge.hotspotId,De=_===ge.hotspotId,ke=qe?1:De?.72:0;ge.highlight+=(ke-ge.highlight)*.14,ge.pivot.rotation.z=Math.sin(A*1.45+ge.phase)*(.032*(1-ge.highlight*.55));const Se=1+ge.highlight*(.065+.015*Math.sin(A*3.5));ge.pivot.scale.setScalar(Se);const Ye=.5+.5*Math.sin(A*2.8+ge.phase);ge.frameMat.emissiveIntensity=.05+E*.1+ge.highlight*(.34+Ye*.14)+H*.12,ge.artMat.emissiveIntensity=.24+v*.32+ge.highlight*.36}l.uniforms.uTime.value=A,l.uniforms.uIgnition.value=v,l.uniforms.uEffectBoost.value=we,l.uniforms.uPointScale.value=C}function ue(){typeof window<"u"&&window.removeEventListener("resize",p);for(let A=0;A<o.length;A++)o[A].dispose();for(let A=0;A<s.length;A++)s[A].dispose();for(let A=0;A<n.length;A++)n[A].dispose()}return{group:c,hitTarget:B,keepsakePickables:I.keepsakePickables,keepsakeHotspots:I.keepsakeHotspots,update:j,triggerEffect:oe,triggerWishStarPulse:V,dispose:ue}}const sn=Math.PI*2,No=.028,At=[{id:"snowman",name:"围巾小雪人",tag:"冬日守护者",isSecret:!1,blurb:"戴着针织红围巾与丝绒礼帽的软萌雪团，圆鼓鼓的手套里藏着整冬的第一捧暖意。",slotPos:[-2.05,.25],slotYaw:.45},{id:"gingerbread",name:"暖甜姜饼人",tag:"烘焙小精灵",isSecret:!1,blurb:"刚出炉的焦糖奶油姜饼小人，糖霜波浪边和红绿糖果扣都还冒着肉桂甜香。",slotPos:[-.82,2.55],slotYaw:.15},{id:"cocoa",name:"棉花糖热可可",tag:"暖手补给站",isSecret:!1,blurb:"亮釉圣诞红陶杯盛满绵密奶泡，最前面那颗害羞小棉花糖正偷偷朝你眨眼。",slotPos:[-2.55,1.05],slotYaw:.62},{id:"reindeer",name:"红鼻小驯鹿",tag:"雪橇领航员",isSecret:!1,blurb:"乖乖坐在雪垫上的奶咖小驯鹿，叮当金铃和发光红鼻子总能照亮归家的雪径。",slotPos:[2.25,-1.65],slotYaw:-.75},{id:"candycane",name:"双生糖果拐杖",tag:"甜蜜幸运符",isSecret:!1,blurb:"裹着琉璃糖衣的红白金丝拐杖糖，系上松绿绸缎蝴蝶结，把甜蜜好运稳稳勾住。",slotPos:[2.45,.85],slotYaw:-.55},{id:"snowglobe",name:"迷你水晶雪景球",tag:"隐藏款 ✨",isSecret:!0,blurb:"镶满红绿宝石的鎏金底座托起晶莹雪夜，里面藏着一棵永不熄灭的星光小松树。",slotPos:[-1.45,-1.55],slotYaw:.3}];function G0(){const e=[],t=[],o=[];return{geo:s=>(e.push(s),s),mat:s=>(t.push(s),s),tex:s=>(o.push(s),s),dispose(){for(let s=0;s<e.length;s++)e[s].dispose();for(let s=0;s<t.length;s++)t[s].dispose();for(let s=0;s<o.length;s++)o[s].dispose()}}}function q(e,t,o,{pos:s,rot:n,scale:a,shadow:c=!0}={}){const r=new L(t,o);return s&&r.position.set(s[0],s[1],s[2]),n&&r.rotation.set(n[0],n[1],n[2]),a!==void 0&&(Array.isArray(a)?r.scale.set(a[0],a[1],a[2]):r.scale.setScalar(a)),r.castShadow=c,r.receiveShadow=c,e.add(r),r}function Gn(e,t){const s=document.createElement("canvas");s.width=64,s.height=64;const n=s.getContext("2d"),a=64*.5,c=n.createRadialGradient(a,a,0,a,a,a);c.addColorStop(0,e),c.addColorStop(.42,t),c.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=c,n.fillRect(0,0,64,64);const r=new Ct(s);return r.colorSpace=It,r.needsUpdate=!0,r}function Ws(){const t=document.createElement("canvas");t.width=128,t.height=128;const o=t.getContext("2d");o.fillStyle="#c81f30",o.fillRect(0,0,128,128),o.strokeStyle="rgba(255, 224, 210, 0.18)",o.lineWidth=2;for(let n=4;n<128;n+=10)for(let a=0;a<128;a+=12)o.beginPath(),o.moveTo(a,n),o.lineTo(a+6,n+5),o.lineTo(a+12,n),o.stroke();o.fillStyle="rgba(248, 214, 134, 0.78)",o.fillRect(0,128*.44,128,6),o.fillStyle="rgba(255, 248, 232, 0.42)",o.fillRect(0,128*.44-4,128,2),o.fillRect(0,128*.44+8,128,2);const s=new Ct(t);return s.colorSpace=It,s.wrapS=mo,s.wrapT=mo,s.repeat.set(3,1),s.needsUpdate=!0,s}function Os(){const t=document.createElement("canvas");t.width=256,t.height=256;const o=t.getContext("2d");o.fillStyle="#fffdf8",o.fillRect(0,0,256,256);const s=(a,c,r)=>{o.strokeStyle=r,o.lineWidth=c;for(let i=-2;i<=3;i++){const m=i*256*.5+a;o.beginPath(),o.moveTo(m,0),o.lineTo(m+256,256),o.stroke()}};s(0,46,"#d61c2e"),s(30,7,"#f2ca68"),s(-30,5,"#f2ca68");const n=new Ct(t);return n.colorSpace=It,n.wrapS=mo,n.wrapT=mo,n.repeat.set(3.6,1),n.needsUpdate=!0,n}function z0(){const o=document.createElement("canvas");o.width=256,o.height=96;const s=o.getContext("2d");s.fillStyle="#c41d2d",s.fillRect(0,0,256,96),s.fillStyle="#f8d682",s.fillRect(0,8,256,4),s.fillRect(0,84,256,4),s.fillStyle="rgba(255, 248, 234, 0.55)",s.fillRect(0,15,256,2),s.fillRect(0,79,256,2);const n=(r,i,m)=>{s.strokeStyle="#fde6a6",s.lineWidth=2.2,s.lineCap="round";for(let u=0;u<6;u++){const h=u*Math.PI/3,d=r+Math.cos(h)*m,w=i+Math.sin(h)*m;s.beginPath(),s.moveTo(r,i),s.lineTo(d,w),s.stroke();const M=r+Math.cos(h)*m*.62,I=i+Math.sin(h)*m*.62;for(const f of[-1,1]){const l=h+f*.68;s.beginPath(),s.moveTo(M,I),s.lineTo(M+Math.cos(l)*m*.34,I+Math.sin(l)*m*.34),s.stroke()}}},a=4;for(let r=0;r<a;r++){const i=(r+.5)*(256/a);n(i,96*.5,16),s.fillStyle="#fff5d8",s.beginPath(),s.arc(i+256/(a*2),96*.5,3,0,sn),s.fill()}const c=new Ct(o);return c.colorSpace=It,c.wrapS=mo,c.wrapT=Ks,c.repeat.set(1.5,1),c.needsUpdate=!0,c}function Yo(e,t){const o=t.mat(new be({color:14861186,metalness:.72,roughness:.3,clearcoat:.32,clearcoatRoughness:.24,emissive:2365446,emissiveIntensity:.06})),s=t.mat(new be({color:16317439,roughness:.56,metalness:0,clearcoat:.08,emissive:2369843,emissiveIntensity:.09})),n=[new ve(0,0),new ve(.172,0),new ve(.177,.007),new ve(.174,.02),new ve(.164,.027),new ve(.152,.024),new ve(0,.024)],a=t.geo(new uo(n,22));q(e,a,o);const c=[new ve(0,.032),new ve(.098,.031),new ve(.142,.028),new ve(.159,.023),new ve(.152,.018)],r=t.geo(new uo(c,20));q(e,r,s)}function wn(e,t,{eyeX:o=.046,eyeY:s=.012,eyeZ:n=.118,eyeR:a=.019,cheekX:c=.072,cheekY:r=-.014,cheekZ:i=.11,cheekScale:m=[.024,.015,.008]}){const u=t.mat(new be({color:1052693,roughness:.06,metalness:.05,clearcoat:1,clearcoatRoughness:.04})),h=t.mat(new et({color:16777215})),d=t.mat(new le({color:16751536,roughness:.55,emissive:16739978,emissiveIntensity:.24})),w=t.geo(new xe(a,10,8)),M=t.geo(new xe(a*.34,6,4)),I=t.geo(new xe(1,8,6));for(const f of[-1,1])q(e,w,u,{pos:[f*o,s,n],scale:[.95,1.08,.85],shadow:!1}),q(e,M,h,{pos:[f*o-a*.28,s+a*.32,n+a*.72],shadow:!1}),q(e,M,h,{pos:[f*o+a*.26,s-a*.22,n+a*.74],scale:.52,shadow:!1}),q(e,I,d,{pos:[f*c,r,i],rot:[0,f*.36,0],scale:m,shadow:!1})}function R0(e){const t=new se;t.name="collectible-snowman",Yo(t,e);const o=new se;o.position.y=No,t.add(o);const s=e.mat(new be({color:16776180,roughness:.44,metalness:0,clearcoat:.15,clearcoatRoughness:.42,emissive:3353634,emissiveIntensity:.14})),n=e.tex(Ws()),a=e.mat(new le({map:n,roughness:.74,metalness:.02,emissive:3147274,emissiveIntensity:.1})),c=e.mat(new be({color:13115442,roughness:.52,clearcoat:.16,emissive:3016202,emissiveIntensity:.1})),r=e.mat(new be({color:16743208,roughness:.22,clearcoat:.85,clearcoatRoughness:.12,emissive:4528132,emissiveIntensity:.14})),i=e.mat(new le({color:2698294,roughness:.72,metalness:.04,emissive:855830,emissiveIntensity:.08})),m=e.mat(new be({color:16043892,metalness:.86,roughness:.2,clearcoat:.5,emissive:3810822,emissiveIntensity:.1})),u=e.mat(new be({color:14490932,roughness:.14,clearcoat:.95,emissive:3671050,emissiveIntensity:.12})),h=e.mat(new be({color:1998924,roughness:.34,clearcoat:.45,emissive:402451,emissiveIntensity:.1})),d=e.mat(new le({color:3810332,roughness:.4})),w=e.geo(new xe(1,20,14));q(o,w,s,{pos:[0,.122,0],scale:[.152,.132,.146]});const M=new se;M.position.set(0,.326,0),o.add(M),q(M,w,s,{pos:[0,0,0],scale:[.136,.124,.13]}),wn(M,e,{eyeX:.048,eyeY:.012,eyeZ:.118,eyeR:.019,cheekX:.076,cheekY:-.015,cheekZ:.106,cheekScale:[.025,.015,.008]});const I=[new ve(0,0),new ve(.024,.004),new ve(.022,.022),new ve(.015,.052),new ve(.008,.07),new ve(0,.076)],f=e.geo(new uo(I,10));q(M,f,r,{pos:[0,-.005,.114],rot:[Math.PI*.5,0,0]});const l=e.geo(new Ve(.022,.005,5,10,Math.PI));q(M,l,d,{pos:[0,-.032,.12],rot:[.18,0,Math.PI],shadow:!1});const y=e.geo(new xe(.017,8,6));q(o,y,m,{pos:[0,.164,.138],scale:[1,1,.62]}),q(o,y,u,{pos:[0,.106,.145],scale:[1,1,.62]});const S=e.geo(new cn(.034,.052,4,8)),B=e.geo(new Ve(.032,.011,5,10)),b=e.geo(new xe(.036,10,7)),g=e.geo(new xe(.017,6,5));for(const F of[-1,1]){const G=new se;G.position.set(F*.132,.168,.015),G.rotation.set(.18,0,-F*.72),o.add(G),q(G,S,s,{pos:[0,.025,0]}),q(G,B,s,{pos:[0,.056,0],rot:[Math.PI*.5,0,0]}),q(G,b,c,{pos:[0,.082,0],scale:[.95,1.05,.85]}),q(G,g,c,{pos:[-F*.026,.072,.016]})}const C=e.geo(new Ve(.114,.032,8,18));q(o,C,a,{pos:[0,.222,0],rot:[Math.PI*.5,0,0]});const p=new se;p.position.set(.072,.214,.082),o.add(p);const k=new St([new fe(0,0,0),new fe(.026,-.055,.024),new fe(.044,-.115,.018)]),W=e.geo(new Pt(k,8,.022,6,!1));q(p,W,a,{scale:[1.15,1,.58]});const P=e.geo(new xe(.022,8,6));q(p,P,m,{pos:[.05,-.118,.01],scale:[1.1,.55,.65]});const D=new St([new fe(-.02,-.005,.015),new fe(-.008,-.048,.042),new fe(.002,-.085,.038)]),T=e.geo(new Pt(D,6,.019,6,!1));q(p,T,a,{scale:[1.1,1,.58]});const O=new se;O.position.set(-.012,.106,-.004),O.rotation.set(-.08,0,.14),M.add(O);const K=[new ve(0,0),new ve(.118,0),new ve(.128,.01),new ve(.118,.02),new ve(.078,.022)],$=e.geo(new uo(K,18));q(O,$,i);const oe=[new ve(.075,.018),new ve(.084,.095),new ve(.076,.116),new ve(.045,.123),new ve(0,.124)],V=e.geo(new uo(oe,18));q(O,V,i);const j=e.geo(new _e(.081,.078,.028,18,1,!0));q(O,j,m,{pos:[0,.036,0],shadow:!1});const ue=e.geo(new xe(1,7,5));q(O,ue,h,{pos:[-.048,.044,.072],rot:[.22,.35,.65],scale:[.032,.015,.009],shadow:!1}),q(O,ue,h,{pos:[-.016,.052,.079],rot:[.18,-.1,-.52],scale:[.03,.014,.009],shadow:!1});const A=e.geo(new xe(.013,7,5));q(O,A,u,{pos:[-.034,.044,.082],shadow:!1}),q(O,A,u,{pos:[-.02,.036,.084],scale:.88,shadow:!1}),q(O,A,u,{pos:[-.042,.032,.08],scale:.84,shadow:!1});function Q(F=0){o.rotation.z=Math.sin(F*2)*.038,M.rotation.z=Math.sin(F*2-.5)*.032,p.rotation.z=.06+Math.sin(F*3.2)*.11,p.rotation.x=Math.cos(F*2.4)*.06}return{group:t,update:Q,dispose:()=>e.dispose()}}function L0(e){const t=new se;t.name="collectible-gingerbread",Yo(t,e);const o=new se;o.position.y=No,t.add(o);const s=e.mat(new be({color:13400890,roughness:.46,metalness:0,clearcoat:.14,clearcoatRoughness:.45,emissive:3873542,emissiveIntensity:.12})),n=e.mat(new be({color:16776438,roughness:.24,clearcoat:.72,clearcoatRoughness:.18,emissive:3287584,emissiveIntensity:.12})),a=e.mat(new be({color:14229556,roughness:.15,clearcoat:.95,clearcoatRoughness:.08,emissive:3540233,emissiveIntensity:.12})),c=e.mat(new be({color:1872978,roughness:.16,clearcoat:.92,clearcoatRoughness:.08,emissive:402962,emissiveIntensity:.12})),r=e.mat(new be({color:16043890,metalness:.85,roughness:.2,clearcoat:.5})),i=e.geo(new xe(1,20,14)),m=e.geo(new cn(.044,.068,4,10)),u=e.geo(new Ve(.044,.011,5,10));q(o,m,s,{pos:[-.062,.072,0]}),q(o,m,s,{pos:[.062,.072,0]}),q(o,u,n,{pos:[-.062,.048,0],rot:[Math.PI*.5,0,0]}),q(o,u,n,{pos:[.062,.048,0],rot:[Math.PI*.5,0,0]}),q(o,i,s,{pos:[0,.198,0],scale:[.132,.126,.082]});const h=[];for(let W=0;W<=14;W++){const P=W/14,D=-Math.PI*.7+P*Math.PI*1.4,T=Math.sin(P*Math.PI*5)*.012;h.push(new fe(Math.sin(D)*.095,.275+T,Math.cos(D)*.074))}const d=new St(h),w=e.geo(new Pt(d,14,.011,5,!1));q(o,w,n,{shadow:!1});const M=e.geo(new cn(.038,.066,4,8));q(o,M,s,{pos:[-.146,.228,.008],rot:[.1,0,.88]}),q(o,u,n,{pos:[-.168,.244,.008],rot:[Math.PI*.5,-.78,0],scale:.84});const I=new se;I.position.set(.114,.232,.008),o.add(I),q(I,M,s,{pos:[.042,.026,0],rot:[.1,0,-1.04]}),q(I,u,n,{pos:[.066,.042,0],rot:[Math.PI*.5,.56,0],scale:.84});const f=new se;f.position.set(0,.388,0),o.add(f),q(f,i,s,{pos:[0,0,0],scale:[.142,.13,.098]});const l=[];for(let W=0;W<=12;W++){const P=W/12,D=-1.05+P*2.1,T=.072+Math.sin(P*Math.PI*4)*.012;l.push(new fe(Math.sin(D)*.105,T,Math.cos(D)*.078))}const y=e.geo(new Pt(new St(l),14,.011,5,!1));q(f,y,n,{shadow:!1});const S=e.geo(new Ve(.022,.006,4,8,Math.PI*.78));q(f,S,n,{pos:[-.046,.038,.088],rot:[.12,.25,.25],shadow:!1}),q(f,S,n,{pos:[.046,.038,.088],rot:[.12,-.25,.45],shadow:!1}),wn(f,e,{eyeX:.048,eyeY:.006,eyeZ:.09,eyeR:.019,cheekX:.082,cheekY:-.022,cheekZ:.078,cheekScale:[.026,.016,.008]});const B=e.geo(new Ve(.028,.0075,5,10,Math.PI));q(f,B,n,{pos:[0,-.024,.092],rot:[.15,0,Math.PI],shadow:!1});const b=new se;b.position.set(0,.278,.084),o.add(b);const g=e.geo(new Ve(.024,.011,6,10));q(b,g,a,{pos:[-.027,0,0],scale:[1.15,.85,.68]}),q(b,g,a,{pos:[.027,0,0],scale:[1.15,.85,.68]});const C=e.geo(new xe(.016,8,6));q(b,C,r,{pos:[0,0,.006],scale:[1,.9,.78]});const p=e.geo(new xe(.023,9,7));q(o,p,a,{pos:[0,.214,.08],scale:[1,1,.6]}),q(o,p,c,{pos:[0,.154,.08],scale:[1,1,.6]});function k(W=0){o.rotation.z=Math.sin(W*2.2)*.036,f.rotation.z=Math.sin(W*2.2-.4)*.03,I.rotation.z=Math.sin(W*3.8)*.22}return{group:t,update:k,dispose:()=>e.dispose()}}function B0(e){const t=new se;t.name="collectible-cocoa",Yo(t,e);const o=new se;o.position.y=No,t.add(o);const s=e.tex(z0()),n=e.mat(new be({map:s,roughness:.15,metalness:.05,clearcoat:.96,clearcoatRoughness:.06,emissive:3343626,emissiveIntensity:.12})),a=e.mat(new be({color:12852525,roughness:.15,metalness:.05,clearcoat:.96,clearcoatRoughness:.06,emissive:3343626,emissiveIntensity:.12})),c=e.mat(new be({color:16043890,metalness:.88,roughness:.18,clearcoat:.55})),r=e.mat(new be({color:4530192,roughness:.12,clearcoat:.9,emissive:1706243,emissiveIntensity:.08})),i=e.mat(new be({color:16775920,roughness:.42,clearcoat:.22,emissive:3155739,emissiveIntensity:.12})),m=e.mat(new be({color:16776439,roughness:.48,clearcoat:.14,emissive:3287582,emissiveIntensity:.14})),u=e.tex(Os()),h=e.mat(new be({map:u,roughness:.14,clearcoat:.95,clearcoatRoughness:.06,emissive:2491912,emissiveIntensity:.08})),d=[new ve(0,0),new ve(.118,0),new ve(.144,.032),new ve(.16,.115),new ve(.158,.205),new ve(.148,.268),new ve(.136,.274),new ve(.128,.256)],w=e.geo(new uo(d,24));q(o,w,n);const M=e.geo(new Ve(.142,.011,7,22));q(o,M,c,{pos:[0,.27,0],rot:[Math.PI*.5,0,0]});const I=new St([new fe(.146,.215,0),new fe(.222,.212,0),new fe(.236,.138,0),new fe(.214,.068,0),new fe(.14,.064,0)]),f=e.geo(new Pt(I,14,.023,8,!1));q(o,f,a);const l=e.geo(new yo(.134,18));q(o,l,r,{pos:[0,.256,0],rot:[-Math.PI*.5,0,0],shadow:!1});const y=e.geo(new Ve(.088,.036,8,18));q(o,y,i,{pos:[0,.276,0],rot:[Math.PI*.5,0,0]});const S=e.geo(new Ve(.052,.03,8,14));q(o,S,i,{pos:[-.008,.308,-.012],rot:[Math.PI*.5,0,0]});const B=e.geo(new xe(.038,10,8));q(o,B,i,{pos:[-.012,.336,-.016],scale:[1,1.25,1]});const b=e.geo(new xe(1,14,10)),g=new se;g.position.set(-.008,.332,.066),g.rotation.set(-.14,.05,.06),o.add(g),q(g,b,m,{scale:[.054,.044,.048]}),wn(g,e,{eyeX:.017,eyeY:.006,eyeZ:.044,eyeR:.0075,cheekX:.029,cheekY:-.005,cheekZ:.038,cheekScale:[.011,.007,.004]});const C=e.geo(new Ve(.009,.0024,4,8,Math.PI)),p=e.mat(new le({color:3809304,roughness:.4}));q(g,C,p,{pos:[0,-.006,.045],rot:[.15,0,Math.PI],shadow:!1});const k=[{mesh:q(o,b,m,{pos:[-.072,.308,.015],rot:[.2,.4,.25],scale:[.04,.034,.036]}),baseY:.308,phase:1.9},{mesh:q(o,b,m,{pos:[.054,.312,-.022],rot:[-.18,-.5,-.2],scale:[.042,.034,.038]}),baseY:.312,phase:3.8}],W=new St([new fe(.026,.26,-.018),new fe(.088,.42,-.022),new fe(.118,.464,-.022),new fe(.15,.442,-.022)]),P=e.geo(new Pt(W,14,.017,7,!1));q(o,P,h);const D=e.geo(new xe(.017,7,5));q(o,D,i,{pos:[.15,.442,-.022]});const T=e.tex(Gn("rgba(255,250,240,0.62)","rgba(255,240,220,0.22)")),O=[];for(let $=0;$<4;$++){const oe=e.mat(new Lt({map:T,transparent:!0,opacity:.45,depthWrite:!1})),V=new Bt(oe);V.renderOrder=3,o.add(V),O.push({sprite:V,mat:oe,offset:$/4,angle:$*1.6})}function K($=0){g.position.y=.332+Math.sin($*2.2)*.006,g.rotation.z=.06+Math.sin($*1.8)*.05;for(let oe=0;oe<k.length;oe++){const V=k[oe];V.mesh.position.y=V.baseY+Math.sin($*2.2+V.phase)*.005}for(let oe=0;oe<O.length;oe++){const V=O[oe],j=($*.26+V.offset)%1,ue=.37+j*.22,A=Math.sin($*1.8+V.angle+j*4)*(.016+j*.022),Q=Math.cos($*1.4+V.angle)*.014;V.sprite.position.set(A,ue,Q);const F=.064+j*.082;V.sprite.scale.set(F,F*1.15,1);const G=Math.min(1,j/.22),_=Math.max(0,1-Math.max(0,j-.52)/.48);V.mat.opacity=.46*G*_}}return{group:t,update:K,dispose:()=>e.dispose()}}function F0(e){const t=new se;t.name="collectible-reindeer",Yo(t,e);const o=new se;o.position.y=No,t.add(o);const s=e.mat(new be({color:11562047,roughness:.46,metalness:0,clearcoat:.14,clearcoatRoughness:.42,emissive:3348744,emissiveIntensity:.12})),n=e.mat(new be({color:16509394,roughness:.48,clearcoat:.12,emissive:3418138,emissiveIntensity:.12})),a=e.mat(new be({color:3875350,roughness:.24,clearcoat:.72})),c=e.mat(new be({color:15915448,roughness:.36,clearcoat:.32,emissive:3023122,emissiveIntensity:.1})),r=e.tex(Ws()),i=e.mat(new le({map:r,roughness:.72,emissive:2950666,emissiveIntensity:.1})),m=e.mat(new be({color:16241262,metalness:.9,roughness:.16,clearcoat:.7,emissive:4007940,emissiveIntensity:.12})),u=e.mat(new be({color:16722750,roughness:.12,clearcoat:1,clearcoatRoughness:.05,emissive:16719410,emissiveIntensity:.95})),h=e.geo(new xe(1,18,13)),d=e.geo(new xe(1,12,9)),w=e.geo(new cn(.032,.044,4,8)),M=e.geo(new xe(.032,8,6));q(o,h,s,{pos:[0,.112,-.012],scale:[.112,.116,.116]}),q(o,d,n,{pos:[0,.112,.068],scale:[.068,.074,.048],shadow:!1});for(const p of[-1,1])q(o,w,s,{pos:[p*.082,.036,.052],rot:[Math.PI*.45,p*.35,0]}),q(o,M,a,{pos:[p*.098,.036,.095],scale:[.95,.85,.75]}),q(o,w,s,{pos:[p*.054,.125,.082],rot:[.65,-p*.25,p*.2],scale:.78});const I=new se;I.position.set(0,.105,-.118),o.add(I),q(I,d,n,{pos:[0,.022,-.024],scale:[.034,.042,.034],rot:[-.4,0,0]});const f=e.geo(new Ve(.088,.024,7,16));q(o,f,i,{pos:[0,.205,.01],rot:[Math.PI*.5+.1,0,0]});const l=e.geo(new xe(.029,10,7));q(o,l,m,{pos:[0,.184,.104]});const y=new se;y.position.set(0,.326,.016),o.add(y),q(y,h,s,{pos:[0,0,0],scale:[.132,.12,.122]}),q(y,d,n,{pos:[0,-.028,.098],scale:[.068,.05,.056]});const S=e.geo(new xe(.028,10,8)),B=q(y,S,u,{pos:[0,-.01,.146],scale:[1.08,.94,.92]});wn(y,e,{eyeX:.054,eyeY:.018,eyeZ:.106,eyeR:.021,cheekX:.086,cheekY:-.012,cheekZ:.09,cheekScale:[.026,.016,.008]});const b=e.geo(new xe(1,9,7));for(const p of[-1,1])q(y,b,s,{pos:[p*.126,.058,-.008],rot:[.1,p*.25,-p*.45],scale:[.054,.028,.024]}),q(y,b,n,{pos:[p*.124,.056,.006],rot:[.1,p*.25,-p*.45],scale:[.036,.016,.012],shadow:!1});const g=e.geo(new xe(.015,7,5));for(const p of[-1,1]){const k=new St([new fe(p*.044,.098,-.01),new fe(p*.068,.158,-.012),new fe(p*.098,.215,-.006)]),W=e.geo(new Pt(k,8,.015,6,!1));q(y,W,c),q(y,g,c,{pos:[p*.098,.215,-.006]});const P=new St([new fe(p*.066,.152,-.01),new fe(p*.042,.184,.018)]),D=e.geo(new Pt(P,5,.012,6,!1));q(y,D,c),q(y,g,c,{pos:[p*.042,.184,.018],scale:.82});const T=new St([new fe(p*.082,.18,-.009),new fe(p*.126,.194,-.014)]),O=e.geo(new Pt(T,5,.012,6,!1));q(y,O,c),q(y,g,c,{pos:[p*.126,.194,-.014],scale:.82})}function C(p=0){y.rotation.z=Math.sin(p*1.7)*.065,y.rotation.x=Math.sin(p*2.2)*.038,I.rotation.z=Math.sin(p*5)*.22,B.material.emissiveIntensity=.85+.5*(.5+.5*Math.sin(p*2.8))}return{group:t,update:C,dispose:()=>e.dispose()}}function k0(e){const t=new se;t.name="collectible-candycane",Yo(t,e);const o=new se;o.position.y=No,t.add(o);const s=e.tex(Os()),n=e.mat(new be({map:s,roughness:.14,metalness:.04,clearcoat:.96,clearcoatRoughness:.05,emissive:2754570,emissiveIntensity:.1})),a=e.mat(new be({color:16776438,roughness:.16,clearcoat:.92,emissive:2498584,emissiveIntensity:.08})),c=e.mat(new be({color:1474635,roughness:.28,metalness:.08,clearcoat:.62,clearcoatRoughness:.2,emissive:402964,emissiveIntensity:.12})),r=e.mat(new be({color:16043890,metalness:.88,roughness:.18,clearcoat:.65,emissive:3679494,emissiveIntensity:.1})),i=e.mat(new be({color:16774882,metalness:.22,roughness:.12,clearcoat:1,emissive:3681560,emissiveIntensity:.14})),m=.035,u=e.geo(new xe(m,10,7)),h=(b,g)=>{const C=new se;C.position.set(-b*.082,m*.82,g),C.rotation.z=-b*.3;const p=[new fe(0,0,0),new fe(0,.19,0),new fe(0,.36,0),new fe(b*.02,.432,0),new fe(b*.072,.468,0),new fe(b*.128,.446,0),new fe(b*.148,.388,0)],k=new St(p),W=e.geo(new Pt(k,22,m,10,!1));q(C,W,n),q(C,u,a,{pos:[0,0,0]}),q(C,u,a,{pos:[b*.148,.388,0]}),o.add(C)};h(1,.024),h(-1,-.024);const d=new se;d.position.set(0,.256,.058),o.add(d);const w=e.geo(new Ve(.052,.018,8,14)),M=e.geo(new Ve(.034,.012,6,12));for(const b of[-1,1]){q(d,w,c,{pos:[b*.054,.012,0],rot:[.16,-b*.3,-b*.2],scale:[1.18,.8,.56]}),q(d,M,r,{pos:[b*.044,.012,.012],rot:[.16,-b*.3,-b*.2],scale:[1.12,.72,.5]});const g=new St([new fe(b*.012,-.008,.004),new fe(b*.046,-.068,.018),new fe(b*.068,-.132,.008)]),C=e.geo(new Pt(g,8,.016,6,!1));q(d,C,c,{scale:[1.2,1,.42]})}const I=e.geo(new xe(.027,10,8));q(d,I,r,{pos:[0,.004,.016],scale:[1.05,.92,.76]});const f=e.geo(new Ve(.054,.01,6,12));q(d,f,r,{pos:[0,0,-.058],rot:[Math.PI*.5,0,0]});const l=new se;l.position.set(0,-.024,.024),d.add(l);const y=e.geo(new Ve(.009,.003,5,8));q(l,y,r,{pos:[0,-.006,0]});const S=e.geo(new xe(.019,10,7));q(l,S,i,{pos:[0,-.026,0]});function B(b=0){o.rotation.z=Math.sin(b*2)*.036,l.rotation.z=Math.sin(b*2.8+.6)*.14}return{group:t,update:B,dispose:()=>e.dispose()}}function E0(e){const t=new se;t.name="collectible-snowglobe";const o=e.mat(new be({color:16043890,metalness:.86,roughness:.19,clearcoat:.58,clearcoatRoughness:.14,emissive:3876358,emissiveIntensity:.12})),s=e.mat(new le({color:10229286,roughness:.55,emissive:2491400,emissiveIntensity:.1})),n=e.mat(new be({color:15737917,roughness:.08,metalness:.1,clearcoat:1,emissive:7014422,emissiveIntensity:.4})),a=e.mat(new be({color:1947752,roughness:.08,metalness:.1,clearcoat:1,emissive:410914,emissiveIntensity:.35})),c=e.mat(new be({color:16776438,roughness:.45,clearcoat:.15,emissive:3287840,emissiveIntensity:.14})),r=e.mat(new be({color:1800779,roughness:.5,clearcoat:.18,emissive:931874,emissiveIntensity:.22})),i=e.mat(new le({color:6831396,roughness:.82})),m=e.mat(new le({color:16770180,metalness:.6,roughness:.16,emissive:16758840,emissiveIntensity:1.65})),u=[new ve(0,0),new ve(.19,0),new ve(.195,.012),new ve(.184,.032),new ve(.168,.054),new ve(.16,.118),new ve(.182,.15),new ve(.176,.172),new ve(.164,.182),new ve(0,.182)],h=e.geo(new uo(u,24));q(t,h,o);const d=e.geo(new _e(.162,.17,.05,22,1,!0));q(t,d,s,{pos:[0,.088,0],shadow:!1});const w=e.geo(new xe(.017,7,5)),M=e.geo(new Ve(.018,.0045,4,8));for(let G=0;G<8;G++){const _=G/8*sn,v=Math.sin(_)*.166,E=Math.cos(_)*.166;q(t,M,o,{pos:[v,.088,E],rot:[0,_,0],shadow:!1}),q(t,w,G%2===0?n:a,{pos:[Math.sin(_)*.17,.088,Math.cos(_)*.17],scale:[.95,.95,.65],shadow:!1})}const I=e.geo(new xe(.168,16,8,0,sn,0,Math.PI*.45));q(t,I,c,{pos:[0,.16,0],scale:[1,.46,1],shadow:!1});const f=e.tex(Gn("rgba(255,238,176,0.95)","rgba(255,186,72,0.34)")),l=e.mat(new Lt({map:f,transparent:!0,opacity:.62,depthWrite:!1,blending:He})),y=new Bt(l);y.position.set(0,.34,0),y.scale.set(.32,.32,1),y.renderOrder=1,t.add(y);const S=e.geo(new _e(.014,.02,.06,7));q(t,S,i,{pos:[0,.242,0],shadow:!1});const B=[{y:.285,r:.092,h:.072},{y:.334,r:.074,h:.066},{y:.378,r:.054,h:.058},{y:.418,r:.034,h:.05}];for(let G=0;G<B.length;G++){const _=B[G],v=e.geo(new io(_.r,_.h,10));q(t,v,r,{pos:[0,_.y,0],shadow:!1});const E=e.geo(new Ve(_.r*.86,.01,5,10));q(t,E,c,{pos:[0,_.y-_.h*.42,0],rot:[Math.PI*.5,0,0],shadow:!1})}const b=e.geo(new Rs(.01,0));for(let G=0;G<6;G++){const _=G*1.15+.3,v=B[G%3],E=v.r*.85;q(t,b,G%2===0?n:m,{pos:[Math.sin(_)*E,v.y-v.h*.32,Math.cos(_)*E],shadow:!1})}const g=e.geo(new Do(.026,0)),C=q(t,g,m,{pos:[0,.456,0],shadow:!1}),p=e.mat(new Lt({map:f,transparent:!0,opacity:.82,depthWrite:!1,blending:He})),k=new Bt(p);k.position.set(0,.456,0),k.scale.set(.14,.14,1),k.renderOrder=2,t.add(k);const W=36,P=[],D=new Float32Array(W*3);for(let G=0;G<W;G++){const _=G*2.39996%sn,v=.055+G*37%100/100*.112,E=G*53%100/100,Z=.42+G*19%100/100*.48;P.push({angle:_,rad:v,yOff:E,speed:Z}),D[G*3+0]=Math.sin(_)*v,D[G*3+1]=.24+E*.27,D[G*3+2]=Math.cos(_)*v}const T=e.geo(new ht);T.setAttribute("position",new Ee(D,3));const O=e.tex(Gn("rgba(255,250,224,1)","rgba(255,216,118,0.62)")),K=e.mat(new Qs({map:O,size:.034,sizeAttenuation:!0,transparent:!0,opacity:.95,depthWrite:!1,blending:He})),$=new ao(T,K);$.renderOrder=2,t.add($);const oe=e.geo(new xe(.204,22,16)),V=e.mat(new be({color:15398655,roughness:.04,metalness:.05,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.22,depthWrite:!1,emissive:2504783,emissiveIntensity:.14})),j=q(t,oe,V,{pos:[0,.372,0],shadow:!1});j.renderOrder=3;const ue=e.geo(new xe(.036,8,6)),A=e.mat(new et({color:16777215,transparent:!0,opacity:.46,depthWrite:!1})),Q=q(t,ue,A,{pos:[-.086,.474,.138],rot:[.35,-.45,.5],scale:[.5,1.38,.2],shadow:!1});Q.renderOrder=4;function F(G=0){const _=.5+.5*Math.sin(G*2.6);C.rotation.y=G*1.4,m.emissiveIntensity=1.35+_*.55,p.opacity=.65+_*.3;const v=.13+_*.03;k.scale.set(v,v,1),l.opacity=.5+_*.2;const E=T.getAttribute("position");for(let Z=0;Z<W;Z++){const H=P[Z],we=.23+(H.yOff+1-G*.15*H.speed%1)%1*.28,Me=we-.372,de=Math.sqrt(Math.max(.002,.178*.178-Me*Me)),me=Math.min(H.rad,de),Ce=H.angle+G*H.speed;E.setXYZ(Z,Math.sin(Ce)*me,we,Math.cos(Ce)*me)}E.needsUpdate=!0}return{group:t,update:F,dispose:()=>e.dispose()}}const Yn={snowman:R0,gingerbread:L0,cocoa:B0,reindeer:F0,candycane:k0,snowglobe:E0};function Pn(e){const t=G0();return(Yn[e]||Yn.snowman)(t)}const lo=7.85;function bt(e,t,o){const s=Math.max(0,Math.min(1,(o-e)/(t-e)));return s*s*(3-2*s)}function nt(e,t){const o=Math.hypot(e,t);if(o<=1.55)return 0;const s=bt(1.55,2.85,o),n=1-bt(6.6,7.85,o)*.45,a=bt(-.6,-5.8,t)*.3,c=Math.sin(e*.46+.65)*Math.cos(t*.44-.3)*.13+Math.sin((e-t)*.31+1.15)*.08+Math.cos(o*.72-.4)*.045;let r=(a+c+.055)*s*n;const i=bt(6.95,7.85,o);r-=i*.24;const m=Math.hypot(e-1.48,t-1.68),u=1-bt(.68,1.55,m);r=r*(1-u*.76)+.02*(u*.76);const h=Math.hypot(e+3.2,t+2.1),d=1-bt(1.15,2.25,h);return r=r*(1-d*.88)+.17*(d*.88),r}function D0(e,t){const s=(nt(e+.12,t)-nt(e-.12,t))/.24,n=(nt(e,t+.12)-nt(e,t-.12))/(2*.12);return new fe(-s,1,-n).normalize()}function W0(e,t,o="rgba(0,0,0,0)",s=128){const n=document.createElement("canvas");n.width=s,n.height=s;const a=n.getContext("2d"),c=s/2,r=a.createRadialGradient(c,c,0,c,c,c);r.addColorStop(0,e),r.addColorStop(.42,t),r.addColorStop(1,o),a.fillStyle=r,a.fillRect(0,0,s,s);const i=new Ct(n);return i.colorSpace=It,i}function O0(e=256){const t=document.createElement("canvas");t.width=e,t.height=e;const o=t.getContext("2d"),s=o.createImageData(e,e),n=s.data;let a=918273;const c=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let i=0;i<n.length;i+=4){const m=175+Math.floor((c()-.5)*42),u=c()>.978?255:m;n[i]=u,n[i+1]=u,n[i+2]=Math.min(255,u+8),n[i+3]=255}o.putImageData(s,0,0);const r=new Ct(t);return r.wrapS=mo,r.wrapT=mo,r.repeat.set(7,7),r}function _0(e=96){const t=document.createElement("canvas");t.width=e,t.height=e;const o=t.getContext("2d"),s=e*.5,n=o.createRadialGradient(s,s,e*.04,s,s,s);n.addColorStop(0,"rgba(235, 240, 248, 0.72)"),n.addColorStop(.48,"rgba(210, 222, 238, 0.34)"),n.addColorStop(1,"rgba(190, 205, 225, 0)"),o.fillStyle=n,o.fillRect(0,0,e,e);const a=new Ct(t);return a.colorSpace=It,a}function V0(e,t,o){e.traverse(s=>{s.isMesh&&(s.userData.hotspotId=t,o.push(s))})}function q0(e,t,o){const s=new se;s.name="SnowIsland";const n=e?52:72,a=e?24:34,c=1+a*n,r=new Float32Array(c*3),i=new Float32Array(c*2),m=new Float32Array(c*3),u=new J("#eef4fc"),h=new J("#f7faff"),d=new J("#ceddf0"),w=new J("#d7e5f5"),M=new J;r[0]=0,r[1]=nt(0,0),r[2]=0,i[0]=.5,i[1]=.5,m[0]=u.r,m[1]=u.g,m[2]=u.b;let I=1;for(let F=1;F<=a;F++){const G=F/a,_=lo*(.12*G+.88*Math.pow(G,1.08));for(let v=0;v<n;v++){const E=v/n*Math.PI*2,Z=Math.cos(E)*_,H=Math.sin(E)*_,he=nt(Z,H);r[I*3]=Z,r[I*3+1]=he,r[I*3+2]=H,i[I*2]=.5+Z/(lo*2),i[I*2+1]=.5+H/(lo*2);const we=bt(-.08,.36,he),Me=bt(6.2,lo,_);M.copy(d).lerp(h,.38+we*.62),M.lerp(w,Me*.45),m[I*3]=M.r,m[I*3+1]=M.g,m[I*3+2]=M.b,I++}}const f=[];for(let F=0;F<n;F++){const G=(F+1)%n;f.push(0,1+G,1+F)}for(let F=1;F<a;F++){const G=1+(F-1)*n,_=1+F*n;for(let v=0;v<n;v++){const E=(v+1)%n,Z=G+v,H=G+E,he=_+v,we=_+E;f.push(Z,H,we),f.push(Z,we,he)}}const l=t(new ht);l.setAttribute("position",new Ee(r,3)),l.setAttribute("uv",new Ee(i,2)),l.setAttribute("color",new Ee(m,3)),l.setIndex(f),l.computeVertexNormals();const y=t(new be({vertexColors:!0,roughness:.78,metalness:.04,clearcoat:.09,clearcoatRoughness:.62,sheen:.25,sheenColor:new J("#a6d2ff"),bumpMap:o,bumpScale:.035,roughnessMap:o})),S=new L(l,y);S.receiveShadow=!0,s.add(S);const B=[{rScale:1,yOff:0,col:new J("#d8e6f5")},{rScale:1.018,yOff:-.14,col:new J("#c3d5ea")},{rScale:.992,yOff:-.34,col:new J("#97abc4")},{rScale:.945,yOff:-.58,col:new J("#3b495c")},{rScale:.855,yOff:-1.05,col:new J("#273242")},{rScale:.68,yOff:-1.52,col:new J("#1a2230")}],b=B.length*n+1,g=new Float32Array(b*3),C=new Float32Array(b*3);let p=0;for(let F=0;F<B.length;F++){const G=B[F];for(let _=0;_<n;_++){const v=_/n*Math.PI*2,E=Math.cos(v),Z=Math.sin(v),H=E*lo,he=Z*lo,we=nt(H,he),Me=F===0?0:F<=2?Math.sin(v*9+.5)*.045+Math.cos(v*5)*.03:Math.sin(v*11+F*1.1)*.075,de=lo*G.rScale+Me,me=F===0?0:F===2?Math.sin(v*7+1.2)*.055:Math.cos(v*6-F)*.03;g[p*3]=E*de,g[p*3+1]=we+G.yOff+me,g[p*3+2]=Z*de,C[p*3]=G.col.r,C[p*3+1]=G.col.g,C[p*3+2]=G.col.b,p++}}const k=p;g[p*3]=0,g[p*3+1]=-1.78,g[p*3+2]=0,C[p*3]=.08,C[p*3+1]=.11,C[p*3+2]=.16;const W=[];for(let F=0;F<B.length-1;F++){const G=F*n,_=(F+1)*n;for(let v=0;v<n;v++){const E=(v+1)%n,Z=G+v,H=G+E,he=_+v,we=_+E;W.push(Z,H,we),W.push(Z,we,he)}}const P=(B.length-1)*n;for(let F=0;F<n;F++){const G=(F+1)%n;W.push(P+F,P+G,k)}const D=t(new ht);D.setAttribute("position",new Ee(g,3)),D.setAttribute("color",new Ee(C,3)),D.setIndex(W),D.computeVertexNormals();const T=t(new le({vertexColors:!0,roughness:.9,metalness:.02,flatShading:!1})),O=new L(D,T);O.receiveShadow=!0,s.add(O);const K=e?90:170,$=new Float32Array(K*3),oe=new Float32Array(K);let V=445566;const j=()=>(V=V*1664525+1013904223>>>0,V/4294967296);for(let F=0;F<K;F++){const G=j()*Math.PI*2,_=.7+Math.sqrt(j())*6.5,v=Math.cos(G)*_,E=Math.sin(G)*_;$[F*3]=v,$[F*3+1]=nt(v,E)+.025,$[F*3+2]=E,oe[F]=j()*Math.PI*2}const ue=t(new ht);ue.setAttribute("position",new Ee($,3)),ue.setAttribute("aPhase",new Ee(oe,1));const A=t(new kt({uniforms:{uTime:{value:0},uIgnition:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vSpark;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float s = pow(0.5 + 0.5 * sin(uTime * 1.9 + aPhase), 5.0);
          vSpark = s;
          gl_Position = projectionMatrix * mv;
          gl_PointSize = (2.2 + 2.4 * s) * uPixelRatio * (8.5 / max(-mv.z, 1.5));
        }
      `,fragmentShader:`
        uniform float uIgnition;
        varying float vSpark;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float d = length(p);
          if (d > 0.5) discard;
          float core = exp(-d * d * 24.0);
          vec3 col = mix(vec3(0.84, 0.94, 1.0), vec3(1.0, 0.94, 0.78), uIgnition * 0.65);
          gl_FragColor = vec4(col, core * vSpark * 0.58);
        }
      `,transparent:!0,depthWrite:!1,blending:He})),Q=new ao(ue,A);return s.add(Q),{islandGroup:s,glintMat:A}}function U0(e,t,o,s){const{id:n,pos:a,rotY:c,size:r,boxColor:i,boxRough:m,boxMetal:u,ribbonColor:h,ribbonMetal:d}=e,[w,M,I]=r,f=nt(a[0],a[2]),l=new se;l.name=`Gift_${n}`,l.position.set(a[0],f,a[2]),l.rotation.y=c;const y=t(new yo(Math.max(w,I)*.92,24)),S=t(new et({map:o,color:new J("#ffcf78"),transparent:!0,opacity:0,depthWrite:!1,blending:He})),B=new L(y,S);B.rotation.x=-Math.PI/2,B.position.y=.015,l.add(B);const b=new se;l.add(b);const g=t(new le({color:new J(i),roughness:m,metalness:u,emissive:new J(i),emissiveIntensity:.02})),C=t(new le({color:new J(h),roughness:.3,metalness:d,emissive:new J(h),emissiveIntensity:.04})),p=M*.78,k=t(new Pe(w,p,I)),W=new L(k,g);W.position.y=p*.5,W.castShadow=!0,W.receiveShadow=!0,b.add(W);const P=t(new le({color:new J("#1d1418"),roughness:.92,metalness:.04})),D=new L(t(new Qt(w*.88,I*.88)),P);D.rotation.x=-Math.PI/2,D.position.y=p+.002,b.add(D);const T=n==="gift-red"?"#ff7c6e":n==="gift-green"?"#66f2ba":"#ffdd82",O=t(new et({map:o,color:new J(T),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,blending:He})),K=new L(t(new Qt(w*.92,I*.92)),O);K.rotation.x=-Math.PI/2,K.position.y=p+.006,b.add(K);const $=t(new Lt({map:o,color:new J(T),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,blending:He})),oe=new Bt($);oe.position.set(0,p+.34,0),oe.scale.set(w*2.1,w*2.1,1),b.add(oe);const V=Math.min(w,I)*.17,j=t(new Pe(V,p+.008,I+.014)),ue=new L(j,C);ue.position.y=p*.5,b.add(ue);const A=t(new Pe(w+.014,p+.008,V)),Q=new L(A,C);Q.position.y=p*.5,b.add(Q);const F=new se;F.position.set(0,p,-I*.5),b.add(F);const G=new se;G.position.set(0,0,I*.5),F.add(G);const _=M*.26,v=w+.042,E=I+.042,Z=t(new Pe(v,_,E)),H=new L(Z,g);H.position.y=_*.42,H.castShadow=!0,H.receiveShadow=!0,G.add(H);const he=t(new Pe(V*1.04,_+.012,E+.014)),we=new L(he,C);we.position.y=_*.42,G.add(we);const Me=t(new Pe(v+.014,_+.012,V*1.04)),de=new L(Me,C);de.position.y=_*.42,G.add(de);const me=_*.92+.015,Ce=new se;Ce.position.y=me,G.add(Ce);const pe=t(new xe(V*.52,10,8)),ge=new L(pe,C);ge.scale.set(1.1,.85,1.1),ge.position.y=.025,Ce.add(ge);const qe=t(new Ve(V*.92,V*.27,8,18)),De=[{yRot:0,tilt:.46,scaleX:1.25,scaleY:.72,scaleZ:.62,rOff:V*.82},{yRot:Math.PI,tilt:.46,scaleX:1.25,scaleY:.72,scaleZ:.62,rOff:V*.82},{yRot:Math.PI*.5,tilt:.54,scaleX:1.05,scaleY:.64,scaleZ:.56,rOff:V*.7},{yRot:-Math.PI*.5,tilt:.54,scaleX:1.05,scaleY:.64,scaleZ:.56,rOff:V*.7}];for(const Se of De){const Ye=new se;Ye.rotation.y=Se.yRot;const $e=new L(qe,C);$e.scale.set(Se.scaleX,Se.scaleY,Se.scaleZ),$e.position.set(Se.rOff,.048,0),$e.rotation.z=Se.tilt,$e.castShadow=!0,Ye.add($e),Ce.add(Ye)}const ke=t(new Pe(V*.72,.012,Math.min(w,I)*.34));for(const Se of[-1,1]){const Ye=new L(ke,C);Ye.position.set(Se*V*.55,.012,Se*V*.85),Ye.rotation.y=Se*.52,Ye.rotation.x=.08*Se,Ce.add(Ye)}return b.traverse(Se=>{Se.isMesh&&Se!==K&&Se!==D&&(Se.userData.hotspotId=n,s.push(Se))}),{id:n,root:l,body:b,lidGroup:F,boxMat:g,auraMat:S,innerGlowMat:O,openHaloMat:$,openHaloSprite:oe,basePos:new fe(a[0],f,a[2]),baseH:p,height:M,hoverFactor:0,openProgress:0,targetOpen:0,lidPulseTimer:-1,lidPulseDuration:0,lidPulsePeak:0,effectTimer:-1,effectDelay:0}}function H0(e,t,o,s,n){const r=nt(-3.2,-2.1),i=new se;i.name="CozyCabin",i.position.set(-3.2,r,-2.1),i.rotation.y=.72;const m=t(new le({color:"#4d2f1f",roughness:.86,metalness:.04})),u=t(new le({color:"#784a2d",roughness:.82,metalness:.04})),h=t(new le({color:"#8f5b38",roughness:.78,metalness:.05})),d=t(new le({color:"#3b2419",roughness:.88,metalness:.05})),w=t(new le({color:"#6b727d",roughness:.92,metalness:.04})),M=t(new le({color:"#eef5fc",roughness:.72,metalness:.05})),I=t(new le({color:"#ccebff",roughness:.16,metalness:.12,transparent:!0,opacity:.82})),f=t(new le({color:"#242930",roughness:.52,metalness:.65})),l=t(new le({color:"#dfb152",roughness:.34,metalness:.72})),y=t(new le({color:"#ffce78",emissive:new J("#ff9d3b"),emissiveIntensity:.35,roughness:.25,metalness:.05})),S=t(new le({color:"#ffe09e",emissive:new J("#ffb14a"),emissiveIntensity:.35,roughness:.2})),B=1.85,b=1.18,g=1.55,C=t(new Pe(B+.18,.36,g+.2)),p=new L(C,w);p.position.y=.02,p.receiveShadow=!0,p.castShadow=!0,i.add(p);const k=t(new Pe(B-.06,b,g-.06)),W=new L(k,m);W.position.y=.2+b*.5,W.castShadow=!0,W.receiveShadow=!0,i.add(W);const P=.088,D=7,T=t(new _e(P,P,B+.26,8));T.rotateZ(Math.PI/2);const O=t(new _e(P,P,g+.26,8));O.rotateX(Math.PI/2);for(let te=0;te<D;te++){const ae=.26+te*(b/D),ye=te%2===0?u:h,Fe=new L(T,ye);Fe.position.set(0,ae,g*.5),Fe.castShadow=!0,Fe.receiveShadow=!0,i.add(Fe);const Te=new L(T,ye);Te.position.set(0,ae,-g*.5),Te.castShadow=!0,Te.receiveShadow=!0,i.add(Te);const Ze=ae+P*.42;if(Ze<.22+b){const Je=new L(O,ye);Je.position.set(-B*.5,Ze,0),Je.castShadow=!0,i.add(Je);const Ie=new L(O,ye);Ie.position.set(B*.5,Ze,0),Ie.castShadow=!0,i.add(Ie)}}const K=new on;K.moveTo(-B*.52,0),K.lineTo(B*.52,0),K.lineTo(0,.86),K.closePath();const $=t(new nn(K,{depth:g,bevelEnabled:!1}));$.translate(0,0,-g*.5);const oe=new L($,u);oe.position.y=.2+b-.02,oe.castShadow=!0,oe.receiveShadow=!0,i.add(oe);const V=new se;V.position.y=.2+b,i.add(V);const j=Math.atan2(.86,B*.52),ue=Math.hypot(.86,B*.52)+.34,A=g+.58,Q=t(new Pe(ue,.09,A)),F=t(new Pe(ue+.08,.17,A+.1)),G=t(new _e(.095,.085,A+.1,10));G.rotateX(Math.PI/2);for(const te of[-1,1]){const ae=new se;ae.position.set(0,.88,0),ae.rotation.z=te*-j;const ye=new L(Q,d);ye.position.set(te*(ue*.48),-.02,0),ye.castShadow=!0,ye.receiveShadow=!0,ae.add(ye);const Fe=new L(F,M);Fe.position.set(te*(ue*.48),.105,0),Fe.castShadow=!0,Fe.receiveShadow=!0,ae.add(Fe);const Te=new L(G,M);Te.position.set(te*(ue*.96),.075,0),Te.scale.set(1.15,.95,1),ae.add(Te);const Ze=e?5:7,Je=t(new io(.024,.15,5));for(let Ie=0;Ie<Ze;Ie++){const z=((Ie+.5)/Ze-.5)*(A-.25),ne=.72+Ie*37%10*.065,re=new L(Je,I),Le=te*(Math.cos(j)*ue*.95),Oe=.88-Math.sin(j)*ue*.95-.05;re.position.set(Le,Oe-.06*ne,z),re.rotation.x=Math.PI,re.scale.set(1,ne,1),V.add(re)}V.add(ae)}const _=t(new _e(.135,.135,A+.12,12));_.rotateX(Math.PI/2);const v=new L(_,M);v.position.set(0,.97,0),v.scale.set(1.25,.85,1),v.castShadow=!0,V.add(v);const E=g*.5+.28,Z=t(new Pe(1.12,.16,.58)),H=new L(Z,m);H.position.set(-.22,.14,E),H.castShadow=!0,H.receiveShadow=!0,i.add(H);const he=t(new Pe(.76,.1,.24)),we=new L(he,h);we.position.set(-.22,.05,E+.34),we.receiveShadow=!0,i.add(we);const Me=t(new _e(.042,.048,.96,7));for(const te of[-.68,.24]){const ae=new L(Me,m);ae.position.set(te,.68,E+.2),ae.castShadow=!0,i.add(ae)}const de=t(new Pe(1.06,.07,.09)),me=new L(de,m);me.position.set(-.22,1.14,E+.2),i.add(me);const Ce=t(new Pe(1.18,.09,.64)),pe=new L(Ce,d);pe.position.set(-.22,1.21,E+.02),pe.rotation.x=.22,pe.castShadow=!0,i.add(pe);const ge=t(new Pe(1.22,.11,.66)),qe=new L(ge,M);qe.position.set(-.22,1.29,E+.02),qe.rotation.x=.22,i.add(qe);const De=t(new Pe(.56,.88,.08)),ke=new L(De,d);ke.position.set(-.26,.64,g*.5+.05),i.add(ke);const Se=t(new Pe(.46,.8,.07)),Ye=new L(Se,h);Ye.position.set(-.26,.63,g*.5+.07),i.add(Ye);const $e=t(new xe(.028,8,8)),st=new L($e,l);st.position.set(-.1,.58,g*.5+.12),i.add(st);const ze=t(new le({color:"#1f5e3b",roughness:.82})),wt=t(new le({color:"#b81d2c",roughness:.55})),Et=t(new Ve(.1,.032,7,14)),at=new L(Et,ze);at.position.set(-.26,.78,g*.5+.115),i.add(at);const jt=t(new xe(.032,7,7)),Jt=new L(jt,wt);Jt.position.set(-.26,.68,g*.5+.125),Jt.scale.set(1.4,.85,.7),i.add(Jt);const ct=new se;ct.position.set(.08,1.02,E+.19),i.add(ct);const vo=t(new _e(.01,.01,.13,5)),Dt=new L(vo,f);Dt.position.y=.06,ct.add(Dt);const xo=t(new io(.075,.065,6)),Mo=new L(xo,f);Mo.position.y=-.01,ct.add(Mo);const ro=t(new _e(.052,.044,.11,6)),bo=new L(ro,S);bo.position.y=-.09,ct.add(bo);const Lo=t(new _e(.058,.042,.028,6)),co=new L(Lo,f);co.position.y=-.155,ct.add(co);const zt=t(new Lt({map:o,color:new J("#ffbe66"),transparent:!0,opacity:.2,depthWrite:!1,blending:He})),xt=new Bt(zt);xt.position.set(0,-.09,0),xt.scale.set(.62,.62,1),ct.add(xt);function Ht(te,ae,ye,Fe=0){const Te=new se;Te.position.set(ye[0],ye[1],ye[2]),Te.rotation.y=Fe;const Ze=new L(t(new Pe(te+.09,ae+.09,.07)),d);Te.add(Ze);const Je=new L(t(new Qt(te,ae)),y);Je.position.z=.038,Te.add(Je);const Ie=new L(t(new Pe(.032,ae+.02,.03)),d);Ie.position.z=.045,Te.add(Ie);const ot=new L(t(new Pe(te+.02,.032,.03)),d);ot.position.z=.045,Te.add(ot);const z=new L(t(new Pe(te+.14,.055,.12)),m);z.position.set(0,-ae*.5-.04,.03),Te.add(z);const ne=new L(t(new Pe(te+.13,.048,.11)),M);ne.position.set(0,-ae*.5-.005,.04),Te.add(ne),i.add(Te)}Ht(.42,.42,[.46,.78,g*.5+.06],0),Ht(.56,.46,[B*.5+.06,.78,.02],Math.PI/2),Ht(.42,.38,[-B*.5-.06,.78,-.05],-Math.PI/2);const je=new L(t(new Ve(.145,.028,7,16)),d);je.position.set(0,.2+b+.34,g*.5+.035),i.add(je);const x=new L(t(new yo(.138,16)),y);x.position.set(0,.2+b+.34,g*.5+.03),i.add(x);const N=t(new et({map:o,color:new J("#ffaa4c"),transparent:!0,opacity:.1,depthWrite:!1,blending:He})),U=new L(t(new Qt(2.1,1.8)),N);U.rotation.x=-Math.PI/2,U.position.set(.15,.035,g*.5+1.05),i.add(U);const Y=new L(t(new Qt(1.75,1.55)),N);Y.rotation.x=-Math.PI/2,Y.position.set(B*.5+.85,.035,.05),i.add(Y);const X=-.44,ce=-.22,Be=t(new Pe(.36,1.15,.36)),Ge=new L(Be,w);Ge.position.set(X,1.75,ce),Ge.castShadow=!0,i.add(Ge);const Ke=t(new Pe(.44,.1,.44)),We=new L(Ke,w);We.position.set(X,2.34,ce),i.add(We);const rt=t(new Pe(.45,.065,.45)),lt=new L(rt,M);lt.position.set(X,2.41,ce),i.add(lt);const ft=t(new Pe(.24,.04,.24)),tt=t(new et({color:"#181416"})),it=new L(ft,tt);it.position.set(X,2.445,ce),i.add(it),i.traverse(te=>{te.isMesh&&te!==U&&te!==Y&&(te.userData.hotspotId="cabin",n.push(te))});const mt=new fe(X,2.48,ce),R=[],ee=e?8:11;for(let te=0;te<ee+5;te++){const ae=te>=ee,ye=t(new Lt({map:s,color:new J("#dfe8f5"),transparent:!0,opacity:0,depthWrite:!1})),Fe=new Bt(ye);i.add(Fe),R.push({sprite:Fe,mat:ye,isExtra:ae,age:ae?99:te/ee*4.4,life:4.4+te%3*.45,driftX:.14+te%4*.05,driftZ:-.06+(te+1)%3*.06,wobblePhase:te*1.37})}return{cabinRoot:i,windowMat:y,lanternGlassMat:S,porchHalo:xt,porchHaloMat:zt,spillMat:N,smokeOrigin:mt,smokePuffs:R,effectTimer:-1,hoverFactor:0,porchWorldPos:new fe(-3.2+.55,r+.9,-2.1+.65)}}function N0(e,t){const o=new se;o.name="LampPathFences";const s=e(new le({color:"#212730",roughness:.45,metalness:.72})),n=e(new le({color:"#eef5fc",roughness:.75,metalness:.04})),a=e(new le({color:"#88a4bd",emissive:new J("#ffb347"),emissiveIntensity:.05,roughness:.22,metalness:.08})),c=e(new et({color:"#fff2cc"})),r=2.9,i=-.5,m=nt(r,i),u=new se;u.position.set(r,m,i),u.rotation.y=-.45,o.add(u);const h=new L(e(new _e(.16,.22,.28,8)),s);h.position.y=.06,h.castShadow=!0,u.add(h);const d=new L(e(new _e(.11,.15,.24,8)),s);d.position.y=.28,u.add(d);const w=new L(e(new _e(.045,.072,1.85,8)),s);w.position.y=1.28,w.castShadow=!0,u.add(w);const M=new L(e(new Ve(.075,.022,6,12)),s);M.rotation.x=Math.PI/2,M.position.y=1.98,u.add(M);const I=new L(e(new Pe(.28,.036,.036)),s);I.position.set(-.08,2.02,0),u.add(I);const f=2.22,l=new L(e(new _e(.14,.08,.08,6)),s);l.position.y=f-.14,u.add(l);const y=new L(e(new _e(.165,.115,.34,6)),a);y.position.y=f+.04,u.add(y);const S=new L(e(new xe(.045,8,8)),c);S.position.y=f+.03,u.add(S);const B=e(new _e(.011,.011,.36,5));for(let A=0;A<6;A++){const Q=A/6*Math.PI*2,F=new L(B,s);F.position.set(Math.cos(Q)*.145,f+.04,Math.sin(Q)*.145),F.rotation.z=-Math.cos(Q)*.14,F.rotation.x=Math.sin(Q)*.14,u.add(F)}const b=new L(e(new io(.22,.17,6)),s);b.position.y=f+.29,b.castShadow=!0,u.add(b);const g=new L(e(new io(.21,.14,7)),n);g.position.y=f+.34,g.scale.set(1.06,.85,1.06),u.add(g);const C=new L(e(new xe(.035,7,7)),s);C.position.y=f+.42,u.add(C);const p=e(new Lt({map:t,color:new J("#ffbe60"),transparent:!0,opacity:.04,depthWrite:!1,blending:He})),k=new Bt(p);k.position.set(0,f+.04,0),k.scale.set(1.55,1.55,1),u.add(k);const W=e(new et({map:t,color:new J("#ffb555"),transparent:!0,opacity:.02,depthWrite:!1,blending:He})),P=new L(e(new yo(1.75,24)),W);P.rotation.x=-Math.PI/2,P.position.y=.03,u.add(P);const D=[[2.32,2.38,.26,.18],[2.52,1.72,.24,-.12],[2.48,1.04,.27,.25],[2.32,.36,.25,-.22],[2.16,-.34,.27,.14],[1.92,-1.02,.24,.42],[1.46,-1.62,.27,-.3],[.82,-2.02,.25,.18],[.1,-2.18,.26,-.16],[-.62,-2.08,.25,.35],[-1.3,-1.78,.27,-.12],[-1.88,-1.32,.25,.22]],T=e(new le({color:"#6b7584",roughness:.9,metalness:.04})),O=e(new le({color:"#7a736c",roughness:.88,metalness:.04})),K=e(new _e(1,1.08,.09,7)),$=new fe(0,1,0);D.forEach(([A,Q,F,G],_)=>{const v=nt(A,Q),E=new L(K,_%2===0?T:O);E.position.set(A,v+.015,Q),E.scale.set(F*1.15,1,F*.88);const Z=D0(A,Q),H=new $s().setFromUnitVectors($,Z);E.quaternion.copy(H),E.rotateY(G),E.receiveShadow=!0,o.add(E)});const oe=e(new le({color:"#654632",roughness:.88,metalness:.02})),V=e(new _e(.052,.062,.62,6)),j=e(new xe(.068,8,6));function ue(A){const Q=new se;for(let F=0;F<A.length;F++){const[G,_]=A[F],v=nt(G,_),E=new L(V,oe);E.position.set(G,v+.24,_),E.rotation.z=(F%2*2-1)*.04,E.castShadow=!0,Q.add(E);const Z=new L(j,n);if(Z.position.set(G,v+.56,_),Z.scale.set(1.15,.65,1.15),Q.add(Z),F<A.length-1){const[H,he]=A[F+1],we=nt(H,he),Me=new fe(G,v,_),de=new fe(H,we,he),me=Me.distanceTo(de),Ce=Me.clone().add(de).multiplyScalar(.5),pe=Math.atan2(H-G,he-_),ge=-Math.atan2(we-v,Math.hypot(H-G,he-_));for(const qe of[.22,.42]){const De=new L(e(new Pe(.055,.065,me)),oe);if(De.position.set(Ce.x,Ce.y+qe,Ce.z),De.rotation.order="YXZ",De.rotation.y=pe,De.rotation.x=ge,De.castShadow=!0,Q.add(De),qe>.35){const ke=new L(e(new Pe(.072,.042,me*.94)),n);ke.position.set(Ce.x,Ce.y+qe+.045,Ce.z),ke.rotation.order="YXZ",ke.rotation.y=pe,ke.rotation.x=ge,Q.add(ke)}}}}o.add(Q)}return ue([[-1.45,-4.35],[-.58,-4.55],[.32,-4.52],[1.18,-4.3]]),ue([[2.65,-3.72],[3.42,-3.22],[4.04,-2.54]]),{envGroup:o,lanternGlassMat:a,filamentMat:c,lampHalo:k,lampHaloMat:p,lampPoolMat:W}}function Y0(e,t,o){const a=nt(-1.6,1.55),c=new se;c.name="WishMailbox",c.position.set(-1.6,a,1.55),c.rotation.y=.28;const r=e(new yo(.68,24)),i=e(new et({map:t,color:new J("#ffd07a"),transparent:!0,opacity:0,depthWrite:!1,blending:He})),m=new L(r,i);m.rotation.x=-Math.PI/2,m.position.y=.018,c.add(m);const u=new se;c.add(u);const h=e(new le({color:"#613d26",roughness:.84,metalness:.04})),d=e(new le({color:"#a81e2c",roughness:.38,metalness:.22,emissive:new J("#6b1018"),emissiveIntensity:.04})),w=e(new le({color:"#e2b755",roughness:.3,metalness:.72})),M=e(new le({color:"#eef5fc",roughness:.72,metalness:.04})),I=e(new le({color:"#1d5b3b",roughness:.8})),f=e(new le({color:"#fff1c2",emissive:new J("#ffb84d"),emissiveIntensity:.2,roughness:.2})),l=new L(e(new xe(.24,12,8)),M);l.scale.set(1.15,.38,1.15),l.position.y=.02,l.receiveShadow=!0,u.add(l);const y=new L(e(new _e(.056,.068,.76,8)),h);y.position.y=.36,y.castShadow=!0,u.add(y);const S=new L(e(new Pe(.24,.05,.42)),h);S.position.y=.72,u.add(S);const B=new L(e(new Pe(.05,.24,.05)),h);B.position.set(0,.62,.11),B.rotation.x=.72,u.add(B);const b=new L(e(new Ve(.092,.036,7,14)),I);b.rotation.x=Math.PI/2,b.position.y=.63,u.add(b);const g=e(new xe(.021,7,7));for(let me=0;me<6;me++){const Ce=me/6*Math.PI*2,pe=new L(g,f);pe.position.set(Math.cos(Ce)*.112,.635+me%2*.015,Math.sin(Ce)*.112),u.add(pe)}const C=.28,p=.19,k=.46,W=C*.5,P=new L(e(new Pe(C,p,k)),d);P.position.y=.84,P.castShadow=!0,P.receiveShadow=!0,u.add(P);const D=new on;D.absarc(0,0,W,0,Math.PI,!1),D.lineTo(W,0);const T=e(new nn(D,{depth:k,bevelEnabled:!1,curveSegments:16}));T.translate(0,0,-k*.5);const O=new L(T,d);O.position.y=.935,O.castShadow=!0,O.receiveShadow=!0,u.add(O);const K=new on;K.moveTo(-W-.008,-p*.5-.004),K.lineTo(W+.008,-p*.5-.004),K.lineTo(W+.008,p*.5),K.absarc(0,p*.5,W+.008,0,Math.PI,!1),K.closePath();const $=e(new nn(K,{depth:.022,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:2,curveSegments:14})),oe=new L($,d);oe.position.set(0,.84,k*.5-.004),oe.castShadow=!0,u.add(oe);const V=new L(e(new Pe(C+.026,.026,k+.024)),w);V.position.y=.755,u.add(V);const j=new L(e(new Pe(.082,.024,.032)),w);j.position.set(0,.98,k*.5+.022),u.add(j);const ue=new L(e(new Pe(.14,.018,.016)),w);ue.position.set(0,.89,k*.5+.022),u.add(ue);const A=W-.004,Q=W+.036,F=.34,G=Math.PI-.34,_=new on;_.absarc(0,0,Q,F,G,!1),_.absarc(0,0,A,G,F,!0),_.closePath();const v=e(new nn(_,{depth:k+.018,bevelEnabled:!0,bevelThickness:.014,bevelSize:.011,bevelSegments:3,curveSegments:14}));v.translate(0,0,-.47800000000000004*.5);const E=new L(v,M);E.position.y=.936,E.castShadow=!0,E.receiveShadow=!0,u.add(E);const Z=new se;Z.position.set(C*.5+.016,.88,.05),u.add(Z);const H=new L(e(new _e(.018,.018,.032,8)),w);H.rotation.z=Math.PI/2,Z.add(H);const he=new L(e(new Pe(.016,.028,.17)),w);he.position.set(.012,0,-.08),Z.add(he);const we=e(new le({color:"#d92638",roughness:.36,metalness:.16,emissive:new J("#7a121c"),emissiveIntensity:.12})),Me=new L(e(new Pe(.02,.076,.082)),we);Me.position.set(.014,.032,-.155),Z.add(Me);const de=new L(e(new Pe(.56,1.16,.64)),e(new et({visible:!1})));return de.position.y=.58,u.add(de),V0(u,"mailbox",o),{root:c,bodyGroup:u,flagPivot:Z,auraMat:i,bulbMat:f,redPaintMat:d,launchPos:new fe(-1.6,a+1.04,1.55),hoverFactor:0,flagTimer:-1}}function Z0(e){const t=new se;t.name="PerimeterPines";const o=e(new le({color:"#4c3222",roughness:.9,metalness:.02})),s=[e(new le({color:"#174938",roughness:.84,metalness:.03})),e(new le({color:"#1e5740",roughness:.82,metalness:.03})),e(new le({color:"#133d33",roughness:.86,metalness:.03}))],n=e(new le({color:"#ebf3fc",roughness:.74,metalness:.04})),a=e(new _e(.07,.11,.5,7)),c=e(new io(1,1,9)),r=e(new io(.86,.56,9));[{x:-5.35,z:1.55,s:.88,lean:.03},{x:-6.15,z:.35,s:1.12,lean:-.02},{x:-5.65,z:-1.15,s:1.24,lean:.02},{x:-5.65,z:-2.85,s:1.05,lean:-.03},{x:-4.45,z:-4.45,s:1.32,lean:.02},{x:-2.85,z:-5.25,s:1.18,lean:-.02},{x:-1.35,z:-5.85,s:1.42,lean:.01},{x:.18,z:-6.05,s:1.28,lean:-.02},{x:1.65,z:-5.65,s:1.36,lean:.03},{x:2.95,z:-5.05,s:1.04,lean:-.02},{x:4.35,z:-4.15,s:1.26,lean:.02},{x:5.35,z:-2.75,s:1.16,lean:-.03},{x:5.85,z:-1.15,s:1.3,lean:.02},{x:5.55,z:.45,s:.98,lean:-.02},{x:4.85,z:1.72,s:.84,lean:.03}].forEach((w,M)=>{const I=nt(w.x,w.z),f=new se;f.position.set(w.x,I-.08,w.z),f.rotation.y=M*1.17,f.rotation.z=w.lean;const l=w.s,y=s[M%s.length],S=new L(a,o);S.scale.set(l,l,l),S.position.y=.24*l,S.castShadow=!0,f.add(S);const B=[{y:.78,r:.78,h:.92},{y:1.3,r:.62,h:.82},{y:1.76,r:.45,h:.7},{y:2.15,r:.28,h:.52}];for(let b=0;b<B.length;b++){const g=B[b],C=new L(c,y);C.scale.set(g.r*l,g.h*l,g.r*l),C.position.y=g.y*l,C.rotation.y=b*.55,C.castShadow=!0,C.receiveShadow=!0,f.add(C);const p=new L(r,n);p.scale.set(g.r*.9*l,g.h*.78*l,g.r*.9*l),p.position.y=(g.y+g.h*.19)*l,p.rotation.y=b*.55+.2,p.receiveShadow=!0,f.add(p)}t.add(f)});const m=e(new le({color:"#5c6675",roughness:.92,metalness:.03})),u=e(new js(.24,0)),h=e(new xe(.22,8,6,0,Math.PI*2,0,Math.PI*.55)),d=[[-2,-3.55,1.15],[-4.35,-.85,.95],[3.85,-1.65,1.1],[1.85,-3.65,.85],[-3.75,1.35,.8]];for(const[w,M,I]of d){const f=nt(w,M),l=new se;l.position.set(w,f+.04,M),l.rotation.y=w*1.4,l.scale.set(I*1.15,I*.72,I);const y=new L(u,m);y.castShadow=!0,y.receiveShadow=!0,l.add(y);const S=new L(h,n);S.position.y=.06,l.add(S),t.add(l)}return t}function X0(e,t){const o=new Float32Array(e*3),s=new Float32Array(e),n=new Float32Array(e),a=new Float32Array(e*3),c=Array.from({length:e},()=>({active:!1,x:0,y:-50,z:0,vx:0,vy:0,vz:0,age:0,life:1,size:4,r:1,g:.88,b:.55})),r=t(new ht);r.setAttribute("position",new Ee(o,3)),r.setAttribute("aAlpha",new Ee(s,1)),r.setAttribute("aSize",new Ee(n,1)),r.setAttribute("aColor",new Ee(a,3));const i=t(new kt({uniforms:{uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
        attribute float aAlpha;
        attribute float aSize;
        attribute vec3 aColor;
        uniform float uPixelRatio;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vAlpha = aAlpha;
          vColor = aColor;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uPixelRatio * (11.5 / max(-mv.z, 1.0));
        }
      `,fragmentShader:`
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          if (vAlpha <= 0.005) discard;
          vec2 p = gl_PointCoord - 0.5;
          float d = length(p);
          if (d > 0.5) discard;
          float core = exp(-d * d * 22.0);
          float star = exp(-abs(p.x) * 18.0) * exp(-abs(p.y) * 5.0)
                     + exp(-abs(p.y) * 18.0) * exp(-abs(p.x) * 5.0);
          float a = clamp(core + star * 0.4, 0.0, 1.0) * vAlpha;
          gl_FragColor = vec4(vColor, a);
        }
      `,transparent:!0,depthWrite:!1,blending:He})),m=new ao(r,i);m.frustumCulled=!1;let u=0;function h(w,M,I,f,l,y,S,B,b="#ffd878"){const g=c[u];u=(u+1)%e;const C=new J(b);g.active=!0,g.x=w,g.y=M,g.z=I,g.vx=f,g.vy=l,g.vz=y,g.age=0,g.life=S,g.size=B,g.r=C.r,g.g=C.g,g.b=C.b}function d(w){let M=!1;for(let I=0;I<e;I++){const f=c[I];if(!f.active){s[I]!==0&&(s[I]=0,M=!0);continue}if(f.age+=w,f.age>=f.life){f.active=!1,s[I]=0,o[I*3+1]=-50,M=!0;continue}const l=f.age/f.life;f.vy-=w*.45,f.vx*=1-w*.85,f.vz*=1-w*.85,f.x+=f.vx*w,f.y+=f.vy*w,f.z+=f.vz*w,o[I*3]=f.x,o[I*3+1]=f.y,o[I*3+2]=f.z,s[I]=Math.sin(l*Math.PI)*(1-l*.35),n[I]=f.size*(.65+.55*(1-l)),a[I*3]=f.r,a[I*3+1]=f.g,a[I*3+2]=f.b,M=!0}M&&(r.attributes.position.needsUpdate=!0,r.attributes.aAlpha.needsUpdate=!0,r.attributes.aSize.needsUpdate=!0,r.attributes.aColor.needsUpdate=!0)}return{points:m,spawn:h,update:d}}function Q0({compact:e=!1}={}){const t=new se;t.name="CozyCourtyard";const o=[],s=x=>(o.push(x),x),n=[],a=s(W0("rgba(255, 244, 210, 1)","rgba(255, 190, 96, 0.48)","rgba(255, 160, 60, 0)")),c=s(O0(e?128:256)),r=s(_0(96)),{islandGroup:i,glintMat:m}=q0(e,s,c);t.add(i);const u=[{id:"gift-gold",pos:[1.22,0,1.68],rotY:.34,size:[.52,.42,.52],boxColor:"#d7b164",boxRough:.38,boxMetal:.32,ribbonColor:"#fff6e6",ribbonMetal:.14},{id:"gift-red",pos:[1.84,0,1.42],rotY:-.26,size:[.46,.52,.44],boxColor:"#9c1b2c",boxRough:.62,boxMetal:.08,ribbonColor:"#e7ba4e",ribbonMetal:.48},{id:"gift-green",pos:[1.54,0,2.08],rotY:.68,size:[.42,.34,.38],boxColor:"#1c6b4d",boxRough:.52,boxMetal:.12,ribbonColor:"#ecd08f",ribbonMetal:.36}],h=new Map;for(const x of u){const N=U0(x,s,a,n);t.add(N.root),h.set(x.id,N)}const d=H0(e,s,a,r,n);t.add(d.cabinRoot);const w=N0(s,a);t.add(w.envGroup);const M=Y0(s,a,n);t.add(M.root);const I=Z0(s);t.add(I);const f=X0(e?140:220,s);t.add(f.points);const l=h.get("gift-gold"),y=new se;y.name="BlindBoxPreviewAnchor",y.position.set(0,l.baseH+.5,0),l.root.add(y);const S=new Po("#fff4e2",0,3.3,1.55);S.position.set(.28,l.baseH+1.12,.92),l.root.add(S);const B=s(new Lt({map:a,color:new J("#ffe088"),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,blending:He})),b=new Bt(B);b.position.set(0,.25,0),b.scale.set(1.15,1.15,1),y.add(b);const g=new se;g.position.set(0,.28,0),g.visible=!1;const C=s(new et({color:new J("#ffe68a"),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,blending:He})),p=new L(s(new Ve(.42,.011,8,40)),C);p.rotation.x=Math.PI*.42,g.add(p);const k=new L(s(new Ve(.35,.008,8,36)),C);k.rotation.x=-Math.PI*.36,k.rotation.y=.5,g.add(k);const W=s(new Do(.026,0));for(let x=0;x<6;x++){const N=x/6*Math.PI*2,U=new L(W,C);U.position.set(Math.cos(N)*.44,Math.sin(N)*.14,Math.sin(N)*.44),g.add(U)}y.add(g);const P={id:null,isSecret:!1,model:null,age:0},D={snowman:{pos:[-2.62,2.05],yaw:.42},cocoa:{camOffset:[-.52,.96,1.78]},reindeer:{camOffset:[.12,.96,1.88]},candycane:{pos:[3.05,.92]},snowglobe:{pos:[-1.78,-.58],camOffset:[-.28,.96,1.82]}},T=new Map(At.map(x=>[x.id,x])),O=new se;O.name="PlacedCollectibles",t.add(O);const K=s(new yo(.42,24)),$=s(new _e(.29,.29,.68,12)),oe=s(new et({transparent:!0,opacity:0,depthWrite:!1})),V=new Map,j=new Map;function ue(x){const N=D[x.id],[U,Y]=N?.pos||x.slotPos,X=typeof N?.yaw=="number"?N.yaw:x.slotYaw||0;return{x:U,y:nt(U,Y),z:Y,yaw:X}}function A(x){if(!x||x.length===0)return;const N=new Set(x);for(let U=n.length-1;U>=0;U--)N.has(n[U])&&n.splice(U,1)}function Q(x,N){let U=(N-x)%(Math.PI*2);return U>Math.PI&&(U-=Math.PI*2),U<-Math.PI&&(U+=Math.PI*2),U}function F(x,N,U,Y,X,ce=[.45,.95],Be=[.75,1.4]){for(let Ge=0;Ge<Y;Ge++){const Ke=Ge/Y*Math.PI*2+Math.random()*.35,We=ce[0]+Math.random()*(ce[1]-ce[0]),rt=Be[0]+Math.random()*(Be[1]-Be[0]);f.spawn(x+Math.cos(Ke)*.14,N+.08,U+Math.sin(Ke)*.14,Math.cos(Ke)*We,rt,Math.sin(Ke)*We,.95+Math.random()*.45,3.4+Math.random()*2.4,X[Ge%X.length])}}function G(){l.targetOpen=0,P.model&&(y.remove(P.model.group),P.model.dispose(),P.model=null),P.id=null,P.isSecret=!1,P.age=0,B.opacity=0,g.visible=!1,C.opacity=0}function _(x){const N=T.get(x);if(!N)return;P.model&&(y.remove(P.model.group),P.model.dispose(),P.model=null);const U=Pn(x);U.group.scale.setScalar(.05),y.add(U.group),P.id=x,P.isSecret=!!N.isSecret,P.model=U,P.age=0,g.visible=P.isSecret,C.opacity=0,l.targetOpen=1,l.effectDelay=0,l.effectTimer=-1,F(l.basePos.x,l.basePos.y+l.baseH+.05,l.basePos.z,P.isSecret?e?26:38:e?18:26,P.isSecret?["#fff4b8","#ffd24d","#ffffff","#ffba42"]:["#ffe89e","#ffc860","#fff8de"],P.isSecret?[.55,1.35]:[.4,.95],P.isSecret?[1.25,2.45]:[1.1,2.05]),P.isSecret&&F(l.basePos.x,l.basePos.y+l.baseH+.65,l.basePos.z,e?14:22,["#fff8d6","#ffda66","#ffe999"],[.35,.85],[.4,1.2])}function v(){const x=h.get("gift-red");x&&(x.effectDelay=0,x.effectTimer=0,x.lidPulseTimer=0,x.lidPulseDuration=1.15,x.lidPulsePeak=.82,F(x.basePos.x,x.basePos.y+x.height+.04,x.basePos.z,e?18:26,["#ff5470","#ffd872","#fff2cc"],[.42,.92],[1.15,2.1]))}function E(){const x=h.get("gift-green");if(!x)return;x.effectDelay=0,x.effectTimer=0,x.lidPulseTimer=0,x.lidPulseDuration=1.95,x.lidPulsePeak=1.42;const N=e?22:34,U=["#4cf2b6","#ffe07a","#e8fff6"];for(let Y=0;Y<N;Y++){const X=Math.random()*Math.PI*2,ce=.16+Math.random()*.42;f.spawn(x.basePos.x+(Math.random()-.5)*.14,x.basePos.y+x.baseH+.06,x.basePos.z+(Math.random()-.5)*.14,Math.cos(X)*ce,2.35+Math.random()*1.45,Math.sin(X)*ce,1.05+Math.random()*.5,3.6+Math.random()*2.4,U[Y%U.length])}}function Z(x,N,{animatePop:U=!1,animateSettle:Y=!1}={}){const X=T.get(x);if(!X||V.has(x))return!1;const{x:ce,y:Be,z:Ge,yaw:Ke}=ue(X),We=new se;We.name=`CollectibleSlot_${x}`,We.position.set(ce,Be,Ge),We.rotation.y=Ke;const rt=new et({map:a,color:new J("#ffd685"),transparent:!0,opacity:U||Y?.48:.28,depthWrite:!1,blending:He}),lt=new L(K,rt);lt.rotation.x=-Math.PI/2,lt.position.y=.016,We.add(lt),N.group.position.set(0,0,0),N.group.rotation.set(0,0,0),N.group.scale.setScalar(U?.01:1),We.add(N.group);const ft=`placed:${x}`,tt=new L($,oe);tt.position.y=.34,tt.userData.hotspotId=ft,We.add(tt);const it=[tt];return n.push(tt),N.group.traverse(mt=>{mt.isMesh&&(mt.userData.hotspotId=ft,n.push(mt),it.push(mt))}),O.add(We),V.set(x,{id:x,slotRoot:We,model:N,auraMat:rt,pickableMeshes:it,pos:new fe(ce,Be,Ge),hoverFactor:0,popAge:U?0:10,settleAge:Y?0:10,celebrateDelay:-1,celebrateTimer:-1}),(U||Y)&&F(ce,Be+.04,Ge,e?14:20,["#ffe38c","#fff6d4","#ffbe5c"]),!0}function H(x,N){if(!T.get(x)||V.has(x)||j.has(x))return!1;const Y=Pn(x);return Z(x,Y,{animatePop:N})}function he(x){return H(x,!0)}function we(x,{onLanded:N}={}){const U=T.get(x);if(!U)return N?.(),!1;if(V.has(x)||j.has(x))return G(),N?.(),!1;let Y;const X=new fe;let ce=1.05,Be=l.root.rotation.y;P.model&&P.id===x?(Y=P.model,l.root.updateWorldMatrix(!0,!0),Y.group.getWorldPosition(X),ce=Math.max(.5,Y.group.scale.x||1.05),Be=l.root.rotation.y+Y.group.rotation.y,y.remove(Y.group),P.model=null,P.id=null,P.isSecret=!1,P.age=0,B.opacity=0,g.visible=!1,C.opacity=0,l.targetOpen=0):(G(),Y=Pn(x),X.set(l.basePos.x,l.basePos.y+l.baseH+.5,l.basePos.z));const{x:Ge,y:Ke,z:We,yaw:rt}=ue(U),lt=new fe(Ge,Ke,We);let ft=(X.x+Ge)*.5,tt=(X.z+We)*.5;const it=Math.hypot(ft,tt);if(it<1.95){const R=it>.05?ft/it:.35,ee=it>.05?tt/it:.94;ft=R*1.95,tt=ee*1.95}const mt=new fe(ft,Math.max(X.y,Ke)+1.55,tt);return Y.group.position.copy(X),Y.group.rotation.set(0,Be,0),Y.group.scale.setScalar(ce),O.add(Y.group),j.set(x,{id:x,model:Y,p0:X.clone(),p1:mt,p2:lt,startScale:ce,startYaw:Be,yawDelta:Q(Be,rt),age:0,duration:1.05,trailAccum:0,onLanded:typeof N=="function"?N:null}),F(X.x,X.y,X.z,e?10:14,["#ffe89e","#fff7dc"],[.3,.7],[.45,.95]),!0}function Me(x){if(j.has(x)){const U=j.get(x);j.delete(x);const Y=U.model.group.position.clone();return O.remove(U.model.group),U.model.dispose(),F(Y.x,Y.y+.18,Y.z,e?12:18,["#ffe9a6","#ffffff"]),!0}const N=V.get(x);return N?(V.delete(x),A(N.pickableMeshes),O.remove(N.slotRoot),N.model.dispose(),N.auraMat.dispose(),F(N.pos.x,N.pos.y+.18,N.pos.z,e?12:18,["#ffe9a6","#ffffff"],[.35,.8],[.55,1.2]),!0):!1}function de(){for(const x of j.values())O.remove(x.model.group),x.model.dispose();j.clear()}function me(){de();for(const x of V.values())A(x.pickableMeshes),O.remove(x.slotRoot),x.model.dispose(),x.auraMat.dispose();V.clear()}function Ce(x=[]){if(me(),!!Array.isArray(x))for(const N of x)H(N,!1)}function pe(){return At.map(x=>x.id).filter(x=>V.has(x))}function ge(){return j.size}function qe(){let x=0;for(const N of At){const U=V.get(N.id);U&&(U.celebrateDelay=x*.11,U.celebrateTimer=0,x++)}}const De=s((()=>{const N=document.createElement("canvas");N.width=96,N.height=96;const U=N.getContext("2d"),Y=96*.5,X=U.createRadialGradient(Y,Y,0,Y,Y,Y);X.addColorStop(0,"rgba(255, 255, 255, 1)"),X.addColorStop(.16,"rgba(255, 249, 224, 0.94)"),X.addColorStop(.38,"rgba(255, 220, 128, 0.4)"),X.addColorStop(1,"rgba(255, 190, 90, 0)"),U.fillStyle=X,U.fillRect(0,0,96,96),U.save(),U.translate(Y,Y);const ce=U.createLinearGradient(-Y*.85,0,Y*.85,0);ce.addColorStop(0,"rgba(255, 248, 220, 0)"),ce.addColorStop(.5,"rgba(255, 250, 232, 0.62)"),ce.addColorStop(1,"rgba(255, 248, 220, 0)"),U.fillStyle=ce,U.fillRect(-Y*.85,-1.4,Y*1.7,2.8),U.rotate(Math.PI/2),U.fillRect(-Y*.85,-1.4,Y*1.7,2.8),U.restore();const Be=new Ct(N);return Be.colorSpace=It,Be})()),ke=new se;ke.visible=!1;const Se=new L(s(new Do(.062,0)),s(new et({color:"#fffbf0",toneMapped:!1})));ke.add(Se);const Ye=s(new Lt({map:De,color:new J("#ffe594"),transparent:!0,opacity:.98,depthWrite:!1,toneMapped:!1,blending:He})),$e=new Bt(Ye);$e.scale.set(.82,.82,1),ke.add($e),t.add(ke);const st=M.launchPos.clone(),ze={active:!1,age:0,duration:1.85,trailAccum:0,p0:st,startR:Math.hypot(st.x,st.z),startTheta:Math.atan2(st.z,st.x),p2:new fe(0,4.22,0),onArrived:null};function wt({onArrived:x}={}){M.flagTimer=0,ze.active=!0,ze.age=0,ze.trailAccum=0,ze.onArrived=typeof x=="function"?x:null,ke.visible=!0,ke.position.copy(ze.p0);const N=e?10:14;for(let U=0;U<N;U++){const Y=U/N*Math.PI*2;f.spawn(ze.p0.x,ze.p0.y,ze.p0.z,Math.cos(Y)*.52,.65+Math.random()*.55,Math.sin(Y)*.52,.75+Math.random()*.35,3.2,U%2===0?"#fff7d6":"#ffe28a")}}const Et=[[-1.72,3.65,.72],[1.78,3.78,.58],[-2.15,4.18,-.55],[2.12,4.28,-.62],[-1.58,3.22,-1.18],[1.62,3.32,-1.12],[-.88,4.48,-1.68],[.95,4.42,-1.65]],at=new se;at.name="SkyWishStars",t.add(at);const jt=s(new Do(.056,0)),Jt=s(new et({color:"#fff8de",toneMapped:!1})),ct=Et.map(([x,N,U],Y)=>{const X=new se;X.position.set(x,N,U),X.visible=!1;const ce=new L(jt,Jt);ce.scale.set(.85,1.35,.85),X.add(ce);const Be=s(new Lt({map:De,color:new J(Y%2===0?"#ffe79c":"#fff4cf"),transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1,blending:He})),Ge=new Bt(Be);return Ge.scale.set(.62,.62,1),X.add(Ge),at.add(X),{holder:X,core:ce,glow:Ge,glowMat:Be,baseY:N,phase:Y*1.13+.4,scaleAnim:0,targetVisible:!1}});function vo(x){const N=Math.min(Et.length,Math.max(0,Math.floor(x||0)));for(let U=0;U<ct.length;U++){const Y=ct[U],X=U<N;X&&!Y.targetVisible&&(Y.scaleAnim=.05,Y.holder.visible=!0),Y.targetVisible=X,X||(Y.holder.visible=!1,Y.scaleAnim=0)}}const Dt={tree:{id:"tree",badge:"庭院中央 · 许愿松",title:"星光圣诞树",body:"覆着初雪的松枝轻轻托起漫天暖灯，树梢那颗金星正静静守候着今夜的第一个心愿。",actionLabel:"洒下星光",focusTarget:[0,2.05,0],cameraPos:[.55,2.75,7.6]},gifts:{id:"gifts",badge:"雪地右隅 · 圣诞礼盒",title:"三色礼盒惊喜",body:"金色盲盒藏着冬日小摆件，红色锦匣封存新年好运签，绿色礼盒随时点亮整片雪夜烟花。",actionLabel:"轻晃礼盒",focusTarget:[1.48,.44,1.66],cameraPos:[2.95,1.92,4.45]},"gift-gold":{id:"gift-gold",badge:"金色盲盒礼盒",title:"冬日盲盒小手办",body:"轻轻揭开香槟金礼盒，拆出意想不到的冬日小手办，亲手把它们摆进雪地庭院收藏。",actionLabel:"拆开金色礼盒",focusTarget:[1.22,.72,1.68],cameraPos:[2.52,1.68,3.85]},"gift-red":{id:"gift-red",badge:"红色好运签盒",title:"新年好运灵签",body:"深红丝绒礼盒里藏着十五支冬夜好签——暖心、诗意或趣意，摇出一份新年小确幸。",actionLabel:"抽取新年好运签",focusTarget:[1.84,.36,1.42],cameraPos:[3.15,1.48,3.15]},"gift-green":{id:"gift-green",badge:"绿色烟花礼盒",title:"雪夜庆典烟花",body:"松柏绿礼盒装满金色星火，轻点即可向圣诞夜空发射六轮绚丽烟花，照亮整座覆雪庭院。",actionLabel:"点燃雪夜烟花",focusTarget:[1.54,.28,2.08],cameraPos:[2.82,1.34,3.82]},cabin:{id:"cabin",badge:"暖炉来信 · 圣诞寄语",title:"雪夜木屋的问候",body:"推开挂着冬青花环的松木门，壁炉正噼啪作响，桌上静静躺着一封写给你的雪夜火漆信。",actionLabel:"拨亮暖炉火光",focusTarget:[-3.1,1.18,-2],cameraPos:[-.45,2.35,2.15]},mailbox:{id:"mailbox",badge:"星光许愿邮筒",title:"寄给冬夜的心愿",body:"把想对今年或来年说的一句话写进信笺，小旗扬起时，它会化作星辰飞向树顶。",actionLabel:"寄出心愿",focusTarget:[-1.6,.78,1.55],cameraPos:[.1,1.48,3.6]}};for(const x of At){const{x:N,y:U,z:Y,yaw:X}=ue(x),ce=D[x.id];let Be,Ge,Ke;if(ce?.camOffset)Be=N+ce.camOffset[0],Ge=U+ce.camOffset[1],Ke=Y+ce.camOffset[2];else{const rt=X+.18;Be=N+Math.sin(rt)*1.85,Ge=U+.95,Ke=Y+Math.cos(rt)*1.85}const We=`placed:${x.id}`;Dt[We]={id:We,collectibleId:x.id,isSecret:!!x.isSecret,badge:x.isSecret?"隐藏款小摆件 ✨":"雪地小摆件",title:x.name,body:x.blurb,actionLabel:"收起这个摆件",focusTarget:[Number(N.toFixed(3)),Number((U+.28).toFixed(3)),Number(Y.toFixed(3))],cameraPos:[Number(Be.toFixed(3)),Number(Ge.toFixed(3)),Number(Ke.toFixed(3))]}}function xo(x){const N=e?16:24,U=x.basePos.y+x.height+.06,Y=["#ffe499","#ffc662","#fff7d9"];for(let X=0;X<N;X++){const ce=X/N*Math.PI*2+Math.random()*.4,Be=.45+Math.random()*.95,Ge=Math.cos(ce)*Be,Ke=Math.sin(ce)*Be,We=1.15+Math.random()*1.25;f.spawn(x.basePos.x+(Math.random()-.5)*.16,U,x.basePos.z+(Math.random()-.5)*.16,Ge,We,Ke,.95+Math.random()*.55,3.4+Math.random()*2.8,Y[X%Y.length])}}function Mo(x){if(x==="gifts"){let N=0;for(const U of h.values())U.effectDelay=N,U.effectTimer=0,N+=.12;return}if(x==="gift-red"){v();return}if(x==="gift-green"){E();return}if(h.has(x)){const N=h.get(x);N.effectDelay=0,N.effectTimer=0,xo(N);return}if(x==="cabin"){d.effectTimer=0;let N=0;for(const Y of d.smokePuffs)Y.isExtra&&(Y.age=-N*.24,N++);const U=e?10:16;for(let Y=0;Y<U;Y++)f.spawn(d.porchWorldPos.x+(Math.random()-.5)*.65,d.porchWorldPos.y+(Math.random()-.3)*.45,d.porchWorldPos.z+(Math.random()-.5)*.65,(Math.random()-.5)*.4,.65+Math.random()*.65,(Math.random()-.5)*.4,1.1+Math.random()*.5,3.2+Math.random()*2.2,Y%2===0?"#ffbb5c":"#ffe49e");return}x==="mailbox"&&wt()}let ro=0;const bo=new J("#6f8ca6"),Lo=new J("#ffcf78"),co=new J("#8ca6be"),zt=new J("#fff5d4"),xt=new fe;function Ht(x,N=0,{activeHotspot:U=null,hoveredHotspot:Y=null}={}){const X=ro===0?.016:Math.min(.05,Math.max(0,x-ro));ro=x;const ce=ie.clamp(N,0,1);m.uniforms.uTime.value=x,m.uniforms.uIgnition.value=ce;for(const R of h.values()){const te=Y===R.id||U===R.id||U==="gifts"?1:0;R.hoverFactor+=(te-R.hoverFactor)*Math.min(1,X*8);let ae=0,ye=0,Fe=0,Te=0;if(R.effectTimer>=0)if(R.effectDelay>0)R.effectDelay-=X,R.effectDelay<=0&&xo(R);else{R.effectTimer+=X;const ne=1.05;if(R.effectTimer>=ne)R.effectTimer=-1;else{const re=R.effectTimer/ne,Le=Math.sin(re*Math.PI)*(1-re*.28),Oe=re>.55?Math.sin((re-.55)/.45*Math.PI)*.25:0;ae=Le*.24+Oe*.12,ye=Math.sin(re*Math.PI*5)*(1-re)*.16,Fe=Math.cos(re*Math.PI*4)*(1-re)*.08,Te=Math.sin(Math.min(1,re*1.4)*Math.PI)*.065}}R.openProgress+=(R.targetOpen-R.openProgress)*Math.min(1,X*6.5);let Ze=0;if(R.lidPulseTimer>=0)if(R.lidPulseTimer+=X,R.lidPulseTimer>=R.lidPulseDuration)R.lidPulseTimer=-1;else{const ne=R.lidPulseTimer/R.lidPulseDuration,re=bt(0,.22,ne),Le=1-bt(.62,1,ne);Ze=R.lidPulsePeak*re*Le}const Je=Math.max(R.openProgress*1.72,Ze),Ie=Math.min(1,Je/1.1),ot=R.targetOpen>.5?0:R.hoverFactor*(.042+Math.sin(x*3.1)*.009);R.body.position.y=ot+ae,R.body.rotation.z=ye,R.body.rotation.x=Fe,R.lidGroup.position.y=R.baseH+Te*(1-Ie*.8),R.lidGroup.rotation.x=-Je,R.lidGroup.rotation.z=-ye*.45,R.innerGlowMat.opacity=Ie*(.82+.14*Math.sin(x*5.2)),R.openHaloMat.opacity=Ie*(.48+.1*Math.sin(x*4.4));const z=.88+Ie*.36;R.openHaloSprite.scale.set(z,z,1),R.auraMat.opacity=R.hoverFactor*(.34+ce*.24)+(ae>.01?.35:0)+Ie*.32,R.boxMat.emissiveIntensity=.02+ce*.06+R.hoverFactor*.14+Ie*.1}const Be=P.model?P.isSecret?3.1:2.7:0;if(S.intensity+=(Be-S.intensity)*Math.min(1,X*7),P.model){P.age+=X;const R=Math.min(1,P.age/.58),ee=1.70158,te=ee+1,ae=R>=1?1:1+te*Math.pow(R-1,3)+ee*Math.pow(R-1,2),ye=Math.sin(x*2.6)*.036;P.model.group.scale.setScalar(Math.max(.02,ae*1.05)),P.model.group.position.y=ie.lerp(-.42,0,Math.min(1,R*1.25))+ye,P.model.group.rotation.y=P.age*.85,P.model.update(x);const Fe=P.isSecret?.82:.58;B.opacity=Math.min(1,R)*(Fe+.14*Math.sin(x*4.2));const Te=P.isSecret?1.48+.12*Math.sin(x*3.8):1.15;b.scale.set(Te,Te,1),P.isSecret&&(g.visible=!0,g.rotation.y=x*1.15,g.position.y=.28+ye,C.opacity=Math.min(1,R)*(.68+.22*Math.sin(x*5)))}if(j.size>0){const R=[];for(const ee of j.values()){ee.age+=X;const te=Math.min(1,ee.age/ee.duration),ae=te<.5?2*te*te:1-Math.pow(-2*te+2,2)/2,ye=1-ae,Fe=ye*ye*ee.p0.x+2*ye*ae*ee.p1.x+ae*ae*ee.p2.x,Te=ye*ye*ee.p0.y+2*ye*ae*ee.p1.y+ae*ae*ee.p2.y,Ze=ye*ye*ee.p0.z+2*ye*ae*ee.p1.z+ae*ae*ee.p2.z;ee.model.group.position.set(Fe,Te,Ze),ee.model.group.rotation.y=ee.startYaw+ee.yawDelta*ae,ee.model.group.rotation.x=Math.sin(te*Math.PI)*.16,ee.model.group.scale.setScalar(ie.lerp(ee.startScale,1,ae)),ee.model.update(x),ee.trailAccum+=X;const Je=e?.048:.03;for(;ee.trailAccum>=Je;)ee.trailAccum-=Je,f.spawn(Fe+(Math.random()-.5)*.1,Te+.18+(Math.random()-.5)*.08,Ze+(Math.random()-.5)*.1,(Math.random()-.5)*.22,.16+Math.random()*.28,(Math.random()-.5)*.22,.62+Math.random()*.3,3+Math.random()*1.8,Math.random()>.35?"#ffe794":"#fff8dc");te>=1&&R.push(ee.id)}for(const ee of R){const te=j.get(ee);te&&(j.delete(ee),O.remove(te.model.group),Z(ee,te.model,{animateSettle:!0}),te.onLanded?.())}}for(const R of V.values()){R.model.update(x);let ee=1,te=1,ae=1,ye=0;if(R.popAge<.62){R.popAge+=X;const Ie=Math.min(1,R.popAge/.62),ot=1.9,z=ot+1;ee=te=ae=Ie>=1?1:1+z*Math.pow(Ie-1,3)+ot*Math.pow(Ie-1,2),ye=Math.sin(Ie*Math.PI)*.16}else if(R.settleAge<.52){R.settleAge+=X;const Ie=Math.min(1,R.settleAge/.52),ot=Math.sin(Ie*Math.PI*2.5)*Math.exp(-Ie*4.5);te=1-ot*.2,ee=ae=1+ot*.12,ye=Math.max(0,Math.sin(Ie*Math.PI*2)*Math.exp(-Ie*3.8)*.08)}if(R.celebrateTimer>=0)if(R.celebrateDelay>0)R.celebrateDelay-=X,R.celebrateDelay<=0&&F(R.pos.x,R.pos.y+.08,R.pos.z,e?12:18,["#ffe68f","#fff8de","#ffb84c"],[.35,.8],[.95,1.75]);else{R.celebrateTimer+=X;const Ie=.85;if(R.celebrateTimer>=Ie)R.celebrateTimer=-1;else{const ot=R.celebrateTimer/Ie;ye+=Math.sin(ot*Math.PI)*.2;const z=1+Math.sin(ot*Math.PI)*.14;ee*=z,te*=z,ae*=z}}const Fe=`placed:${R.id}`,Te=U===Fe||Y===Fe;R.hoverFactor+=((Te?1:0)-R.hoverFactor)*Math.min(1,X*8),R.model.group.scale.set(Math.max(.01,ee),Math.max(.01,te),Math.max(.01,ae)),R.model.group.position.y=ye;const Ze=ie.lerp(.18,.34,ce),Je=R.hoverFactor*(.34+.06*Math.sin(x*3.8));R.auraMat.opacity=Math.min(.78,Ze+Je+(R.celebrateTimer>=0?.32:0))}let Ge=0;if(d.effectTimer>=0){d.effectTimer+=X;const R=1.65;if(d.effectTimer>=R)d.effectTimer=-1;else{const ee=d.effectTimer/R;Ge=Math.sin(ee*Math.PI)*(.75+.25*Math.sin(ee*Math.PI*6))}}const Ke=Y==="cabin"||U==="cabin";d.hoverFactor+=((Ke?1:0)-d.hoverFactor)*Math.min(1,X*7);const We=.92+.05*Math.sin(x*6.3)+.03*Math.sin(x*11.7+1.4),rt=ie.lerp(.32,2.05,ce);d.windowMat.emissiveIntensity=(rt+d.hoverFactor*.32+Ge*1.15)*We;const lt=ie.lerp(.28,2.15,ce);d.lanternGlassMat.emissiveIntensity=(lt+Ge*1.45)*We,d.porchHaloMat.opacity=ie.lerp(.14,.72,ce)+Ge*.32+d.hoverFactor*.1;const ft=.55+ce*.42+Ge*.38;d.porchHalo.scale.set(ft,ft,1),d.spillMat.opacity=(ie.lerp(.08,.48,ce)+Ge*.24+d.hoverFactor*.08)*We;const tt=d.smokeOrigin;for(const R of d.smokePuffs){if(R.age+=X,R.age<0){R.mat.opacity=0;continue}if(R.age>=R.life){if(R.isExtra){R.mat.opacity=0;continue}R.age%=R.life}const ee=R.age/R.life,te=tt.y+ee*1.95,ae=Math.sin(x*.9+R.wobblePhase+ee*2.4)*.14*ee;R.sprite.position.set(tt.x+R.driftX*ee*2.4+ae,te,tt.z+R.driftZ*ee*2.2);const ye=.2+ee*.72;R.sprite.scale.set(ye,ye,1);const Fe=bt(0,.16,ee),Te=1-bt(.45,1,ee),Ze=ie.lerp(.32,.44,ce)+(R.isExtra?.14:0);R.mat.opacity=Fe*Te*Ze}w.lanternGlassMat.color.copy(bo).lerp(Lo,ce),w.lanternGlassMat.emissiveIntensity=ie.lerp(.06,2.3,ce)*(.97+.03*Math.sin(x*4.5)),w.filamentMat.color.copy(co).lerp(zt,ce),w.lampHaloMat.opacity=ie.lerp(.03,.78,ce);const it=.9+ce*.95;w.lampHalo.scale.set(it,it,1),w.lampPoolMat.opacity=ie.lerp(.02,.46,ce);const mt=Y==="mailbox"||U==="mailbox";if(M.hoverFactor+=((mt?1:0)-M.hoverFactor)*Math.min(1,X*8),M.auraMat.opacity=M.hoverFactor*(.36+ce*.26),M.bulbMat.emissiveIntensity=(ie.lerp(.16,1.85,ce)+M.hoverFactor*.45)*(.88+.12*Math.sin(x*4.2)),M.redPaintMat.emissiveIntensity=.03+M.hoverFactor*.12,M.flagTimer>=0)if(M.flagTimer+=X,M.flagTimer>=2.6)M.flagTimer=-1,M.flagPivot.rotation.x=0;else{const ee=M.flagTimer;let te=0;if(ee<.35){const ae=ee/.35;te=(1-Math.pow(1-ae,3))*1.28+Math.sin(ae*Math.PI*2)*.12*(1-ae)}else if(ee<2.1)te=1.24+Math.sin((ee-.35)*6)*.05;else{const ae=(ee-2.1)/.5;te=1.24*(1-bt(0,1,ae))}M.flagPivot.rotation.x=te}if(ze.active){ze.age+=X;const R=Math.min(1,ze.age/ze.duration),ee=R<.5?2*R*R:1-Math.pow(-2*R+2,2)/2,te=ze.startR*(1-ee)+Math.sin(ee*Math.PI)*.85,ae=ze.startTheta+ee*Math.PI*2.55,ye=ie.lerp(ze.p0.y,ze.p2.y,Math.pow(ee,.85))+Math.sin(ee*Math.PI)*.32;xt.set(Math.cos(ae)*te,ye,Math.sin(ae)*te),ke.position.copy(xt),Se.rotation.y+=X*5.6,Se.rotation.x+=X*3.8;const Fe=.78+Math.sin(R*Math.PI)*.5;ke.scale.setScalar(Fe),ze.trailAccum+=X;const Te=e?.042:.026;for(;ze.trailAccum>=Te;)ze.trailAccum-=Te,f.spawn(xt.x+(Math.random()-.5)*.06,xt.y+(Math.random()-.5)*.06,xt.z+(Math.random()-.5)*.06,(Math.random()-.5)*.18,.08+Math.random()*.2,(Math.random()-.5)*.18,.72+Math.random()*.34,2.6+Math.random()*1.5,Math.random()>.4?"#fff6d8":"#ffe38c");if(R>=1){ze.active=!1,ke.visible=!1;const Ze=e?18:28;for(let Ie=0;Ie<Ze;Ie++){const ot=Ie/Ze*Math.PI*2+Math.random()*.25,z=Math.random()*Math.PI,ne=.65+Math.random()*1.05;f.spawn(ze.p2.x,ze.p2.y,ze.p2.z,Math.sin(z)*Math.cos(ot)*ne,Math.cos(z)*ne+.32,Math.sin(z)*Math.sin(ot)*ne,.9+Math.random()*.48,3.4+Math.random()*2,Ie%3===0?"#ffffff":Ie%2===0?"#fff5cc":"#ffcf66")}const Je=ze.onArrived;ze.onArrived=null,Je?.()}}for(const R of ct){if(!R.targetVisible)continue;R.scaleAnim<1&&(R.scaleAnim=Math.min(1,R.scaleAnim+X*2.6));const ee=1-Math.pow(1-R.scaleAnim,3),te=.86+.18*Math.sin(x*2.3+R.phase),ae=Math.sin(x*1.35+R.phase)*.055;R.holder.position.y=R.baseY+ae,R.holder.scale.setScalar(ee),R.core.rotation.y=x*1.1+R.phase;const ye=.56*te+ce*.12;R.glow.scale.set(ye,ye,1),R.glowMat.opacity=(.72+.24*Math.sin(x*2.9+R.phase*1.3))*(.85+ce*.15)}f.update(X)}function je(){G(),me();for(const x of o)x.dispose()}return{group:t,hotspots:Dt,pickables:n,update:Ht,triggerEffect:Mo,showBlindBoxPreview:_,clearBlindBoxPreview:G,flyBlindBoxToSlot:we,playRedDrawEffect:v,playGreenLaunchEffect:E,placeCollectible:he,removeCollectible:Me,setPlacedCollectibles:Ce,clearPlacedCollectibles:me,getPlacedCollectibles:pe,getFlyingCount:ge,triggerCollectionCelebration:qe,launchWishStar:wt,setWishCount:vo,dispose:je}}function K0(){return new kt({uniforms:{uTime:{value:0},uIgnition:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
      attribute float aSize;
      attribute float aPhase;
      attribute vec3 aColor;

      uniform float uTime;
      uniform float uPixelRatio;

      varying vec3 vColor;
      varying float vTwinkle;

      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        float twinkle = 0.62 + 0.38 * sin(uTime * 1.65 + aPhase) * sin(uTime * 0.73 + aPhase * 1.7);
        vTwinkle = twinkle;
        vColor = aColor;
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = aSize * uPixelRatio * (0.82 + 0.28 * twinkle) * (46.0 / max(-mvPosition.z, 8.0));
      }
    `,fragmentShader:`
      uniform float uIgnition;
      varying vec3 vColor;
      varying float vTwinkle;

      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p);
        if (d > 0.5) discard;

        // Crisp circular core + delicate 4-point star glint
        float core = exp(-d * d * 28.0);
        float rayX = exp(-abs(p.y) * 26.0) * exp(-abs(p.x) * 6.5);
        float rayY = exp(-abs(p.x) * 26.0) * exp(-abs(p.y) * 6.5);
        float glint = (rayX + rayY) * 0.36;

        float alpha = clamp(core + glint, 0.0, 1.0) * (0.62 + 0.38 * vTwinkle);
        // Keep stars crisp and luminous in both moonlit and lit night
        alpha *= mix(1.0, 0.92, uIgnition);
        gl_FragColor = vec4(vColor, alpha);
      }
    `,transparent:!0,depthWrite:!1,toneMapped:!1,blending:He})}function $0(e){return new kt({uniforms:{uTime:{value:0},uIgnition:{value:0},uReduced:{value:e?1:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
      attribute float aScale;
      attribute float aSpeed;
      attribute float aPhase;
      attribute float aDrift;

      uniform float uTime;
      uniform float uReduced;
      uniform float uPixelRatio;

      varying float vAlpha;

      void main() {
        float t = uReduced > 0.5 ? 0.0 : uTime;
        float heightSpan = 13.8;
        float minY = -1.2;

        vec3 pos = position;
        pos.y = mod(position.y - t * aSpeed - minY, heightSpan) + minY;
        pos.x += sin(t * 0.52 + aPhase + pos.y * 0.34) * aDrift;
        pos.z += cos(t * 0.44 + aPhase * 1.27 + pos.y * 0.26) * aDrift * 0.85;

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        float dist = max(-mvPosition.z, 0.5);

        // Smooth fade at top & bottom boundaries and very close to camera
        float fadeTop = smoothstep(12.6, 10.6, pos.y);
        float fadeBottom = smoothstep(-1.1, 0.35, pos.y);
        float fadeNear = smoothstep(1.15, 2.7, dist);
        float fadeFar = smoothstep(28.0, 14.0, dist);
        vAlpha = fadeTop * fadeBottom * fadeNear * fadeFar * (0.45 + 0.35 * fract(aPhase * 0.71));

        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = clamp(aScale * uPixelRatio * (14.5 / dist), 1.4, 20.0);
      }
    `,fragmentShader:`
      uniform float uIgnition;
      varying float vAlpha;

      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p);
        if (d > 0.5) discard;

        // Soft volumetric snow puff with bright core and feathery rim
        float soft = smoothstep(0.5, 0.04, d);
        float core = exp(-d * d * 18.0);
        float alpha = (soft * 0.62 + core * 0.45) * vAlpha;

        vec3 moonTint = vec3(0.86, 0.93, 1.0);
        vec3 warmTint = vec3(1.0, 0.95, 0.86);
        vec3 color = mix(moonTint, warmTint, uIgnition * 0.58);

        gl_FragColor = vec4(color, alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:Js})}function j0(){return new kt({uniforms:{uTime:{value:0},uIgnition:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIgnition;
      varying vec3 vDir;

      // Smooth value noise for organic aurora curtains
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        vec3 dir = normalize(vDir);
        float h = dir.y;

        // Rich deep winter midnight-indigo to sapphire-teal sky gradient
        vec3 belowCol   = vec3(0.012, 0.024, 0.062);
        vec3 horizonCol = vec3(0.024, 0.072, 0.148);
        vec3 midSkyCol  = vec3(0.015, 0.038, 0.106);
        vec3 zenithCol  = vec3(0.008, 0.018, 0.056);

        vec3 sky = mix(belowCol, horizonCol, smoothstep(-0.32, 0.01, h));
        sky = mix(sky, midSkyCol, smoothstep(0.01, 0.28, h));
        sky = mix(sky, zenithCol, smoothstep(0.26, 0.80, h));

        // Soft glowing winter moon in upper rear sky
        vec3 moonDir = normalize(vec3(-0.34, 0.32, -0.88));
        float moonDot = max(dot(dir, moonDir), 0.0);
        float moonHalo = pow(moonDot, 16.0) * 0.20 + pow(moonDot, 96.0) * 0.30;
        float moonDisc = smoothstep(0.9982, 0.9991, moonDot);
        sky += vec3(0.42, 0.62, 0.92) * moonHalo * mix(1.0, 0.85, uIgnition);
        sky = mix(sky, vec3(0.94, 0.97, 1.0), moonDisc * 0.9);

        // Gently flowing northern lights (aurora curtains) using seamless 3D unit-circle coords
        float auroraBand = smoothstep(-0.04, 0.10, h) * smoothstep(0.68, 0.22, h);
        if (auroraBand > 0.001) {
          vec2 hz = dir.xz / max(length(dir.xz), 0.001);
          float wave1 = sin(hz.x * 3.1 + hz.y * 2.2 + uTime * 0.14 + sin(hz.y * 2.6 - hz.x * 1.7 - uTime * 0.09) * 1.1);
          float wave2 = sin(hz.x * 4.7 - hz.y * 3.9 - uTime * 0.19 + h * 3.8);
          float curtain = smoothstep(-0.22, 0.82, wave1 * 0.65 + wave2 * 0.35);

          float streak = noise(hz * 2.8 + vec2(uTime * 0.05, h * 4.8 - uTime * 0.07));
          float streak2 = noise(hz * 4.6 + vec2(-uTime * 0.07 + 3.7, h * 3.1 + 2.1));
          float shimmer = smoothstep(0.24, 0.80, streak * 0.65 + streak2 * 0.35);

          // Concentrate aurora gracefully toward the rear/side panorama
          float backBias = 0.58 + 0.42 * smoothstep(0.35, -0.55, dir.z);
          float auroraMask = auroraBand * curtain * shimmer * backBias;

          vec3 auroraMint = vec3(0.10, 0.78, 0.66);
          vec3 auroraCyan = vec3(0.16, 0.54, 0.92);
          vec3 auroraViolet = vec3(0.36, 0.24, 0.80);

          vec3 auroraCol = mix(auroraMint, auroraCyan, smoothstep(0.08, 0.34, h));
          auroraCol = mix(auroraCol, auroraViolet, smoothstep(0.30, 0.56, h) * 0.55);

          sky += auroraCol * auroraMask * mix(0.42, 0.34, uIgnition);
        }

        // Subtle warm cozy rim restricted strictly to the low treeline horizon band
        float treelineRim = exp(-pow((h - 0.005) * 17.0, 2.0));
        vec3 warmRim = vec3(0.22, 0.11, 0.05) * treelineRim;
        sky += warmRim * uIgnition * 0.25;

        gl_FragColor = vec4(sky, 1.0);
      }
    `,side:Bs,depthWrite:!1,toneMapped:!1})}function J0({compact:e=!1,reduced:t=!1}={}){const o=new se;o.name="SkyAndSnow";const s=[],n=new xe(56,36,24),a=j0(),c=new L(n,a);c.frustumCulled=!1,c.renderOrder=-10,o.add(c),s.push(n,a);let r=20251225;const i=()=>(r=r*1664525+1013904223>>>0,r/4294967296),m=e?260:480,u=new Float32Array(m*3),h=new Float32Array(m),d=new Float32Array(m),w=new Float32Array(m*3),M=[new J("#fff4db"),new J("#d8eeff"),new J("#ffe4ad"),new J("#eef6ff")];for(let T=0;T<m;T++){const O=i(),K=i(),$=O*Math.PI*2,oe=-.04+Math.pow(K,.82)*1.02,V=Math.sqrt(Math.max(0,1-oe*oe)),j=44+i()*6;u[T*3]=Math.cos($)*V*j,u[T*3+1]=oe*j,u[T*3+2]=Math.sin($)*V*j;const ue=i()>.86;h[T]=ue?3.2+i()*2.4:1.3+i()*1.5,d[T]=i()*Math.PI*2;const A=M[Math.floor(i()*M.length)];w[T*3]=A.r,w[T*3+1]=A.g,w[T*3+2]=A.b}const I=new ht;I.setAttribute("position",new Ee(u,3)),I.setAttribute("aSize",new Ee(h,1)),I.setAttribute("aPhase",new Ee(d,1)),I.setAttribute("aColor",new Ee(w,3));const f=K0(),l=new ao(I,f);l.frustumCulled=!1,l.renderOrder=-5,o.add(l),s.push(I,f);const y=e?420:780,S=new Float32Array(y*3),B=new Float32Array(y),b=new Float32Array(y),g=new Float32Array(y),C=new Float32Array(y);for(let T=0;T<y;T++){const O=i()*Math.PI*2,K=Math.pow(i(),.62)*14.5;S[T*3]=Math.cos(O)*K,S[T*3+1]=-1.2+i()*13.8,S[T*3+2]=Math.sin(O)*K;const $=i();B[T]=$>.82?2.4+i()*1.5:1+i()*1.4,b[T]=.42+i()*.68,g[T]=i()*Math.PI*2,C[T]=.22+i()*.58}const p=new ht;p.setAttribute("position",new Ee(S,3)),p.setAttribute("aScale",new Ee(B,1)),p.setAttribute("aSpeed",new Ee(b,1)),p.setAttribute("aPhase",new Ee(g,1)),p.setAttribute("aDrift",new Ee(C,1));const k=$0(t),W=new ao(p,k);W.frustumCulled=!1,o.add(W),s.push(p,k);function P(T,O=0){const K=t?10:T,$=ie.clamp(O,0,1);a.uniforms.uTime.value=K,a.uniforms.uIgnition.value=$,f.uniforms.uTime.value=K,f.uniforms.uIgnition.value=$,k.uniforms.uTime.value=t?0:T,k.uniforms.uIgnition.value=$}function D(){for(const T of s)T.dispose()}return{group:o,update:P,dispose:D}}function ea(e=96){const t=document.createElement("canvas");t.width=e,t.height=e;const o=t.getContext("2d"),s=e*.5,n=o.createRadialGradient(s,s,0,s,s,s);n.addColorStop(0,"rgba(255, 255, 255, 1)"),n.addColorStop(.14,"rgba(255, 254, 248, 0.96)"),n.addColorStop(.34,"rgba(255, 242, 210, 0.44)"),n.addColorStop(.62,"rgba(255, 224, 165, 0.1)"),n.addColorStop(1,"rgba(255, 200, 120, 0)"),o.fillStyle=n,o.fillRect(0,0,e,e),o.save(),o.translate(s,s);const a=o.createLinearGradient(-s*.72,0,s*.72,0);a.addColorStop(0,"rgba(255, 255, 255, 0)"),a.addColorStop(.5,"rgba(255, 255, 255, 0.32)"),a.addColorStop(1,"rgba(255, 255, 255, 0)"),o.fillStyle=a,o.fillRect(-s*.72,-1.2,s*1.44,2.4),o.rotate(Math.PI/2),o.fillRect(-s*.72,-1.2,s*1.44,2.4),o.restore();const c=new Ct(t);return c.colorSpace=It,c}function ta(e=128){const t=document.createElement("canvas");t.width=e,t.height=e;const o=t.getContext("2d"),s=e*.5,n=o.createRadialGradient(s,s,0,s,s,s);n.addColorStop(0,"rgba(255, 255, 250, 0.92)"),n.addColorStop(.24,"rgba(255, 244, 210, 0.42)"),n.addColorStop(.58,"rgba(255, 214, 148, 0.08)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),o.fillStyle=n,o.fillRect(0,0,e,e);const a=new Ct(t);return a.colorSpace=It,a}const Cn=[{delay:.05,apex:[-2.35,5.45,-1.55],style:"willow",primary:"#ffe596",secondary:"#fffaf0",radiusScale:1.06},{delay:.88,apex:[2.45,5.85,-1.25],style:"chrysanthemum",primary:"#ff4d6d",secondary:"#ffe596",radiusScale:1.1},{delay:1.72,apex:[-.85,6.25,-2],style:"double",primary:"#72d6ff",secondary:"#fffaf0",radiusScale:1.12},{delay:2.56,apex:[3.1,5.05,-.95],style:"chrysanthemum",primary:"#3df2b4",secondary:"#fffaf0",radiusScale:1.04},{delay:3.4,apex:[-3.05,5.15,-1.15],style:"willow",primary:"#ffe596",secondary:"#ff4d6d",radiusScale:1.08},{delay:4.24,apex:[.55,6.35,-1.5],style:"finale",primary:"#ffe596",secondary:"#ff4d6d",tertiary:"#3df2b4",quaternary:"#72d6ff",radiusScale:1.24}];function oa({compact:e=!1,reduced:t=!1}={}){const o=new se;o.name="NightFireworks";const s=[],n=A=>(s.push(A),A),a=n(ea(96)),c=n(ta(128)),r=e?1150:1900,i=e?58:88,m=new Float32Array(r*3),u=new Float32Array(r*3),h=new Float32Array(r),d=new Float32Array(r),w=new Float32Array(r),M=Array.from({length:r},()=>({active:!1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,age:0,life:1,drag:1.65,gravity:1.45,baseSize:5.5,twinkleRate:12,twinklePhase:0,r:1,g:.9,b:.6})),I=n(new ht);I.setAttribute("position",new Ee(m,3)),I.setAttribute("aColor",new Ee(u,3)),I.setAttribute("aSize",new Ee(h,1)),I.setAttribute("aAlpha",new Ee(d,1)),I.setAttribute("aTwinkle",new Ee(w,1));const f=n(new kt({uniforms:{uSprite:{value:a},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aAlpha;
        attribute float aTwinkle;

        uniform float uPixelRatio;

        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vColor = aColor;
          vAlpha = aAlpha * aTwinkle;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          float dist = max(-mv.z, 1.5);
          gl_PointSize = clamp(aSize * uPixelRatio * (18.5 / dist), 1.6, 27.0);
        }
      `,fragmentShader:`
        uniform sampler2D uSprite;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          if (vAlpha <= 0.004) discard;
          vec4 tex = texture2D(uSprite, gl_PointCoord);
          float a = tex.a * vAlpha;
          if (a <= 0.004) discard;
          // Pinpoint white-hot core with saturated jewel aura
          vec3 glowCol = mix(vColor * 1.32, vec3(1.0, 0.99, 0.96), smoothstep(0.68, 0.97, tex.a) * 0.68);
          gl_FragColor = vec4(glowCol, a);
        }
      `,transparent:!0,depthWrite:!1,toneMapped:!1,blending:He})),l=new ao(I,f);l.frustumCulled=!1,o.add(l);const y=Array.from({length:6},()=>{const A=n(new Lt({map:c,color:new J("#ffe596"),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,blending:He})),Q=new Bt(A);return Q.visible=!1,o.add(Q),{sprite:Q,mat:A,active:!1,age:0,life:.36,maxScale:2.8}});let S=0,B=0;const b=new J,g=new J,C=new J("#fffaf0");function p(A,Q,F,G,_,v,E,Z,H,he=1.65,we=1.45,Me=12){const de=M[S];S=(S+1)%r,de.active=!0,de.x=A,de.y=Q,de.z=F,de.vx=G,de.vy=_,de.vz=v,de.age=0,de.life=E,de.drag=he,de.gravity=we,de.baseSize=Z,de.twinkleRate=Me,de.twinklePhase=Math.random()*Math.PI*2,de.r=H.r,de.g=H.g,de.b=H.b}const k={intensity:0,color:new J("#ffe596")};function W(A,Q,F,G,_=2.8){const v=y[B];B=(B+1)%y.length,v.active=!0,v.age=0,v.life=.38,v.maxScale=_,v.sprite.visible=!0,v.sprite.position.set(A,Q,F),v.mat.color.copy(G),v.mat.opacity=.82,k.intensity=1,k.color.copy(G)}function P(A){const[Q,F,G]=A.apex,_=new J(A.primary),v=new J(A.secondary),E=A.tertiary?new J(A.tertiary):null,Z=A.quaternary?new J(A.quaternary):null,H=A.radiusScale||1,he=A.style==="finale"?Math.round(i*1.18):i;W(Q,F,G,_,2.75*H);const we=Math.PI*(3-Math.sqrt(5)),Me=t?.5:1;for(let me=0;me<he;me++){const pe=1-2*((me+.5)/he),ge=Math.sqrt(Math.max(0,1-pe*pe)),qe=we*me+(Math.random()-.5)*.22,De=Math.cos(qe)*ge,ke=Math.sin(qe)*ge;let Se=(3.65+Math.random()*.95)*H*Me,Ye=(1.58+Math.random()*.52)*(t?.85:1),$e=1.56,st=1.48,ze=5.8+Math.random()*2.2,wt=_;if(A.style==="willow")Se=(3.1+Math.random()*1.05)*H*Me,Ye=(2.05+Math.random()*.6)*(t?.8:1),$e=1.24,st=2.15,ze=5.4+Math.random()*2,wt=me%3===0?v:_;else if(A.style==="double"){const at=me%3===0;Se=(at?2.25+Math.random()*.48:4.05+Math.random()*.78)*H*Me,wt=at?v:_,ze=at?5.2+Math.random()*1.6:6+Math.random()*2.1,$e=at?1.82:1.5}else if(A.style==="finale"){const at=me%4;wt=at===0?_:at===1?v:at===2?E||_:Z||v;const jt=me%4===0?.64:1;Se=(3.85+Math.random()*1.15)*jt*H*Me,Ye=(1.88+Math.random()*.62)*(t?.8:1),$e=1.42,st=1.72,ze=6.2+Math.random()*2.2}else wt=me%4===0?v:_;b.copy(wt).offsetHSL((Math.random()-.5)*.02,0,(Math.random()-.5)*.06);const Et=.42*Me;p(Q,F,G,De*Se,pe*Se+Et,ke*Se,Ye,ze,b,$e,st,13+Math.random()*9),t||(g.copy(b).lerp(v,.35),p(Q,F,G,De*Se*.84,pe*Se*.84+Et*.88,ke*Se*.84,Ye*.84,ze*.72,g,$e*1.16,st*1.08,15),g.copy(b).lerp(C,.5),p(Q,F,G,De*Se*.68,pe*Se*.68+Et*.72,ke*Se*.68,Ye*.66,ze*.52,g,$e*1.34,st*1.16,17))}const de=e?10:16;for(let me=0;me<de;me++){const Ce=Math.random()*Math.PI*2,pe=(.7+Math.random()*1.15)*Me;p(Q,F,G,Math.cos(Ce)*pe,(Math.random()-.3)*pe,Math.sin(Ce)*pe,.72+Math.random()*.35,6.2,C,2.5,.55,20)}}const D={playing:!1,elapsed:0,totalDuration:7.4,onComplete:null,rockets:[]},T=new J("#fff6d6"),O=new J("#ffd37a");function K({rounds:A=6,onComplete:Q}={}){const F=t?Math.min(2,Math.max(1,A)):Math.max(1,A);D.playing=!0,D.elapsed=0,D.onComplete=typeof Q=="function"?Q:null,D.rockets=[];let G=0;for(let _=0;_<F;_++){const v=Cn[_%Cn.length],E=Math.floor(_/Cn.length)*4.9,Z=(Math.random()-.5)*.35,H=(Math.random()-.5)*.25,he=t?_*.65:v.delay+E,we=t?.15:.56+_%2*.06,Me=[ie.clamp(v.apex[0]+Z,-3.5,3.5),ie.clamp(v.apex[1]+H,4.85,6.45),v.apex[2]],de=[Me[0]*.42,.85,Me[2]-.25];D.rockets.push({...v,apex:Me,start:de,launchAt:he,flightDuration:we,burst:!1,tailAccum:0}),G=Math.max(G,he+we+(t?1.6:2.15))}D.totalDuration=Math.max(t?2.4:7.1,G)}function $(){return D.playing}function oe(){return{intensity:k.intensity,color:k.color}}let V=0;function j(A,Q){const F=typeof Q=="number"?Q:V===0?.016:Math.max(0,A-V);V=A;const G=Math.min(.08,Math.max(0,F));k.intensity>.001&&(k.intensity*=Math.exp(-G*4),k.intensity<.002&&(k.intensity=0));for(const v of y){if(!v.active)continue;if(v.age+=G,v.age>=v.life){v.active=!1,v.sprite.visible=!1,v.mat.opacity=0;continue}const E=v.age/v.life,Z=v.maxScale*(.35+.65*Math.pow(E,.45));v.sprite.scale.set(Z,Z,1),v.mat.opacity=Math.pow(1-E,2)*.82}if(D.playing){D.elapsed+=G;for(const v of D.rockets){if(v.burst||D.elapsed<v.launchAt)continue;const E=D.elapsed-v.launchAt;if(E>=v.flightDuration){v.burst=!0,P(v);continue}if(!t){const Z=E/v.flightDuration,H=1-Math.pow(1-Z,2.2),he=ie.lerp(v.start[0],v.apex[0],H),we=ie.lerp(v.start[1],v.apex[1],H),Me=ie.lerp(v.start[2],v.apex[2],H);v.tailAccum+=G;const de=e?.028:.018;for(;v.tailAccum>=de;)v.tailAccum-=de,p(he,we,Me,(Math.random()-.5)*.22,-.3-Math.random()*.35,(Math.random()-.5)*.22,.22+Math.random()*.12,5.4,T,2.2,1.1,16),p(he+(Math.random()-.5)*.05,we-.05,Me+(Math.random()-.5)*.05,(Math.random()-.5)*.42,-.85-Math.random()*.65,(Math.random()-.5)*.42,.38+Math.random()*.2,3.4,O,1.95,1.6,14)}}if(D.elapsed>=D.totalDuration){D.playing=!1;const v=D.onComplete;D.onComplete=null,v?.()}}let _=!1;for(let v=0;v<r;v++){const E=M[v];if(!E.active){d[v]!==0&&(d[v]=0,_=!0);continue}if(E.age+=G,E.age>=E.life){E.active=!1,d[v]=0,m[v*3+1]=-99,_=!0;continue}const Z=E.age/E.life,H=Math.exp(-E.drag*G);E.vx*=H,E.vy=E.vy*H-E.gravity*G,E.vz*=H,E.x+=E.vx*G,E.y+=E.vy*G,E.z+=E.vz*G,m[v*3]=E.x,m[v*3+1]=E.y,m[v*3+2]=E.z;const he=Math.min(1,E.age/.05),we=Math.pow(Math.max(0,1-Z),1.45);d[v]=he*we;const Me=Z>.38?.45+.55*Math.sin(A*E.twinkleRate+E.twinklePhase):1;w[v]=Me,h[v]=E.baseSize*(.48+.58*(1-Z*.72)),u[v*3]=E.r,u[v*3+1]=E.g,u[v*3+2]=E.b,_=!0}_&&(I.attributes.position.needsUpdate=!0,I.attributes.aColor.needsUpdate=!0,I.attributes.aSize.needsUpdate=!0,I.attributes.aAlpha.needsUpdate=!0,I.attributes.aTwinkle.needsUpdate=!0)}function ue(){D.playing=!1,D.onComplete=null;for(const A of s)A.dispose()}return{group:o,launchShow:K,isPlaying:$,getFlash:oe,update:j,dispose:ue}}const Zn=.58,Xn=1.24,Qn=.76,Kn=1.18,$n=.88,Ko=4.2,jn=17.5,Jn=1.65,es=11.5,ts=6,na=1.6,sa=3.8,aa=1.3,ia={id:"tree",badge:"星光圣诞树",title:"冬夜心愿树",body:"暖金色灯串沿着覆雪枝桠盘旋而上，树顶星辰轻轻闪烁，把一整个冬夜的温柔都留在了庭院中央。",actionLabel:"点亮星光涟漪",focusTarget:[0,2.05,0],cameraPos:[.55,2.75,7.6]};function $o(e,t,o){const s=ie.clamp((o-e)/(t-e),0,1);return s*s*(3-2*s)}function _s(e){const t=Math.PI*2;return((e+Math.PI)%t+t)%t-Math.PI}function ra(e,t,o,s){const n=_s(t-e);return e+n*(1-Math.exp(-o*s))}function ca(e){let t=e;for(;t;){if(t.userData&&typeof t.userData.hotspotId=="string")return t.userData.hotspotId;t=t.parent}return null}function jo(e){return!!(e&&e!=="overview"&&e!=="tree")}function la(e,t,o,s){const n=e.x-t.x,a=e.y-t.y,c=e.z-t.z,r=Math.max(.001,Math.hypot(n,a,c)),i=ie.clamp(Math.acos(ie.clamp(a/r,-1,1)),o,s);return{azimuth:Math.atan2(n,c),polar:i,radius:r}}function fa(e){const t=new r0(e);t.compileEquirectangularShader?.();const o=new Fs,s=[],n=[],a=h=>(s.push(h),h),c=h=>(n.push(h),h),r=new L(a(new xe(20,16,12)),c(new et({color:727088,side:Bs})));o.add(r);const i=new L(a(new yo(12,20)),c(new et({color:2505302})));i.rotation.x=-Math.PI/2,i.position.y=-4.2,o.add(i);const m=(h,d,w,M)=>{const I=new L(a(new Qt(h,d)),c(new et({color:w,side:Ls})));I.position.set(M[0],M[1],M[2]),I.lookAt(0,0,0),o.add(I)};m(8,5,16765578,[-6,3.2,4.5]),m(6,4.5,16771253,[4.5,5.8,6.2]),m(9,6,9423103,[7.2,5.2,-5.5]),m(8,3,5232314,[-3.2,7.2,-6.5]);const u=t.fromScene(o,.04);t.dispose();for(const h of s)h.dispose();for(const h of n)h.dispose();return u}function da(e,{reduced:t=!1,onSelectSpot:o,onUserInteract:s,onFireworkBurst:n}={}){const a=Math.min(window.innerWidth,window.innerHeight)<680||matchMedia("(pointer: coarse)").matches,c=new e0({canvas:e,antialias:!0,powerPreference:"high-performance"});c.outputColorSpace=It,c.toneMapping=t0,c.toneMappingExposure=.95,c.shadowMap.enabled=!0,c.shadowMap.type=o0;const r=new Fs,i=new J(463652),m=new J(661032);r.background=i.clone(),r.fog=new n0(i.getHex(),.016);let u=null;try{u=fa(c),r.environment=u.texture,r.environmentIntensity=.58}catch{u=null}const h=new s0(40,1,.1,140),d=new J(8959720),w=new J(10139096),M=new J(1583168),I=new J(3812386),f=new a0(d.clone(),M.clone(),.78);r.add(f);const l=new On(12902395,1.22);l.position.set(7.5,11.5,6.5),l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.camera.near=2,l.shadow.camera.far=28,l.shadow.camera.left=-8.5,l.shadow.camera.right=8.5,l.shadow.camera.top=8.5,l.shadow.camera.bottom=-8.5,l.shadow.bias=-5e-4,l.shadow.normalBias=.03,r.add(l);const y=new On(6268635,.45);y.position.set(-6.5,5.2,-7.2),r.add(y);const S=new Po(16760419,.16,11.5,1.65);S.position.set(0,1.9,.3),r.add(S);const B=new Po(16751682,.34,8.8,1.65);B.position.set(-2.5,1.1,-1.4),r.add(B);const b=new Po(16758876,.08,8.8,1.65);b.position.set(2.9,2,-.5),r.add(b);const g=new Po(16764028,.05,6.8,1.75);g.position.set(1.3,.9,1.6),r.add(g);const C=new Po(16765565,0,26,1.45);C.position.set(0,5.2,.5),r.add(C);const p=J0({compact:a,reduced:t}),k=Q0({compact:a}),W=A0({compact:a}),P=oa({compact:a,reduced:t});r.add(p.group),r.add(k.group),r.add(W.group),r.add(P.group);let D=Math.max(1,window.innerWidth),T=Math.max(1,window.innerHeight),O=D/T,K=O<1;const $=new fe(0,1.5,0);let oe=.15,V=1.14,j=10.2,ue=jn;const A=$.clone(),Q=$.clone();let F=oe,G=oe,_=V,v=V,E=j,Z=j,H=null,he=oe,we=null,Me=!1,de=!1,me=!1,Ce=!1,pe=0,ge=0,qe=0,De=0,ke=!1,Se=-100,Ye=!1,$e=0;function st(z){return jo(H)?ie.clamp(z,Qn,Kn):ie.clamp(z,Zn,Xn)}function ze(z){if(!jo(H))return z;const ne=_s(z-he);return he+ie.clamp(ne,-$n,$n)}function wt(z){const ne=ie.clamp(z,-.45,.45);G=ze(G+ne)}function Et(z,ne){const re=z/Math.max(1,ne);if(re<1){const Ue=ie.clamp(51-(re-.45)*10,45,51),gt=Math.tan(ie.degToRad(Ue*.5)),Xe=4.25/Math.max(.18,gt*re),yt=ie.clamp(Xe,12.2,17.2);return{fov:Ue,target:new fe(0,1.76,0),azimuth:.14,polar:1.14,radius:yt}}const Oe=re<1.32;return{fov:Oe?42:40,target:new fe(0,1.96,0),azimuth:.15,polar:1.15,radius:Oe?12.8:12.1}}function at(){const z=O<1;Q.set(0,z?2.85:2.7,0),G=oe,v=1.2,Z=ie.clamp(j*1.05,Ko,ue),t&&(A.copy(Q),F=G,_=v,E=Z)}function jt(){const z=O<1;Q.set(0,z?2.35:2.45,0),G=oe,v=1.17,Z=ie.clamp(j*.98,Ko,ue),t&&(A.copy(Q),F=G,_=v,E=Z)}function Jt(z=!1){D=Math.max(1,e.clientWidth||window.innerWidth),T=Math.max(1,e.clientHeight||window.innerHeight),O=D/T;const ne=O<1,re=ne!==K,Le=a?1.75:2;c.setPixelRatio(Math.min(window.devicePixelRatio||1,Le)),c.setSize(D,T,!1);const Oe=Et(D,T);h.fov=Oe.fov,h.aspect=O,h.updateProjectionMatrix(),$.copy(Oe.target),oe=Oe.azimuth,V=Oe.polar,j=Oe.radius,ue=Math.max(jn,j*1.15),z?(Q.copy($),A.copy($),G=oe,F=oe,v=V,_=V,Z=j,E=j):H?re&&vo(H):de?re&&at():me?re&&jt():(Q.copy($),re?Z=j:Z=ie.clamp(Z,Ko,ue)),K=ne}function ct(z){return!z||z==="overview"?null:k.hotspots&&k.hotspots[z]?k.hotspots[z]:W.keepsakeHotspots&&W.keepsakeHotspots[z]?W.keepsakeHotspots[z]:z==="tree"?ia:null}function vo(z){const ne=ct(z);if(!ne)return!1;const re=new fe(...ne.focusTarget||[0,1.4,0]),Le=new fe(...ne.cameraPos||[.4,2.5,6.2]),Oe=O<1,Ue=z==="cabin",gt=Ue?Oe?.92:.78:Oe?.34:.16,Xe=re.clone();Xe.y=Math.max(Ue?-.2:.05,Xe.y-gt);const yt=Le.clone().sub(re);if(Oe){const Wn=ie.clamp(.84/Math.max(.42,O),1.08,1.48);yt.multiplyScalar(Ue?Wn*1.14:Wn),yt.y+=.22}else Ue&&yt.multiplyScalar(1.18);const Wt=Xe.clone().add(yt),xn=jo(z)?Qn:Zn,Mn=jo(z)?Kn:Xn,Zo=la(Wt,Xe,xn,Mn);return he=Zo.azimuth,Q.copy(Xe),G=Zo.azimuth,v=Zo.polar,Z=ie.clamp(Zo.radius,Jn,es),!0}function Dt(z,{silent:ne=!1}={}){const re=H;if(!z||z==="overview"){const Oe=H!==null;return re==="gift-gold"&&k.clearBlindBoxPreview?.(),H=null,de=!1,me=!1,Q.copy($),G=oe,v=V,Z=j,t&&(A.copy(Q),F=G,_=v,E=Z),!ne&&Oe&&o?.(null),null}const Le=ct(z);return Le?(re==="gift-gold"&&Le.id!=="gift-gold"&&k.clearBlindBoxPreview?.(),de=!1,me=!1,H=Le.id,vo(Le.id),t&&(A.copy(Q),F=G,_=v,E=Z),ne||o?.(Le),Le):null}function xo(z){Ce=!!z,t&&(pe=Ce?1:0)}function Mo(z){Me=!!z,Me&&(Se=-100)}function ro(){return Me}function bo(z){k.playGreenLaunchEffect?.(),H==="gift-gold"&&k.clearBlindBoxPreview?.();const ne=H!==null;H=null,ne&&o?.(null),me=!1,de=!0,at(),P.launchShow?.({rounds:6,onComplete(){de=!1,!H&&!me&&(Q.copy($),v=V,Z=j),z?.()}})}function Lo({onArrived:z}={}){H==="gift-gold"&&k.clearBlindBoxPreview?.();const ne=H!==null;H=null,ne&&o?.(null),de=!1,me=!0,jt(),k.launchWishStar?.({onArrived(){W.triggerWishStarPulse?.(),me=!1,!H&&!de&&(Q.copy($),v=V,Z=j),z?.()}})}function co(z){if(z){if(z==="tree"){W.triggerEffect?.();return}k.triggerEffect?.(z)}}function zt(){Se=performance.now()*.001,ke||(ke=!0,s?.())}const xt=new i0,Ht=new ve,je=new Map;let x=0,N=0,U=0,Y=!1,X=0;function ce(z,ne){const re=e.getBoundingClientRect();if(re.width<=0||re.height<=0)return null;Ht.x=(z-re.left)/re.width*2-1,Ht.y=-((ne-re.top)/re.height)*2+1,xt.setFromCamera(Ht,h);const Le=[];Array.isArray(W.keepsakePickables)&&Le.push(...W.keepsakePickables),Array.isArray(k.pickables)&&Le.push(...k.pickables),W.hitTarget&&Le.push(W.hitTarget);const Oe=xt.intersectObjects(Le,!0);let Ue=null;for(const gt of Oe){const Xe=ca(gt.object);if(Xe){if(!Ue){if(Ue={id:Xe,distance:gt.distance},Xe!=="tree")return Xe;continue}if(Xe.startsWith("keepsake:")&&gt.distance<=Ue.distance+.65)return Xe}}return Ue?Ue.id:null}function Be(){const[z,ne]=je.values();return!z||!ne?0:Math.hypot(z.x-ne.x,z.y-ne.y)}function Ge(z){return H?ie.clamp(z,Jn,es):ie.clamp(z,Ko,ue)}function Ke(z){z.button!==void 0&&z.button!==0&&z.pointerType==="mouse"||(e.setPointerCapture?.(z.pointerId),je.set(z.pointerId,{x:z.clientX,y:z.clientY}),je.size===1?(x=z.clientX,N=z.clientY,U=0,Y=!1,e.style.cursor="grabbing"):Y=!0)}function We(z){const ne=je.get(z.pointerId);if(!ne){if(z.pointerType!=="touch"&&je.size===0){const Ue=performance.now();Ue-X>45&&(X=Ue,we=ce(z.clientX,z.clientY),e.style.cursor=we?"pointer":"grab")}return}const re=je.size===2?Be():0,Le=z.clientX-ne.x,Oe=z.clientY-ne.y;if(ne.x=z.clientX,ne.y=z.clientY,je.size===1&&!Y)U=Math.max(U,Math.hypot(z.clientX-x,z.clientY-N)),U>=ts&&(wt(-Le*.0072),v=st(v-Oe*.0056),zt());else if(je.size===2&&re>0){const Ue=Be();Ue>0&&(Z=Ge(Z*(re/Ue)),zt())}}function rt(z){const ne=je.has(z.pointerId);if(je.delete(z.pointerId),!!ne&&je.size===0&&(e.style.cursor=we?"pointer":"grab",!Y&&U<ts)){const re=ce(z.clientX,z.clientY);re?(zt(),H===re?co(re):Dt(re)):H&&(zt(),Dt("overview"))}}function lt(z){je.delete(z.pointerId),je.size===0&&(e.style.cursor="grab")}function ft(){je.size===0&&(we=null,e.style.cursor="grab")}function tt(z){z.preventDefault();const ne=Math.exp(z.deltaY*.0011);Z=Ge(Z*ne),zt()}function it(z){let ne=!0;switch(z.key){case"ArrowLeft":wt(-.22);break;case"ArrowRight":wt(.22);break;case"ArrowUp":v=st(v-.12);break;case"ArrowDown":v=st(v+.12);break;case"+":case"=":Z=Ge(Z*.9);break;case"-":case"_":Z=Ge(Z*1.1);break;case"Escape":H?Dt("overview"):ne=!1;break;default:ne=!1}ne&&(z.preventDefault(),zt())}e.addEventListener("pointerdown",Ke),e.addEventListener("pointermove",We),e.addEventListener("pointerup",rt),e.addEventListener("pointercancel",lt),e.addEventListener("lostpointercapture",lt),e.addEventListener("pointerleave",ft),e.addEventListener("wheel",tt,{passive:!1}),e.addEventListener("keydown",it);const mt=()=>Jt(!1);window.addEventListener("resize",mt);const R=typeof ResizeObserver<"u"?new ResizeObserver(mt):null;R?.observe(e),Jt(!0),e.style.cursor="grab";let ee=performance.now(),te=0,ae=0,ye=0,Fe=-10;const Te=new J;function Ze(z,ne){if(t)pe=Ce?1:0;else{const Wt=Ce?1:0;if(pe!==Wt){const xn=Wt>pe?1/sa:1/aa,Mn=ne*xn;pe+=Math.sign(Wt-pe)*Math.min(Mn,Math.abs(Wt-pe))}}ge=$o(0,.38,pe),qe=$o(.2,.94,pe),De=$o(.85,1,pe);const re=ge*.72+De*.28,Le=$o(.16,.95,pe)*.86+De*.14,Oe=t?1:1+Math.sin(z*2.4)*.045+Math.sin(z*5.1)*.02,Ue=t?1:1+Math.sin(z*3.1+1.3)*.055,gt=t?1:1+Math.sin(z*1.9+2.4)*.035;c.toneMappingExposure=ie.lerp(.95,1.18,ge*.52+De*.48),u&&(r.environmentIntensity=ie.lerp(.58,.88,re)),Te.copy(i).lerp(m,re),r.background.copy(Te),r.fog.color.copy(Te),f.color.copy(d).lerp(w,re),f.groundColor.copy(M).lerp(I,re),f.intensity=ie.lerp(.78,.66,re),l.intensity=ie.lerp(1.22,.64,re),y.intensity=ie.lerp(.45,.34,re),S.intensity=ie.lerp(.16,9.6,Le)*(1+De*.14)*Oe,B.intensity=ie.lerp(.36,7.2,ge)*(1+De*.1)*Ue,b.intensity=ie.lerp(.08,6.8,ge)*(1+De*.12)*gt,g.intensity=ie.lerp(.05,3.9,ge*.65+qe*.35)*gt;const Xe=P.getFlash?.(),yt=Xe&&typeof Xe.intensity=="number"?Xe.intensity:0;return yt>.001?(Xe.color!==void 0&&C.color.set(Xe.color),C.intensity=yt*16):C.intensity=0,yt>ye+.18&&yt>.32&&z-Fe>.22&&(Fe=z,n?.()),ye=yt,{overallWarmth:re,treeIgnition:Le}}function Je(z,ne){Me&&!t&&!H&&!de&&!me&&je.size===0&&ne-Se>na&&(G+=z*.08);const re=t?24:5.6,Le=1-Math.exp(-re*z);A.lerp(Q,Le),F=ra(F,G,re,z),_=ie.lerp(_,v,Le),E=ie.lerp(E,Z,Le);const Oe=Math.sin(_);h.position.set(A.x+E*Oe*Math.sin(F),A.y+E*Math.cos(_),A.z+E*Oe*Math.cos(F));const Ue=nt(h.position.x,h.position.z)+.55;h.position.y<Ue&&(h.position.y=Ue),h.lookAt(A)}function Ie(z){if(Ye)return;$e=requestAnimationFrame(Ie);const ne=Math.max(.001,(z-ee)*.001),re=Math.min(.05,ne),Le=Math.min(.25,ne);ee=z;const Oe=z*.001;te+=re;const Ue=t?0:te;let gt=Math.min(.18,ne);for(;gt>1e-4;){const Wt=Math.min(.05,gt);ae+=Wt,P.update?.(ae,Wt),gt-=Wt}const{overallWarmth:Xe,treeIgnition:yt}=Ze(te,Le);Je(re,Oe),p.update?.(Ue,Xe),k.update?.(te,Xe,{activeHotspot:H,hoveredHotspot:we}),W.update?.(te,yt,qe,{activeHotspot:H,hoveredHotspot:we}),c.render(r,h)}$e=requestAnimationFrame(Ie);function ot(){Ye=!0,cancelAnimationFrame($e),window.removeEventListener("resize",mt),R?.disconnect(),e.removeEventListener("pointerdown",Ke),e.removeEventListener("pointermove",We),e.removeEventListener("pointerup",rt),e.removeEventListener("pointercancel",lt),e.removeEventListener("lostpointercapture",lt),e.removeEventListener("pointerleave",ft),e.removeEventListener("wheel",tt),e.removeEventListener("keydown",it),W.dispose?.(),k.dispose?.(),p.dispose?.(),P.dispose?.(),u?.dispose(),c.dispose()}return{setLit:xo,focusView:Dt,triggerSpotEffect:co,getHotspot:ct,setAutoRotate:Mo,getAutoRotate:ro,showBlindBoxPreview(z){return k.showBlindBoxPreview?.(z)},clearBlindBoxPreview(){return k.clearBlindBoxPreview?.()},placeCollectible(z){return k.placeCollectible?.(z)??!1},removeCollectible(z){return k.removeCollectible?.(z)??!1},flyBlindBoxToSlot(z,ne){return k.flyBlindBoxToSlot?.(z,ne)??!1},setPlacedCollectibles(z){return k.setPlacedCollectibles?.(z)},clearPlacedCollectibles(){return k.clearPlacedCollectibles?.()},getPlacedCollectibles(){return k.getPlacedCollectibles?.()||[]},triggerCollectionCelebration(){return k.triggerCollectionCelebration?.()},playRedDrawEffect(){return k.playRedDrawEffect?.()},launchFireworksShow:bo,setWishCount(z){return k.setWishCount?.(z)},launchWishFlight:Lo,triggerWishStarPulse(){return W.triggerWishStarPulse?.()},getState(){const z=k.getPlacedCollectibles?.()||[];return{lit:Ce,masterProgress:pe,envIgnition:ge,treeProgress:qe,bloomBoost:De,activeHotspot:H,hoveredHotspot:we,autoRotate:Me,fireworksViewActive:de,wishViewActive:me,fireworksPlaying:P.isPlaying?.()??!1,focusBaseAzimuth:he,azimuth:F,desiredAzimuth:G,polar:_,radius:E,cameraPos:h.position.toArray(),placedCollectibles:z,placedCount:z.length,flyingCount:k.getFlyingCount?.()??0,isCompact:a}},dispose:ot}}const os=[{id:"warm-01",number:"第 01 签",styleTag:"暖心签",level:"上上签",title:"炉火可亲",verse:`不必急着赶完所有远路，
这一冬的温暖先留给你。`,tip:"今晚早点收工，捧一杯热饮，把今年认真生活过的自己好好夸一遍。"},{id:"warm-02",number:"第 02 签",styleTag:"暖心签",level:"大吉",title:"微光皆应",verse:`你悄悄攒下的每一次善意，
都在雪夜里换成了回响。`,tip:"给心里惦记的人发一句问候，好消息也许正卡在对方输入框里。"},{id:"warm-03",number:"第 03 签",styleTag:"暖心签",level:"顺遂签",title:"松风解忧",verse:`挂在心头的小小褶皱，
会被新年的第一缕风轻轻熨平。`,tip:"把待办清单划掉最不重要的一件，留出半小时发呆也算正经大事。"},{id:"warm-04",number:"第 04 签",styleTag:"暖心签",level:"大吉",title:"归灯常明",verse:`无论窗外雪落得多慢多轻，
总有一盏橘色小灯替你留着门。`,tip:"回家路上抬头看看街灯与夜空，你比自己想象中更被温柔托住。"},{id:"warm-05",number:"第 05 签",styleTag:"暖心签",level:"上上签",title:"岁暖安然",verse:`旧岁的奔忙轻轻落款，
新年的日子自有好光景接住。`,tip:"换一套柔软的睡衣，安心睡个好觉，明早醒来运气就已经刷新。"},{id:"poetic-06",number:"第 06 签",styleTag:"诗意签",level:"上上签",title:"雪松栖星",verse:`松枝承住一整片清冽星河，
所念所行皆向明朗处生花。`,tip:"适合许下一个稍显大胆的心愿，新岁星光偏爱认真仰望的人。"},{id:"poetic-07",number:"第 07 签",styleTag:"诗意签",level:"大吉",title:"霜月同舟",verse:`长夜虽寒而银辉满径，
前路山海终将与欢喜相逢。`,tip:"写下三个明年最想去的地方，风起时不妨先迈出第一步。"},{id:"poetic-08",number:"第 08 签",styleTag:"诗意签",level:"顺遂签",title:"听雪煮茶",verse:`碎雪敲窗是冬日来信，
静候片刻便见春意暗生。`,tip:"不急于求成的事往往最耐看，顺着自己的节奏走，风景不会走丢。"},{id:"poetic-09",number:"第 09 签",styleTag:"诗意签",level:"大吉",title:"烟火落檐",verse:`极光掠过黛色屋脊之际，
人间烟火正为新章点题。`,tip:"留一张今冬最喜欢的照片当壁纸，好心情能一路续费到开春。"},{id:"poetic-10",number:"第 10 签",styleTag:"诗意签",level:"上上签",title:"嘉木逢春",verse:`深冬蓄下的每一寸静气，
都将长成来日满树繁音。`,tip:"把正在坚持的小习惯继续养着，它很快会给你一场意外的回礼。"},{id:"witty-11",number:"第 11 签",styleTag:"趣意签",level:"上上签",title:"热饮续命",verse:`今冬宜加满棉花糖与好运，
一切烦恼暂由热可可代为消化。`,tip:"今日份甜食免责卡已生效：奶茶、烤红薯或姜饼人，选一个犒劳自己！"},{id:"witty-12",number:"第 12 签",styleTag:"趣意签",level:"大吉",title:"退散水逆",verse:`小麻烦已被雪人团成雪球，
一脚踢出了今年的服务区。`,tip:"遇到卡壳的事情先站起来伸个大懒腰，灵感往往躲在饮水机旁边。"},{id:"witty-13",number:"第 13 签",styleTag:"趣意签",level:"顺遂签",title:"锦鲤附体",verse:`外卖不洒、绿灯常亮、快递提速，
细碎小确幸正在排队敲门。`,tip:"抽中这支签的人，近期特别适合随手买杯限定冬日特调试试手气。"},{id:"witty-14",number:"第 14 签",styleTag:"趣意签",level:"大吉",title:"准点下班",verse:`愿你灵感像雪花一样扑面而来，
琐事像烟花一样秒速散场。`,tip:"今天允许自己理直气壮地摸鱼五分钟，毕竟圣诞老人都一年只加一次班。"},{id:"witty-15",number:"第 15 签",styleTag:"趣意签",level:"上上签",title:"钱袋鼓鼓",verse:`红鼻驯鹿已替你锁定财运坐标，
来年钱包厚实、快乐不打折。`,tip:"把喜欢的礼物放进愿望清单吧，新的一年值得把快乐明码标价地实现。"}];function pa(e,t=-1){const o=Array.from({length:e},(s,n)=>n);for(let s=o.length-1;s>0;s--){const n=Math.floor(Math.random()*(s+1)),a=o[s];o[s]=o[n],o[n]=a}if(e>1&&t>=0&&o[0]===t){const s=1+Math.floor(Math.random()*(e-1)),n=o[0];o[0]=o[s],o[s]=n}return o}function ua(){let e=[],t=-1;function o(){e=pa(os.length,t)}function s(){e.length===0&&o();const a=e.shift();return t=a,os[a]}function n(){e=[],t=-1}return{draw:s,reset:n}}const ns={town:`<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="ks-town-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#091529" />
      <stop offset="56%" stop-color="#172c4b" />
      <stop offset="100%" stop-color="#2a4061" />
    </linearGradient>
    <radialGradient id="ks-town-moon" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff4d0" stop-opacity="0.7" />
      <stop offset="45%" stop-color="#f4d48e" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#f4d48e" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="ks-town-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffcf78" stop-opacity="0.62" />
      <stop offset="55%" stop-color="#ffaf52" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#ffaf52" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="ks-town-snow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e5eef9" />
      <stop offset="100%" stop-color="#bccbe0" />
    </linearGradient>
    <linearGradient id="ks-town-lane" x1="0.5" y1="0" x2="0.5" y2="1">
      <stop offset="0%" stop-color="#5d6980" />
      <stop offset="55%" stop-color="#364257" />
      <stop offset="100%" stop-color="#232c3d" />
    </linearGradient>
    <linearGradient id="ks-town-tower" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#2b3850" />
      <stop offset="100%" stop-color="#1d273b" />
    </linearGradient>
  </defs>

  <rect width="320" height="200" fill="url(#ks-town-sky)" />

  <!-- Stars & Crescent Moon -->
  <circle cx="252" cy="40" r="36" fill="url(#ks-town-moon)" />
  <path d="M255 25a13 13 0 1 0 11 20 10.5 10.5 0 1 1-11-20z" fill="#fff3ce" />
  <g fill="#fff5d8">
    <circle cx="34" cy="24" r="1.2" opacity="0.8" />
    <circle cx="68" cy="42" r="1" opacity="0.65" />
    <circle cx="96" cy="20" r="1.4" opacity="0.88" />
    <circle cx="132" cy="34" r="0.9" opacity="0.6" />
    <circle cx="196" cy="26" r="1.3" opacity="0.82" />
    <circle cx="218" cy="52" r="1" opacity="0.55" />
    <circle cx="292" cy="28" r="1.2" opacity="0.75" />
  </g>

  <!-- Distant hills & pines -->
  <path d="M0 132 Q72 108 156 124 T320 120 L320 200 L0 200 Z" fill="#182a43" />
  <g fill="#122439">
    <polygon points="18,128 28,96 38,128" />
    <polygon points="36,129 45,103 54,129" />
    <polygon points="274,126 286,90 298,126" />
    <polygon points="292,128 304,98 316,128" />
  </g>

  <!-- Clocktower -->
  <rect x="139" y="54" width="42" height="84" fill="url(#ks-town-tower)" />
  <polygon points="135,55 160,18 185,55" fill="#1a2436" />
  <path d="M135 55 L160 18 L185 55 L180 57 L160 28 L140 57 Z" fill="#e9f2fc" opacity="0.92" />
  <circle cx="160" cy="79" r="14" fill="url(#ks-town-glow)" />
  <circle cx="160" cy="79" r="9.5" fill="#ffdf96" stroke="#c89d54" stroke-width="1.5" />
  <line x1="160" y1="79" x2="160" y2="72.5" stroke="#362412" stroke-width="1.4" stroke-linecap="round" />
  <line x1="160" y1="79" x2="156.5" y2="73.5" stroke="#362412" stroke-width="1.3" stroke-linecap="round" />
  <circle cx="160" cy="79" r="1.1" fill="#362412" />
  <rect x="155" y="102" width="10" height="16" rx="5" fill="#ffd27c" opacity="0.88" />

  <!-- Left Cottages -->
  <rect x="18" y="102" width="54" height="56" fill="#2c3347" />
  <polygon points="12,104 45,74 78,104" fill="#1e2538" />
  <path d="M12 104 Q45 71 78 104 L74 108 L45 81 L16 108 Z" fill="#edf4fc" />
  <rect x="70" y="94" width="56" height="62" fill="#373346" />
  <polygon points="65,96 98,68 131,96" fill="#222536" />
  <path d="M65 96 L98 68 L131 96 L127 100 L98 75 L69 100 Z" fill="#eaf2fb" />

  <!-- Right Cottages -->
  <rect x="192" y="96" width="58" height="60" fill="#343347" />
  <polygon points="187,98 221,69 255,98" fill="#202537" />
  <path d="M187 98 L221 69 L255 98 L250 102 L221 76 L192 102 Z" fill="#ebf3fc" />
  <rect x="246" y="105" width="56" height="54" fill="#293246" />
  <polygon points="241,107 274,78 307,107" fill="#1d2436" />
  <path d="M241 107 L274 78 L307 107 L302 110 L274 85 L246 110 Z" fill="#e8f0fa" />

  <!-- Warm Cottage Windows -->
  <g fill="#ffd482">
    <rect x="28" y="114" width="12" height="14" rx="1.5" />
    <rect x="48" y="114" width="12" height="14" rx="1.5" />
    <rect x="82" y="106" width="13" height="16" rx="1.5" />
    <rect x="103" y="106" width="13" height="16" rx="1.5" />
    <rect x="204" y="108" width="13" height="16" rx="1.5" />
    <rect x="225" y="108" width="13" height="16" rx="1.5" />
    <rect x="259" y="118" width="12" height="14" rx="1.5" />
    <rect x="279" y="118" width="12" height="14" rx="1.5" />
  </g>
  <g stroke="#5a3919" stroke-width="1">
    <line x1="34" y1="114" x2="34" y2="128" /><line x1="28" y1="121" x2="40" y2="121" />
    <line x1="88.5" y1="106" x2="88.5" y2="122" /><line x1="82" y1="114" x2="95" y2="114" />
    <line x1="210.5" y1="108" x2="210.5" y2="124" /><line x1="204" y1="116" x2="217" y2="116" />
    <line x1="265" y1="118" x2="265" y2="132" /><line x1="259" y1="125" x2="271" y2="125" />
  </g>

  <!-- Snow ground & cobblestone lane -->
  <path d="M0 148 Q84 140 160 144 T320 148 L320 200 L0 200 Z" fill="url(#ks-town-snow)" />
  <path d="M144 142 Q158 164 106 200 L216 200 Q174 166 174 142 Z" fill="url(#ks-town-lane)" />
  <ellipse cx="116" cy="158" rx="34" ry="12" fill="url(#ks-town-glow)" />
  <ellipse cx="212" cy="160" rx="36" ry="12" fill="url(#ks-town-glow)" />

  <!-- Vintage streetlamp -->
  <line x1="114" y1="130" x2="114" y2="165" stroke="#182233" stroke-width="2.4" stroke-linecap="round" />
  <circle cx="114" cy="127" r="13" fill="url(#ks-town-glow)" />
  <circle cx="114" cy="127" r="3.2" fill="#fff0be" />

  <!-- Falling snow -->
  <g fill="#ffffff" opacity="0.82">
    <circle cx="48" cy="56" r="1.4" /><circle cx="112" cy="48" r="1.1" />
    <circle cx="178" cy="44" r="1.5" /><circle cx="230" cy="72" r="1.2" />
    <circle cx="76" cy="138" r="1.3" /><circle cx="164" cy="162" r="1.5" />
    <circle cx="244" cy="144" r="1.2" /><circle cx="288" cy="76" r="1.4" />
    <circle cx="136" cy="92" r="1.1" /><circle cx="192" cy="132" r="1.2" />
  </g>
</svg>`,aurora:`<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="ks-aurora-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#051320" />
      <stop offset="52%" stop-color="#0c2838" />
      <stop offset="100%" stop-color="#143b44" />
    </linearGradient>
    <linearGradient id="ks-aurora-rib1" x1="0" y1="1" x2="0.4" y2="0">
      <stop offset="0%" stop-color="#3bf0b2" stop-opacity="0.85" />
      <stop offset="52%" stop-color="#60f4cf" stop-opacity="0.42" />
      <stop offset="100%" stop-color="#ffe7a6" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="ks-aurora-rib2" x1="0" y1="1" x2="0.2" y2="0">
      <stop offset="0%" stop-color="#f6e09e" stop-opacity="0.65" />
      <stop offset="50%" stop-color="#4ee7b8" stop-opacity="0.34" />
      <stop offset="100%" stop-color="#4ee7b8" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="ks-aurora-lake" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#113640" />
      <stop offset="55%" stop-color="#0c2533" />
      <stop offset="100%" stop-color="#071624" />
    </linearGradient>
    <filter id="ks-aurora-blur" x="-15%" y="-15%" width="130%" height="130%">
      <feGaussianBlur stdDeviation="5" />
    </filter>
  </defs>

  <rect width="320" height="200" fill="url(#ks-aurora-sky)" />

  <!-- Stars -->
  <g fill="#fff8e2">
    <circle cx="28" cy="22" r="1.2" opacity="0.85" />
    <circle cx="72" cy="18" r="1" opacity="0.7" />
    <circle cx="118" cy="30" r="1.4" opacity="0.88" />
    <circle cx="168" cy="16" r="1.1" opacity="0.78" />
    <circle cx="222" cy="24" r="1.5" opacity="0.9" />
    <circle cx="274" cy="20" r="1.2" opacity="0.8" />
    <circle cx="296" cy="46" r="1" opacity="0.65" />
    <circle cx="54" cy="52" r="1" opacity="0.6" />
  </g>

  <!-- Sweeping Aurora Ribbons -->
  <g filter="url(#ks-aurora-blur)">
    <path d="M-12 96 Q54 44 128 68 T276 34 L330 22 L330 78 Q254 96 184 82 T-12 120 Z" fill="url(#ks-aurora-rib1)" />
    <path d="M18 110 Q102 64 176 80 T328 52 L328 96 Q244 114 166 100 T18 128 Z" fill="url(#ks-aurora-rib2)" />
  </g>
  <path d="M-6 102 Q68 58 144 76 T326 42" fill="none" stroke="#98ffe0" stroke-width="2" opacity="0.52" />

  <!-- Snow-dusted Alpine Peaks -->
  <polygon points="-10,146 58,92 126,146" fill="#0d2633" />
  <polygon points="58,92 42,110 56,107 65,114 78,108" fill="#d9eef2" opacity="0.78" />
  <polygon points="86,148 164,84 242,148" fill="#102d3a" />
  <polygon points="164,84 146,104 161,100 171,108 186,102" fill="#e4f5f6" opacity="0.84" />
  <polygon points="196,148 268,94 334,148" fill="#0b222f" />
  <polygon points="268,94 252,110 266,108 278,113 288,109" fill="#d7edf0" opacity="0.76" />

  <!-- Calm Mirror Lake -->
  <rect x="0" y="144" width="320" height="56" fill="url(#ks-aurora-lake)" />
  <g filter="url(#ks-aurora-blur)" opacity="0.46">
    <ellipse cx="146" cy="166" rx="76" ry="12" fill="#4cf0be" />
    <ellipse cx="212" cy="176" rx="54" ry="8" fill="#f7e3a2" />
  </g>
  <g stroke="#a8ffe6" stroke-width="0.9" opacity="0.35">
    <line x1="92" y1="158" x2="174" y2="158" />
    <line x1="124" y1="168" x2="218" y2="168" />
    <line x1="154" y1="179" x2="236" y2="179" />
  </g>

  <!-- Snow banks & Forefront Pine Forest -->
  <path d="M0 144 Q64 138 114 156 L0 166 Z" fill="#d8e9ef" opacity="0.86" />
  <path d="M320 144 Q256 138 206 156 L320 166 Z" fill="#d4e6ec" opacity="0.84" />
  <g fill="#081b22">
    <polygon points="8,162 24,104 40,162" />
    <polygon points="34,160 48,116 62,160" />
    <polygon points="62,156 72,126 82,156" />
    <polygon points="240,156 250,126 260,156" />
    <polygon points="260,160 274,114 288,160" />
    <polygon points="282,164 298,102 314,164" />
  </g>
  <g fill="#dff2f5" opacity="0.72">
    <polygon points="24,104 17,124 24,121 31,124" />
    <polygon points="48,116 42,132 48,130 54,132" />
    <polygon points="274,114 268,131 274,129 280,131" />
    <polygon points="298,102 291,122 298,119 305,122" />
  </g>
</svg>`,cabin:`<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="ks-cabin-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0d1a30" />
      <stop offset="58%" stop-color="#1f3454" />
      <stop offset="100%" stop-color="#324868" />
    </linearGradient>
    <radialGradient id="ks-cabin-warm" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffbe64" stop-opacity="0.72" />
      <stop offset="55%" stop-color="#ff993e" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#ff993e" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="ks-cabin-snow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#eef5fc" />
      <stop offset="100%" stop-color="#c4d3e6" />
    </linearGradient>
    <linearGradient id="ks-cabin-wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6d4329" />
      <stop offset="100%" stop-color="#472918" />
    </linearGradient>
  </defs>

  <rect width="320" height="200" fill="url(#ks-cabin-sky)" />

  <!-- Moon & stars -->
  <circle cx="64" cy="40" r="14" fill="#fff2ce" opacity="0.92" />
  <circle cx="64" cy="40" r="28" fill="#ffe8b0" opacity="0.14" />
  <g fill="#fff5da">
    <circle cx="24" cy="24" r="1.1" opacity="0.8" />
    <circle cx="116" cy="26" r="1.4" opacity="0.85" />
    <circle cx="154" cy="18" r="1" opacity="0.7" />
    <circle cx="248" cy="24" r="1.3" opacity="0.82" />
    <circle cx="288" cy="38" r="1.1" opacity="0.72" />
  </g>

  <!-- Chimney Smoke -->
  <g fill="#e6effa" opacity="0.24">
    <circle cx="212" cy="54" r="8" />
    <circle cx="218" cy="40" r="10.5" />
    <circle cx="228" cy="24" r="13" />
    <circle cx="242" cy="10" r="15" />
  </g>

  <!-- Background Pines -->
  <g fill="#12273a">
    <polygon points="14,142 36,84 58,142" />
    <polygon points="48,144 68,94 88,144" />
    <polygon points="246,144 268,86 290,144" />
    <polygon points="274,146 296,96 318,146" />
  </g>

  <!-- Snow Clearing -->
  <path d="M0 144 Q112 132 214 140 T320 146 L320 200 L0 200 Z" fill="url(#ks-cabin-snow)" />

  <!-- Stone Chimney -->
  <rect x="200" y="60" width="18" height="38" rx="2" fill="#5b667a" />
  <rect x="197" y="57" width="24" height="5" rx="2" fill="#e9f2fb" />

  <!-- Timber Log Cabin -->
  <rect x="98" y="102" width="126" height="54" rx="2" fill="url(#ks-cabin-wood)" />
  <g stroke="#391f11" stroke-width="1.2" opacity="0.55">
    <line x1="98" y1="112" x2="224" y2="112" />
    <line x1="98" y1="122" x2="224" y2="122" />
    <line x1="98" y1="132" x2="224" y2="132" />
    <line x1="98" y1="142" x2="224" y2="142" />
  </g>

  <!-- Pitched Snow Roof + Icicles -->
  <polygon points="84,106 161,58 238,106" fill="#2c2427" />
  <path d="M81 106 Q161 50 241 106 Q234 113 224 108 L161 69 L98 108 Q88 113 81 106 Z" fill="#f3f8fe" />
  <g fill="#d5ecff" opacity="0.88">
    <polygon points="94,108 96,118 98,108" />
    <polygon points="106,106 108,115 110,106" />
    <polygon points="212,106 214,116 216,106" />
    <polygon points="224,108 226,118 228,108" />
  </g>

  <!-- Glowing Door, Wreath & Hearth Windows -->
  <ellipse cx="160" cy="156" rx="54" ry="18" fill="url(#ks-cabin-warm)" />
  <rect x="148" y="120" width="24" height="36" rx="2" fill="#8b4d27" stroke="#3c2112" stroke-width="1.2" />
  <circle cx="160" cy="133" r="5" fill="none" stroke="#2c6f47" stroke-width="2.6" />
  <circle cx="160" cy="128" r="1.4" fill="#d93842" />
  <circle cx="166" cy="140" r="1.3" fill="#ffd98a" />

  <rect x="110" y="116" width="26" height="22" rx="2" fill="#ffd17a" stroke="#472816" stroke-width="2" />
  <line x1="123" y1="116" x2="123" y2="138" stroke="#472816" stroke-width="1.6" />
  <line x1="110" y1="127" x2="136" y2="127" stroke="#472816" stroke-width="1.6" />

  <rect x="186" y="116" width="26" height="22" rx="2" fill="#ffd17a" stroke="#472816" stroke-width="2" />
  <line x1="199" y1="116" x2="199" y2="138" stroke="#472816" stroke-width="1.6" />
  <line x1="186" y1="127" x2="212" y2="127" stroke="#472816" stroke-width="1.6" />

  <!-- Attic round window -->
  <circle cx="161" cy="88" r="7" fill="#ffcf77" stroke="#472816" stroke-width="1.8" />

  <!-- Footprints in fresh snow leading home -->
  <g fill="#95abc8" opacity="0.72">
    <ellipse cx="157" cy="164" rx="3.4" ry="1.8" transform="rotate(-12 157 164)" />
    <ellipse cx="164" cy="170" rx="3.6" ry="1.9" transform="rotate(8 164 170)" />
    <ellipse cx="152" cy="177" rx="3.8" ry="2" transform="rotate(-14 152 177)" />
    <ellipse cx="159" cy="184" rx="4" ry="2.1" transform="rotate(10 159 184)" />
    <ellipse cx="145" cy="191" rx="4.2" ry="2.2" transform="rotate(-10 145 191)" />
  </g>

  <!-- Gentle snow -->
  <g fill="#ffffff" opacity="0.8">
    <circle cx="90" cy="46" r="1.4" /><circle cx="146" cy="42" r="1.1" />
    <circle cx="262" cy="64" r="1.3" /><circle cx="44" cy="116" r="1.2" />
    <circle cx="282" cy="156" r="1.4" /><circle cx="72" cy="172" r="1.3" />
  </g>
</svg>`,hearth:`<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="ks-hearth-wall" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#351b1a" />
      <stop offset="60%" stop-color="#251418" />
      <stop offset="100%" stop-color="#191018" />
    </linearGradient>
    <radialGradient id="ks-hearth-fireglow" cx="50%" cy="62%" r="58%">
      <stop offset="0%" stop-color="#ffb84d" stop-opacity="0.88" />
      <stop offset="45%" stop-color="#f26b32" stop-opacity="0.34" />
      <stop offset="100%" stop-color="#f26b32" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="ks-hearth-win" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0b1830" />
      <stop offset="100%" stop-color="#1b3254" />
    </linearGradient>
    <linearGradient id="ks-hearth-sill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#653d27" />
      <stop offset="100%" stop-color="#3b2115" />
    </linearGradient>
  </defs>

  <rect width="320" height="200" fill="url(#ks-hearth-wall)" />

  <!-- Ambient Firelight -->
  <circle cx="104" cy="138" r="105" fill="url(#ks-hearth-fireglow)" />

  <!-- Stone Fireplace Surround -->
  <rect x="26" y="64" width="156" height="122" rx="4" fill="#443030" stroke="#2c1d1f" stroke-width="2" />
  <g fill="#543c3b" opacity="0.65">
    <rect x="32" y="74" width="24" height="12" rx="2" />
    <rect x="150" y="74" width="26" height="12" rx="2" />
    <rect x="32" y="102" width="20" height="14" rx="2" />
    <rect x="154" y="102" width="22" height="14" rx="2" />
    <rect x="32" y="132" width="22" height="14" rx="2" />
    <rect x="152" y="132" width="24" height="14" rx="2" />
  </g>

  <!-- Firebox Arch & Dancing Flames -->
  <path d="M58 176 L58 112 Q104 88 150 112 L150 176 Z" fill="#1b0e10" />
  <!-- Logs -->
  <rect x="70" y="156" width="68" height="10" rx="5" fill="#4f2918" transform="rotate(-6 104 161)" />
  <rect x="74" y="158" width="62" height="9" rx="4.5" fill="#3a1c11" transform="rotate(7 104 162)" />
  <!-- Layered Flames -->
  <path d="M84 158 Q78 134 96 122 Q98 136 106 112 Q122 128 118 142 Q128 134 126 158 Z" fill="#f25d2c" />
  <path d="M90 158 Q88 138 102 124 Q114 138 116 158 Z" fill="#ffad3b" />
  <path d="M97 158 Q98 144 104 136 Q110 145 110 158 Z" fill="#fff0b5" />
  <!-- Rising embers -->
  <g fill="#ffda82">
    <circle cx="94" cy="116" r="1.4" opacity="0.85" />
    <circle cx="112" cy="108" r="1.1" opacity="0.7" />
    <circle cx="102" cy="102" r="1.2" opacity="0.65" />
  </g>

  <!-- Wooden Mantel & Pine Garland -->
  <rect x="18" y="54" width="172" height="14" rx="3" fill="url(#ks-hearth-sill)" />
  <path d="M24 68 Q62 78 104 70 T184 68" fill="none" stroke="#26563b" stroke-width="5.5" stroke-linecap="round" />
  <g fill="#ffe196">
    <circle cx="48" cy="72" r="1.8" />
    <circle cx="84" cy="72" r="1.8" />
    <circle cx="124" cy="71" r="1.8" />
    <circle cx="162" cy="71" r="1.8" />
  </g>
  <!-- Mantel Candle -->
  <rect x="52" y="34" width="10" height="20" rx="2" fill="#f7e9cf" />
  <ellipse cx="57" cy="30" rx="2.5" ry="4.5" fill="#ffd16b" />
  <circle cx="57" cy="30" r="10" fill="#ffcb69" opacity="0.22" />

  <!-- Knitted Christmas Stocking -->
  <g transform="translate(154 68)">
    <rect x="-2" y="0" width="20" height="7" rx="3" fill="#f8efe0" />
    <path d="M1 7 L15 7 L15 26 Q15 36 4 36 L-4 36 Q-10 36 -10 30 Q-10 25 -3 25 L1 25 Z" fill="#c0323c" />
    <path d="M1 16 L15 16" stroke="#f5d594" stroke-width="2" stroke-dasharray="2.5 2.5" />
  </g>

  <!-- Snowy Night Window on Right -->
  <rect x="208" y="28" width="90" height="106" rx="4" fill="url(#ks-hearth-win)" stroke="#5b3724" stroke-width="5" />
  <line x1="253" y1="28" x2="253" y2="134" stroke="#5b3724" stroke-width="3.5" />
  <line x1="208" y1="81" x2="298" y2="81" stroke="#5b3724" stroke-width="3.5" />
  <g fill="#ffffff" opacity="0.82">
    <circle cx="224" cy="46" r="1.4" /><circle cx="242" cy="62" r="1.1" />
    <circle cx="272" cy="48" r="1.5" /><circle cx="284" cy="68" r="1.2" />
    <circle cx="228" cy="102" r="1.3" /><circle cx="274" cy="108" r="1.4" />
  </g>
  <path d="M210 131 Q232 124 252 130 T296 128 L296 132 L210 132 Z" fill="#e6eff9" opacity="0.9" />

  <!-- Foreground Wooden Sill + Steaming Mulled Wine / Cocoa Mug -->
  <rect x="0" y="172" width="320" height="28" fill="url(#ks-hearth-sill)" />
  <rect x="220" y="138" width="34" height="36" rx="6" fill="#b72d38" stroke="#f3d69c" stroke-width="1.2" />
  <path d="M254 146 Q266 146 266 156 Q266 166 254 166" fill="none" stroke="#b72d38" stroke-width="4.5" stroke-linecap="round" />
  <ellipse cx="237" cy="139" rx="15" ry="4" fill="#4f2018" />
  <line x1="242" y1="139" x2="250" y2="124" stroke="#8b4d28" stroke-width="3" stroke-linecap="round" />
  <!-- Steam wisps -->
  <path d="M230 132 Q226 122 232 114 T230 100" fill="none" stroke="#fff3db" stroke-width="1.8" stroke-linecap="round" opacity="0.45" />
  <path d="M241 130 Q246 120 240 112 T243 98" fill="none" stroke="#fff3db" stroke-width="1.5" stroke-linecap="round" opacity="0.35" />
</svg>`,starry:`<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="ks-starry-sky" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="#050d20" />
      <stop offset="56%" stop-color="#0e2046" />
      <stop offset="100%" stop-color="#1a3461" />
    </linearGradient>
    <linearGradient id="ks-starry-mw" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0%" stop-color="#7ebdff" stop-opacity="0" />
      <stop offset="32%" stop-color="#8ac7ff" stop-opacity="0.22" />
      <stop offset="56%" stop-color="#ffe7ad" stop-opacity="0.24" />
      <stop offset="100%" stop-color="#8ac7ff" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="ks-starry-comet" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff8de" stop-opacity="0" />
      <stop offset="65%" stop-color="#ffe6a2" stop-opacity="0.55" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.98" />
    </linearGradient>
    <linearGradient id="ks-starry-hill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#dfe9f8" />
      <stop offset="100%" stop-color="#9cb2d2" />
    </linearGradient>
    <radialGradient id="ks-starry-treeglow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffe094" stop-opacity="0.72" />
      <stop offset="55%" stop-color="#ffc366" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#ffc366" stop-opacity="0" />
    </radialGradient>
    <filter id="ks-starry-blur" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" />
    </filter>
  </defs>

  <rect width="320" height="200" fill="url(#ks-starry-sky)" />

  <!-- Diagonal Milky Way Arch -->
  <g filter="url(#ks-starry-blur)">
    <path d="M-24 142 Q96 74 202 36 T344 -10 L352 46 Q236 86 132 132 T-12 184 Z" fill="url(#ks-starry-mw)" />
  </g>

  <!-- Star Field -->
  <g fill="#fff8e0">
    <circle cx="22" cy="30" r="1.2" opacity="0.78" />
    <circle cx="48" cy="54" r="1" opacity="0.64" />
    <circle cx="78" cy="24" r="1.6" opacity="0.92" />
    <circle cx="112" cy="48" r="1.1" opacity="0.72" />
    <circle cx="136" cy="72" r="1.4" opacity="0.86" />
    <circle cx="164" cy="26" r="1.3" opacity="0.84" />
    <circle cx="196" cy="58" r="1.6" opacity="0.94" />
    <circle cx="236" cy="36" r="1.2" opacity="0.82" />
    <circle cx="268" cy="22" r="1.5" opacity="0.9" />
    <circle cx="294" cy="52" r="1.2" opacity="0.76" />
    <circle cx="56" cy="108" r="1.2" opacity="0.72" />
    <circle cx="94" cy="94" r="1" opacity="0.64" />
    <circle cx="242" cy="88" r="1.3" opacity="0.78" />
    <circle cx="278" cy="102" r="1.1" opacity="0.68" />
  </g>
  <g fill="#9ed0ff">
    <circle cx="38" cy="82" r="1.1" opacity="0.75" />
    <circle cx="152" cy="96" r="1.2" opacity="0.72" />
    <circle cx="216" cy="18" r="1.3" opacity="0.82" />
    <circle cx="288" cy="76" r="1" opacity="0.68" />
  </g>

  <!-- 4-Point Sparkling Hero Stars -->
  <g fill="#fff4cf">
    <path d="M86 64 L88 57 L90 64 L97 66 L90 68 L88 75 L86 68 L79 66 Z" opacity="0.9" />
    <path d="M224 48 L225.5 43 L227 48 L232 49.5 L227 51 L225.5 56 L224 51 L219 49.5 Z" opacity="0.85" />
  </g>

  <!-- Shooting Star -->
  <line x1="126" y1="22" x2="184" y2="54" stroke="url(#ks-starry-comet)" stroke-width="2" stroke-linecap="round" />
  <circle cx="184" cy="54" r="2.2" fill="#ffffff" />
  <circle cx="184" cy="54" r="6" fill="#ffe6a0" opacity="0.4" />

  <!-- Distant Mountain Ridge -->
  <path d="M0 154 L46 134 L94 148 L156 138 L222 146 L278 132 L320 148 L320 200 L0 200 Z" fill="#122645" />

  <!-- Curved Snow Hill -->
  <path d="M0 166 Q160 128 320 166 L320 200 L0 200 Z" fill="url(#ks-starry-hill)" />

  <!-- Lone Glowing Miniature Pine on Hill Crest -->
  <circle cx="160" cy="120" r="34" fill="url(#ks-starry-treeglow)" />
  <rect x="157.5" y="142" width="5" height="9" fill="#4f3320" />
  <polygon points="143,144 160,118 177,144" fill="#174437" />
  <polygon points="146,133 160,111 174,133" fill="#1c5241" />
  <polygon points="150,122 160,104 170,122" fill="#215e4b" />
  <path d="M160 104 L154 114 L160 112 L166 114 Z" fill="#eaf3fc" opacity="0.82" />
  <!-- Tiny fairy sparks + star topper -->
  <path d="M158.6 101 L160 96.5 L161.4 101 L166 102.4 L161.4 103.8 L160 108.3 L158.6 103.8 L154 102.4 Z" fill="#fff2c2" />
  <g fill="#ffe18d">
    <circle cx="156" cy="122" r="1.4" />
    <circle cx="165" cy="127" r="1.5" />
    <circle cx="153" cy="134" r="1.4" />
    <circle cx="163" cy="138" r="1.5" />
  </g>
</svg>`},zn="christmas-miracle:collectibles:v2",ha="christmas-miracle:collectibles:v1",Vs="christmas-miracle:wishes:v1",Zt=3,Fn=8,wa="本轮三份圣诞惊喜已经拆完啦，可以点击雪地上的小摆件欣赏或单独收起，也可以重开一轮盲盒。",kn=matchMedia("(prefers-reduced-motion: reduce)").matches,ma=document.querySelector("#scene"),ss=document.querySelector("#sound"),fo=document.querySelector("#full"),Eo=document.querySelector("#light"),as=Eo?.querySelector("span"),is=document.querySelector("#views"),qs=is?Array.from(is.querySelectorAll("[data-view]")):[],Bo=document.querySelector("#autorotate"),Us=document.querySelector("#hint"),rs=Us?.querySelector("b"),eo=document.querySelector("#toast"),_t=document.querySelector("#spot-card"),cs=document.querySelector("#spot-badge"),ls=document.querySelector("#spot-title"),Qe=document.querySelector("#spot-body"),Ae=document.querySelector("#spot-action"),fn=document.querySelector("#spot-secondary"),fs=document.querySelector("#spot-close"),dn=document.querySelector("#gift-gold-panel"),Fo=document.querySelector("#gold-remaining"),oo=document.querySelector("#gold-reset"),Yt=document.querySelector("#gold-reveal"),ds=document.querySelector("#gold-item-name"),po=document.querySelector("#gold-item-tag"),ps=document.querySelector("#gold-item-blurb"),Uo=document.querySelector("#gift-red-panel"),Jo=Uo?.querySelector(".fortune-ticket"),us=document.querySelector("#fortune-number"),hs=document.querySelector("#fortune-style"),ws=document.querySelector("#fortune-level"),ms=document.querySelector("#fortune-title"),gs=document.querySelector("#fortune-verse"),ys=document.querySelector("#fortune-tip"),Go=document.querySelector("#gifts-picker"),ga=Go?Array.from(Go.querySelectorAll("[data-pick-gift]")):[],pn=document.querySelector("#cabin-letter-panel"),zo=document.querySelector("#mailbox-panel"),vs=document.querySelector("#wish-count-label"),Wo=document.querySelector("#wish-toggle-book"),Io=document.querySelector("#wish-compose"),Rt=document.querySelector("#wish-input"),xs=document.querySelector("#wish-char-count"),ya=zo?Array.from(zo.querySelectorAll("[data-wish-prompt]")):[],To=document.querySelector("#wish-book"),In=document.querySelector("#wish-list"),Ms=document.querySelector("#wish-clear"),un=document.querySelector("#keepsake-panel"),bs=document.querySelector("#keepsake-art"),Ss=document.querySelector("#keepsake-caption"),Ps=document.querySelector("#keepsake-prev"),Cs=document.querySelector("#keepsake-index"),Is=document.querySelector("#keepsake-next"),va=ss?d0(ss):()=>{},xa=ua(),Hs=new Map(At.map(e=>[e.id,e])),Ts=At.filter(e=>!e.isSecret),en=At.find(e=>e.isSecret)||null;let Nt=!1,pt=null,Oo="",vt=null,no=null,hn=null,an=0,go=0,ho=[],Ho=!1,Gt=[],Kt=!1,rn=!1,_o=0,Vo=0;const wo=new Set;let As=0,Gs=0;function Ns(){Vo&&(clearTimeout(Vo),Vo=0),_t?.classList.remove("is-peeking")}function qt(e,t){if(!e)return;const o=e.querySelector("span");o?o.textContent=t:e.textContent=t}function Rn(){_o&&(clearTimeout(_o),_o=0)}function Tn(e){return Array.isArray(e)?Array.from(new Set(e.filter(t=>typeof t=="string"&&Hs.has(t)))):[]}function Ma(){try{const e=localStorage.getItem(zn);if(e){const o=JSON.parse(e);if(o&&typeof o=="object"){const s=Tn(o.placedIds),n=Tn(o.roundDrawnIds).slice(0,Zt),a=Number(o.roundDrawsUsed),c=Number.isFinite(a)?Math.max(n.length,Math.min(Zt,Math.floor(a))):Math.min(Zt,n.length);return{placedIds:s,roundDrawsUsed:c,roundDrawnIds:n}}}const t=localStorage.getItem(ha);if(t){const o=JSON.parse(t),s=Tn(o),n={placedIds:s,roundDrawsUsed:Math.min(Zt,s.length),roundDrawnIds:s.slice(0,Zt)};return localStorage.setItem(zn,JSON.stringify(n)),n}}catch{}return{placedIds:[],roundDrawsUsed:0,roundDrawnIds:[]}}function Ao(){try{const t={placedIds:Array.from(new Set([...Re.getPlacedCollectibles(),...wo])),roundDrawsUsed:Math.max(0,Math.min(Zt,go)),roundDrawnIds:Array.from(new Set(ho)).slice(0,Zt)};localStorage.setItem(zn,JSON.stringify(t))}catch{}}function ba(e=new Date){const t=e.getMonth()+1,o=e.getDate(),s=String(e.getHours()).padStart(2,"0"),n=String(e.getMinutes()).padStart(2,"0");return`${t}月${o}日 ${s}:${n}`}function Sa(){try{const e=localStorage.getItem(Vs);if(!e)return[];const t=JSON.parse(e);return Array.isArray(t)?t.filter(o=>o&&typeof o.text=="string"&&o.text.trim()).slice(0,Fn).map(o=>({text:o.text.trim().slice(0,60),createdAt:typeof o.createdAt=="string"?o.createdAt:""})):[]}catch{return[]}}function Ys(e){try{localStorage.setItem(Vs,JSON.stringify(e.slice(0,Fn)))}catch{}}function mn(){return new Set([...Re.getPlacedCollectibles(),...wo])}function En(){return Math.max(0,Zt-go)}function ut(e,t=2600){!eo||!e||(clearTimeout(As),clearTimeout(Gs),eo.textContent=e,eo.hidden=!1,eo.classList.remove("is-visible"),eo.offsetWidth,eo.classList.add("is-visible"),As=window.setTimeout(()=>{eo.classList.remove("is-visible"),Gs=window.setTimeout(()=>{eo.hidden=!0},360)},t))}function Ln(e){const t=e?e.startsWith("gift")?"gifts":e:"overview";for(const o of qs){const s=o.dataset.view===t;o.classList.toggle("is-active",s),o.setAttribute("aria-pressed",String(s))}}function Pa(e){const t=e.keepsakeId||e.id.slice(9),o=Xt.findIndex(n=>n.id===t);an=o>=0?o:0;const s=Xt[an];un&&(un.hidden=!1),Qe&&(Qe.hidden=!0),Ae&&(Ae.hidden=!0),bs&&(bs.innerHTML=s&&ns[s.id]||ns[t]||""),Ss&&(Ss.textContent=e.body||s?.caption||""),Cs&&(Cs.textContent=`${an+1} / ${Xt.length}`)}function Zs(e){if(!Xt.length)return;const t=(an+e+Xt.length)%Xt.length,o=Xt[t];o&&Re.focusView(`keepsake:${o.id}`)}function gn(){!xs||!Rt||(xs.textContent=`${Rt.value.length} / 60`)}function Ca(){if(In){In.innerHTML="";for(const e of Gt){const t=document.createElement("li");t.className="wish-item";const o=document.createElement("span");o.className="wish-item-star",o.setAttribute("aria-hidden","true"),o.textContent="✦";const s=document.createElement("span");s.className="wish-item-text",s.textContent=e.text;const n=document.createElement("span");n.className="wish-item-time",n.textContent=e.createdAt,t.append(o,s,n),In.appendChild(t)}}}function Dn(){zo&&(zo.hidden=!1,vs&&(vs.textContent=Gt.length>0?`夜空已点亮 ${Gt.length} 颗心愿星`:"点亮你的第一颗心愿星"),Wo&&(Wo.hidden=Gt.length===0&&!Kt,Wo.textContent=Kt?"写新心愿":"心愿簿"),Kt?(Io&&(Io.hidden=!0),To&&(To.hidden=!1),Qe&&(Qe.hidden=!0),Ae&&(Ae.hidden=!0),Ca()):(Io&&(Io.hidden=!1),To&&(To.hidden=!0),Qe&&(Qe.hidden=!1,Qe.textContent=Oo),Ae&&(Ae.hidden=!1,Ae.disabled=!1,qt(Ae,"寄出心愿")),gn()))}function yn(){const e=mn(),t=e.size>0,o=En();if(dn&&(dn.hidden=!1),Fo&&(o>0?(Fo.textContent=`本轮还可拆 ${o} 次`,Fo.classList.remove("is-depleted")):(Fo.textContent="本轮三份盲盒已拆完",Fo.classList.add("is-depleted"))),fn&&(fn.hidden=!0),vt){const s=!!vt.isSecret;Yt&&(Yt.hidden=!1,Yt.classList.toggle("is-secret",s)),ds&&(ds.textContent=vt.name),po&&(po.textContent=vt.tag,po.classList.toggle("is-secret",s)),ps&&(ps.textContent=vt.blurb),Qe&&(Qe.hidden=!0),oo&&(oo.hidden=!t);const n=e.has(vt.id);Ae&&(Ae.disabled=n,qt(Ae,n?"已摆在庭院":"摆进庭院"));return}if(Yt&&(Yt.hidden=!0,Yt.classList.remove("is-secret")),po&&po.classList.remove("is-secret"),o===0){oo&&(oo.hidden=!0),Qe&&(Qe.hidden=!1,Qe.textContent=wa),Ae&&(Ae.disabled=!1,qt(Ae,t?"收起摆件并重开一轮":"重开一轮盲盒"));return}oo&&(oo.hidden=!t),Qe&&(Qe.hidden=!1,Qe.textContent=Oo),Ae&&(Ae.disabled=!1,qt(Ae,"拆开金色礼盒"))}function Ia(){if(!At.length)return null;const e=new Set(ho),t=mn();if(en&&go>=1&&!e.has(en.id)&&!t.has(en.id)&&Math.random()<.25)return en;let o=Ts.filter(s=>!e.has(s.id)&&!t.has(s.id));return o.length||(o=Ts.filter(s=>!e.has(s.id))),o.length||(o=At.filter(s=>!e.has(s.id))),o.length||(o=At),o[Math.floor(Math.random()*o.length)]}function Ta(){if(En()<=0)return;const e=Ia();e&&(go=Math.min(Zt,go+1),ho.includes(e.id)||(ho=[...ho,e.id]),vt=e,no=e,Ao(),Re.showBlindBoxPreview(e.id),so("openBox"),yn(),e.isSecret&&ut(`✨ 哇！拆到了「隐藏款」${e.name}！`,3e3))}function Aa(){wo.clear(),go=0,ho=[],vt=null,no=null,Ho=!1,Re.clearPlacedCollectibles(),Re.clearBlindBoxPreview(),Ao(),yn(),ut("✨ 已开启新一轮圣诞盲盒！")}function Ga(e,{animate:t=!0}={}){e&&(Uo&&(Uo.hidden=!1),Qe&&(Qe.hidden=!0),us&&(us.textContent=e.number),hs&&(hs.textContent=e.styleTag),ws&&(ws.textContent=e.level),ms&&(ms.textContent=e.title),gs&&(gs.textContent=e.verse),ys&&(ys.textContent=e.tip),t&&Jo&&!kn&&(Jo.classList.remove("is-drawing"),Jo.offsetWidth,Jo.classList.add("is-drawing")),Ae&&(Ae.disabled=!1,qt(Ae,"再抽一签")))}function za(){hn=xa.draw(),Re.playRedDrawEffect(),so("fortune"),Ga(hn,{animate:!0})}function zs(){dn&&(dn.hidden=!0),Yt&&(Yt.hidden=!0,Yt.classList.remove("is-secret")),po&&po.classList.remove("is-secret"),Uo&&(Uo.hidden=!0),Go&&(Go.hidden=!0),pn&&(pn.hidden=!0),zo&&(zo.hidden=!0),un&&(un.hidden=!0),Io&&(Io.hidden=!1),To&&(To.hidden=!0),Kt=!1,fn&&(fn.hidden=!0),Qe&&(Qe.hidden=!1),Ae&&(Ae.hidden=!1,Ae.disabled=!1)}function Ro(e){if(!_t)return;if(Ns(),!e){pt=null,Oo="",vt=null,hn=null,zs(),document.body.classList.remove("is-focused"),_t.hidden=!0,Ln(null);return}rn=!0,Rn();const t=!_t.hidden&&pt!==e.id;pt=e.id,Oo=e.body||"",vt=null,hn=null,zs(),cs&&(cs.textContent=e.badge||""),ls&&(ls.textContent=e.title||""),Qe&&(Qe.textContent=Oo),Ae&&qt(Ae,e.actionLabel||"触碰惊喜"),e.id==="gift-gold"?(no&&!mn().has(no.id)?(vt=no,Re.showBlindBoxPreview(no.id)):no=null,yn()):e.id==="gift-red"?Ae&&qt(Ae,"抽取新年好运签"):e.id==="gift-green"?Ae&&qt(Ae,"点燃雪夜烟花"):e.id==="gifts"?Go&&(Go.hidden=!1):e.id==="cabin"?(pn&&(pn.hidden=!1),Qe&&(Qe.hidden=!0),Ae&&qt(Ae,e.actionLabel||"拨亮暖炉火光")):e.id==="mailbox"?(Kt=!1,Dn()):e.id.startsWith("keepsake:")?(Pa(e),so("keepsake")):e.id.startsWith("placed:")&&Ae&&qt(Ae,e.actionLabel||"收起这个摆件"),t&&!kn&&(_t.hidden=!0,_t.offsetWidth),_t.hidden=!1,_t.scrollTop=0,document.body.classList.add("is-focused"),Ln(e.id)}function vn(){Us?.classList.add("is-hidden")}const Re=da(ma,{reduced:kn,onSelectSpot(e){Ro(e)},onUserInteract(){vn()},onFireworkBurst(){so("firework")}});window.__christmasStage=Re;const qo=Ma();go=qo.roundDrawsUsed;ho=qo.roundDrawnIds;qo.placedIds.length>0&&(Re.setPlacedCollectibles(qo.placedIds),qo.placedIds.length>=At.length&&(Ho=!0));Gt=Sa();Re.setWishCount(Gt.length);Eo&&Eo.addEventListener("click",()=>{Nt=!Nt,Re.setLit(Nt),document.body.classList.toggle("is-lit",Nt),Eo.setAttribute("aria-pressed",String(Nt)),as?as.textContent=Nt?"回归月夜":"点亮圣诞夜":Eo.textContent=Nt?"回归月夜":"点亮圣诞夜",Nt?(va(),so("ignite"),rn||(Rn(),_o=window.setTimeout(()=>{_o=0,!(!Nt||pt||rn)&&(rn=!0,ut("✨ 点点树下的礼盒、邮筒、雪屋，或树枝上的小画片探索吧",3600))},3800))):Rn()});for(const e of qs)e.addEventListener("click",()=>{const t=e.dataset.view||"overview";vn(),t==="overview"?(Re.focusView("overview"),Ro(null)):Re.focusView(t)||Ln(t)});if(Bo){const e=t=>{Bo.setAttribute("aria-pressed",String(t));const o=t?"关闭自动旋转":"开启自动旋转";Bo.setAttribute("aria-label",o),Bo.title=t?"关闭自动旋转":"自动旋转"};e(Re.getAutoRotate()),Bo.addEventListener("click",()=>{const t=!Re.getAutoRotate();Re.setAutoRotate(t),e(t),vn()})}for(const e of ga)e.addEventListener("click",()=>{const t=e.dataset.pickGift;t&&(vn(),Re.focusView(t))});Ps&&Ps.addEventListener("click",()=>Zs(-1));Is&&Is.addEventListener("click",()=>Zs(1));Rt&&Rt.addEventListener("input",()=>{gn()});for(const e of ya)e.addEventListener("click",()=>{const t=e.dataset.wishPrompt||"";!Rt||!t||(Rt.value=t,gn(),Rt.focus())});Wo&&Wo.addEventListener("click",()=>{Kt=!Kt,Dn()});Ms&&Ms.addEventListener("click",()=>{Gt=[],Ys(Gt),Re.setWishCount(0),Kt=!1,Dn(),ut("已拂去心愿簿里的旧星尘")});Ae&&Ae.addEventListener("click",()=>{if(pt){if(pt==="gift-gold"){if(!vt){En()<=0?Aa():Ta();return}const e=vt;if(mn().has(e.id))return;wo.add(e.id),vt=null,no=null,Ao(),Re.flyBlindBoxToSlot(e.id,{onLanded(){wo.delete(e.id);const t=Re.getPlacedCollectibles();Ao(),so("placeToy"),t.length>=At.length&&!Ho?(Ho=!0,Re.triggerCollectionCelebration(),ut("✨ 满院奇迹！所有冬日盲盒小手办都已齐聚庭院！",3600)):ut(`✨ 「${e.name}」已安家在雪地庭院`,2400)}}),Re.focusView("overview"),ut(`✨ 「${e.name}」正飞向雪地庭院…`,1500);return}if(pt.startsWith("placed:")){const e=Re.getHotspot(pt),t=e?.collectibleId||pt.slice(7),o=e?.title||Hs.get(t)?.name||"小摆件";Re.removeCollectible(t),wo.delete(t),Ao(),Re.focusView("overview"),ut(`已收起「${o}」`,2200);return}if(pt==="gift-red"){za();return}if(pt==="gift-green"){Ro(null),ut("🎆 圣诞夜空烟花绽放中…",3e3),Re.launchFireworksShow(()=>{ut("✨ 烟花余韵散落雪夜，可随时再放",2800)});return}if(pt==="cabin"){Re.triggerSpotEffect("cabin"),Ns(),_t?.classList.add("is-peeking"),Vo=window.setTimeout(()=>{Vo=0,_t?.classList.remove("is-peeking")},1600),ut("🔥 小木屋壁炉暖意更浓了",2200);return}if(pt==="mailbox"){if(Kt)return;const e=(Rt?.value||"").trim();if(!e){Rt?.focus(),ut("先写下一句心愿，或轻点上方灵感短句吧");return}Gt=[{text:e.slice(0,60),createdAt:ba()},...Gt].slice(0,Fn),Ys(Gt),Rt&&(Rt.value=""),gn(),Ro(null),so("wishSend"),ut("🌠 心愿正带着星光飞向树顶…",2200),Re.launchWishFlight({onArrived(){Re.setWishCount(Gt.length),so("wishArrive"),ut("✨ 你的心愿已化作星辰，点亮在树顶夜空",3200)}});return}Re.triggerSpotEffect(pt),Ae.classList.remove("is-pulsing"),Ae.offsetWidth,Ae.classList.add("is-pulsing")}});oo&&oo.addEventListener("click",()=>{wo.clear(),Ho=!1,Re.clearPlacedCollectibles(),Ao(),yn(),ut("已收起全部雪地摆件")});fs&&fs.addEventListener("click",()=>{Re.focusView("overview"),Ro(null)});window.addEventListener("keydown",e=>{e.key==="Escape"&&pt&&(Re.focusView("overview"),Ro(null))});fo&&(fo.hidden=!document.fullscreenEnabled,fo.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()}),document.addEventListener("fullscreenchange",()=>{const e=!!document.fullscreenElement;fo.title=e?"退出全屏":"进入全屏",fo.setAttribute("aria-label",fo.title);const t=fo.querySelector("path");t&&t.setAttribute("d",e?"M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5":"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5")}));matchMedia("(pointer: coarse)").matches&&rs&&(rs.textContent="双指缩放");
