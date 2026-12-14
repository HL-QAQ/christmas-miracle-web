import{G as se,M as Q,C as te,a as _e,b as ot,c as G,B as wt,F as oo,V as de,d as St,T as Pt,e as Ct,S as It,I as Us,f as s0,g as Wt,h as pn,O as Wn,i as ae,j as Re,A as Ze,P as fo,k as xe,D as Vs,l as Pe,m as eo,n as Ue,o as bo,p as ho,q as Xo,r as ge,L as So,s as kt,t as Dt,u as a0,v as vn,w as Ao,R as Io,x as i0,y as ko,z as un,E as wn,Q as r0,H as l0,J as qs,N as c0,W as f0,K as d0,U as h0,X as p0,Y as Hs,Z as u0,_ as w0,$ as m0,a0 as Qn,a1 as g0,a2 as y0}from"./three-guha1YMC.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function o(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(n){if(n.ep)return;n.ep=!0;const a=o(n);fetch(n.href,a)}})();const Kn=[76,79,83,86,83,79,74,78,81,83,78,74,72,76,79,83,81,76,71,74,78,81,78,74],v0={0:52,3:59,6:50,9:57,12:48,15:55,18:47,21:54},x0=430;let At=null,io=null,Ht=null,an=null,rn=null,Bo=0,Do=!1,Vt=null;function ht(e){return 440*2**((e-69)/12)}function M0(){return typeof window>"u"?null:window.AudioContext||window.webkitAudioContext||null}function Ns(){return!(!Do||Vt&&Vt.getAttribute("aria-pressed")==="false")}function Ys(){if(At)return At;const e=M0();if(!e)return null;const t=new e,o=t.createGain();o.gain.value=1;const s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=4200,s.Q.value=.7,s.connect(o);try{const n=t.createDelay(1);n.delayTime.value=.28;const a=t.createDelay(1);a.delayTime.value=.43;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=2350;const l=t.createGain();l.gain.value=.26;const i=t.createGain();i.gain.value=.22;const v=t.createGain();v.gain.value=.12,s.connect(n),n.connect(r),r.connect(l),l.connect(n),r.connect(i),i.connect(o),s.connect(a),a.connect(v),v.connect(o)}catch{}return o.connect(t.destination),At=t,io=o,Ht=s,At}function $n(e){if(an)return an;const t=Math.max(1,Math.floor(e.sampleRate*.35)),o=e.createBuffer(1,t,e.sampleRate),s=o.getChannelData(0);for(let n=0;n<t;n++)s[n]=Math.random()*2-1;return an=o,an}function Yo(e){for(const t of e)try{t.disconnect()}catch{}}function Mt(e,t,o,s,n,{isBass:a=!1,attack:r=.008,overtoneScale:l=1}={}){if(!Ht||s<=0)return;const i=[],v=e.createOscillator(),T=e.createGain();if(v.type="sine",v.frequency.setValueAtTime(t,o),T.gain.setValueAtTime(1e-4,o),T.gain.linearRampToValueAtTime(s,o+r),T.gain.exponentialRampToValueAtTime(1e-4,o+n),v.connect(T).connect(Ht),v.start(o),v.stop(o+n+.04),i.push(v,T),!a&&l>0){const c=e.createOscillator(),u=e.createGain();c.type="sine",c.frequency.setValueAtTime(t*2,o),u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(s*.24*l,o+.006),u.gain.exponentialRampToValueAtTime(1e-4,o+n*.52),c.connect(u).connect(Ht),c.start(o),c.stop(o+n*.56+.03),i.push(c,u);const C=e.createOscillator(),p=e.createGain();C.type="sine",C.frequency.setValueAtTime(t*2.996,o),p.gain.setValueAtTime(1e-4,o),p.gain.linearRampToValueAtTime(s*.095*l,o+.004),p.gain.exponentialRampToValueAtTime(1e-4,o+Math.min(.32,n*.22)),C.connect(p).connect(Ht),C.start(o),C.stop(o+Math.min(.36,n*.25)+.03),i.push(C,p)}else if(a){const c=e.createOscillator(),u=e.createGain();c.type="triangle",c.frequency.setValueAtTime(t,o),u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(s*.16,o+.035),u.gain.exponentialRampToValueAtTime(1e-4,o+n*.72),c.connect(u).connect(Ht),c.start(o),c.stop(o+n*.76+.03),i.push(c,u)}v.onended=()=>Yo(i)}function jn(){if(!(!Ns()||!At))try{const e=At.currentTime,t=Bo%3===0,o=Bo%6===0,s=Kn[Bo],n=o?.056:t?.046:.034;Mt(At,ht(s),e,n,1.72,{attack:.007,overtoneScale:t?1.05:.85});const a=v0[Bo];typeof a=="number"&&Mt(At,ht(a),e+.006,o?.038:.028,2.05,{isBass:!0,attack:.026}),Bo=(Bo+1)%Kn.length}catch{}}function b0(e){Vt=e||null;let t=!1,o=!1;function s(n){Do=!!n,Vt&&(Vt.setAttribute("aria-pressed",String(Do)),Vt.title=Do?"暂停音乐":"播放音乐",Vt.setAttribute("aria-label",Vt.title));try{if(Do){const a=Ys();if(!a)return;io&&(io.gain.cancelScheduledValues(a.currentTime),io.gain.setTargetAtTime(1,a.currentTime,.035)),a.resume?.()?.catch?.(()=>{}),clearInterval(rn),jn(),rn=setInterval(jn,x0)}else clearInterval(rn),rn=null,At&&(io&&(io.gain.cancelScheduledValues(At.currentTime),io.gain.setTargetAtTime(0,At.currentTime,.025)),At.suspend?.()?.catch?.(()=>{}))}catch{}}return Vt&&(Vt.onclick=()=>{t=!0;const n=!Do;o=!n,s(n)}),()=>{!t&&!o&&(t=!0,s(!0))}}function co(e){if(Ns())try{const t=Ys();if(!t||!Ht)return;t.state==="suspended"&&t.resume?.()?.catch?.(()=>{});const o=t.currentTime;switch(e){case"ignite":{[67,71,74,78,79,83,86].forEach((n,a)=>{Mt(t,ht(n),o+a*.062,.032+a*.003,1.35,{attack:.008,overtoneScale:1.15})});break}case"openBox":{Mt(t,ht(74),o,.036,.95,{overtoneScale:1}),Mt(t,ht(81),o+.055,.044,1.1,{overtoneScale:1.2}),Mt(t,ht(86),o+.11,.038,1.25,{overtoneScale:1.3});const s=t.createBufferSource();s.buffer=$n(t);const n=t.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(3200,o),n.Q.value=1.6;const a=t.createGain();a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(.022,o+.025),a.gain.exponentialRampToValueAtTime(1e-4,o+.14),s.connect(n).connect(a).connect(Ht),s.start(o),s.stop(o+.16),s.onended=()=>Yo([s,n,a]);break}case"placeToy":{const s=t.createOscillator(),n=t.createGain();s.type="sine",s.frequency.setValueAtTime(ht(76),o),s.frequency.exponentialRampToValueAtTime(ht(83),o+.065),n.gain.setValueAtTime(1e-4,o),n.gain.linearRampToValueAtTime(.05,o+.008),n.gain.exponentialRampToValueAtTime(1e-4,o+.28),s.connect(n).connect(Ht),s.start(o),s.stop(o+.3),s.onended=()=>Yo([s,n]),Mt(t,ht(86),o+.055,.034,.65,{overtoneScale:.9});break}case"fortune":{[81,83,86,88,93].forEach((n,a)=>{Mt(t,ht(n),o+a*.044,.028,.85,{attack:.005,overtoneScale:1.25})});break}case"wishSend":{[74,78,81,83,86,90,93].forEach((n,a)=>{Mt(t,ht(n),o+a*.052,.026+a*.002,1.15,{attack:.007,overtoneScale:1.1})});break}case"wishArrive":{[67,74,78,81,83].forEach((n,a)=>{Mt(t,ht(n),o+a*.024,a===0?.036:.032,1.9,{attack:.014,overtoneScale:1.2})});break}case"keepsake":{Mt(t,ht(83),o,.034,.95,{overtoneScale:1}),Mt(t,ht(88),o+.085,.04,1.15,{overtoneScale:1.1});break}case"firework":{const s=t.createOscillator(),n=t.createBiquadFilter(),a=t.createGain();s.type="sine",s.frequency.setValueAtTime(118,o),s.frequency.exponentialRampToValueAtTime(42,o+.22),n.type="lowpass",n.frequency.value=210,a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(.058,o+.012),a.gain.exponentialRampToValueAtTime(1e-4,o+.26),s.connect(n).connect(a).connect(io||t.destination),s.start(o),s.stop(o+.28),s.onended=()=>Yo([s,n,a]);const r=t.createBufferSource();r.buffer=$n(t);const l=t.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(1600,o),l.Q.value=.9;const i=t.createGain();i.gain.setValueAtTime(1e-4,o),i.gain.linearRampToValueAtTime(.024,o+.02),i.gain.exponentialRampToValueAtTime(1e-4,o+.24),r.connect(l).connect(i).connect(Ht),r.start(o),r.stop(o+.26),r.onended=()=>Yo([r,l,i]),[91,95,98,93,100].forEach((T,c)=>{Mt(t,ht(T),o+.04+c*.058+c%2*.015,.021,.48,{attack:.004,overtoneScale:.8})});break}default:break}}catch{}}const Jt=[{id:"town",badge:"冬夜拾光 · 一",title:"雪夜小镇",caption:"钟楼指针停在平安夜前夕，整条石板街都亮着温柔的窗灯。",palette:["#182d49","#ffd485","#e8eef8"]},{id:"aurora",badge:"冬夜拾光 · 二",title:"极光森林",caption:"翡翠极光像丝带垂落松林之上，连风吹过雪枝都放轻了脚步。",palette:["#0d3b3e","#58f2b8","#f6e7b8"]},{id:"cabin",badge:"冬夜拾光 · 三",title:"雪中木屋",caption:"屋檐挂满晶莹冰柱，门前留着一串踩进新雪里的归家脚印。",palette:["#24344e","#ffab5c","#f2f6fc"]},{id:"hearth",badge:"冬夜拾光 · 四",title:"暖炉微光",caption:"松木柴火噼啪作响，手心里捧着一整杯刚熬好的肉桂热红酒。",palette:["#3d1e1c","#ff9d47","#ffe8be"]},{id:"starry",badge:"冬夜拾光 · 五",title:"冬夜星空",caption:"抬头看那片深蓝银河，每一颗亮起的星都替你记着今年的好事。",palette:["#0b1630","#ffe38e","#93c8ff"]}],Xe=Math.PI*2,Jn=4.27,Ln=.42,Fn=3.22,xn=[{id:"town",tierIdx:2,theta:-.5},{id:"aurora",tierIdx:3,theta:.48},{id:"cabin",tierIdx:4,theta:-.06},{id:"hearth",tierIdx:2,theta:2.52},{id:"starry",tierIdx:3,theta:-1.42}];function S0(e,t){let o=(e-t)%Xe;return o>Math.PI&&(o-=Xe),o<-Math.PI&&(o+=Xe),Math.abs(o)}function es(e,t){for(let o=0;o<xn.length;o++){const s=xn[o];if(s.tierIdx===e&&S0(t,s.theta)<.28)return!0}return!1}function P0(e){let t=e>>>0;return()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}const Et=[{yBase:.44,yTop:1.24,rOuter:1.26,rInner:.14,lobes:11,twist:.12,droop:.15,snowLift:.044},{yBase:.88,yTop:1.64,rOuter:1.12,rInner:.13,lobes:10,twist:.44,droop:.14,snowLift:.041},{yBase:1.3,yTop:2.02,rOuter:.98,rInner:.12,lobes:10,twist:.78,droop:.13,snowLift:.039},{yBase:1.7,yTop:2.38,rOuter:.83,rInner:.1,lobes:9,twist:1.15,droop:.115,snowLift:.036},{yBase:2.08,yTop:2.72,rOuter:.69,rInner:.09,lobes:8,twist:1.54,droop:.1,snowLift:.033},{yBase:2.44,yTop:3.04,rOuter:.54,rInner:.08,lobes:8,twist:1.96,droop:.085,snowLift:.03},{yBase:2.78,yTop:3.34,rOuter:.39,rInner:.06,lobes:7,twist:2.42,droop:.07,snowLift:.026},{yBase:3.1,yTop:3.74,rOuter:.24,rInner:.015,lobes:6,twist:2.91,droop:.05,snowLift:.022}];function Zs(e,t){const o=t-e.twist,s=Math.cos(o*e.lobes),n=Math.cos(o*e.lobes*2+.35)*.16,a=Math.sin(o*3+e.twist*2.1)*.045;return(s>=0?Math.pow(s,.86):-Math.pow(-s,1.14))+n+a}function Yt(e,t,o){const s=Zs(e,t),n=Math.pow(o,.86),a=1+.145*s*Math.pow(o,1.25),r=ae.lerp(e.rInner,e.rOuter,n)*a,l=ae.lerp(e.yTop,e.yBase,Math.pow(o,.92)),i=e.yTop-e.yBase,v=Math.sin(o*Math.PI)*.058*i*(.38+.62*Math.max(0,s)),T=-e.droop*Math.pow(o,2.15)*(.52+.48*s),c=l+v+T;return{x:Math.sin(t)*r,y:c,z:Math.cos(t)*r,r,w:s}}function ts(e,t){let o=.12;for(let s=0;s<Et.length;s++){const n=Et[s],a=n.yBase-n.droop*.9;if(e>n.yTop+.02||e<a)continue;const r=ae.clamp((n.yTop-e)/Math.max(.01,n.yTop-a),0,1),l=Yt(n,t,r);l.r>o&&(o=l.r)}return o}function qn(e,t,o){e.computeVertexNormals();const s=e.getAttribute("normal"),n=o+1;for(let a=0;a<t;a++){const r=a*n,l=a*n+o,i=s.getX(r)+s.getX(l),v=s.getY(r)+s.getY(l),T=s.getZ(r)+s.getZ(l),c=Math.hypot(i,v,T)||1;s.setXYZ(r,i/c,v/c,T/c),s.setXYZ(l,i/c,v/c,T/c)}s.needsUpdate=!0}function C0(){const t=document.createElement("canvas");t.width=128,t.height=128;const o=t.getContext("2d"),s=128*.5,n=o.createRadialGradient(s,s,0,s,s,s);n.addColorStop(0,"rgba(255, 252, 236, 1.0)"),n.addColorStop(.18,"rgba(255, 230, 165, 0.88)"),n.addColorStop(.45,"rgba(255, 184, 78, 0.36)"),n.addColorStop(.75,"rgba(255, 142, 36, 0.09)"),n.addColorStop(1,"rgba(255, 120, 20, 0.0)"),o.fillStyle=n,o.fillRect(0,0,128,128);const a=new Ct(t);return a.colorSpace=It,a.needsUpdate=!0,a}function I0(){const t=document.createElement("canvas");t.width=256,t.height=256;const o=t.getContext("2d"),s=256*.5,n=256*.5,a=o.createRadialGradient(s,n,256*.08,s,n,256*.5);a.addColorStop(0,"#5a1019"),a.addColorStop(.42,"#7d1622"),a.addColorStop(.84,"#921c29"),a.addColorStop(1,"#6a121c"),o.fillStyle=a,o.fillRect(0,0,256,256),o.strokeStyle="rgba(255, 224, 178, 0.08)",o.lineWidth=1.4;for(let v=0;v<48;v++){const T=v/48*Xe;o.beginPath(),o.moveTo(s+Math.cos(T)*256*.12,n+Math.sin(T)*256*.12),o.lineTo(s+Math.cos(T)*256*.49,n+Math.sin(T)*256*.49),o.stroke()}const r=(v,T,c)=>{o.strokeStyle=c,o.lineWidth=T,o.beginPath(),o.arc(s,n,v,0,Xe),o.stroke()};r(256*.37,3.2,"rgba(232, 193, 112, 0.72)"),r(256*.435,2.2,"rgba(244, 212, 138, 0.55)"),o.fillStyle="rgba(248, 222, 156, 0.78)";const l=24;for(let v=0;v<l;v++){const T=v/l*Xe,c=256*.402,u=s+Math.cos(T)*c,C=n+Math.sin(T)*c;o.save(),o.translate(u,C),o.rotate(T),o.beginPath(),o.moveTo(0,-3.2),o.lineTo(2.4,0),o.lineTo(0,3.2),o.lineTo(-2.4,0),o.closePath(),o.fill(),o.restore()}const i=new Ct(t);return i.colorSpace=It,i.needsUpdate=!0,i}function T0(e){const t=new se;t.name="tree-skirt";const o=48,s=[.18,.28,.44,.62,.78,.9,.945,.93],n=[.068,.082,.072,.056,.036,.018,.004,0],a=[],r=[],l=[],i=o+1;for(let f=0;f<s.length;f++){const P=s[f],x=n[f],L=Math.max(0,(f-1)/(s.length-2));for(let g=0;g<=o;g++){const b=g===o?0:g/o*Xe,I=Math.sin(b*12)*.022*L+Math.cos(b*6+.5)*.012*L,w=P+I,B=f===s.length-1?0:Math.max(0,Math.sin(b*12)*.009*L),A=Math.sin(b)*w,_=Math.cos(b)*w;a.push(A,x+B,_);const S=w/.97*.49;r.push(.5+Math.sin(b)*S,.5+Math.cos(b)*S)}}for(let f=0;f<s.length-1;f++)for(let P=0;P<o;P++){const x=f*i+P,L=(f+1)*i+P,g=(f+1)*i+P+1,b=f*i+P+1;l.push(x,L,b,L,g,b)}const v=e.geo(new wt);v.setAttribute("position",new oo(a,3)),v.setAttribute("uv",new oo(r,2)),v.setIndex(l),qn(v,s.length,o);const T=e.tex(I0()),c=e.mat(new Q({map:T,roughness:.9,metalness:.04})),u=new G(v,c);u.receiveShadow=!0,u.castShadow=!1,t.add(u);const C=[];for(let f=0;f<48;f++){const P=f/48*Xe,L=.935+(Math.sin(P*12)*.022+Math.cos(P*6+.5)*.012),g=.019+Math.max(0,Math.sin(P*12)*.006);C.push(new de(Math.sin(P)*L,g,Math.cos(P)*L))}const p=new St(C,!0),F=e.geo(new Pt(p,56,.017,6,!0)),M=e.mat(new Q({color:15122800,roughness:.34,metalness:.65})),d=new G(F,M);return d.receiveShadow=!0,t.add(d),t}function A0(e){const t=e.geo(new _e(.055,.21,3.56,14,7)),o=t.getAttribute("position");for(let a=0;a<o.count;a++){const r=o.getX(a),l=o.getY(a),i=o.getZ(a),v=(l+1.78)/3.56,T=Math.atan2(r,i),c=v<.14?1+.18*Math.pow(1-v/.14,2):1,u=1+.045*Math.sin(T*7+v*4.5);o.setX(a,r*c*u),o.setZ(a,i*c*u)}t.computeVertexNormals();const s=e.mat(new Q({color:6043939,roughness:.9,metalness:.02})),n=new G(t,s);return n.position.y=1.8,n.castShadow=!0,n.receiveShadow=!0,n.name="tree-trunk",n}function G0(e,t,o,s){const n=e.lobes*4,a=n+1,r=.046+(1-t/Et.length)*.036,l=[0,.24,.5,.76,.95,1,.91,.36],i=l.length,v=[],T=[],c=[],u=t/(Et.length-1),C=new te(998186),p=new te(1794884),F=new te(3116126),M=new te;for(let P=0;P<i;P++){const x=l[P];for(let L=0;L<=n;L++){const g=L===n?0:L/n*Xe;let b,I,w,B;if(P<=4){const A=Yt(e,g,x);b=A.x,I=A.y,w=A.z,B=A.w}else if(P===5){const A=Yt(e,g,1),_=1.01;b=A.x*_,I=A.y-r*.42,w=A.z*_,B=A.w}else if(P===6){const A=Yt(e,g,.94),_=.9;b=A.x*_,I=A.y-r*.88,w=A.z*_,B=A.w}else{const A=Yt(e,g,.42),_=Math.max(e.rInner,A.r*.58);b=Math.sin(g)*_,I=e.yBase+.015,w=Math.cos(g)*_,B=A.w}if(v.push(b,I,w),P>=6)M.copy(C).multiplyScalar(.82);else{const A=ae.clamp((B+.9)/1.9,0,1),_=Math.pow(x,.8);M.copy(C).lerp(p,.32+.48*A+.16*u),M.lerp(F,_*(.28+.48*A+.14*u))}T.push(M.r,M.g,M.b)}}for(let P=0;P<i-1;P++)for(let x=0;x<n;x++){const L=P*a+x,g=(P+1)*a+x,b=(P+1)*a+x+1,I=P*a+x+1;c.push(L,g,I,g,b,I)}const d=s.geo(new wt);d.setAttribute("position",new oo(v,3)),d.setAttribute("color",new oo(T,3)),d.setIndex(c),qn(d,i,n);const f=new G(d,o);return f.castShadow=!0,f.receiveShadow=!0,f}function z0(e,t,o,s){const n=e.lobes*4,a=n+1,r=[0,.28,.62,.88,1],l=r.length,i=[],v=[],T=[],c=new te(16186111),u=new te(12967156),C=new te;for(let M=0;M<l;M++){const d=r[M];for(let f=0;f<=n;f++){const P=f===n?0:f/n*Xe,x=Zs(e,P),L=ae.clamp((x+.55)/1.55,0,1),g=Math.sin(P*(e.lobes+3)+t*2.1)*.022,b=ae.clamp(.91-L*.19+g,.68,.93),I=ae.lerp(b,1.008,d),w=Yt(e,P,Math.min(I,1));let B,A=1;if(M===0)B=-.004,A=.996;else if(M===l-1)B=e.snowLift*.16*(.25+.75*L)-.01,A=1.006+.012*L;else{const S=Math.sin(d*Math.PI*.94);B=e.snowLift*(.24+.88*S)*(.28+.72*L),A=1.002+.01*S*L}i.push(w.x*A,w.y+B,w.z*A);const _=ae.clamp(.36+.54*L*Math.sin(d*Math.PI*.85+.15),0,1);C.copy(u).lerp(c,_),v.push(C.r,C.g,C.b)}}for(let M=0;M<l-1;M++)for(let d=0;d<n;d++){const f=M*a+d,P=(M+1)*a+d,x=(M+1)*a+d+1,L=M*a+d+1;T.push(f,P,L,P,x,L)}const p=s.geo(new wt);p.setAttribute("position",new oo(i,3)),p.setAttribute("color",new oo(v,3)),p.setIndex(T),qn(p,l,n);const F=new G(p,o);return F.castShadow=!1,F.receiveShadow=!0,F}function R0(e,t,o,s){const n=new se;n.name="fairy-garlands";const a=[],r=96,l=5.25;for(let S=0;S<=r;S++){const z=S/r,q=.55+z*Xe*l,ne=.5+z*3.04,oe=-.042*Math.pow(Math.sin(q*4.5+z*5.2),2)*(1-z*.45),J=ne+oe,K=ts(J,q)+.062;a.push(new de(Math.sin(q)*K,J,Math.cos(q)*K))}const i=new St(a),v=s.geo(new Pt(i,136,.0082,3,!1)),T=s.mat(new Q({color:11964232,roughness:.4,metalness:.74})),c=new G(v,T);n.add(c);const u=[],C=128,p=new de;for(let S=0;S<C;S++){const z=(S+.5)/C;i.getPointAt(z,p);const q=.015,ne=Math.hypot(p.x,p.z)||1,oe=p.x+p.x/ne*q,J=p.y-.006,K=p.z+p.z/ne*q,ie=ae.clamp((J-Ln)/Fn,0,1);u.push({x:oe,y:J,z:K,hNorm:ie,phase:o()*Xe,warmth:o(),size:.92+o()*.34})}for(let S=0;S<Et.length-1;S++){const z=Et[S],q=S<3?4:3;for(let ne=0;ne<q;ne++){const oe=Math.floor((ne+.5)/q*z.lobes),J=z.twist+(oe+.25)/z.lobes*Xe,K=Yt(z,J,.9),ie=K.x*1.058,R=K.y+.032,Z=K.z*1.058,O=ae.clamp((R-Ln)/Fn,0,1);u.push({x:ie,y:R,z:Z,hNorm:O,phase:o()*Xe,warmth:o(),size:.98+o()*.28})}}const F={uTime:{value:0},uIgnition:{value:0},uProgress:{value:0},uWavePos:{value:-1},uWaveStrength:{value:0}},M=s.geo(new Us(.029,0)),d=new Float32Array(u.length*3);for(let S=0;S<u.length;S++)d[S*3+0]=u[S].hNorm,d[S*3+1]=u[S].phase,d[S*3+2]=u[S].warmth;M.setAttribute("aLightMeta",new s0(d,3));const f=s.mat(new Wt({uniforms:F,vertexShader:`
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
      `})),P=new pn(M,f,u.length),x=new Wn;for(let S=0;S<u.length;S++){const z=u[S];x.position.set(z.x,z.y,z.z),x.scale.setScalar(z.size),x.updateMatrix(),P.setMatrixAt(S,x.matrix)}P.instanceMatrix.needsUpdate=!0,n.add(P);const L=e?14:28,g=u.length+L,b=new Float32Array(g*3),I=new Float32Array(g*4);for(let S=0;S<u.length;S++){const z=u[S];b[S*3+0]=z.x,b[S*3+1]=z.y,b[S*3+2]=z.z,I[S*4+0]=z.hNorm,I[S*4+1]=z.phase,I[S*4+2]=.78+z.size*.3,I[S*4+3]=z.warmth}for(let S=0;S<L;S++){const q=.56+(S+.5)/L*2.86,ne=S*2.39996+.4,oe=ts(q,ne)*(.76+o()*.14),J=u.length+S;b[J*3+0]=Math.sin(ne)*oe,b[J*3+1]=q,b[J*3+2]=Math.cos(ne)*oe,I[J*4+0]=ae.clamp((q-Ln)/Fn,0,1),I[J*4+1]=o()*Xe,I[J*4+2]=.95+o()*.45,I[J*4+3]=o()*.4}const w=s.geo(new wt);w.setAttribute("position",new Re(b,3)),w.setAttribute("aMeta",new Re(I,4));const B={uMap:{value:t},uTime:{value:0},uIgnition:{value:0},uProgress:{value:0},uPointScale:{value:1},uWavePos:{value:-1},uWaveStrength:{value:0}},A=s.mat(new Wt({uniforms:B,transparent:!0,depthWrite:!1,blending:Ze,vertexShader:`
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
      `})),_=new fo(w,A);return _.renderOrder=3,n.add(_),{group:n,bulbUniforms:F,glowUniforms:B}}function L0(e){const t=[],o=[],s=[],n=l=>{const i=t.length/3,v=10,T=.048,c=.026,u=.016;for(let C=0;C<=v;C++){const p=C/v*Xe,F=l*(.012+T*(.5+.5*Math.cos(p))),M=c*Math.sin(p),d=u*.5*(.4+.6*Math.sin(p*.5)),f=-d;t.push(F,M,d,F,M,f);const P=l*Math.cos(p)*.5,x=Math.sin(p);o.push(P,x,.6,P,x,-.6)}for(let C=0;C<v;C++){const p=i+C*2,F=p+1,M=p+2,d=p+3;s.push(p,F,M,F,d,M)}},a=l=>{const i=t.length/3,v=l*.008,T=l*.044,c=-.004,u=-.064,C=.012;t.push(v-C*.5,c,.006,v+C*.5,c,.006,T-C*.65,u,.01,T+C*.65,u,.01),o.push(0,0,1,0,0,1,0,0,1,0,0,1),s.push(i,i+2,i+1,i+1,i+2,i+3)};n(1),n(-1),a(1),a(-1);const r=e.geo(new wt);return r.setAttribute("position",new oo(t,3)),r.setAttribute("normal",new oo(o,3)),r.setIndex(s),r.computeVertexNormals(),r}function F0(e,t,o){const s=new se;s.name="tree-ornaments";const n=[],a=[],r=[],l=[],i=[],v=[7,7,6,5,4,4,3];let T=0;for(let x=0;x<v.length;x++){const L=Et[x],g=v[x],b=new Set;for(let I=0;I<g;I++){let w=Math.round((I+x%2*.35)/g*L.lobes)%L.lobes;for(;b.has(w);)w=(w+1)%L.lobes;b.add(w);const B=L.twist+w/L.lobes*Xe;if(es(x,B))continue;const A=Yt(L,B,.96),_=1-x*.042,S=(.068+t()*.018)*_,z=A.x*.992,q=A.y-(x===0?.004:.02),ne=A.z*.992,oe=Math.sin(B),J=Math.cos(B),K=z+oe*.014,ie=q-S*.88,R=ne+J*.014,Z={x:K,y:ie,z:R,r:S},O=T%3;O===0?n.push(Z):O===1?a.push(Z):r.push(Z),l.push({x:K,y:ie+S*.92,z:R,scale:S}),T++}if(x>=1&&x<=5){let I=0;for(let w=0;w<L.lobes&&I<2;w++){if(b.has(w)||(w+x)%2!==0)continue;const B=L.twist+w/L.lobes*Xe;if(es(x,B))continue;const A=Yt(L,B,.84);i.push({x:A.x*1.028,y:A.y+L.snowLift*.65+.012,z:A.z*1.028,theta:B,scale:.96-x*.06}),I++}}}const c=o.geo(new xe(1,10,7)),u=o.mat(new Q({color:15385972,metalness:.88,roughness:.18,emissive:3875846,emissiveIntensity:.05})),C=o.mat(new Q({color:11082279,metalness:.28,roughness:.3,emissive:2884873,emissiveIntensity:.05})),p=o.mat(new Q({color:16182489,metalness:.18,roughness:.24,emissive:3023637,emissiveIntensity:.04})),F=(x,L)=>{const g=new pn(c,L,x.length),b=new Wn;for(let I=0;I<x.length;I++){const w=x[I];b.position.set(w.x,w.y,w.z),b.scale.setScalar(w.r),b.updateMatrix(),g.setMatrixAt(I,b.matrix)}g.instanceMatrix.needsUpdate=!0,g.castShadow=!e,g.receiveShadow=!0,s.add(g)};F(n,u),F(a,C),F(r,p);const M=o.geo(new _e(.24,.3,.28,6)),d=o.mat(new Q({color:15253862,metalness:.9,roughness:.22})),f=new pn(M,d,l.length),P=new Wn;for(let x=0;x<l.length;x++){const L=l[x];P.position.set(L.x,L.y,L.z),P.scale.setScalar(L.scale),P.updateMatrix(),f.setMatrixAt(x,P.matrix)}if(f.instanceMatrix.needsUpdate=!0,s.add(f),i.length>0){const x=L0(o),L=o.mat(new Q({color:15912829,metalness:.72,roughness:.28,emissive:3876360,emissiveIntensity:.06,side:Vs})),g=new pn(x,L,i.length);for(let b=0;b<i.length;b++){const I=i[b];P.position.set(I.x,I.y,I.z),P.rotation.set(-.28,I.theta,0),P.scale.setScalar(I.scale),P.updateMatrix(),g.setMatrixAt(b,P.matrix)}g.instanceMatrix.needsUpdate=!0,s.add(g)}return{group:s,materials:[u,C,p]}}function B0(e){const s=document.createElement("canvas");s.width=128,s.height=160;const n=s.getContext("2d"),[a,r,l]=e.palette,i=n.createLinearGradient(0,0,0,160);i.addColorStop(0,a),i.addColorStop(.68,a),i.addColorStop(1,l),n.fillStyle=i,n.fillRect(0,0,128,160);const v=n.createRadialGradient(128*.5,160*.44,4,128*.5,160*.44,128*.56);if(v.addColorStop(0,r),v.addColorStop(1,"rgba(0,0,0,0)"),n.globalAlpha=.55,n.fillStyle=v,n.fillRect(0,0,128,160),n.globalAlpha=1,e.id==="town")n.fillStyle=l,n.beginPath(),n.moveTo(0,122),n.quadraticCurveTo(64,108,128,120),n.lineTo(128,160),n.lineTo(0,160),n.closePath(),n.fill(),n.fillStyle="#253957",n.fillRect(50,56,28,66),n.beginPath(),n.moveTo(46,56),n.lineTo(64,30),n.lineTo(82,56),n.closePath(),n.fill(),n.fillRect(16,86,30,36),n.fillRect(82,82,30,40),n.fillStyle=r,n.beginPath(),n.arc(64,68,7,0,Xe),n.fill(),n.fillRect(24,96,8,10),n.fillRect(92,92,9,10),n.fillRect(59,92,10,14);else if(e.id==="aurora"){n.strokeStyle=r,n.lineWidth=14,n.lineCap="round",n.globalAlpha=.72,n.beginPath(),n.moveTo(8,52),n.bezierCurveTo(42,22,82,74,120,34),n.stroke(),n.lineWidth=6,n.strokeStyle=l,n.beginPath(),n.moveTo(14,58),n.bezierCurveTo(48,30,86,78,118,42),n.stroke(),n.globalAlpha=1,n.fillStyle="#092424";for(let u=0;u<4;u++){const C=18+u*30;n.beginPath(),n.moveTo(C,76+u%2*10),n.lineTo(C-18,134),n.lineTo(C+18,134),n.closePath(),n.fill()}n.fillStyle=l,n.fillRect(0,130,128,30)}else e.id==="cabin"?(n.fillStyle=l,n.beginPath(),n.moveTo(0,118),n.quadraticCurveTo(64,106,128,118),n.lineTo(128,160),n.lineTo(0,160),n.closePath(),n.fill(),n.fillStyle="#5e351f",n.fillRect(32,76,64,44),n.fillStyle=l,n.beginPath(),n.moveTo(22,80),n.lineTo(64,46),n.lineTo(106,80),n.closePath(),n.fill(),n.fillStyle=r,n.fillRect(44,88,16,16),n.fillRect(68,88,16,16),n.beginPath(),n.arc(96,30,10,0,Xe),n.fill()):e.id==="hearth"?(n.fillStyle="#2a1312",n.fillRect(14,34,100,108),n.fillStyle="#180909",n.beginPath(),n.arc(64,96,34,Math.PI,0),n.lineTo(98,134),n.lineTo(30,134),n.closePath(),n.fill(),n.fillStyle=r,n.beginPath(),n.moveTo(42,130),n.quadraticCurveTo(64,62,86,130),n.closePath(),n.fill(),n.fillStyle=l,n.beginPath(),n.moveTo(52,130),n.quadraticCurveTo(64,86,76,130),n.closePath(),n.fill()):(n.fillStyle=l,n.beginPath(),n.moveTo(0,128),n.quadraticCurveTo(64,104,128,126),n.lineTo(128,160),n.lineTo(0,160),n.closePath(),n.fill(),n.strokeStyle=r,n.lineWidth=2.5,n.beginPath(),n.moveTo(24,52),n.lineTo(88,28),n.stroke(),n.fillStyle=r,n.beginPath(),n.arc(88,28,6,0,Xe),n.fill());n.fillStyle="rgba(255, 250, 232, 0.85)";const T=[[18,22],[36,34],[54,18],[98,22],[110,44],[26,62],[104,66]];for(let u=0;u<T.length;u++)n.beginPath(),n.arc(T[u][0],T[u][1],u%2===0?2:1.3,0,Xe),n.fill();n.strokeStyle="rgba(246, 214, 136, 0.65)",n.lineWidth=3,n.strokeRect(4,4,120,152);const c=new Ct(s);return c.colorSpace=It,c.needsUpdate=!0,c}function k0(e,t){const o=new se;o.name="tree-keepsakes";const s=[],n={},a=[],r=t.geo(new Pe(.184,.224,.022)),l=t.geo(new eo(.15,.188)),i=t.geo(new Ue(.017,.0042,6,12)),v=t.geo(new _e(.0032,.0032,.056,5)),T=t.geo(new xe(.0085,6,5)),c=t.geo(new Pe(.24,.28,.16)),u=t.mat(new ot({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}));for(let C=0;C<Jt.length;C++){const p=Jt[C],F=xn.find(W=>W.id===p.id)||xn[C],M=Et[F.tierIdx],d=F.theta,f=Yt(M,d,.94),P=Math.sin(d),x=Math.cos(d),L=f.r+.095,g=P*L,b=f.y-.042,I=x*L,w=new se;w.name=`keepsake-pivot-${p.id}`,w.position.set(g,b+.118,I),w.rotation.y=d,w.rotation.x=-.06,o.add(w);const B=t.mat(new bo({color:15912056,metalness:.88,roughness:.2,clearcoat:.52,clearcoatRoughness:.14,emissive:13208356,emissiveIntensity:.06})),A=new G(v,B);A.position.set(0,.022,-.012),A.rotation.x=.28,w.add(A);const _=new G(i,B);_.position.set(0,0,0),w.add(_);const S=new G(r,B);S.position.set(0,-.118,0),S.castShadow=!e,S.receiveShadow=!0,w.add(S);const z=[[-.08,-.02],[.08,-.02],[-.08,-.216],[.08,-.216]];for(let W=0;W<z.length;W++){const k=new G(T,B);k.position.set(z[W][0],z[W][1],.011),w.add(k)}const q=t.tex(B0(p)),ne=t.mat(new Q({map:q,roughness:.34,metalness:.06,emissive:16777215,emissiveMap:q,emissiveIntensity:.26})),oe=new G(l,ne);oe.position.set(0,-.118,.0122),w.add(oe);const J=`keepsake:${p.id}`,K=new G(c,u);K.position.set(0,-.118,.02),K.userData.hotspotId=J,K.name=`keepsake-hit-${p.id}`,w.add(K),s.push(K);const ie=1.85,R=g+P*ie,Z=b+.16,O=I+x*ie;n[J]={id:J,keepsakeId:p.id,badge:p.badge,title:p.title,body:p.caption,actionLabel:"翻看下一张",focusTarget:[Number(g.toFixed(3)),Number(b.toFixed(3)),Number(I.toFixed(3))],cameraPos:[Number(R.toFixed(3)),Number(Z.toFixed(3)),Number(O.toFixed(3))]},a.push({hotspotId:J,pivot:w,frameMat:B,artMat:ne,phase:C*1.35+.4,highlight:0})}return{group:o,keepsakePickables:s,keepsakeHotspots:n,entries:a}}function D0(e){const t=[],o=(d,f,P)=>{t.push(d[0],d[1],d[2],f[0],f[1],f[2],P[0],P[1],P[2])},i=[],v=[],T=[],c=[];for(let d=0;d<10;d++){const f=d*Math.PI/5,P=Math.sin(f),x=Math.cos(f),L=d%2===0?.305:.13,g=d%2===0?.184:.074,b=(L+g)*.5;i.push([P*L,x*L,0]),v.push([P*g,x*g,0]),T.push([P*b,x*b,.044]),c.push([P*b,x*b,-.044])}for(let d=0;d<10;d++){const f=(d+1)%10;o(i[d],T[d],i[f]),o(T[d],T[f],i[f]),o(T[d],v[d],T[f]),o(v[d],v[f],T[f]),o(i[d],i[f],c[d]),o(c[d],i[f],c[f]),o(c[d],c[f],v[d]),o(v[d],c[f],v[f])}const u=.212,C=.118,p=.095,F=.024;for(let d=0;d<5;d++){const f=(d*2+1)*Math.PI/5,P=[Math.sin(f)*u,Math.cos(f)*u,0],x=[Math.sin(f-p)*C,Math.cos(f-p)*C,0],L=[Math.sin(f+p)*C,Math.cos(f+p)*C,0],g=[Math.sin(f)*(C+.02),Math.cos(f)*(C+.02),F],b=[Math.sin(f)*(C+.02),Math.cos(f)*(C+.02),-F];o(x,g,P),o(g,L,P),o(x,P,b),o(b,P,L)}const M=e.geo(new wt);return M.setAttribute("position",new oo(t,3)),M.computeVertexNormals(),M}function E0(e){const t=new se;t.name="tree-star-topper",t.position.set(0,3.96,0);const o=e.mat(new bo({color:15912056,metalness:.92,roughness:.16,clearcoat:.55,clearcoatRoughness:.12,emissive:14259750,emissiveIntensity:.05})),s=e.mat(new Q({color:1860931,roughness:.78,metalness:.03,emissive:3483144,emissiveIntensity:0})),n=e.mat(new Q({color:15923199,roughness:.66,metalness:.03,emissive:1979732,emissiveIntensity:.08})),a=e.geo(new ho(.042,.175,5)),r=e.geo(new xe(.017,6,5));for(let A=0;A<6;A++){const _=A/6*Xe+.26,S=new se;S.position.set(Math.sin(_)*.058,-.255,Math.cos(_)*.058),S.rotation.set(Math.cos(_)*.42,0,-Math.sin(_)*.42);const z=new G(a,s);z.position.y=.068,S.add(z);const q=new G(r,n);q.position.y=.145,q.scale.set(1.1,.75,1.1),S.add(q),t.add(S)}const l=new G(e.geo(new Ue(.068,.0085,7,18)),o);l.position.y=-.215,l.rotation.set(Math.PI*.5+.14,0,0),t.add(l);const i=new G(e.geo(new Ue(.054,.0072,7,16)),o);i.position.y=-.182,i.rotation.set(Math.PI*.5-.12,0,.4),t.add(i);const v=e.mat(new bo({color:16774097,roughness:.18,metalness:.15,clearcoat:.9,emissive:16765556,emissiveIntensity:.22})),T=e.geo(new xe(.0185,8,6));for(let A=0;A<6;A++){const _=A/6*Xe+.52,S=new G(T,v);S.position.set(Math.sin(_)*.072,-.195+A%2*.016,Math.cos(_)*.072),t.add(S)}const c=new se;t.add(c);const u=D0(e),C=new G(u,o);C.castShadow=!1,c.add(C);const p=e.geo(new xe(.014,7,5)),F=e.geo(new _e(.0038,.0038,.068,5));for(let A=0;A<5;A++){const _=A*2*Math.PI/5,S=new G(p,o);S.position.set(Math.sin(_)*.305,Math.cos(_)*.305,0),c.add(S);const z=(A*2+1)*Math.PI/5,q=new G(F,o);q.position.set(Math.sin(z)*.056,Math.cos(z)*.056,0),q.rotation.z=-z,c.add(q)}const M=e.geo(new Xo(.066,0)),d=e.mat(new bo({color:16770208,roughness:.08,metalness:.1,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.9,emissive:16764782,emissiveIntensity:.36})),f=new G(M,d);f.scale.set(.92,1.08,.74),c.add(f);const P={uTime:{value:0},uStrength:{value:.18},uScale:{value:1}},x=e.geo(new eo(1.85,1.85)),L=e.mat(new Wt({uniforms:P,transparent:!0,depthWrite:!1,blending:Ze,vertexShader:`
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
      `})),g=new G(x,L);g.renderOrder=4,t.add(g);const b={uScale:{value:.2},uOpacity:{value:0},uProgress:{value:0}},I=e.geo(new eo(1.7,1.7)),w=e.mat(new Wt({uniforms:b,transparent:!0,depthWrite:!1,blending:Ze,vertexShader:`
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
      `})),B=new G(I,w);return B.visible=!1,B.renderOrder=5,t.add(B),{group:t,starPivot:c,starMetalMat:o,jewelMesh:f,jewelMat:d,pearlBudMat:v,nestPineMat:s,haloUniforms:P,wishRingMesh:B,wishRingUniforms:b}}function W0(e,t,o,s){const n=e?36:70,a=new Float32Array(n*4),r=new Float32Array(n*3),l=new Float32Array(n);for(let u=0;u<n;u++){const C=o(),p=o()*Xe,F=ae.lerp(1.68,.45,C)+(o()-.5)*.36,M=.045+o()*.055;a[u*4+0]=p,a[u*4+1]=Math.max(.32,F),a[u*4+2]=C,a[u*4+3]=M,r[u*3+0]=Math.sin(p)*F,r[u*3+1]=.25+C*4.05,r[u*3+2]=Math.cos(p)*F,l[u]=.26+o()*.28}const i=s.geo(new wt);i.setAttribute("position",new Re(r,3)),i.setAttribute("aSeed",new Re(a,4)),i.setAttribute("aSize",new Re(l,1));const v={uMap:{value:t},uTime:{value:0},uIgnition:{value:0},uEffectBoost:{value:0},uPointScale:{value:1}},T=s.mat(new Wt({uniforms:v,transparent:!0,depthWrite:!1,blending:Ze,vertexShader:`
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
      `})),c=new fo(i,T);return c.renderOrder=4,c.name="tree-stardust",{points:c,uniforms:v}}function O0({compact:e=!1}={}){const t=P0(20251225),o=[],s=[],n=[],a={geo:R=>(o.push(R),R),mat:R=>(s.push(R),R),tex:R=>(n.push(R),R)},r=new se;r.name="christmas-tree",r.add(T0(a)),r.add(A0(a));const l=a.mat(new Q({vertexColors:!0,roughness:.78,metalness:.03,emissive:new te(3811851),emissiveIntensity:0})),i=new te(2045526),v=new te(3943964),T=a.mat(new Q({vertexColors:!0,roughness:.68,metalness:.04,emissive:i.clone(),emissiveIntensity:.09})),c=new se;c.name="tree-foliage";for(let R=0;R<Et.length;R++)c.add(G0(Et[R],R,l,a)),c.add(z0(Et[R],R,T,a));r.add(c);const u=a.tex(C0()),C=R0(e,u,t,a);r.add(C.group);const p=F0(e,t,a);r.add(p.group);const F=k0(e,a);r.add(F.group);const M=E0(a);r.add(M.group);const d=W0(e,u,t,a);r.add(d.points);const f=a.geo(new _e(.18,1.48,Jn-.05,12,1)),P=a.mat(new ot({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})),x=new G(f,P);x.position.y=(Jn-.05)*.5,x.userData.hotspotId="tree",x.name="tree-hit-target",r.add(x);const L=e?1.25:2,g=()=>{const R=typeof window<"u"&&window.innerHeight||800,Z=typeof window<"u"?Math.min(window.devicePixelRatio||1,L):1;return R*Z/900};let b=g();const I=()=>{b=g()};typeof window<"u"&&window.addEventListener("resize",I,{passive:!0});let w=!1,B=-1,A=1,_=!1,S=-1,z=0;const q=1.85,ne=2.2;function oe(){w=!0,B=z,A=1}function J(){_=!0,S=z,w=!0,B=z,A=-1}function K(R=0,Z=0,O=0,{activeHotspot:W=null,hoveredHotspot:k=null}={}){z=R;const h=ae.clamp(Z,0,1),D=ae.clamp(O,0,1);let ee=-1,H=0,j=0,we=0;if(w){const ce=R-B;if(ce>=q||ce<0)w=!1;else{const re=ce/q;if(ee=A>0?-.08+re*1.24:1.12-re*1.24,H=Math.sin(Math.min(1,re/.85)*Math.PI),A>0){const Le=Math.abs(re-.74);j=Math.exp(-Le*Le*55)}we=Math.sin(re*Math.PI)}}let me=0;if(_){const ce=R-S;if(ce>=ne||ce<0)_=!1,M.wishRingMesh.visible=!1,M.wishRingUniforms.uOpacity.value=0;else{const re=ce/ne,Le=1-Math.pow(1-re,2.4),Ke=Math.min(1,re/.08),Fe=Math.pow(Math.max(0,1-re),1.45);M.wishRingMesh.visible=!0,M.wishRingUniforms.uScale.value=.2+Le*1.65,M.wishRingUniforms.uOpacity.value=Ke*Fe*.95,M.wishRingUniforms.uProgress.value=re,me=Math.sin(Math.min(1,re/.55)*Math.PI)*Math.exp(-re*1.35),j=Math.max(j,me*1.15),we=Math.max(we,Math.sin(re*Math.PI)*.95)}}C.bulbUniforms.uTime.value=R,C.bulbUniforms.uIgnition.value=h,C.bulbUniforms.uProgress.value=D,C.bulbUniforms.uWavePos.value=ee,C.bulbUniforms.uWaveStrength.value=H,C.glowUniforms.uTime.value=R,C.glowUniforms.uIgnition.value=h,C.glowUniforms.uProgress.value=D,C.glowUniforms.uPointScale.value=b,C.glowUniforms.uWavePos.value=ee,C.glowUniforms.uWaveStrength.value=H,l.emissiveIntensity=D*.22+H*.09,T.emissive.copy(i).lerp(v,h*.85),T.emissiveIntensity=.09+h*.06+H*.06;const pe=.04+D*.16+H*.12;for(let ce=0;ce<p.materials.length;ce++)p.materials[ce].emissiveIntensity=pe;const ye=ae.smoothstep(D,.78,1),Ce=.5+.5*Math.sin(R*2);M.starPivot.rotation.y=Math.sin(R*.65)*.18,M.jewelMesh.rotation.y=R*.85,M.group.scale.setScalar(1+j*.14),M.starMetalMat.emissiveIntensity=.04+Ce*.02+ye*.12+j*.18,M.jewelMat.emissiveIntensity=.28+Ce*.12+ye*(1.28+Ce*.24)+j*1.15,M.pearlBudMat.emissiveIntensity=.14+Ce*.08+ye*(1.05+Ce*.2)+j*.75,M.nestPineMat.emissiveIntensity=D*.22+H*.09,M.haloUniforms.uTime.value=R,M.haloUniforms.uStrength.value=.16+Ce*.04+ye*(.82+Ce*.12)+j*.65,M.haloUniforms.uScale.value=.84+ye*.36+j*.34;for(let ce=0;ce<F.entries.length;ce++){const re=F.entries[ce],Le=W===re.hotspotId,Ke=k===re.hotspotId,Fe=Le?1:Ke?.72:0;re.highlight+=(Fe-re.highlight)*.14,re.pivot.rotation.z=Math.sin(R*1.45+re.phase)*(.032*(1-re.highlight*.55));const Ee=1+re.highlight*(.065+.015*Math.sin(R*3.5));re.pivot.scale.setScalar(Ee);const Ae=.5+.5*Math.sin(R*2.8+re.phase);re.frameMat.emissiveIntensity=.05+D*.1+re.highlight*(.34+Ae*.14)+H*.12,re.artMat.emissiveIntensity=.24+h*.32+re.highlight*.36}d.uniforms.uTime.value=R,d.uniforms.uIgnition.value=h,d.uniforms.uEffectBoost.value=we,d.uniforms.uPointScale.value=b}function ie(){typeof window<"u"&&window.removeEventListener("resize",I);for(let R=0;R<o.length;R++)o[R].dispose();for(let R=0;R<s.length;R++)s[R].dispose();for(let R=0;R<n.length;R++)n[R].dispose()}return{group:r,hitTarget:x,keepsakePickables:F.keepsakePickables,keepsakeHotspots:F.keepsakeHotspots,update:K,triggerEffect:oe,triggerWishStarPulse:J,dispose:ie}}const mn=Math.PI*2,on=.028,Gt=[{id:"snowman",name:"围巾小雪人",tag:"冬日守护者",isSecret:!1,blurb:"戴着针织红围巾与丝绒礼帽的软萌雪团，圆鼓鼓的手套里藏着整冬的第一捧暖意。",slotPos:[-2.05,.25],slotYaw:.45},{id:"gingerbread",name:"暖甜姜饼人",tag:"烘焙小精灵",isSecret:!1,blurb:"刚出炉的焦糖奶油姜饼小人，糖霜波浪边和红绿糖果扣都还冒着肉桂甜香。",slotPos:[-.82,2.55],slotYaw:.15},{id:"cocoa",name:"棉花糖热可可",tag:"暖手补给站",isSecret:!1,blurb:"亮釉圣诞红陶杯盛满绵密奶泡，最前面那颗害羞小棉花糖正偷偷朝你眨眼。",slotPos:[-2.55,1.05],slotYaw:.62},{id:"reindeer",name:"红鼻小驯鹿",tag:"雪橇领航员",isSecret:!1,blurb:"乖乖坐在雪垫上的奶咖小驯鹿，叮当金铃和发光红鼻子总能照亮归家的雪径。",slotPos:[2.25,-1.65],slotYaw:-.75},{id:"candycane",name:"双生糖果拐杖",tag:"甜蜜幸运符",isSecret:!1,blurb:"裹着琉璃糖衣的红白金丝拐杖糖，系上松绿绸缎蝴蝶结，把甜蜜好运稳稳勾住。",slotPos:[2.45,.85],slotYaw:-.55},{id:"snowglobe",name:"迷你水晶雪景球",tag:"隐藏款 ✨",isSecret:!0,blurb:"镶满红绿宝石的鎏金底座托起晶莹雪夜，里面藏着一棵永不熄灭的星光小松树。",slotPos:[-1.45,-1.55],slotYaw:.3}];function _0(){const e=[],t=[],o=[];return{geo:s=>(e.push(s),s),mat:s=>(t.push(s),s),tex:s=>(o.push(s),s),dispose(){for(let s=0;s<e.length;s++)e[s].dispose();for(let s=0;s<t.length;s++)t[s].dispose();for(let s=0;s<o.length;s++)o[s].dispose()}}}function U(e,t,o,{pos:s,rot:n,scale:a,shadow:r=!0}={}){const l=new G(t,o);return s&&l.position.set(s[0],s[1],s[2]),n&&l.rotation.set(n[0],n[1],n[2]),a!==void 0&&(Array.isArray(a)?l.scale.set(a[0],a[1],a[2]):l.scale.setScalar(a)),l.castShadow=r,l.receiveShadow=r,e.add(l),l}function On(e,t){const s=document.createElement("canvas");s.width=64,s.height=64;const n=s.getContext("2d"),a=64*.5,r=n.createRadialGradient(a,a,0,a,a,a);r.addColorStop(0,e),r.addColorStop(.42,t),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,64,64);const l=new Ct(s);return l.colorSpace=It,l.needsUpdate=!0,l}function Xs(){const t=document.createElement("canvas");t.width=128,t.height=128;const o=t.getContext("2d");o.fillStyle="#c81f30",o.fillRect(0,0,128,128),o.strokeStyle="rgba(255, 224, 210, 0.18)",o.lineWidth=2;for(let n=4;n<128;n+=10)for(let a=0;a<128;a+=12)o.beginPath(),o.moveTo(a,n),o.lineTo(a+6,n+5),o.lineTo(a+12,n),o.stroke();o.fillStyle="rgba(248, 214, 134, 0.78)",o.fillRect(0,128*.44,128,6),o.fillStyle="rgba(255, 248, 232, 0.42)",o.fillRect(0,128*.44-4,128,2),o.fillRect(0,128*.44+8,128,2);const s=new Ct(t);return s.colorSpace=It,s.wrapS=Io,s.wrapT=Io,s.repeat.set(3,1),s.needsUpdate=!0,s}function Qs(){const t=document.createElement("canvas");t.width=256,t.height=256;const o=t.getContext("2d");o.fillStyle="#fffdf8",o.fillRect(0,0,256,256);const s=(a,r,l)=>{o.strokeStyle=l,o.lineWidth=r;for(let i=-2;i<=3;i++){const v=i*256*.5+a;o.beginPath(),o.moveTo(v,0),o.lineTo(v+256,256),o.stroke()}};s(0,46,"#d61c2e"),s(30,7,"#f2ca68"),s(-30,5,"#f2ca68");const n=new Ct(t);return n.colorSpace=It,n.wrapS=Io,n.wrapT=Io,n.repeat.set(3.6,1),n.needsUpdate=!0,n}function U0(){const o=document.createElement("canvas");o.width=256,o.height=96;const s=o.getContext("2d");s.fillStyle="#c41d2d",s.fillRect(0,0,256,96),s.fillStyle="#f8d682",s.fillRect(0,8,256,4),s.fillRect(0,84,256,4),s.fillStyle="rgba(255, 248, 234, 0.55)",s.fillRect(0,15,256,2),s.fillRect(0,79,256,2);const n=(l,i,v)=>{s.strokeStyle="#fde6a6",s.lineWidth=2.2,s.lineCap="round";for(let T=0;T<6;T++){const c=T*Math.PI/3,u=l+Math.cos(c)*v,C=i+Math.sin(c)*v;s.beginPath(),s.moveTo(l,i),s.lineTo(u,C),s.stroke();const p=l+Math.cos(c)*v*.62,F=i+Math.sin(c)*v*.62;for(const M of[-1,1]){const d=c+M*.68;s.beginPath(),s.moveTo(p,F),s.lineTo(p+Math.cos(d)*v*.34,F+Math.sin(d)*v*.34),s.stroke()}}},a=4;for(let l=0;l<a;l++){const i=(l+.5)*(256/a);n(i,96*.5,16),s.fillStyle="#fff5d8",s.beginPath(),s.arc(i+256/(a*2),96*.5,3,0,mn),s.fill()}const r=new Ct(o);return r.colorSpace=It,r.wrapS=Io,r.wrapT=i0,r.repeat.set(1.5,1),r.needsUpdate=!0,r}function vt(e,t,o){if(!t)return e.mat(new bo(o));const{clearcoat:s,clearcoatRoughness:n,...a}=o;return e.mat(new Q({...a,roughness:Math.max(.08,(a.roughness??.2)*.88)}))}function nn(e,t){const o=t.mat(new Q({color:14861186,metalness:.72,roughness:.28,emissive:2365446,emissiveIntensity:.06})),s=t.mat(new Q({color:16317439,roughness:.56,metalness:0,emissive:2369843,emissiveIntensity:.09})),n=[new ge(0,0),new ge(.172,0),new ge(.177,.007),new ge(.174,.02),new ge(.164,.027),new ge(.152,.024),new ge(0,.024)],a=t.geo(new So(n,22));U(e,a,o);const r=[new ge(0,.032),new ge(.098,.031),new ge(.142,.028),new ge(.159,.023),new ge(.152,.018)],l=t.geo(new So(r,20));U(e,l,s,{shadow:!1})}function In(e,t,o,{eyeX:s=.046,eyeY:n=.012,eyeZ:a=.118,eyeR:r=.019,cheekX:l=.072,cheekY:i=-.014,cheekZ:v=.11,cheekScale:T=[.024,.015,.008]}){const c=vt(t,o,{color:1052693,roughness:.06,metalness:.05,clearcoat:1,clearcoatRoughness:.04}),u=t.mat(new ot({color:16777215})),C=t.mat(new Q({color:16751536,roughness:.55,emissive:16739978,emissiveIntensity:.24})),p=t.geo(new xe(r,10,8)),F=t.geo(new xe(r*.34,6,4)),M=t.geo(new xe(1,8,6));for(const d of[-1,1])U(e,p,c,{pos:[d*s,n,a],scale:[.95,1.08,.85],shadow:!1}),U(e,F,u,{pos:[d*s-r*.28,n+r*.32,a+r*.72],shadow:!1}),U(e,F,u,{pos:[d*s+r*.26,n-r*.22,a+r*.74],scale:.52,shadow:!1}),U(e,M,C,{pos:[d*l,i,v],rot:[0,d*.36,0],scale:T,shadow:!1})}function V0(e,t){const o=new se;o.name="collectible-snowman",nn(o,e);const s=new se;s.position.y=on,o.add(s);const n=e.mat(new Q({color:16776180,roughness:.44,metalness:0,emissive:3353634,emissiveIntensity:.14})),a=e.tex(Xs()),r=e.mat(new Q({map:a,roughness:.74,metalness:.02,emissive:3147274,emissiveIntensity:.1})),l=e.mat(new Q({color:13115442,roughness:.52,emissive:3016202,emissiveIntensity:.1})),i=vt(e,t,{color:16743208,roughness:.22,clearcoat:.85,clearcoatRoughness:.12,emissive:4528132,emissiveIntensity:.14}),v=e.mat(new Q({color:2698294,roughness:.72,metalness:.04,emissive:855830,emissiveIntensity:.08})),T=e.mat(new Q({color:16043892,metalness:.86,roughness:.2,emissive:3810822,emissiveIntensity:.1})),c=vt(e,t,{color:14490932,roughness:.14,clearcoat:.95,emissive:3671050,emissiveIntensity:.12}),u=e.mat(new Q({color:1998924,roughness:.34,emissive:402451,emissiveIntensity:.1})),C=e.mat(new Q({color:3810332,roughness:.4})),p=e.geo(new xe(1,20,14));U(s,p,n,{pos:[0,.122,0],scale:[.152,.132,.146]});const F=new se;F.position.set(0,.326,0),s.add(F),U(F,p,n,{pos:[0,0,0],scale:[.136,.124,.13]}),In(F,e,t,{eyeX:.048,eyeY:.012,eyeZ:.118,eyeR:.019,cheekX:.076,cheekY:-.015,cheekZ:.106,cheekScale:[.025,.015,.008]});const M=[new ge(0,0),new ge(.024,.004),new ge(.022,.022),new ge(.015,.052),new ge(.008,.07),new ge(0,.076)],d=e.geo(new So(M,10));U(F,d,i,{pos:[0,-.005,.114],rot:[Math.PI*.5,0,0],shadow:!1});const f=e.geo(new Ue(.022,.005,5,10,Math.PI));U(F,f,C,{pos:[0,-.032,.12],rot:[.18,0,Math.PI],shadow:!1});const P=e.geo(new xe(.017,8,6));U(s,P,T,{pos:[0,.164,.138],scale:[1,1,.62],shadow:!1}),U(s,P,c,{pos:[0,.106,.145],scale:[1,1,.62],shadow:!1});const x=e.geo(new vn(.034,.052,4,8)),L=e.geo(new Ue(.032,.011,5,10)),g=e.geo(new xe(.036,10,7)),b=e.geo(new xe(.017,6,5));for(const W of[-1,1]){const k=new se;k.position.set(W*.132,.168,.015),k.rotation.set(.18,0,-W*.72),s.add(k),U(k,x,n,{pos:[0,.025,0],shadow:!1}),U(k,L,n,{pos:[0,.056,0],rot:[Math.PI*.5,0,0],shadow:!1}),U(k,g,l,{pos:[0,.082,0],scale:[.95,1.05,.85],shadow:!1}),U(k,b,l,{pos:[-W*.026,.072,.016],shadow:!1})}const I=e.geo(new Ue(.114,.032,8,18));U(s,I,r,{pos:[0,.222,0],rot:[Math.PI*.5,0,0],shadow:!1});const w=new se;w.position.set(.072,.214,.082),s.add(w);const B=new St([new de(0,0,0),new de(.026,-.055,.024),new de(.044,-.115,.018)]),A=e.geo(new Pt(B,8,.022,6,!1));U(w,A,r,{scale:[1.15,1,.58],shadow:!1});const _=e.geo(new xe(.022,8,6));U(w,_,T,{pos:[.05,-.118,.01],scale:[1.1,.55,.65],shadow:!1});const S=new St([new de(-.02,-.005,.015),new de(-.008,-.048,.042),new de(.002,-.085,.038)]),z=e.geo(new Pt(S,6,.019,6,!1));U(w,z,r,{scale:[1.1,1,.58],shadow:!1});const q=new se;q.position.set(-.012,.106,-.004),q.rotation.set(-.08,0,.14),F.add(q);const ne=[new ge(0,0),new ge(.118,0),new ge(.128,.01),new ge(.118,.02),new ge(.078,.022)],oe=e.geo(new So(ne,18));U(q,oe,v);const J=[new ge(.075,.018),new ge(.084,.095),new ge(.076,.116),new ge(.045,.123),new ge(0,.124)],K=e.geo(new So(J,18));U(q,K,v);const ie=e.geo(new _e(.081,.078,.028,18,1,!0));U(q,ie,T,{pos:[0,.036,0],shadow:!1});const R=e.geo(new xe(1,7,5));U(q,R,u,{pos:[-.048,.044,.072],rot:[.22,.35,.65],scale:[.032,.015,.009],shadow:!1}),U(q,R,u,{pos:[-.016,.052,.079],rot:[.18,-.1,-.52],scale:[.03,.014,.009],shadow:!1});const Z=e.geo(new xe(.013,7,5));U(q,Z,c,{pos:[-.034,.044,.082],shadow:!1}),U(q,Z,c,{pos:[-.02,.036,.084],scale:.88,shadow:!1}),U(q,Z,c,{pos:[-.042,.032,.08],scale:.84,shadow:!1});function O(W=0){s.rotation.z=Math.sin(W*2)*.038,F.rotation.z=Math.sin(W*2-.5)*.032,w.rotation.z=.06+Math.sin(W*3.2)*.11,w.rotation.x=Math.cos(W*2.4)*.06}return{group:o,update:O,dispose:()=>e.dispose()}}function q0(e,t){const o=new se;o.name="collectible-gingerbread",nn(o,e);const s=new se;s.position.y=on,o.add(s);const n=e.mat(new Q({color:13400890,roughness:.46,metalness:0,emissive:3873542,emissiveIntensity:.12})),a=e.mat(new Q({color:16776438,roughness:.24,emissive:3287584,emissiveIntensity:.12})),r=vt(e,t,{color:14229556,roughness:.15,clearcoat:.95,clearcoatRoughness:.08,emissive:3540233,emissiveIntensity:.12}),l=vt(e,t,{color:1872978,roughness:.16,clearcoat:.92,clearcoatRoughness:.08,emissive:402962,emissiveIntensity:.12}),i=e.mat(new Q({color:16043890,metalness:.85,roughness:.2})),v=e.geo(new xe(1,20,14)),T=e.geo(new vn(.044,.068,4,10)),c=e.geo(new Ue(.044,.011,5,10));U(s,T,n,{pos:[-.062,.072,0]}),U(s,T,n,{pos:[.062,.072,0]}),U(s,c,a,{pos:[-.062,.048,0],rot:[Math.PI*.5,0,0],shadow:!1}),U(s,c,a,{pos:[.062,.048,0],rot:[Math.PI*.5,0,0],shadow:!1}),U(s,v,n,{pos:[0,.198,0],scale:[.132,.126,.082]});const u=[];for(let A=0;A<=14;A++){const _=A/14,S=-Math.PI*.7+_*Math.PI*1.4,z=Math.sin(_*Math.PI*5)*.012;u.push(new de(Math.sin(S)*.095,.275+z,Math.cos(S)*.074))}const C=new St(u),p=e.geo(new Pt(C,14,.011,5,!1));U(s,p,a,{shadow:!1});const F=e.geo(new vn(.038,.066,4,8));U(s,F,n,{pos:[-.146,.228,.008],rot:[.1,0,.88]}),U(s,c,a,{pos:[-.168,.244,.008],rot:[Math.PI*.5,-.78,0],scale:.84,shadow:!1});const M=new se;M.position.set(.114,.232,.008),s.add(M),U(M,F,n,{pos:[.042,.026,0],rot:[.1,0,-1.04]}),U(M,c,a,{pos:[.066,.042,0],rot:[Math.PI*.5,.56,0],scale:.84,shadow:!1});const d=new se;d.position.set(0,.388,0),s.add(d),U(d,v,n,{pos:[0,0,0],scale:[.142,.13,.098]});const f=[];for(let A=0;A<=12;A++){const _=A/12,S=-1.05+_*2.1,z=.072+Math.sin(_*Math.PI*4)*.012;f.push(new de(Math.sin(S)*.105,z,Math.cos(S)*.078))}const P=e.geo(new Pt(new St(f),14,.011,5,!1));U(d,P,a,{shadow:!1});const x=e.geo(new Ue(.022,.006,4,8,Math.PI*.78));U(d,x,a,{pos:[-.046,.038,.088],rot:[.12,.25,.25],shadow:!1}),U(d,x,a,{pos:[.046,.038,.088],rot:[.12,-.25,.45],shadow:!1}),In(d,e,t,{eyeX:.048,eyeY:.006,eyeZ:.09,eyeR:.019,cheekX:.082,cheekY:-.022,cheekZ:.078,cheekScale:[.026,.016,.008]});const L=e.geo(new Ue(.028,.0075,5,10,Math.PI));U(d,L,a,{pos:[0,-.024,.092],rot:[.15,0,Math.PI],shadow:!1});const g=new se;g.position.set(0,.278,.084),s.add(g);const b=e.geo(new Ue(.024,.011,6,10));U(g,b,r,{pos:[-.027,0,0],scale:[1.15,.85,.68],shadow:!1}),U(g,b,r,{pos:[.027,0,0],scale:[1.15,.85,.68],shadow:!1});const I=e.geo(new xe(.016,8,6));U(g,I,i,{pos:[0,0,.006],scale:[1,.9,.78],shadow:!1});const w=e.geo(new xe(.023,9,7));U(s,w,r,{pos:[0,.214,.08],scale:[1,1,.6],shadow:!1}),U(s,w,l,{pos:[0,.154,.08],scale:[1,1,.6],shadow:!1});function B(A=0){s.rotation.z=Math.sin(A*2.2)*.036,d.rotation.z=Math.sin(A*2.2-.4)*.03,M.rotation.z=Math.sin(A*3.8)*.22}return{group:o,update:B,dispose:()=>e.dispose()}}function H0(e,t){const o=new se;o.name="collectible-cocoa",nn(o,e);const s=new se;s.position.y=on,o.add(s);const n=e.tex(U0()),a=vt(e,t,{map:n,roughness:.15,metalness:.05,clearcoat:.96,clearcoatRoughness:.06,emissive:3343626,emissiveIntensity:.12}),r=vt(e,t,{color:12852525,roughness:.15,metalness:.05,clearcoat:.96,clearcoatRoughness:.06,emissive:3343626,emissiveIntensity:.12}),l=e.mat(new Q({color:16043890,metalness:.88,roughness:.18})),i=vt(e,t,{color:4530192,roughness:.12,clearcoat:.9,emissive:1706243,emissiveIntensity:.08}),v=e.mat(new Q({color:16775920,roughness:.42,emissive:3155739,emissiveIntensity:.12})),T=e.mat(new Q({color:16776439,roughness:.48,emissive:3287582,emissiveIntensity:.14})),c=e.tex(Qs()),u=vt(e,t,{map:c,roughness:.14,clearcoat:.95,clearcoatRoughness:.06,emissive:2491912,emissiveIntensity:.08}),C=[new ge(0,0),new ge(.118,0),new ge(.144,.032),new ge(.16,.115),new ge(.158,.205),new ge(.148,.268),new ge(.136,.274),new ge(.128,.256)],p=e.geo(new So(C,24));U(s,p,a);const F=e.geo(new Ue(.142,.011,7,22));U(s,F,l,{pos:[0,.27,0],rot:[Math.PI*.5,0,0],shadow:!1});const M=new St([new de(.146,.215,0),new de(.222,.212,0),new de(.236,.138,0),new de(.214,.068,0),new de(.14,.064,0)]),d=e.geo(new Pt(M,14,.023,8,!1));U(s,d,r);const f=e.geo(new Ao(.134,18));U(s,f,i,{pos:[0,.256,0],rot:[-Math.PI*.5,0,0],shadow:!1});const P=e.geo(new Ue(.088,.036,8,18));U(s,P,v,{pos:[0,.276,0],rot:[Math.PI*.5,0,0],shadow:!1});const x=e.geo(new Ue(.052,.03,8,14));U(s,x,v,{pos:[-.008,.308,-.012],rot:[Math.PI*.5,0,0],shadow:!1});const L=e.geo(new xe(.038,10,8));U(s,L,v,{pos:[-.012,.336,-.016],scale:[1,1.25,1],shadow:!1});const g=e.geo(new xe(1,14,10)),b=new se;b.position.set(-.008,.332,.066),b.rotation.set(-.14,.05,.06),s.add(b),U(b,g,T,{scale:[.054,.044,.048],shadow:!1}),In(b,e,t,{eyeX:.017,eyeY:.006,eyeZ:.044,eyeR:.0075,cheekX:.029,cheekY:-.005,cheekZ:.038,cheekScale:[.011,.007,.004]});const I=e.geo(new Ue(.009,.0024,4,8,Math.PI)),w=e.mat(new Q({color:3809304,roughness:.4}));U(b,I,w,{pos:[0,-.006,.045],rot:[.15,0,Math.PI],shadow:!1});const B=[{mesh:U(s,g,T,{pos:[-.072,.308,.015],rot:[.2,.4,.25],scale:[.04,.034,.036],shadow:!1}),baseY:.308,phase:1.9},{mesh:U(s,g,T,{pos:[.054,.312,-.022],rot:[-.18,-.5,-.2],scale:[.042,.034,.038],shadow:!1}),baseY:.312,phase:3.8}],A=new St([new de(.026,.26,-.018),new de(.088,.42,-.022),new de(.118,.464,-.022),new de(.15,.442,-.022)]),_=e.geo(new Pt(A,14,.017,7,!1));U(s,_,u,{shadow:!1});const S=e.geo(new xe(.017,7,5));U(s,S,v,{pos:[.15,.442,-.022],shadow:!1});const z=e.tex(On("rgba(255,250,240,0.62)","rgba(255,240,220,0.22)")),q=[];for(let oe=0;oe<4;oe++){const J=e.mat(new kt({map:z,transparent:!0,opacity:.45,depthWrite:!1})),K=new Dt(J);K.renderOrder=3,s.add(K),q.push({sprite:K,mat:J,offset:oe/4,angle:oe*1.6})}function ne(oe=0){b.position.y=.332+Math.sin(oe*2.2)*.006,b.rotation.z=.06+Math.sin(oe*1.8)*.05;for(let J=0;J<B.length;J++){const K=B[J];K.mesh.position.y=K.baseY+Math.sin(oe*2.2+K.phase)*.005}for(let J=0;J<q.length;J++){const K=q[J],ie=(oe*.26+K.offset)%1,R=.37+ie*.22,Z=Math.sin(oe*1.8+K.angle+ie*4)*(.016+ie*.022),O=Math.cos(oe*1.4+K.angle)*.014;K.sprite.position.set(Z,R,O);const W=.064+ie*.082;K.sprite.scale.set(W,W*1.15,1);const k=Math.min(1,ie/.22),h=Math.max(0,1-Math.max(0,ie-.52)/.48);K.mat.opacity=.46*k*h}}return{group:o,update:ne,dispose:()=>e.dispose()}}function N0(e,t){const o=new se;o.name="collectible-reindeer",nn(o,e);const s=new se;s.position.y=on,o.add(s);const n=e.mat(new Q({color:11562047,roughness:.46,metalness:0,emissive:3348744,emissiveIntensity:.12})),a=e.mat(new Q({color:16509394,roughness:.48,emissive:3418138,emissiveIntensity:.12})),r=e.mat(new Q({color:3875350,roughness:.24})),l=e.mat(new Q({color:15915448,roughness:.36,emissive:3023122,emissiveIntensity:.1})),i=e.tex(Xs()),v=e.mat(new Q({map:i,roughness:.72,emissive:2950666,emissiveIntensity:.1})),T=e.mat(new Q({color:16241262,metalness:.9,roughness:.16,emissive:4007940,emissiveIntensity:.12})),c=vt(e,t,{color:16722750,roughness:.12,clearcoat:1,clearcoatRoughness:.05,emissive:16719410,emissiveIntensity:.95}),u=e.geo(new xe(1,18,13)),C=e.geo(new xe(1,12,9)),p=e.geo(new vn(.032,.044,4,8)),F=e.geo(new xe(.032,8,6));U(s,u,n,{pos:[0,.112,-.012],scale:[.112,.116,.116]}),U(s,C,a,{pos:[0,.112,.068],scale:[.068,.074,.048],shadow:!1});for(const w of[-1,1])U(s,p,n,{pos:[w*.082,.036,.052],rot:[Math.PI*.45,w*.35,0],shadow:!1}),U(s,F,r,{pos:[w*.098,.036,.095],scale:[.95,.85,.75],shadow:!1}),U(s,p,n,{pos:[w*.054,.125,.082],rot:[.65,-w*.25,w*.2],scale:.78,shadow:!1});const M=new se;M.position.set(0,.105,-.118),s.add(M),U(M,C,a,{pos:[0,.022,-.024],scale:[.034,.042,.034],rot:[-.4,0,0],shadow:!1});const d=e.geo(new Ue(.088,.024,7,16));U(s,d,v,{pos:[0,.205,.01],rot:[Math.PI*.5+.1,0,0],shadow:!1});const f=e.geo(new xe(.029,10,7));U(s,f,T,{pos:[0,.184,.104],shadow:!1});const P=new se;P.position.set(0,.326,.016),s.add(P),U(P,u,n,{pos:[0,0,0],scale:[.132,.12,.122]}),U(P,C,a,{pos:[0,-.028,.098],scale:[.068,.05,.056],shadow:!1});const x=e.geo(new xe(.028,10,8)),L=U(P,x,c,{pos:[0,-.01,.146],scale:[1.08,.94,.92],shadow:!1});In(P,e,t,{eyeX:.054,eyeY:.018,eyeZ:.106,eyeR:.021,cheekX:.086,cheekY:-.012,cheekZ:.09,cheekScale:[.026,.016,.008]});const g=e.geo(new xe(1,9,7));for(const w of[-1,1])U(P,g,n,{pos:[w*.126,.058,-.008],rot:[.1,w*.25,-w*.45],scale:[.054,.028,.024],shadow:!1}),U(P,g,a,{pos:[w*.124,.056,.006],rot:[.1,w*.25,-w*.45],scale:[.036,.016,.012],shadow:!1});const b=e.geo(new xe(.015,7,5));for(const w of[-1,1]){const B=new St([new de(w*.044,.098,-.01),new de(w*.068,.158,-.012),new de(w*.098,.215,-.006)]),A=e.geo(new Pt(B,8,.015,6,!1));U(P,A,l,{shadow:!1}),U(P,b,l,{pos:[w*.098,.215,-.006],shadow:!1});const _=new St([new de(w*.066,.152,-.01),new de(w*.042,.184,.018)]),S=e.geo(new Pt(_,5,.012,6,!1));U(P,S,l,{shadow:!1}),U(P,b,l,{pos:[w*.042,.184,.018],scale:.82,shadow:!1});const z=new St([new de(w*.082,.18,-.009),new de(w*.126,.194,-.014)]),q=e.geo(new Pt(z,5,.012,6,!1));U(P,q,l,{shadow:!1}),U(P,b,l,{pos:[w*.126,.194,-.014],scale:.82,shadow:!1})}function I(w=0){P.rotation.z=Math.sin(w*1.7)*.065,P.rotation.x=Math.sin(w*2.2)*.038,M.rotation.z=Math.sin(w*5)*.22,L.material.emissiveIntensity=.85+.5*(.5+.5*Math.sin(w*2.8))}return{group:o,update:I,dispose:()=>e.dispose()}}function Y0(e,t){const o=new se;o.name="collectible-candycane",nn(o,e);const s=new se;s.position.y=on,o.add(s);const n=e.tex(Qs()),a=vt(e,t,{map:n,roughness:.14,metalness:.04,clearcoat:.96,clearcoatRoughness:.05,emissive:2754570,emissiveIntensity:.1}),r=vt(e,t,{color:16776438,roughness:.16,clearcoat:.92,emissive:2498584,emissiveIntensity:.08}),l=e.mat(new Q({color:1474635,roughness:.28,metalness:.08,emissive:402964,emissiveIntensity:.12})),i=e.mat(new Q({color:16043890,metalness:.88,roughness:.18,emissive:3679494,emissiveIntensity:.1})),v=e.mat(new Q({color:16774882,metalness:.22,roughness:.14,emissive:3681560,emissiveIntensity:.14})),T=.035,c=e.geo(new xe(T,10,7)),u=(g,b)=>{const I=new se;I.position.set(-g*.082,T*.82,b),I.rotation.z=-g*.3;const w=[new de(0,0,0),new de(0,.19,0),new de(0,.36,0),new de(g*.02,.432,0),new de(g*.072,.468,0),new de(g*.128,.446,0),new de(g*.148,.388,0)],B=new St(w),A=e.geo(new Pt(B,22,T,10,!1));U(I,A,a),U(I,c,r,{pos:[0,0,0],shadow:!1}),U(I,c,r,{pos:[g*.148,.388,0],shadow:!1}),s.add(I)};u(1,.024),u(-1,-.024);const C=new se;C.position.set(0,.256,.058),s.add(C);const p=e.geo(new Ue(.052,.018,8,14)),F=e.geo(new Ue(.034,.012,6,12));for(const g of[-1,1]){U(C,p,l,{pos:[g*.054,.012,0],rot:[.16,-g*.3,-g*.2],scale:[1.18,.8,.56],shadow:!1}),U(C,F,i,{pos:[g*.044,.012,.012],rot:[.16,-g*.3,-g*.2],scale:[1.12,.72,.5],shadow:!1});const b=new St([new de(g*.012,-.008,.004),new de(g*.046,-.068,.018),new de(g*.068,-.132,.008)]),I=e.geo(new Pt(b,8,.016,6,!1));U(C,I,l,{scale:[1.2,1,.42],shadow:!1})}const M=e.geo(new xe(.027,10,8));U(C,M,i,{pos:[0,.004,.016],scale:[1.05,.92,.76],shadow:!1});const d=e.geo(new Ue(.054,.01,6,12));U(C,d,i,{pos:[0,0,-.058],rot:[Math.PI*.5,0,0],shadow:!1});const f=new se;f.position.set(0,-.024,.024),C.add(f);const P=e.geo(new Ue(.009,.003,5,8));U(f,P,i,{pos:[0,-.006,0],shadow:!1});const x=e.geo(new xe(.019,10,7));U(f,x,v,{pos:[0,-.026,0],shadow:!1});function L(g=0){s.rotation.z=Math.sin(g*2)*.036,f.rotation.z=Math.sin(g*2.8+.6)*.14}return{group:o,update:L,dispose:()=>e.dispose()}}function Z0(e,t){const o=new se;o.name="collectible-snowglobe";const s=e.mat(new Q({color:16043890,metalness:.86,roughness:.19,emissive:3876358,emissiveIntensity:.12})),n=e.mat(new Q({color:10229286,roughness:.55,emissive:2491400,emissiveIntensity:.1})),a=vt(e,t,{color:15737917,roughness:.08,metalness:.1,clearcoat:1,emissive:7014422,emissiveIntensity:.4}),r=vt(e,t,{color:1947752,roughness:.08,metalness:.1,clearcoat:1,emissive:410914,emissiveIntensity:.35}),l=e.mat(new Q({color:16776438,roughness:.45,emissive:3287840,emissiveIntensity:.14})),i=e.mat(new Q({color:1800779,roughness:.5,emissive:931874,emissiveIntensity:.22})),v=e.mat(new Q({color:6831396,roughness:.82})),T=e.mat(new Q({color:16770180,metalness:.6,roughness:.16,emissive:16758840,emissiveIntensity:1.65})),c=[new ge(0,0),new ge(.19,0),new ge(.195,.012),new ge(.184,.032),new ge(.168,.054),new ge(.16,.118),new ge(.182,.15),new ge(.176,.172),new ge(.164,.182),new ge(0,.182)],u=e.geo(new So(c,24));U(o,u,s);const C=e.geo(new _e(.162,.17,.05,22,1,!0));U(o,C,n,{pos:[0,.088,0],shadow:!1});const p=e.geo(new xe(.017,7,5)),F=e.geo(new Ue(.018,.0045,4,8));for(let k=0;k<8;k++){const h=k/8*mn,D=Math.sin(h)*.166,ee=Math.cos(h)*.166;U(o,F,s,{pos:[D,.088,ee],rot:[0,h,0],shadow:!1}),U(o,p,k%2===0?a:r,{pos:[Math.sin(h)*.17,.088,Math.cos(h)*.17],scale:[.95,.95,.65],shadow:!1})}const M=e.geo(new xe(.168,16,8,0,mn,0,Math.PI*.45));U(o,M,l,{pos:[0,.16,0],scale:[1,.46,1],shadow:!1});const d=e.tex(On("rgba(255,238,176,0.95)","rgba(255,186,72,0.34)")),f=e.mat(new kt({map:d,transparent:!0,opacity:.62,depthWrite:!1,blending:Ze})),P=new Dt(f);P.position.set(0,.34,0),P.scale.set(.32,.32,1),P.renderOrder=1,o.add(P);const x=e.geo(new _e(.014,.02,.06,7));U(o,x,v,{pos:[0,.242,0],shadow:!1});const L=[{y:.285,r:.092,h:.072},{y:.334,r:.074,h:.066},{y:.378,r:.054,h:.058},{y:.418,r:.034,h:.05}];for(let k=0;k<L.length;k++){const h=L[k],D=e.geo(new ho(h.r,h.h,10));U(o,D,i,{pos:[0,h.y,0],shadow:!1});const ee=e.geo(new Ue(h.r*.86,.01,5,10));U(o,ee,l,{pos:[0,h.y-h.h*.42,0],rot:[Math.PI*.5,0,0],shadow:!1})}const g=e.geo(new Us(.01,0));for(let k=0;k<6;k++){const h=k*1.15+.3,D=L[k%3],ee=D.r*.85;U(o,g,k%2===0?a:T,{pos:[Math.sin(h)*ee,D.y-D.h*.32,Math.cos(h)*ee],shadow:!1})}const b=e.geo(new Xo(.026,0)),I=U(o,b,T,{pos:[0,.456,0],shadow:!1}),w=e.mat(new kt({map:d,transparent:!0,opacity:.82,depthWrite:!1,blending:Ze})),B=new Dt(w);B.position.set(0,.456,0),B.scale.set(.14,.14,1),B.renderOrder=2,o.add(B);const A=36,_=[],S=new Float32Array(A*3);for(let k=0;k<A;k++){const h=k*2.39996%mn,D=.055+k*37%100/100*.112,ee=k*53%100/100,H=.42+k*19%100/100*.48;_.push({angle:h,rad:D,yOff:ee,speed:H}),S[k*3+0]=Math.sin(h)*D,S[k*3+1]=.24+ee*.27,S[k*3+2]=Math.cos(h)*D}const z=e.geo(new wt);z.setAttribute("position",new Re(S,3));const q=e.tex(On("rgba(255,250,224,1)","rgba(255,216,118,0.62)")),ne=e.mat(new a0({map:q,size:.034,sizeAttenuation:!0,transparent:!0,opacity:.95,depthWrite:!1,blending:Ze})),oe=new fo(z,ne);oe.renderOrder=2,o.add(oe);const J=e.geo(new xe(.204,22,16)),K=e.mat(new bo({color:15398655,roughness:.04,metalness:.05,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.22,depthWrite:!1,emissive:2504783,emissiveIntensity:.14})),ie=U(o,J,K,{pos:[0,.372,0],shadow:!1});ie.renderOrder=3;const R=e.geo(new xe(.036,8,6)),Z=e.mat(new ot({color:16777215,transparent:!0,opacity:.46,depthWrite:!1})),O=U(o,R,Z,{pos:[-.086,.474,.138],rot:[.35,-.45,.5],scale:[.5,1.38,.2],shadow:!1});O.renderOrder=4;function W(k=0){const h=.5+.5*Math.sin(k*2.6);I.rotation.y=k*1.4,T.emissiveIntensity=1.35+h*.55,w.opacity=.65+h*.3;const D=.13+h*.03;B.scale.set(D,D,1),f.opacity=.5+h*.2;const ee=z.getAttribute("position");for(let H=0;H<A;H++){const j=_[H],me=.23+(j.yOff+1-k*.15*j.speed%1)%1*.28,pe=me-.372,ye=Math.sqrt(Math.max(.002,.178*.178-pe*pe)),Ce=Math.min(j.rad,ye),ce=j.angle+k*j.speed;ee.setXYZ(H,Math.sin(ce)*Ce,me,Math.cos(ce)*Ce)}ee.needsUpdate=!0}return{group:o,update:W,dispose:()=>e.dispose()}}const os={snowman:V0,gingerbread:q0,cocoa:H0,reindeer:N0,candycane:Y0,snowglobe:Z0};function Bn(e,{compact:t=!1}={}){const o=_0();return(os[e]||os.snowman)(o,t)}const vo=7.85;function bt(e,t,o){const s=Math.max(0,Math.min(1,(o-e)/(t-e)));return s*s*(3-2*s)}function nt(e,t){const o=Math.hypot(e,t);if(o<=1.55)return 0;const s=bt(1.55,2.85,o),n=1-bt(6.6,7.85,o)*.45,a=bt(-.6,-5.8,t)*.3,r=Math.sin(e*.46+.65)*Math.cos(t*.44-.3)*.13+Math.sin((e-t)*.31+1.15)*.08+Math.cos(o*.72-.4)*.045;let l=(a+r+.055)*s*n;const i=bt(6.95,7.85,o);l-=i*.24;const v=Math.hypot(e-1.48,t-1.68),T=1-bt(.68,1.55,v);l=l*(1-T*.76)+.02*(T*.76);const c=Math.hypot(e+3.2,t+2.1),u=1-bt(1.15,2.25,c);return l=l*(1-u*.88)+.17*(u*.88),l}function X0(e,t){const s=(nt(e+.12,t)-nt(e-.12,t))/.24,n=(nt(e,t+.12)-nt(e,t-.12))/(2*.12);return new de(-s,1,-n).normalize()}function Q0(e,t,o="rgba(0,0,0,0)",s=128){const n=document.createElement("canvas");n.width=s,n.height=s;const a=n.getContext("2d"),r=s/2,l=a.createRadialGradient(r,r,0,r,r,r);l.addColorStop(0,e),l.addColorStop(.42,t),l.addColorStop(1,o),a.fillStyle=l,a.fillRect(0,0,s,s);const i=new Ct(n);return i.colorSpace=It,i}function K0(e=256){const t=document.createElement("canvas");t.width=e,t.height=e;const o=t.getContext("2d"),s=o.createImageData(e,e),n=s.data;let a=918273;const r=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let i=0;i<n.length;i+=4){const v=175+Math.floor((r()-.5)*42),T=r()>.978?255:v;n[i]=T,n[i+1]=T,n[i+2]=Math.min(255,T+8),n[i+3]=255}o.putImageData(s,0,0);const l=new Ct(t);return l.wrapS=Io,l.wrapT=Io,l.repeat.set(7,7),l}function $0(e=96){const t=document.createElement("canvas");t.width=e,t.height=e;const o=t.getContext("2d"),s=e*.5,n=o.createRadialGradient(s,s,e*.04,s,s,s);n.addColorStop(0,"rgba(235, 240, 248, 0.72)"),n.addColorStop(.48,"rgba(210, 222, 238, 0.34)"),n.addColorStop(1,"rgba(190, 205, 225, 0)"),o.fillStyle=n,o.fillRect(0,0,e,e);const a=new Ct(t);return a.colorSpace=It,a}function j0(e,t,o){e.traverse(s=>{s.isMesh&&(s.userData.hotspotId=t,o.push(s))})}function J0(e,t,o){const s=new se;s.name="SnowIsland";const n=e?52:72,a=e?24:34,r=1+a*n,l=new Float32Array(r*3),i=new Float32Array(r*2),v=new Float32Array(r*3),T=new te("#eef4fc"),c=new te("#f7faff"),u=new te("#ceddf0"),C=new te("#d7e5f5"),p=new te;l[0]=0,l[1]=nt(0,0),l[2]=0,i[0]=.5,i[1]=.5,v[0]=T.r,v[1]=T.g,v[2]=T.b;let F=1;for(let O=1;O<=a;O++){const W=O/a,k=vo*(.12*W+.88*Math.pow(W,1.08));for(let h=0;h<n;h++){const D=h/n*Math.PI*2,ee=Math.cos(D)*k,H=Math.sin(D)*k,j=nt(ee,H);l[F*3]=ee,l[F*3+1]=j,l[F*3+2]=H,i[F*2]=.5+ee/(vo*2),i[F*2+1]=.5+H/(vo*2);const we=bt(-.08,.36,j),me=bt(6.2,vo,k);p.copy(u).lerp(c,.38+we*.62),p.lerp(C,me*.45),v[F*3]=p.r,v[F*3+1]=p.g,v[F*3+2]=p.b,F++}}const M=[];for(let O=0;O<n;O++){const W=(O+1)%n;M.push(0,1+W,1+O)}for(let O=1;O<a;O++){const W=1+(O-1)*n,k=1+O*n;for(let h=0;h<n;h++){const D=(h+1)%n,ee=W+h,H=W+D,j=k+h,we=k+D;M.push(ee,H,we),M.push(ee,we,j)}}const d=t(new wt);d.setAttribute("position",new Re(l,3)),d.setAttribute("uv",new Re(i,2)),d.setAttribute("color",new Re(v,3)),d.setIndex(M),d.computeVertexNormals();const f=t(e?new Q({vertexColors:!0,roughness:.8,metalness:.04,bumpMap:o,bumpScale:.025,roughnessMap:o}):new bo({vertexColors:!0,roughness:.78,metalness:.04,clearcoat:.09,clearcoatRoughness:.62,sheen:.25,sheenColor:new te("#a6d2ff"),bumpMap:o,bumpScale:.035,roughnessMap:o})),P=new G(d,f);P.receiveShadow=!0,s.add(P);const x=[{rScale:1,yOff:0,col:new te("#d8e6f5")},{rScale:1.018,yOff:-.14,col:new te("#c3d5ea")},{rScale:.992,yOff:-.34,col:new te("#97abc4")},{rScale:.945,yOff:-.58,col:new te("#3b495c")},{rScale:.855,yOff:-1.05,col:new te("#273242")},{rScale:.68,yOff:-1.52,col:new te("#1a2230")}],L=x.length*n+1,g=new Float32Array(L*3),b=new Float32Array(L*3);let I=0;for(let O=0;O<x.length;O++){const W=x[O];for(let k=0;k<n;k++){const h=k/n*Math.PI*2,D=Math.cos(h),ee=Math.sin(h),H=D*vo,j=ee*vo,we=nt(H,j),me=O===0?0:O<=2?Math.sin(h*9+.5)*.045+Math.cos(h*5)*.03:Math.sin(h*11+O*1.1)*.075,pe=vo*W.rScale+me,ye=O===0?0:O===2?Math.sin(h*7+1.2)*.055:Math.cos(h*6-O)*.03;g[I*3]=D*pe,g[I*3+1]=we+W.yOff+ye,g[I*3+2]=ee*pe,b[I*3]=W.col.r,b[I*3+1]=W.col.g,b[I*3+2]=W.col.b,I++}}const w=I;g[I*3]=0,g[I*3+1]=-1.78,g[I*3+2]=0,b[I*3]=.08,b[I*3+1]=.11,b[I*3+2]=.16;const B=[];for(let O=0;O<x.length-1;O++){const W=O*n,k=(O+1)*n;for(let h=0;h<n;h++){const D=(h+1)%n,ee=W+h,H=W+D,j=k+h,we=k+D;B.push(ee,H,we),B.push(ee,we,j)}}const A=(x.length-1)*n;for(let O=0;O<n;O++){const W=(O+1)%n;B.push(A+O,A+W,w)}const _=t(new wt);_.setAttribute("position",new Re(g,3)),_.setAttribute("color",new Re(b,3)),_.setIndex(B),_.computeVertexNormals();const S=t(new Q({vertexColors:!0,roughness:.9,metalness:.02,flatShading:!1})),z=new G(_,S);z.receiveShadow=!0,s.add(z);const q=e?90:170,ne=new Float32Array(q*3),oe=new Float32Array(q);let J=445566;const K=()=>(J=J*1664525+1013904223>>>0,J/4294967296);for(let O=0;O<q;O++){const W=K()*Math.PI*2,k=.7+Math.sqrt(K())*6.5,h=Math.cos(W)*k,D=Math.sin(W)*k;ne[O*3]=h,ne[O*3+1]=nt(h,D)+.025,ne[O*3+2]=D,oe[O]=K()*Math.PI*2}const ie=t(new wt);ie.setAttribute("position",new Re(ne,3)),ie.setAttribute("aPhase",new Re(oe,1));const R=t(new Wt({uniforms:{uTime:{value:0},uIgnition:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,e?1.25:2)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:Ze})),Z=new fo(ie,R);return s.add(Z),{islandGroup:s,glintMat:R}}function ea(e,t,o,s,n){const{id:a,pos:r,rotY:l,size:i,boxColor:v,boxRough:T,boxMetal:c,ribbonColor:u,ribbonMetal:C}=e,[p,F,M]=i,d=nt(r[0],r[2]),f=new se;f.name=`Gift_${a}`,f.position.set(r[0],d,r[2]),f.rotation.y=l;const P=o(new Ao(Math.max(p,M)*.92,24)),x=o(new ot({map:s,color:new te("#ffcf78"),transparent:!0,opacity:0,depthWrite:!1,blending:Ze})),L=new G(P,x);L.rotation.x=-Math.PI/2,L.position.y=.015,f.add(L);const g=new se;f.add(g);const b=o(new Q({color:new te(v),roughness:T,metalness:c,emissive:new te(v),emissiveIntensity:.02})),I=o(new Q({color:new te(u),roughness:.3,metalness:C,emissive:new te(u),emissiveIntensity:.04})),w=F*.78,B=o(new Pe(p,w,M)),A=new G(B,b);A.position.y=w*.5,A.castShadow=!0,A.receiveShadow=!0,g.add(A);const _=o(new Q({color:new te("#1d1418"),roughness:.92,metalness:.04})),S=new G(o(new eo(p*.88,M*.88)),_);S.rotation.x=-Math.PI/2,S.position.y=w+.002,g.add(S);const z=a==="gift-red"?"#ff7c6e":a==="gift-green"?"#66f2ba":"#ffdd82",q=o(new ot({map:s,color:new te(z),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,blending:Ze})),ne=new G(o(new eo(p*.92,M*.92)),q);ne.rotation.x=-Math.PI/2,ne.position.y=w+.006,g.add(ne);const oe=o(new kt({map:s,color:new te(z),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,blending:Ze})),J=new Dt(oe);J.position.set(0,w+.34,0),J.scale.set(p*2.1,p*2.1,1),g.add(J);const K=Math.min(p,M)*.17,ie=o(new Pe(K,w+.008,M+.014)),R=new G(ie,I);R.position.y=w*.5,g.add(R);const Z=o(new Pe(p+.014,w+.008,K)),O=new G(Z,I);O.position.y=w*.5,g.add(O);const W=new se;W.position.set(0,w,-M*.5),g.add(W);const k=new se;k.position.set(0,0,M*.5),W.add(k);const h=F*.26,D=p+.042,ee=M+.042,H=o(new Pe(D,h,ee)),j=new G(H,b);j.position.y=h*.42,j.castShadow=!0,j.receiveShadow=!0,k.add(j);const we=o(new Pe(K*1.04,h+.012,ee+.014)),me=new G(we,I);me.position.y=h*.42,k.add(me);const pe=o(new Pe(D+.014,h+.012,K*1.04)),ye=new G(pe,I);ye.position.y=h*.42,k.add(ye);const Ce=h*.92+.015,ce=new se;ce.position.y=Ce,k.add(ce);const re=o(new xe(K*.52,10,8)),Le=new G(re,I);Le.scale.set(1.1,.85,1.1),Le.position.y=.025,ce.add(Le);const Ke=o(new Ue(K*.92,K*.27,8,18)),Fe=[{yRot:0,tilt:.46,scaleX:1.25,scaleY:.72,scaleZ:.62,rOff:K*.82},{yRot:Math.PI,tilt:.46,scaleX:1.25,scaleY:.72,scaleZ:.62,rOff:K*.82},{yRot:Math.PI*.5,tilt:.54,scaleX:1.05,scaleY:.64,scaleZ:.56,rOff:K*.7},{yRot:-Math.PI*.5,tilt:.54,scaleX:1.05,scaleY:.64,scaleZ:.56,rOff:K*.7}];for(const Ae of Fe){const Be=new se;Be.rotation.y=Ae.yRot;const $e=new G(Ke,I);$e.scale.set(Ae.scaleX,Ae.scaleY,Ae.scaleZ),$e.position.set(Ae.rOff,.048,0),$e.rotation.z=Ae.tilt,$e.castShadow=!t,Be.add($e),ce.add(Be)}const Ee=o(new Pe(K*.72,.012,Math.min(p,M)*.34));for(const Ae of[-1,1]){const Be=new G(Ee,I);Be.position.set(Ae*K*.55,.012,Ae*K*.85),Be.rotation.y=Ae*.52,Be.rotation.x=.08*Ae,ce.add(Be)}return g.traverse(Ae=>{Ae.isMesh&&Ae!==ne&&Ae!==S&&(Ae.userData.hotspotId=a,n.push(Ae))}),{id:a,root:f,body:g,lidGroup:W,boxMat:b,auraMat:x,innerGlowMat:q,openHaloMat:oe,openHaloSprite:J,basePos:new de(r[0],d,r[2]),baseH:w,height:F,hoverFactor:0,openProgress:0,targetOpen:0,lidPulseTimer:-1,lidPulseDuration:0,lidPulsePeak:0,effectTimer:-1,effectDelay:0}}function ta(e,t,o,s,n){const l=nt(-3.2,-2.1),i=new se;i.name="CozyCabin",i.position.set(-3.2,l,-2.1),i.rotation.y=.72;const v=t(new Q({color:"#4d2f1f",roughness:.86,metalness:.04})),T=t(new Q({color:"#784a2d",roughness:.82,metalness:.04})),c=t(new Q({color:"#8f5b38",roughness:.78,metalness:.05})),u=t(new Q({color:"#3b2419",roughness:.88,metalness:.05})),C=t(new Q({color:"#6b727d",roughness:.92,metalness:.04})),p=t(new Q({color:"#eef5fc",roughness:.72,metalness:.05})),F=t(new Q({color:"#ccebff",roughness:.16,metalness:.12,transparent:!0,opacity:.82})),M=t(new Q({color:"#242930",roughness:.52,metalness:.65})),d=t(new Q({color:"#dfb152",roughness:.34,metalness:.72})),f=t(new Q({color:"#ffce78",emissive:new te("#ff9d3b"),emissiveIntensity:.35,roughness:.25,metalness:.05})),P=t(new Q({color:"#ffe09e",emissive:new te("#ffb14a"),emissiveIntensity:.35,roughness:.2})),x=1.85,L=1.18,g=1.55,b=t(new Pe(x+.18,.36,g+.2)),I=new G(b,C);I.position.y=.02,I.receiveShadow=!0,I.castShadow=!e,i.add(I);const w=t(new Pe(x-.06,L,g-.06)),B=new G(w,v);B.position.y=.2+L*.5,B.castShadow=!0,B.receiveShadow=!0,i.add(B);const A=.088,_=7,S=t(new _e(A,A,x+.26,8));S.rotateZ(Math.PI/2);const z=t(new _e(A,A,g+.26,8));z.rotateX(Math.PI/2);for(let Me=0;Me<_;Me++){const m=.26+Me*(L/_),X=Me%2===0?T:c,ue=new G(S,X);ue.position.set(0,m,g*.5),ue.castShadow=!e,ue.receiveShadow=!0,i.add(ue);const le=new G(S,X);le.position.set(0,m,-g*.5),le.castShadow=!e,le.receiveShadow=!0,i.add(le);const be=m+A*.42;if(be<.22+L){const Ve=new G(z,X);Ve.position.set(-x*.5,be,0),Ve.castShadow=!e,i.add(Ve);const ke=new G(z,X);ke.position.set(x*.5,be,0),ke.castShadow=!e,i.add(ke)}}const q=new un;q.moveTo(-x*.52,0),q.lineTo(x*.52,0),q.lineTo(0,.86),q.closePath();const ne=t(new wn(q,{depth:g,bevelEnabled:!1}));ne.translate(0,0,-g*.5);const oe=new G(ne,T);oe.position.y=.2+L-.02,oe.castShadow=!0,oe.receiveShadow=!0,i.add(oe);const J=new se;J.position.y=.2+L,i.add(J);const K=Math.atan2(.86,x*.52),ie=Math.hypot(.86,x*.52)+.34,R=g+.58,Z=t(new Pe(ie,.09,R)),O=t(new Pe(ie+.08,.17,R+.1)),W=t(new _e(.095,.085,R+.1,10));W.rotateX(Math.PI/2);for(const Me of[-1,1]){const m=new se;m.position.set(0,.88,0),m.rotation.z=Me*-K;const X=new G(Z,u);X.position.set(Me*(ie*.48),-.02,0),X.castShadow=!e,X.receiveShadow=!0,m.add(X);const ue=new G(O,p);ue.position.set(Me*(ie*.48),.105,0),ue.castShadow=!0,ue.receiveShadow=!0,m.add(ue);const le=new G(W,p);le.position.set(Me*(ie*.96),.075,0),le.scale.set(1.15,.95,1),m.add(le);const be=e?5:7,Ve=t(new ho(.024,.15,5));for(let ke=0;ke<be;ke++){const it=((ke+.5)/be-.5)*(R-.25),De=.72+ke*37%10*.065,qe=new G(Ve,F),rt=Me*(Math.cos(K)*ie*.95),Ft=.88-Math.sin(K)*ie*.95-.05;qe.position.set(rt,Ft-.06*De,it),qe.rotation.x=Math.PI,qe.scale.set(1,De,1),J.add(qe)}J.add(m)}const k=t(new _e(.135,.135,R+.12,12));k.rotateX(Math.PI/2);const h=new G(k,p);h.position.set(0,.97,0),h.scale.set(1.25,.85,1),h.castShadow=!e,J.add(h);const D=g*.5+.28,ee=t(new Pe(1.12,.16,.58)),H=new G(ee,v);H.position.set(-.22,.14,D),H.castShadow=!0,H.receiveShadow=!0,i.add(H);const j=t(new Pe(.76,.1,.24)),we=new G(j,c);we.position.set(-.22,.05,D+.34),we.receiveShadow=!0,i.add(we);const me=t(new _e(.042,.048,.96,7));for(const Me of[-.68,.24]){const m=new G(me,v);m.position.set(Me,.68,D+.2),m.castShadow=!e,i.add(m)}const pe=t(new Pe(1.06,.07,.09)),ye=new G(pe,v);ye.position.set(-.22,1.14,D+.2),i.add(ye);const Ce=t(new Pe(1.18,.09,.64)),ce=new G(Ce,u);ce.position.set(-.22,1.21,D+.02),ce.rotation.x=.22,ce.castShadow=!0,i.add(ce);const re=t(new Pe(1.22,.11,.66)),Le=new G(re,p);Le.position.set(-.22,1.29,D+.02),Le.rotation.x=.22,i.add(Le);const Ke=t(new Pe(.56,.88,.08)),Fe=new G(Ke,u);Fe.position.set(-.26,.64,g*.5+.05),i.add(Fe);const Ee=t(new Pe(.46,.8,.07)),Ae=new G(Ee,c);Ae.position.set(-.26,.63,g*.5+.07),i.add(Ae);const Be=t(new xe(.028,8,8)),$e=new G(Be,d);$e.position.set(-.1,.58,g*.5+.12),i.add($e);const ft=t(new Q({color:"#1f5e3b",roughness:.82})),mt=t(new Q({color:"#b81d2c",roughness:.55})),lt=t(new Ue(.1,.032,7,14)),Se=new G(lt,ft);Se.position.set(-.26,.78,g*.5+.115),i.add(Se);const Rt=t(new xe(.032,7,7)),Zt=new G(Rt,mt);Zt.position.set(-.26,.68,g*.5+.125),Zt.scale.set(1.4,.85,.7),i.add(Zt);const Je=new se;Je.position.set(.08,1.02,D+.19),i.add(Je);const po=t(new _e(.01,.01,.13,5)),Go=new G(po,M);Go.position.y=.06,Je.add(Go);const Xt=t(new ho(.075,.065,6)),zo=new G(Xt,M);zo.position.y=-.01,Je.add(zo);const uo=t(new _e(.052,.044,.11,6)),no=new G(uo,P);no.position.y=-.09,Je.add(no);const Ro=t(new _e(.058,.042,.028,6)),Ot=new G(Ro,M);Ot.position.y=-.155,Je.add(Ot);const wo=t(new kt({map:o,color:new te("#ffbe66"),transparent:!0,opacity:.2,depthWrite:!1,blending:Ze})),Lt=new Dt(wo);Lt.position.set(0,-.09,0),Lt.scale.set(.62,.62,1),Je.add(Lt);function mo(Me,m,X,ue=0){const le=new se;le.position.set(X[0],X[1],X[2]),le.rotation.y=ue;const be=new G(t(new Pe(Me+.09,m+.09,.07)),u);le.add(be);const Ve=new G(t(new eo(Me,m)),f);Ve.position.z=.038,le.add(Ve);const ke=new G(t(new Pe(.032,m+.02,.03)),u);ke.position.z=.045,le.add(ke);const je=new G(t(new Pe(Me+.02,.032,.03)),u);je.position.z=.045,le.add(je);const it=new G(t(new Pe(Me+.14,.055,.12)),v);it.position.set(0,-m*.5-.04,.03),le.add(it);const De=new G(t(new Pe(Me+.13,.048,.11)),p);De.position.set(0,-m*.5-.005,.04),le.add(De),i.add(le)}mo(.42,.42,[.46,.78,g*.5+.06],0),mo(.56,.46,[x*.5+.06,.78,.02],Math.PI/2),mo(.42,.38,[-x*.5-.06,.78,-.05],-Math.PI/2);const Lo=new G(t(new Ue(.145,.028,7,16)),u);Lo.position.set(0,.2+L+.34,g*.5+.035),i.add(Lo);const _t=new G(t(new Ao(.138,16)),f);_t.position.set(0,.2+L+.34,g*.5+.03),i.add(_t);const go=t(new ot({map:o,color:new te("#ffaa4c"),transparent:!0,opacity:.1,depthWrite:!1,blending:Ze})),so=new G(t(new eo(2.1,1.8)),go);so.rotation.x=-Math.PI/2,so.position.set(.15,.035,g*.5+1.05),i.add(so);const y=new G(t(new eo(1.75,1.55)),go);y.rotation.x=-Math.PI/2,y.position.set(x*.5+.85,.035,.05),i.add(y);const V=-.44,N=-.22,$=t(new Pe(.36,1.15,.36)),Y=new G($,C);Y.position.set(V,1.75,N),Y.castShadow=!0,i.add(Y);const fe=t(new Pe(.44,.1,.44)),ze=new G(fe,C);ze.position.set(V,2.34,N),i.add(ze);const Te=t(new Pe(.45,.065,.45)),Ne=new G(Te,p);Ne.position.set(V,2.41,N),i.add(Ne);const We=t(new Pe(.24,.04,.24)),ct=t(new ot({color:"#181416"})),xt=new G(We,ct);xt.position.set(V,2.445,N),i.add(xt),i.traverse(Me=>{Me.isMesh&&Me!==so&&Me!==y&&(Me.userData.hotspotId="cabin",n.push(Me))});const at=new de(V,2.48,N),et=[],st=e?8:11;for(let Me=0;Me<st+5;Me++){const m=Me>=st,X=t(new kt({map:s,color:new te("#dfe8f5"),transparent:!0,opacity:0,depthWrite:!1})),ue=new Dt(X);i.add(ue),et.push({sprite:ue,mat:X,isExtra:m,age:m?99:Me/st*4.4,life:4.4+Me%3*.45,driftX:.14+Me%4*.05,driftZ:-.06+(Me+1)%3*.06,wobblePhase:Me*1.37})}return{cabinRoot:i,windowMat:f,lanternGlassMat:P,porchHalo:Lt,porchHaloMat:wo,spillMat:go,smokeOrigin:at,smokePuffs:et,effectTimer:-1,hoverFactor:0,porchWorldPos:new de(-3.2+.55,l+.9,-2.1+.65)}}function oa(e,t,o){const s=new se;s.name="LampPathFences";const n=t(new Q({color:"#212730",roughness:.45,metalness:.72})),a=t(new Q({color:"#eef5fc",roughness:.75,metalness:.04})),r=t(new Q({color:"#88a4bd",emissive:new te("#ffb347"),emissiveIntensity:.05,roughness:.22,metalness:.08})),l=t(new ot({color:"#fff2cc"})),i=2.9,v=-.5,T=nt(i,v),c=new se;c.position.set(i,T,v),c.rotation.y=-.45,s.add(c);const u=new G(t(new _e(.16,.22,.28,8)),n);u.position.y=.06,u.castShadow=!e,c.add(u);const C=new G(t(new _e(.11,.15,.24,8)),n);C.position.y=.28,c.add(C);const p=new G(t(new _e(.045,.072,1.85,8)),n);p.position.y=1.28,p.castShadow=!0,c.add(p);const F=new G(t(new Ue(.075,.022,6,12)),n);F.rotation.x=Math.PI/2,F.position.y=1.98,c.add(F);const M=new G(t(new Pe(.28,.036,.036)),n);M.position.set(-.08,2.02,0),c.add(M);const d=2.22,f=new G(t(new _e(.14,.08,.08,6)),n);f.position.y=d-.14,c.add(f);const P=new G(t(new _e(.165,.115,.34,6)),r);P.position.y=d+.04,c.add(P);const x=new G(t(new xe(.045,8,8)),l);x.position.y=d+.03,c.add(x);const L=t(new _e(.011,.011,.36,5));for(let Z=0;Z<6;Z++){const O=Z/6*Math.PI*2,W=new G(L,n);W.position.set(Math.cos(O)*.145,d+.04,Math.sin(O)*.145),W.rotation.z=-Math.cos(O)*.14,W.rotation.x=Math.sin(O)*.14,c.add(W)}const g=new G(t(new ho(.22,.17,6)),n);g.position.y=d+.29,g.castShadow=!0,c.add(g);const b=new G(t(new ho(.21,.14,7)),a);b.position.y=d+.34,b.scale.set(1.06,.85,1.06),c.add(b);const I=new G(t(new xe(.035,7,7)),n);I.position.y=d+.42,c.add(I);const w=t(new kt({map:o,color:new te("#ffbe60"),transparent:!0,opacity:.04,depthWrite:!1,blending:Ze})),B=new Dt(w);B.position.set(0,d+.04,0),B.scale.set(1.55,1.55,1),c.add(B);const A=t(new ot({map:o,color:new te("#ffb555"),transparent:!0,opacity:.02,depthWrite:!1,blending:Ze})),_=new G(t(new Ao(1.75,24)),A);_.rotation.x=-Math.PI/2,_.position.y=.03,c.add(_);const S=[[2.32,2.38,.26,.18],[2.52,1.72,.24,-.12],[2.48,1.04,.27,.25],[2.32,.36,.25,-.22],[2.16,-.34,.27,.14],[1.92,-1.02,.24,.42],[1.46,-1.62,.27,-.3],[.82,-2.02,.25,.18],[.1,-2.18,.26,-.16],[-.62,-2.08,.25,.35],[-1.3,-1.78,.27,-.12],[-1.88,-1.32,.25,.22]],z=t(new Q({color:"#6b7584",roughness:.9,metalness:.04})),q=t(new Q({color:"#7a736c",roughness:.88,metalness:.04})),ne=t(new _e(1,1.08,.09,7)),oe=new de(0,1,0);S.forEach(([Z,O,W,k],h)=>{const D=nt(Z,O),ee=new G(ne,h%2===0?z:q);ee.position.set(Z,D+.015,O),ee.scale.set(W*1.15,1,W*.88);const H=X0(Z,O),j=new r0().setFromUnitVectors(oe,H);ee.quaternion.copy(j),ee.rotateY(k),ee.receiveShadow=!0,s.add(ee)});const J=t(new Q({color:"#654632",roughness:.88,metalness:.02})),K=t(new _e(.052,.062,.62,6)),ie=t(new xe(.068,8,6));function R(Z){const O=new se;for(let W=0;W<Z.length;W++){const[k,h]=Z[W],D=nt(k,h),ee=new G(K,J);ee.position.set(k,D+.24,h),ee.rotation.z=(W%2*2-1)*.04,ee.castShadow=!e,O.add(ee);const H=new G(ie,a);if(H.position.set(k,D+.56,h),H.scale.set(1.15,.65,1.15),O.add(H),W<Z.length-1){const[j,we]=Z[W+1],me=nt(j,we),pe=new de(k,D,h),ye=new de(j,me,we),Ce=pe.distanceTo(ye),ce=pe.clone().add(ye).multiplyScalar(.5),re=Math.atan2(j-k,we-h),Le=-Math.atan2(me-D,Math.hypot(j-k,we-h));for(const Ke of[.22,.42]){const Fe=new G(t(new Pe(.055,.065,Ce)),J);if(Fe.position.set(ce.x,ce.y+Ke,ce.z),Fe.rotation.order="YXZ",Fe.rotation.y=re,Fe.rotation.x=Le,Fe.castShadow=!e,O.add(Fe),Ke>.35){const Ee=new G(t(new Pe(.072,.042,Ce*.94)),a);Ee.position.set(ce.x,ce.y+Ke+.045,ce.z),Ee.rotation.order="YXZ",Ee.rotation.y=re,Ee.rotation.x=Le,O.add(Ee)}}}}s.add(O)}return R([[-1.45,-4.35],[-.58,-4.55],[.32,-4.52],[1.18,-4.3]]),R([[2.65,-3.72],[3.42,-3.22],[4.04,-2.54]]),{envGroup:s,lanternGlassMat:r,filamentMat:l,lampHalo:B,lampHaloMat:w,lampPoolMat:A}}function na(e,t,o,s){const r=nt(-1.6,1.55),l=new se;l.name="WishMailbox",l.position.set(-1.6,r,1.55),l.rotation.y=.28;const i=t(new Ao(.68,24)),v=t(new ot({map:o,color:new te("#ffd07a"),transparent:!0,opacity:0,depthWrite:!1,blending:Ze})),T=new G(i,v);T.rotation.x=-Math.PI/2,T.position.y=.018,l.add(T);const c=new se;l.add(c);const u=t(new Q({color:"#613d26",roughness:.84,metalness:.04})),C=t(new Q({color:"#a81e2c",roughness:.38,metalness:.22,emissive:new te("#6b1018"),emissiveIntensity:.04})),p=t(new Q({color:"#e2b755",roughness:.3,metalness:.72})),F=t(new Q({color:"#eef5fc",roughness:.72,metalness:.04})),M=t(new Q({color:"#1d5b3b",roughness:.8})),d=t(new Q({color:"#fff1c2",emissive:new te("#ffb84d"),emissiveIntensity:.2,roughness:.2})),f=new G(t(new xe(.24,12,8)),F);f.scale.set(1.15,.38,1.15),f.position.y=.02,f.receiveShadow=!0,c.add(f);const P=new G(t(new _e(.056,.068,.76,8)),u);P.position.y=.36,P.castShadow=!0,c.add(P);const x=new G(t(new Pe(.24,.05,.42)),u);x.position.y=.72,c.add(x);const L=new G(t(new Pe(.05,.24,.05)),u);L.position.set(0,.62,.11),L.rotation.x=.72,c.add(L);const g=new G(t(new Ue(.092,.036,7,14)),M);g.rotation.x=Math.PI/2,g.position.y=.63,c.add(g);const b=t(new xe(.021,7,7));for(let Ce=0;Ce<6;Ce++){const ce=Ce/6*Math.PI*2,re=new G(b,d);re.position.set(Math.cos(ce)*.112,.635+Ce%2*.015,Math.sin(ce)*.112),c.add(re)}const I=.28,w=.19,B=.46,A=I*.5,_=new G(t(new Pe(I,w,B)),C);_.position.y=.84,_.castShadow=!0,_.receiveShadow=!0,c.add(_);const S=new un;S.absarc(0,0,A,0,Math.PI,!1),S.lineTo(A,0);const z=t(new wn(S,{depth:B,bevelEnabled:!1,curveSegments:16}));z.translate(0,0,-B*.5);const q=new G(z,C);q.position.y=.935,q.castShadow=!0,q.receiveShadow=!0,c.add(q);const ne=new un;ne.moveTo(-A-.008,-w*.5-.004),ne.lineTo(A+.008,-w*.5-.004),ne.lineTo(A+.008,w*.5),ne.absarc(0,w*.5,A+.008,0,Math.PI,!1),ne.closePath();const oe=t(new wn(ne,{depth:.022,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:2,curveSegments:14})),J=new G(oe,C);J.position.set(0,.84,B*.5-.004),J.castShadow=!e,c.add(J);const K=new G(t(new Pe(I+.026,.026,B+.024)),p);K.position.y=.755,c.add(K);const ie=new G(t(new Pe(.082,.024,.032)),p);ie.position.set(0,.98,B*.5+.022),c.add(ie);const R=new G(t(new Pe(.14,.018,.016)),p);R.position.set(0,.89,B*.5+.022),c.add(R);const Z=A-.004,O=A+.036,W=.34,k=Math.PI-.34,h=new un;h.absarc(0,0,O,W,k,!1),h.absarc(0,0,Z,k,W,!0),h.closePath();const D=t(new wn(h,{depth:B+.018,bevelEnabled:!0,bevelThickness:.014,bevelSize:.011,bevelSegments:3,curveSegments:14}));D.translate(0,0,-.47800000000000004*.5);const ee=new G(D,F);ee.position.y=.936,ee.castShadow=!e,ee.receiveShadow=!0,c.add(ee);const H=new se;H.position.set(I*.5+.016,.88,.05),c.add(H);const j=new G(t(new _e(.018,.018,.032,8)),p);j.rotation.z=Math.PI/2,H.add(j);const we=new G(t(new Pe(.016,.028,.17)),p);we.position.set(.012,0,-.08),H.add(we);const me=t(new Q({color:"#d92638",roughness:.36,metalness:.16,emissive:new te("#7a121c"),emissiveIntensity:.12})),pe=new G(t(new Pe(.02,.076,.082)),me);pe.position.set(.014,.032,-.155),H.add(pe);const ye=new G(t(new Pe(.56,1.16,.64)),t(new ot({visible:!1})));return ye.position.y=.58,c.add(ye),j0(c,"mailbox",s),{root:l,bodyGroup:c,flagPivot:H,auraMat:v,bulbMat:d,redPaintMat:C,launchPos:new de(-1.6,r+1.04,1.55),hoverFactor:0,flagTimer:-1}}function sa(e,t){const o=new se;o.name="PerimeterPines";const s=t(new Q({color:"#4c3222",roughness:.9,metalness:.02})),n=[t(new Q({color:"#174938",roughness:.84,metalness:.03})),t(new Q({color:"#1e5740",roughness:.82,metalness:.03})),t(new Q({color:"#133d33",roughness:.86,metalness:.03}))],a=t(new Q({color:"#ebf3fc",roughness:.74,metalness:.04})),r=t(new _e(.07,.11,.5,7)),l=t(new ho(1,1,9)),i=t(new ho(.86,.56,9));[{x:-5.35,z:1.55,s:.88,lean:.03},{x:-6.15,z:.35,s:1.12,lean:-.02},{x:-5.65,z:-1.15,s:1.24,lean:.02},{x:-5.65,z:-2.85,s:1.05,lean:-.03},{x:-4.45,z:-4.45,s:1.32,lean:.02},{x:-2.85,z:-5.25,s:1.18,lean:-.02},{x:-1.35,z:-5.85,s:1.42,lean:.01},{x:.18,z:-6.05,s:1.28,lean:-.02},{x:1.65,z:-5.65,s:1.36,lean:.03},{x:2.95,z:-5.05,s:1.04,lean:-.02},{x:4.35,z:-4.15,s:1.26,lean:.02},{x:5.35,z:-2.75,s:1.16,lean:-.03},{x:5.85,z:-1.15,s:1.3,lean:.02},{x:5.55,z:.45,s:.98,lean:-.02},{x:4.85,z:1.72,s:.84,lean:.03}].forEach((p,F)=>{const M=nt(p.x,p.z),d=new se;d.position.set(p.x,M-.08,p.z),d.rotation.y=F*1.17,d.rotation.z=p.lean;const f=p.s,P=n[F%n.length],x=new G(r,s);x.scale.set(f,f,f),x.position.y=.24*f,x.castShadow=!e,d.add(x);const L=[{y:.78,r:.78,h:.92},{y:1.3,r:.62,h:.82},{y:1.76,r:.45,h:.7},{y:2.15,r:.28,h:.52}];for(let g=0;g<L.length;g++){const b=L[g],I=new G(l,P);I.scale.set(b.r*f,b.h*f,b.r*f),I.position.y=b.y*f,I.rotation.y=g*.55,I.castShadow=!e,I.receiveShadow=!0,d.add(I);const w=new G(i,a);w.scale.set(b.r*.9*f,b.h*.78*f,b.r*.9*f),w.position.y=(b.y+b.h*.19)*f,w.rotation.y=g*.55+.2,w.receiveShadow=!0,d.add(w)}o.add(d)});const T=t(new Q({color:"#5c6675",roughness:.92,metalness:.03})),c=t(new l0(.24,0)),u=t(new xe(.22,8,6,0,Math.PI*2,0,Math.PI*.55)),C=[[-2,-3.55,1.15],[-4.35,-.85,.95],[3.85,-1.65,1.1],[1.85,-3.65,.85],[-3.75,1.35,.8]];for(const[p,F,M]of C){const d=nt(p,F),f=new se;f.position.set(p,d+.04,F),f.rotation.y=p*1.4,f.scale.set(M*1.15,M*.72,M);const P=new G(c,T);P.castShadow=!e,P.receiveShadow=!0,f.add(P);const x=new G(u,a);x.position.y=.06,f.add(x),o.add(f)}return o}function aa(e,t,o){const s=new Float32Array(e*3),n=new Float32Array(e),a=new Float32Array(e),r=new Float32Array(e*3),l=Array.from({length:e},()=>({active:!1,x:0,y:-50,z:0,vx:0,vy:0,vz:0,age:0,life:1,size:4,r:1,g:.88,b:.55})),i=o(new wt);i.setAttribute("position",new Re(s,3)),i.setAttribute("aAlpha",new Re(n,1)),i.setAttribute("aSize",new Re(a,1)),i.setAttribute("aColor",new Re(r,3));const v=o(new Wt({uniforms:{uPixelRatio:{value:Math.min(window.devicePixelRatio||1,t?1.25:2)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:Ze})),T=new fo(i,v);T.frustumCulled=!1;let c=0;function u(p,F,M,d,f,P,x,L,g="#ffd878"){const b=l[c];c=(c+1)%e;const I=new te(g);b.active=!0,b.x=p,b.y=F,b.z=M,b.vx=d,b.vy=f,b.vz=P,b.age=0,b.life=x,b.size=L,b.r=I.r,b.g=I.g,b.b=I.b}function C(p){let F=!1;for(let M=0;M<e;M++){const d=l[M];if(!d.active){n[M]!==0&&(n[M]=0,F=!0);continue}if(d.age+=p,d.age>=d.life){d.active=!1,n[M]=0,s[M*3+1]=-50,F=!0;continue}const f=d.age/d.life;d.vy-=p*.45,d.vx*=1-p*.85,d.vz*=1-p*.85,d.x+=d.vx*p,d.y+=d.vy*p,d.z+=d.vz*p,s[M*3]=d.x,s[M*3+1]=d.y,s[M*3+2]=d.z,n[M]=Math.sin(f*Math.PI)*(1-f*.35),a[M]=d.size*(.65+.55*(1-f)),r[M*3]=d.r,r[M*3+1]=d.g,r[M*3+2]=d.b,F=!0}F&&(i.attributes.position.needsUpdate=!0,i.attributes.aAlpha.needsUpdate=!0,i.attributes.aSize.needsUpdate=!0,i.attributes.aColor.needsUpdate=!0)}return{points:T,spawn:u,update:C}}function ia({compact:e=!1}={}){const t=new se;t.name="CozyCourtyard";const o=[],s=y=>(o.push(y),y),n=[],a=s(Q0("rgba(255, 244, 210, 1)","rgba(255, 190, 96, 0.48)","rgba(255, 160, 60, 0)")),r=s(K0(e?128:256)),l=s($0(96)),{islandGroup:i,glintMat:v}=J0(e,s,r);t.add(i);const T=[{id:"gift-gold",pos:[1.22,0,1.68],rotY:.34,size:[.52,.42,.52],boxColor:"#d7b164",boxRough:.38,boxMetal:.32,ribbonColor:"#fff6e6",ribbonMetal:.14},{id:"gift-red",pos:[1.84,0,1.42],rotY:-.26,size:[.46,.52,.44],boxColor:"#9c1b2c",boxRough:.62,boxMetal:.08,ribbonColor:"#e7ba4e",ribbonMetal:.48},{id:"gift-green",pos:[1.54,0,2.08],rotY:.68,size:[.42,.34,.38],boxColor:"#1c6b4d",boxRough:.52,boxMetal:.12,ribbonColor:"#ecd08f",ribbonMetal:.36}],c=new Map;for(const y of T){const V=ea(y,e,s,a,n);t.add(V.root),c.set(y.id,V)}const u=ta(e,s,a,l,n);t.add(u.cabinRoot);const C=oa(e,s,a);t.add(C.envGroup);const p=na(e,s,a,n);t.add(p.root);const F=sa(e,s);t.add(F);const M=aa(e?140:220,e,s);t.add(M.points);let d=!0;function f(){d=!0}function P(){const y=d;return d=!1,y}const x=c.get("gift-gold"),L=new se;L.name="BlindBoxPreviewAnchor",L.position.set(0,x.baseH+.5,0),x.root.add(L);const g=new ko("#fff4e2",0,3.3,1.55);g.position.set(.28,x.baseH+1.12,.92),x.root.add(g);const b=s(new kt({map:a,color:new te("#ffe088"),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,blending:Ze})),I=new Dt(b);I.position.set(0,.25,0),I.scale.set(1.15,1.15,1),L.add(I);const w=new se;w.position.set(0,.28,0),w.visible=!1;const B=s(new ot({color:new te("#ffe68a"),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,blending:Ze})),A=new G(s(new Ue(.42,.011,8,40)),B);A.rotation.x=Math.PI*.42,w.add(A);const _=new G(s(new Ue(.35,.008,8,36)),B);_.rotation.x=-Math.PI*.36,_.rotation.y=.5,w.add(_);const S=s(new Xo(.026,0));for(let y=0;y<6;y++){const V=y/6*Math.PI*2,N=new G(S,B);N.position.set(Math.cos(V)*.44,Math.sin(V)*.14,Math.sin(V)*.44),w.add(N)}L.add(w);const z={id:null,isSecret:!1,model:null,age:0},q={snowman:{pos:[-2.62,2.05],yaw:.42},cocoa:{camOffset:[-.52,.96,1.78]},reindeer:{camOffset:[.12,.96,1.88]},candycane:{pos:[3.05,.92]},snowglobe:{pos:[-1.78,-.58],camOffset:[-.28,.96,1.82]}},ne=new Map(Gt.map(y=>[y.id,y])),oe=new se;oe.name="PlacedCollectibles",t.add(oe);const J=s(new Ao(.42,24)),K=s(new _e(.29,.29,.68,12)),ie=s(new ot({transparent:!0,opacity:0,depthWrite:!1})),R=new Map,Z=new Map;function O(y){const V=q[y.id],[N,$]=V?.pos||y.slotPos,Y=typeof V?.yaw=="number"?V.yaw:y.slotYaw||0;return{x:N,y:nt(N,$),z:$,yaw:Y}}function W(y){if(!y||y.length===0)return;const V=new Set(y);for(let N=n.length-1;N>=0;N--)V.has(n[N])&&n.splice(N,1)}function k(y,V){let N=(V-y)%(Math.PI*2);return N>Math.PI&&(N-=Math.PI*2),N<-Math.PI&&(N+=Math.PI*2),N}function h(y,V,N,$,Y,fe=[.45,.95],ze=[.75,1.4]){for(let Te=0;Te<$;Te++){const Ne=Te/$*Math.PI*2+Math.random()*.35,We=fe[0]+Math.random()*(fe[1]-fe[0]),ct=ze[0]+Math.random()*(ze[1]-ze[0]);M.spawn(y+Math.cos(Ne)*.14,V+.08,N+Math.sin(Ne)*.14,Math.cos(Ne)*We,ct,Math.sin(Ne)*We,.95+Math.random()*.45,3.4+Math.random()*2.4,Y[Te%Y.length])}}function D(){(x.targetOpen!==0||z.model)&&f(),x.targetOpen=0,z.model&&(L.remove(z.model.group),z.model.dispose(),z.model=null),z.id=null,z.isSecret=!1,z.age=0,b.opacity=0,w.visible=!1,B.opacity=0}function ee(y){const V=ne.get(y);if(!V)return;z.model&&(L.remove(z.model.group),z.model.dispose(),z.model=null);const N=Bn(y,{compact:e});N.group.scale.setScalar(.05),L.add(N.group),z.id=y,z.isSecret=!!V.isSecret,z.model=N,z.age=0,w.visible=z.isSecret,B.opacity=0,x.targetOpen=1,x.effectDelay=0,x.effectTimer=-1,f(),h(x.basePos.x,x.basePos.y+x.baseH+.05,x.basePos.z,z.isSecret?e?26:38:e?18:26,z.isSecret?["#fff4b8","#ffd24d","#ffffff","#ffba42"]:["#ffe89e","#ffc860","#fff8de"],z.isSecret?[.55,1.35]:[.4,.95],z.isSecret?[1.25,2.45]:[1.1,2.05]),z.isSecret&&h(x.basePos.x,x.basePos.y+x.baseH+.65,x.basePos.z,e?14:22,["#fff8d6","#ffda66","#ffe999"],[.35,.85],[.4,1.2])}function H(){const y=c.get("gift-red");y&&(y.effectDelay=0,y.effectTimer=0,y.lidPulseTimer=0,y.lidPulseDuration=1.15,y.lidPulsePeak=.82,f(),h(y.basePos.x,y.basePos.y+y.height+.04,y.basePos.z,e?18:26,["#ff5470","#ffd872","#fff2cc"],[.42,.92],[1.15,2.1]))}function j(){const y=c.get("gift-green");if(!y)return;y.effectDelay=0,y.effectTimer=0,y.lidPulseTimer=0,y.lidPulseDuration=1.95,y.lidPulsePeak=1.42,f();const V=e?22:34,N=["#4cf2b6","#ffe07a","#e8fff6"];for(let $=0;$<V;$++){const Y=Math.random()*Math.PI*2,fe=.16+Math.random()*.42;M.spawn(y.basePos.x+(Math.random()-.5)*.14,y.basePos.y+y.baseH+.06,y.basePos.z+(Math.random()-.5)*.14,Math.cos(Y)*fe,2.35+Math.random()*1.45,Math.sin(Y)*fe,1.05+Math.random()*.5,3.6+Math.random()*2.4,N[$%N.length])}}function we(y,V,{animatePop:N=!1,animateSettle:$=!1}={}){const Y=ne.get(y);if(!Y||R.has(y))return!1;const{x:fe,y:ze,z:Te,yaw:Ne}=O(Y),We=new se;We.name=`CollectibleSlot_${y}`,We.position.set(fe,ze,Te),We.rotation.y=Ne;const ct=new ot({map:a,color:new te("#ffd685"),transparent:!0,opacity:N||$?.48:.28,depthWrite:!1,blending:Ze}),xt=new G(J,ct);xt.rotation.x=-Math.PI/2,xt.position.y=.016,We.add(xt),V.group.position.set(0,0,0),V.group.rotation.set(0,0,0),V.group.scale.setScalar(N?.01:1),We.add(V.group);const at=`placed:${y}`,et=new G(K,ie);et.position.y=.34,et.userData.hotspotId=at,We.add(et);const st=[et];return n.push(et),V.group.traverse(Me=>{Me.isMesh&&(Me.userData.hotspotId=at,n.push(Me),st.push(Me))}),oe.add(We),R.set(y,{id:y,slotRoot:We,model:V,auraMat:ct,pickableMeshes:st,pos:new de(fe,ze,Te),hoverFactor:0,popAge:N?0:10,settleAge:$?0:10,celebrateDelay:-1,celebrateTimer:-1}),(N||$)&&h(fe,ze+.04,Te,e?14:20,["#ffe38c","#fff6d4","#ffbe5c"]),f(),!0}function me(y,V){if(!ne.get(y)||R.has(y)||Z.has(y))return!1;const $=Bn(y,{compact:e});return we(y,$,{animatePop:V})}function pe(y){return me(y,!0)}function ye(y,{onLanded:V}={}){const N=ne.get(y);if(!N)return V?.(),!1;if(R.has(y)||Z.has(y))return D(),V?.(),!1;let $;const Y=new de;let fe=1.05,ze=x.root.rotation.y;z.model&&z.id===y?($=z.model,x.root.updateWorldMatrix(!0,!0),$.group.getWorldPosition(Y),fe=Math.max(.5,$.group.scale.x||1.05),ze=x.root.rotation.y+$.group.rotation.y,L.remove($.group),z.model=null,z.id=null,z.isSecret=!1,z.age=0,b.opacity=0,w.visible=!1,B.opacity=0,x.targetOpen=0):(D(),$=Bn(y,{compact:e}),Y.set(x.basePos.x,x.basePos.y+x.baseH+.5,x.basePos.z));const{x:Te,y:Ne,z:We,yaw:ct}=O(N),xt=new de(Te,Ne,We);let at=(Y.x+Te)*.5,et=(Y.z+We)*.5;const st=Math.hypot(at,et);if(st<1.95){const m=st>.05?at/st:.35,X=st>.05?et/st:.94;at=m*1.95,et=X*1.95}const Me=new de(at,Math.max(Y.y,Ne)+1.55,et);return $.group.position.copy(Y),$.group.rotation.set(0,ze,0),$.group.scale.setScalar(fe),oe.add($.group),Z.set(y,{id:y,model:$,p0:Y.clone(),p1:Me,p2:xt,startScale:fe,startYaw:ze,yawDelta:k(ze,ct),age:0,duration:1.05,trailAccum:0,onLanded:typeof V=="function"?V:null}),h(Y.x,Y.y,Y.z,e?10:14,["#ffe89e","#fff7dc"],[.3,.7],[.45,.95]),f(),!0}function Ce(y){if(Z.has(y)){const N=Z.get(y);Z.delete(y);const $=N.model.group.position.clone();return oe.remove(N.model.group),N.model.dispose(),h($.x,$.y+.18,$.z,e?12:18,["#ffe9a6","#ffffff"]),f(),!0}const V=R.get(y);return V?(R.delete(y),W(V.pickableMeshes),oe.remove(V.slotRoot),V.model.dispose(),V.auraMat.dispose(),h(V.pos.x,V.pos.y+.18,V.pos.z,e?12:18,["#ffe9a6","#ffffff"],[.35,.8],[.55,1.2]),f(),!0):!1}function ce(){for(const y of Z.values())oe.remove(y.model.group),y.model.dispose();Z.clear()}function re(){const y=Z.size>0||R.size>0;ce();for(const V of R.values())W(V.pickableMeshes),oe.remove(V.slotRoot),V.model.dispose(),V.auraMat.dispose();R.clear(),y&&f()}function Le(y=[]){if(re(),!!Array.isArray(y)){for(const V of y)me(V,!1);f()}}function Ke(){return Gt.map(y=>y.id).filter(y=>R.has(y))}function Fe(){return Z.size}function Ee(){let y=0;for(const V of Gt){const N=R.get(V.id);N&&(N.celebrateDelay=y*.11,N.celebrateTimer=0,y++)}}const Ae=s((()=>{const V=document.createElement("canvas");V.width=96,V.height=96;const N=V.getContext("2d"),$=96*.5,Y=N.createRadialGradient($,$,0,$,$,$);Y.addColorStop(0,"rgba(255, 255, 255, 1)"),Y.addColorStop(.16,"rgba(255, 249, 224, 0.94)"),Y.addColorStop(.38,"rgba(255, 220, 128, 0.4)"),Y.addColorStop(1,"rgba(255, 190, 90, 0)"),N.fillStyle=Y,N.fillRect(0,0,96,96),N.save(),N.translate($,$);const fe=N.createLinearGradient(-$*.85,0,$*.85,0);fe.addColorStop(0,"rgba(255, 248, 220, 0)"),fe.addColorStop(.5,"rgba(255, 250, 232, 0.62)"),fe.addColorStop(1,"rgba(255, 248, 220, 0)"),N.fillStyle=fe,N.fillRect(-$*.85,-1.4,$*1.7,2.8),N.rotate(Math.PI/2),N.fillRect(-$*.85,-1.4,$*1.7,2.8),N.restore();const ze=new Ct(V);return ze.colorSpace=It,ze})()),Be=new se;Be.visible=!1;const $e=new G(s(new Xo(.062,0)),s(new ot({color:"#fffbf0",toneMapped:!1})));Be.add($e);const ft=s(new kt({map:Ae,color:new te("#ffe594"),transparent:!0,opacity:.98,depthWrite:!1,toneMapped:!1,blending:Ze})),mt=new Dt(ft);mt.scale.set(.82,.82,1),Be.add(mt),t.add(Be);const lt=p.launchPos.clone(),Se={active:!1,age:0,duration:1.85,trailAccum:0,p0:lt,startR:Math.hypot(lt.x,lt.z),startTheta:Math.atan2(lt.z,lt.x),p2:new de(0,4.22,0),onArrived:null};function Rt({onArrived:y}={}){p.flagTimer=0,Se.active=!0,Se.age=0,Se.trailAccum=0,Se.onArrived=typeof y=="function"?y:null,Be.visible=!0,Be.position.copy(Se.p0);const V=e?10:14;for(let N=0;N<V;N++){const $=N/V*Math.PI*2;M.spawn(Se.p0.x,Se.p0.y,Se.p0.z,Math.cos($)*.52,.65+Math.random()*.55,Math.sin($)*.52,.75+Math.random()*.35,3.2,N%2===0?"#fff7d6":"#ffe28a")}}const Zt=[[-1.72,3.65,.72],[1.78,3.78,.58],[-2.15,4.18,-.55],[2.12,4.28,-.62],[-1.58,3.22,-1.18],[1.62,3.32,-1.12],[-.88,4.48,-1.68],[.95,4.42,-1.65]],Je=new se;Je.name="SkyWishStars",t.add(Je);const po=s(new Xo(.056,0)),Go=s(new ot({color:"#fff8de",toneMapped:!1})),Xt=Zt.map(([y,V,N],$)=>{const Y=new se;Y.position.set(y,V,N),Y.visible=!1;const fe=new G(po,Go);fe.scale.set(.85,1.35,.85),Y.add(fe);const ze=s(new kt({map:Ae,color:new te($%2===0?"#ffe79c":"#fff4cf"),transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1,blending:Ze})),Te=new Dt(ze);return Te.scale.set(.62,.62,1),Y.add(Te),Je.add(Y),{holder:Y,core:fe,glow:Te,glowMat:ze,baseY:V,phase:$*1.13+.4,scaleAnim:0,targetVisible:!1}});function zo(y){const V=Math.min(Zt.length,Math.max(0,Math.floor(y||0)));for(let N=0;N<Xt.length;N++){const $=Xt[N],Y=N<V;Y&&!$.targetVisible&&($.scaleAnim=.05,$.holder.visible=!0),$.targetVisible=Y,Y||($.holder.visible=!1,$.scaleAnim=0)}}const uo={tree:{id:"tree",badge:"庭院中央 · 许愿松",title:"星光圣诞树",body:"覆着初雪的松枝轻轻托起漫天暖灯，树梢那颗金星正静静守候着今夜的第一个心愿。",actionLabel:"洒下星光",focusTarget:[0,2.05,0],cameraPos:[.55,2.75,7.6]},gifts:{id:"gifts",badge:"雪地右隅 · 圣诞礼盒",title:"三色礼盒惊喜",body:"金色盲盒藏着冬日小摆件，红色锦匣封存新年好运签，绿色礼盒随时点亮整片雪夜烟花。",actionLabel:"轻晃礼盒",focusTarget:[1.48,.44,1.66],cameraPos:[2.95,1.92,4.45]},"gift-gold":{id:"gift-gold",badge:"金色盲盒礼盒",title:"冬日盲盒小手办",body:"轻轻揭开香槟金礼盒，拆出意想不到的冬日小手办，亲手把它们摆进雪地庭院收藏。",actionLabel:"拆开金色礼盒",focusTarget:[1.22,.72,1.68],cameraPos:[2.52,1.68,3.85]},"gift-red":{id:"gift-red",badge:"红色好运签盒",title:"新年好运灵签",body:"深红丝绒礼盒里藏着十五支冬夜好签——暖心、诗意或趣意，摇出一份新年小确幸。",actionLabel:"抽取新年好运签",focusTarget:[1.84,.36,1.42],cameraPos:[3.15,1.48,3.15]},"gift-green":{id:"gift-green",badge:"绿色烟花礼盒",title:"雪夜庆典烟花",body:"松柏绿礼盒装满金色星火，轻点即可向圣诞夜空发射六轮绚丽烟花，照亮整座覆雪庭院。",actionLabel:"点燃雪夜烟花",focusTarget:[1.54,.28,2.08],cameraPos:[2.82,1.34,3.82]},cabin:{id:"cabin",badge:"暖炉来信 · 圣诞寄语",title:"雪夜木屋的问候",body:"推开挂着冬青花环的松木门，壁炉正噼啪作响，桌上静静躺着一封写给你的雪夜火漆信。",actionLabel:"拨亮暖炉火光",focusTarget:[-3.1,1.18,-2],cameraPos:[-.45,2.35,2.15]},mailbox:{id:"mailbox",badge:"星光许愿邮筒",title:"寄给冬夜的心愿",body:"把想对今年或来年说的一句话写进信笺，小旗扬起时，它会化作星辰飞向树顶。",actionLabel:"寄出心愿",focusTarget:[-1.6,.78,1.55],cameraPos:[.1,1.48,3.6]}};for(const y of Gt){const{x:V,y:N,z:$,yaw:Y}=O(y),fe=q[y.id];let ze,Te,Ne;if(fe?.camOffset)ze=V+fe.camOffset[0],Te=N+fe.camOffset[1],Ne=$+fe.camOffset[2];else{const ct=Y+.18;ze=V+Math.sin(ct)*1.85,Te=N+.95,Ne=$+Math.cos(ct)*1.85}const We=`placed:${y.id}`;uo[We]={id:We,collectibleId:y.id,isSecret:!!y.isSecret,badge:y.isSecret?"隐藏款小摆件 ✨":"雪地小摆件",title:y.name,body:y.blurb,actionLabel:"收起这个摆件",focusTarget:[Number(V.toFixed(3)),Number((N+.28).toFixed(3)),Number($.toFixed(3))],cameraPos:[Number(ze.toFixed(3)),Number(Te.toFixed(3)),Number(Ne.toFixed(3))]}}function no(y){const V=e?16:24,N=y.basePos.y+y.height+.06,$=["#ffe499","#ffc662","#fff7d9"];for(let Y=0;Y<V;Y++){const fe=Y/V*Math.PI*2+Math.random()*.4,ze=.45+Math.random()*.95,Te=Math.cos(fe)*ze,Ne=Math.sin(fe)*ze,We=1.15+Math.random()*1.25;M.spawn(y.basePos.x+(Math.random()-.5)*.16,N,y.basePos.z+(Math.random()-.5)*.16,Te,We,Ne,.95+Math.random()*.55,3.4+Math.random()*2.8,$[Y%$.length])}}function Ro(y){if(y==="gifts"){let V=0;for(const N of c.values())N.effectDelay=V,N.effectTimer=0,V+=.12;return}if(y==="gift-red"){H();return}if(y==="gift-green"){j();return}if(c.has(y)){const V=c.get(y);V.effectDelay=0,V.effectTimer=0,no(V);return}if(y==="cabin"){u.effectTimer=0;let V=0;for(const $ of u.smokePuffs)$.isExtra&&($.age=-V*.24,V++);const N=e?10:16;for(let $=0;$<N;$++)M.spawn(u.porchWorldPos.x+(Math.random()-.5)*.65,u.porchWorldPos.y+(Math.random()-.3)*.45,u.porchWorldPos.z+(Math.random()-.5)*.65,(Math.random()-.5)*.4,.65+Math.random()*.65,(Math.random()-.5)*.4,1.1+Math.random()*.5,3.2+Math.random()*2.2,$%2===0?"#ffbb5c":"#ffe49e");return}y==="mailbox"&&Rt()}let Ot=0;const wo=new te("#6f8ca6"),Lt=new te("#ffcf78"),mo=new te("#8ca6be"),Lo=new te("#fff5d4"),_t=new de;function go(y,V=0,{activeHotspot:N=null,hoveredHotspot:$=null}={}){const Y=Ot===0?.016:Math.min(.05,Math.max(0,y-Ot));Ot=y;const fe=ae.clamp(V,0,1);v.uniforms.uTime.value=y,v.uniforms.uIgnition.value=fe;for(const m of c.values()){const ue=$===m.id||N===m.id||N==="gifts"?1:0;m.hoverFactor+=(ue-m.hoverFactor)*Math.min(1,Y*8);let le=0,be=0,Ve=0,ke=0;if(m.effectTimer>=0)if(m.effectDelay>0)m.effectDelay-=Y,m.effectDelay<=0&&no(m);else{m.effectTimer+=Y;const yo=1.05;if(m.effectTimer>=yo)m.effectTimer=-1;else{const gt=m.effectTimer/yo,qo=Math.sin(gt*Math.PI)*(1-gt*.28),sn=gt>.55?Math.sin((gt-.55)/.45*Math.PI)*.25:0;le=qo*.24+sn*.12,be=Math.sin(gt*Math.PI*5)*(1-gt)*.16,Ve=Math.cos(gt*Math.PI*4)*(1-gt)*.08,ke=Math.sin(Math.min(1,gt*1.4)*Math.PI)*.065}}const je=m.openProgress;m.openProgress+=(m.targetOpen-m.openProgress)*Math.min(1,Y*6.5),Math.abs(m.openProgress-m.targetOpen)<.002&&(m.openProgress=m.targetOpen),(Math.abs(m.openProgress-je)>5e-4||m.lidPulseTimer>=0||m.effectTimer>=0)&&f();let it=0;if(m.lidPulseTimer>=0)if(m.lidPulseTimer+=Y,m.lidPulseTimer>=m.lidPulseDuration)m.lidPulseTimer=-1;else{const yo=m.lidPulseTimer/m.lidPulseDuration,gt=bt(0,.22,yo),qo=1-bt(.62,1,yo);it=m.lidPulsePeak*gt*qo}const De=Math.max(m.openProgress*1.72,it),qe=Math.min(1,De/1.1),rt=m.targetOpen>.5?0:m.hoverFactor*(.042+Math.sin(y*3.1)*.009);m.body.position.y=rt+le,m.body.rotation.z=be,m.body.rotation.x=Ve,m.lidGroup.position.y=m.baseH+ke*(1-qe*.8),m.lidGroup.rotation.x=-De,m.lidGroup.rotation.z=-be*.45,m.innerGlowMat.opacity=qe*(.82+.14*Math.sin(y*5.2)),m.openHaloMat.opacity=qe*(.48+.1*Math.sin(y*4.4));const Ft=.88+qe*.36;m.openHaloSprite.scale.set(Ft,Ft,1),m.auraMat.opacity=m.hoverFactor*(.34+fe*.24)+(le>.01?.35:0)+qe*.32,m.boxMat.emissiveIntensity=.02+fe*.06+m.hoverFactor*.14+qe*.1}const ze=z.model?z.isSecret?3.1:2.7:0;if(g.intensity+=(ze-g.intensity)*Math.min(1,Y*7),z.model){z.age+=Y;const m=Math.min(1,z.age/.58),X=1.70158,ue=X+1,le=m>=1?1:1+ue*Math.pow(m-1,3)+X*Math.pow(m-1,2),be=Math.sin(y*2.6)*.036;z.model.group.scale.setScalar(Math.max(.02,le*1.05)),z.model.group.position.y=ae.lerp(-.42,0,Math.min(1,m*1.25))+be,z.model.group.rotation.y=z.age*.85,z.model.update(y);const Ve=z.isSecret?.82:.58;b.opacity=Math.min(1,m)*(Ve+.14*Math.sin(y*4.2));const ke=z.isSecret?1.48+.12*Math.sin(y*3.8):1.15;I.scale.set(ke,ke,1),z.isSecret&&(w.visible=!0,w.rotation.y=y*1.15,w.position.y=.28+be,B.opacity=Math.min(1,m)*(.68+.22*Math.sin(y*5)))}if(Z.size>0){f();const m=[];for(const X of Z.values()){X.age+=Y;const ue=Math.min(1,X.age/X.duration),le=ue<.5?2*ue*ue:1-Math.pow(-2*ue+2,2)/2,be=1-le,Ve=be*be*X.p0.x+2*be*le*X.p1.x+le*le*X.p2.x,ke=be*be*X.p0.y+2*be*le*X.p1.y+le*le*X.p2.y,je=be*be*X.p0.z+2*be*le*X.p1.z+le*le*X.p2.z;X.model.group.position.set(Ve,ke,je),X.model.group.rotation.y=X.startYaw+X.yawDelta*le,X.model.group.rotation.x=Math.sin(ue*Math.PI)*.16,X.model.group.scale.setScalar(ae.lerp(X.startScale,1,le)),X.model.update(y),X.trailAccum+=Y;const it=e?.048:.03;for(;X.trailAccum>=it;)X.trailAccum-=it,M.spawn(Ve+(Math.random()-.5)*.1,ke+.18+(Math.random()-.5)*.08,je+(Math.random()-.5)*.1,(Math.random()-.5)*.22,.16+Math.random()*.28,(Math.random()-.5)*.22,.62+Math.random()*.3,3+Math.random()*1.8,Math.random()>.35?"#ffe794":"#fff8dc");ue>=1&&m.push(X.id)}for(const X of m){const ue=Z.get(X);ue&&(Z.delete(X),oe.remove(ue.model.group),we(X,ue.model,{animateSettle:!0}),ue.onLanded?.())}}for(const m of R.values()){m.model.update(y);let X=1,ue=1,le=1,be=0;if(m.popAge<.62){f(),m.popAge+=Y;const De=Math.min(1,m.popAge/.62),qe=1.9,rt=qe+1;X=ue=le=De>=1?1:1+rt*Math.pow(De-1,3)+qe*Math.pow(De-1,2),be=Math.sin(De*Math.PI)*.16}else if(m.settleAge<.52){f(),m.settleAge+=Y;const De=Math.min(1,m.settleAge/.52),qe=Math.sin(De*Math.PI*2.5)*Math.exp(-De*4.5);ue=1-qe*.2,X=le=1+qe*.12,be=Math.max(0,Math.sin(De*Math.PI*2)*Math.exp(-De*3.8)*.08)}if(m.celebrateTimer>=0)if(m.celebrateDelay>0)m.celebrateDelay-=Y,m.celebrateDelay<=0&&h(m.pos.x,m.pos.y+.08,m.pos.z,e?12:18,["#ffe68f","#fff8de","#ffb84c"],[.35,.8],[.95,1.75]);else{m.celebrateTimer+=Y;const De=.85;if(m.celebrateTimer>=De)m.celebrateTimer=-1;else{const qe=m.celebrateTimer/De;be+=Math.sin(qe*Math.PI)*.2;const rt=1+Math.sin(qe*Math.PI)*.14;X*=rt,ue*=rt,le*=rt}}const Ve=`placed:${m.id}`,ke=N===Ve||$===Ve;m.hoverFactor+=((ke?1:0)-m.hoverFactor)*Math.min(1,Y*8),m.model.group.scale.set(Math.max(.01,X),Math.max(.01,ue),Math.max(.01,le)),m.model.group.position.y=be;const je=ae.lerp(.18,.34,fe),it=m.hoverFactor*(.34+.06*Math.sin(y*3.8));m.auraMat.opacity=Math.min(.78,je+it+(m.celebrateTimer>=0?.32:0))}let Te=0;if(u.effectTimer>=0){u.effectTimer+=Y;const m=1.65;if(u.effectTimer>=m)u.effectTimer=-1;else{const X=u.effectTimer/m;Te=Math.sin(X*Math.PI)*(.75+.25*Math.sin(X*Math.PI*6))}}const Ne=$==="cabin"||N==="cabin";u.hoverFactor+=((Ne?1:0)-u.hoverFactor)*Math.min(1,Y*7);const We=.92+.05*Math.sin(y*6.3)+.03*Math.sin(y*11.7+1.4),ct=ae.lerp(.32,2.05,fe);u.windowMat.emissiveIntensity=(ct+u.hoverFactor*.32+Te*1.15)*We;const xt=ae.lerp(.28,2.15,fe);u.lanternGlassMat.emissiveIntensity=(xt+Te*1.45)*We,u.porchHaloMat.opacity=ae.lerp(.14,.72,fe)+Te*.32+u.hoverFactor*.1;const at=.55+fe*.42+Te*.38;u.porchHalo.scale.set(at,at,1),u.spillMat.opacity=(ae.lerp(.08,.48,fe)+Te*.24+u.hoverFactor*.08)*We;const et=u.smokeOrigin;for(const m of u.smokePuffs){if(m.age+=Y,m.age<0){m.mat.opacity=0;continue}if(m.age>=m.life){if(m.isExtra){m.mat.opacity=0;continue}m.age%=m.life}const X=m.age/m.life,ue=et.y+X*1.95,le=Math.sin(y*.9+m.wobblePhase+X*2.4)*.14*X;m.sprite.position.set(et.x+m.driftX*X*2.4+le,ue,et.z+m.driftZ*X*2.2);const be=.2+X*.72;m.sprite.scale.set(be,be,1);const Ve=bt(0,.16,X),ke=1-bt(.45,1,X),je=ae.lerp(.32,.44,fe)+(m.isExtra?.14:0);m.mat.opacity=Ve*ke*je}C.lanternGlassMat.color.copy(wo).lerp(Lt,fe),C.lanternGlassMat.emissiveIntensity=ae.lerp(.06,2.3,fe)*(.97+.03*Math.sin(y*4.5)),C.filamentMat.color.copy(mo).lerp(Lo,fe),C.lampHaloMat.opacity=ae.lerp(.03,.78,fe);const st=.9+fe*.95;C.lampHalo.scale.set(st,st,1),C.lampPoolMat.opacity=ae.lerp(.02,.46,fe);const Me=$==="mailbox"||N==="mailbox";if(p.hoverFactor+=((Me?1:0)-p.hoverFactor)*Math.min(1,Y*8),p.auraMat.opacity=p.hoverFactor*(.36+fe*.26),p.bulbMat.emissiveIntensity=(ae.lerp(.16,1.85,fe)+p.hoverFactor*.45)*(.88+.12*Math.sin(y*4.2)),p.redPaintMat.emissiveIntensity=.03+p.hoverFactor*.12,p.flagTimer>=0)if(p.flagTimer+=Y,p.flagTimer>=2.6)p.flagTimer=-1,p.flagPivot.rotation.x=0;else{const X=p.flagTimer;let ue=0;if(X<.35){const le=X/.35;ue=(1-Math.pow(1-le,3))*1.28+Math.sin(le*Math.PI*2)*.12*(1-le)}else if(X<2.1)ue=1.24+Math.sin((X-.35)*6)*.05;else{const le=(X-2.1)/.5;ue=1.24*(1-bt(0,1,le))}p.flagPivot.rotation.x=ue}if(Se.active){Se.age+=Y;const m=Math.min(1,Se.age/Se.duration),X=m<.5?2*m*m:1-Math.pow(-2*m+2,2)/2,ue=Se.startR*(1-X)+Math.sin(X*Math.PI)*.85,le=Se.startTheta+X*Math.PI*2.55,be=ae.lerp(Se.p0.y,Se.p2.y,Math.pow(X,.85))+Math.sin(X*Math.PI)*.32;_t.set(Math.cos(le)*ue,be,Math.sin(le)*ue),Be.position.copy(_t),$e.rotation.y+=Y*5.6,$e.rotation.x+=Y*3.8;const Ve=.78+Math.sin(m*Math.PI)*.5;Be.scale.setScalar(Ve),Se.trailAccum+=Y;const ke=e?.042:.026;for(;Se.trailAccum>=ke;)Se.trailAccum-=ke,M.spawn(_t.x+(Math.random()-.5)*.06,_t.y+(Math.random()-.5)*.06,_t.z+(Math.random()-.5)*.06,(Math.random()-.5)*.18,.08+Math.random()*.2,(Math.random()-.5)*.18,.72+Math.random()*.34,2.6+Math.random()*1.5,Math.random()>.4?"#fff6d8":"#ffe38c");if(m>=1){Se.active=!1,Be.visible=!1;const je=e?18:28;for(let De=0;De<je;De++){const qe=De/je*Math.PI*2+Math.random()*.25,rt=Math.random()*Math.PI,Ft=.65+Math.random()*1.05;M.spawn(Se.p2.x,Se.p2.y,Se.p2.z,Math.sin(rt)*Math.cos(qe)*Ft,Math.cos(rt)*Ft+.32,Math.sin(rt)*Math.sin(qe)*Ft,.9+Math.random()*.48,3.4+Math.random()*2,De%3===0?"#ffffff":De%2===0?"#fff5cc":"#ffcf66")}const it=Se.onArrived;Se.onArrived=null,it?.()}}for(const m of Xt){if(!m.targetVisible)continue;m.scaleAnim<1&&(m.scaleAnim=Math.min(1,m.scaleAnim+Y*2.6));const X=1-Math.pow(1-m.scaleAnim,3),ue=.86+.18*Math.sin(y*2.3+m.phase),le=Math.sin(y*1.35+m.phase)*.055;m.holder.position.y=m.baseY+le,m.holder.scale.setScalar(X),m.core.rotation.y=y*1.1+m.phase;const be=.56*ue+fe*.12;m.glow.scale.set(be,be,1),m.glowMat.opacity=(.72+.24*Math.sin(y*2.9+m.phase*1.3))*(.85+fe*.15)}M.update(Y)}function so(){D(),re();for(const y of o)y.dispose()}return{group:t,hotspots:uo,pickables:n,update:go,triggerEffect:Ro,showBlindBoxPreview:ee,clearBlindBoxPreview:D,flyBlindBoxToSlot:ye,playRedDrawEffect:H,playGreenLaunchEffect:j,placeCollectible:pe,removeCollectible:Ce,setPlacedCollectibles:Le,clearPlacedCollectibles:re,getPlacedCollectibles:Ke,getFlyingCount:Fe,triggerCollectionCelebration:Ee,launchWishStar:Rt,setWishCount:zo,consumeShadowDirty:P,dispose:so}}function ra(e){return new Wt({uniforms:{uTime:{value:0},uIgnition:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,e?1.25:2)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Ze})}function la(e,t){return new Wt({uniforms:{uTime:{value:0},uIgnition:{value:0},uReduced:{value:e?1:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,t?1.25:2)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:c0})}function ca(e){return new Wt({defines:e?{IS_COMPACT:1}:{},uniforms:{uTime:{value:0},uIgnition:{value:0}},vertexShader:`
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

          #ifdef IS_COMPACT
            float shimmer = smoothstep(
              0.24,
              0.80,
              noise(hz * 3.1 + vec2(uTime * 0.05, h * 4.4 - uTime * 0.07))
            );
          #else
            float streak = noise(hz * 2.8 + vec2(uTime * 0.05, h * 4.8 - uTime * 0.07));
            float streak2 = noise(hz * 4.6 + vec2(-uTime * 0.07 + 3.7, h * 3.1 + 2.1));
            float shimmer = smoothstep(0.24, 0.80, streak * 0.65 + streak2 * 0.35);
          #endif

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
    `,side:qs,depthWrite:!1,toneMapped:!1})}function fa({compact:e=!1,reduced:t=!1}={}){const o=new se;o.name="SkyAndSnow";const s=[],n=new xe(56,e?24:36,e?16:24),a=ca(e),r=new G(n,a);r.frustumCulled=!1,r.renderOrder=-10,o.add(r),s.push(n,a);let l=20251225;const i=()=>(l=l*1664525+1013904223>>>0,l/4294967296),v=e?200:480,T=new Float32Array(v*3),c=new Float32Array(v),u=new Float32Array(v),C=new Float32Array(v*3),p=[new te("#fff4db"),new te("#d8eeff"),new te("#ffe4ad"),new te("#eef6ff")];for(let S=0;S<v;S++){const z=i(),q=i(),ne=z*Math.PI*2,oe=-.04+Math.pow(q,.82)*1.02,J=Math.sqrt(Math.max(0,1-oe*oe)),K=44+i()*6;T[S*3]=Math.cos(ne)*J*K,T[S*3+1]=oe*K,T[S*3+2]=Math.sin(ne)*J*K;const ie=i()>.86;c[S]=ie?3.2+i()*2.4:1.3+i()*1.5,u[S]=i()*Math.PI*2;const R=p[Math.floor(i()*p.length)];C[S*3]=R.r,C[S*3+1]=R.g,C[S*3+2]=R.b}const F=new wt;F.setAttribute("position",new Re(T,3)),F.setAttribute("aSize",new Re(c,1)),F.setAttribute("aPhase",new Re(u,1)),F.setAttribute("aColor",new Re(C,3));const M=ra(e),d=new fo(F,M);d.frustumCulled=!1,d.renderOrder=-5,o.add(d),s.push(F,M);const f=e?300:780,P=new Float32Array(f*3),x=new Float32Array(f),L=new Float32Array(f),g=new Float32Array(f),b=new Float32Array(f);for(let S=0;S<f;S++){const z=i()*Math.PI*2,q=Math.pow(i(),.62)*14.5;P[S*3]=Math.cos(z)*q,P[S*3+1]=-1.2+i()*13.8,P[S*3+2]=Math.sin(z)*q;const ne=i();x[S]=ne>.82?2.4+i()*1.5:1+i()*1.4,L[S]=.42+i()*.68,g[S]=i()*Math.PI*2,b[S]=.22+i()*.58}const I=new wt;I.setAttribute("position",new Re(P,3)),I.setAttribute("aScale",new Re(x,1)),I.setAttribute("aSpeed",new Re(L,1)),I.setAttribute("aPhase",new Re(g,1)),I.setAttribute("aDrift",new Re(b,1));const w=la(t,e),B=new fo(I,w);B.frustumCulled=!1,o.add(B),s.push(I,w);function A(S,z=0){const q=t?10:S,ne=ae.clamp(z,0,1);a.uniforms.uTime.value=q,a.uniforms.uIgnition.value=ne,M.uniforms.uTime.value=q,M.uniforms.uIgnition.value=ne,w.uniforms.uTime.value=t?0:S,w.uniforms.uIgnition.value=ne}function _(){for(const S of s)S.dispose()}return{group:o,update:A,dispose:_}}function da(e=96){const t=document.createElement("canvas");t.width=e,t.height=e;const o=t.getContext("2d"),s=e*.5,n=o.createRadialGradient(s,s,0,s,s,s);n.addColorStop(0,"rgba(255, 255, 255, 1)"),n.addColorStop(.14,"rgba(255, 254, 248, 0.96)"),n.addColorStop(.34,"rgba(255, 242, 210, 0.44)"),n.addColorStop(.62,"rgba(255, 224, 165, 0.1)"),n.addColorStop(1,"rgba(255, 200, 120, 0)"),o.fillStyle=n,o.fillRect(0,0,e,e),o.save(),o.translate(s,s);const a=o.createLinearGradient(-s*.72,0,s*.72,0);a.addColorStop(0,"rgba(255, 255, 255, 0)"),a.addColorStop(.5,"rgba(255, 255, 255, 0.32)"),a.addColorStop(1,"rgba(255, 255, 255, 0)"),o.fillStyle=a,o.fillRect(-s*.72,-1.2,s*1.44,2.4),o.rotate(Math.PI/2),o.fillRect(-s*.72,-1.2,s*1.44,2.4),o.restore();const r=new Ct(t);return r.colorSpace=It,r}function ha(e=128){const t=document.createElement("canvas");t.width=e,t.height=e;const o=t.getContext("2d"),s=e*.5,n=o.createRadialGradient(s,s,0,s,s,s);n.addColorStop(0,"rgba(255, 255, 250, 0.92)"),n.addColorStop(.24,"rgba(255, 244, 210, 0.42)"),n.addColorStop(.58,"rgba(255, 214, 148, 0.08)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),o.fillStyle=n,o.fillRect(0,0,e,e);const a=new Ct(t);return a.colorSpace=It,a}const kn=[{delay:.05,apex:[-2.35,5.45,-1.55],style:"willow",primary:"#ffe596",secondary:"#fffaf0",radiusScale:1.06},{delay:.88,apex:[2.45,5.85,-1.25],style:"chrysanthemum",primary:"#ff4d6d",secondary:"#ffe596",radiusScale:1.1},{delay:1.72,apex:[-.85,6.25,-2],style:"double",primary:"#72d6ff",secondary:"#fffaf0",radiusScale:1.12},{delay:2.56,apex:[3.1,5.05,-.95],style:"chrysanthemum",primary:"#3df2b4",secondary:"#fffaf0",radiusScale:1.04},{delay:3.4,apex:[-3.05,5.15,-1.15],style:"willow",primary:"#ffe596",secondary:"#ff4d6d",radiusScale:1.08},{delay:4.24,apex:[.55,6.35,-1.5],style:"finale",primary:"#ffe596",secondary:"#ff4d6d",tertiary:"#3df2b4",quaternary:"#72d6ff",radiusScale:1.24}];function pa({compact:e=!1,reduced:t=!1}={}){const o=new se;o.name="NightFireworks";const s=[],n=R=>(s.push(R),R),a=n(da(96)),r=n(ha(128)),l=e?1150:1900,i=e?58:88,v=new Float32Array(l*3),T=new Float32Array(l*3),c=new Float32Array(l),u=new Float32Array(l),C=new Float32Array(l),p=Array.from({length:l},()=>({active:!1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,age:0,life:1,drag:1.65,gravity:1.45,baseSize:5.5,twinkleRate:12,twinklePhase:0,r:1,g:.9,b:.6})),F=n(new wt);F.setAttribute("position",new Re(v,3)),F.setAttribute("aColor",new Re(T,3)),F.setAttribute("aSize",new Re(c,1)),F.setAttribute("aAlpha",new Re(u,1)),F.setAttribute("aTwinkle",new Re(C,1));const M=n(new Wt({uniforms:{uSprite:{value:a},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Ze})),d=new fo(F,M);d.frustumCulled=!1,o.add(d);const f=Array.from({length:6},()=>{const R=n(new kt({map:r,color:new te("#ffe596"),transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,blending:Ze})),Z=new Dt(R);return Z.visible=!1,o.add(Z),{sprite:Z,mat:R,active:!1,age:0,life:.36,maxScale:2.8}});let P=0,x=0;const L=new te,g=new te,b=new te("#fffaf0");function I(R,Z,O,W,k,h,D,ee,H,j=1.65,we=1.45,me=12){const pe=p[P];P=(P+1)%l,pe.active=!0,pe.x=R,pe.y=Z,pe.z=O,pe.vx=W,pe.vy=k,pe.vz=h,pe.age=0,pe.life=D,pe.drag=j,pe.gravity=we,pe.baseSize=ee,pe.twinkleRate=me,pe.twinklePhase=Math.random()*Math.PI*2,pe.r=H.r,pe.g=H.g,pe.b=H.b}const w={intensity:0,color:new te("#ffe596")};function B(R,Z,O,W,k=2.8){const h=f[x];x=(x+1)%f.length,h.active=!0,h.age=0,h.life=.38,h.maxScale=k,h.sprite.visible=!0,h.sprite.position.set(R,Z,O),h.mat.color.copy(W),h.mat.opacity=.82,w.intensity=1,w.color.copy(W)}function A(R){const[Z,O,W]=R.apex,k=new te(R.primary),h=new te(R.secondary),D=R.tertiary?new te(R.tertiary):null,ee=R.quaternary?new te(R.quaternary):null,H=R.radiusScale||1,j=R.style==="finale"?Math.round(i*1.18):i;B(Z,O,W,k,2.75*H);const we=Math.PI*(3-Math.sqrt(5)),me=t?.5:1;for(let ye=0;ye<j;ye++){const ce=1-2*((ye+.5)/j),re=Math.sqrt(Math.max(0,1-ce*ce)),Le=we*ye+(Math.random()-.5)*.22,Ke=Math.cos(Le)*re,Fe=Math.sin(Le)*re;let Ee=(3.65+Math.random()*.95)*H*me,Ae=(1.58+Math.random()*.52)*(t?.85:1),Be=1.56,$e=1.48,ft=5.8+Math.random()*2.2,mt=k;if(R.style==="willow")Ee=(3.1+Math.random()*1.05)*H*me,Ae=(2.05+Math.random()*.6)*(t?.8:1),Be=1.24,$e=2.15,ft=5.4+Math.random()*2,mt=ye%3===0?h:k;else if(R.style==="double"){const Se=ye%3===0;Ee=(Se?2.25+Math.random()*.48:4.05+Math.random()*.78)*H*me,mt=Se?h:k,ft=Se?5.2+Math.random()*1.6:6+Math.random()*2.1,Be=Se?1.82:1.5}else if(R.style==="finale"){const Se=ye%4;mt=Se===0?k:Se===1?h:Se===2?D||k:ee||h;const Rt=ye%4===0?.64:1;Ee=(3.85+Math.random()*1.15)*Rt*H*me,Ae=(1.88+Math.random()*.62)*(t?.8:1),Be=1.42,$e=1.72,ft=6.2+Math.random()*2.2}else mt=ye%4===0?h:k;L.copy(mt).offsetHSL((Math.random()-.5)*.02,0,(Math.random()-.5)*.06);const lt=.42*me;I(Z,O,W,Ke*Ee,ce*Ee+lt,Fe*Ee,Ae,ft,L,Be,$e,13+Math.random()*9),t||(g.copy(L).lerp(h,.35),I(Z,O,W,Ke*Ee*.84,ce*Ee*.84+lt*.88,Fe*Ee*.84,Ae*.84,ft*.72,g,Be*1.16,$e*1.08,15),g.copy(L).lerp(b,.5),I(Z,O,W,Ke*Ee*.68,ce*Ee*.68+lt*.72,Fe*Ee*.68,Ae*.66,ft*.52,g,Be*1.34,$e*1.16,17))}const pe=e?10:16;for(let ye=0;ye<pe;ye++){const Ce=Math.random()*Math.PI*2,ce=(.7+Math.random()*1.15)*me;I(Z,O,W,Math.cos(Ce)*ce,(Math.random()-.3)*ce,Math.sin(Ce)*ce,.72+Math.random()*.35,6.2,b,2.5,.55,20)}}const _={playing:!1,elapsed:0,totalDuration:7.4,onComplete:null,rockets:[]},S=new te("#fff6d6"),z=new te("#ffd37a");function q({rounds:R=6,onComplete:Z}={}){const O=t?Math.min(2,Math.max(1,R)):Math.max(1,R);_.playing=!0,_.elapsed=0,_.onComplete=typeof Z=="function"?Z:null,_.rockets=[];let W=0;for(let k=0;k<O;k++){const h=kn[k%kn.length],D=Math.floor(k/kn.length)*4.9,ee=(Math.random()-.5)*.35,H=(Math.random()-.5)*.25,j=t?k*.65:h.delay+D,we=t?.15:.56+k%2*.06,me=[ae.clamp(h.apex[0]+ee,-3.5,3.5),ae.clamp(h.apex[1]+H,4.85,6.45),h.apex[2]],pe=[me[0]*.42,.85,me[2]-.25];_.rockets.push({...h,apex:me,start:pe,launchAt:j,flightDuration:we,burst:!1,tailAccum:0}),W=Math.max(W,j+we+(t?1.6:2.15))}_.totalDuration=Math.max(t?2.4:7.1,W)}function ne(){return _.playing}function oe(){return{intensity:w.intensity,color:w.color}}let J=0;function K(R,Z){const O=typeof Z=="number"?Z:J===0?.016:Math.max(0,R-J);J=R;const W=Math.min(.08,Math.max(0,O));w.intensity>.001&&(w.intensity*=Math.exp(-W*4),w.intensity<.002&&(w.intensity=0));for(const h of f){if(!h.active)continue;if(h.age+=W,h.age>=h.life){h.active=!1,h.sprite.visible=!1,h.mat.opacity=0;continue}const D=h.age/h.life,ee=h.maxScale*(.35+.65*Math.pow(D,.45));h.sprite.scale.set(ee,ee,1),h.mat.opacity=Math.pow(1-D,2)*.82}if(_.playing){_.elapsed+=W;for(const h of _.rockets){if(h.burst||_.elapsed<h.launchAt)continue;const D=_.elapsed-h.launchAt;if(D>=h.flightDuration){h.burst=!0,A(h);continue}if(!t){const ee=D/h.flightDuration,H=1-Math.pow(1-ee,2.2),j=ae.lerp(h.start[0],h.apex[0],H),we=ae.lerp(h.start[1],h.apex[1],H),me=ae.lerp(h.start[2],h.apex[2],H);h.tailAccum+=W;const pe=e?.028:.018;for(;h.tailAccum>=pe;)h.tailAccum-=pe,I(j,we,me,(Math.random()-.5)*.22,-.3-Math.random()*.35,(Math.random()-.5)*.22,.22+Math.random()*.12,5.4,S,2.2,1.1,16),I(j+(Math.random()-.5)*.05,we-.05,me+(Math.random()-.5)*.05,(Math.random()-.5)*.42,-.85-Math.random()*.65,(Math.random()-.5)*.42,.38+Math.random()*.2,3.4,z,1.95,1.6,14)}}if(_.elapsed>=_.totalDuration){_.playing=!1;const h=_.onComplete;_.onComplete=null,h?.()}}let k=!1;for(let h=0;h<l;h++){const D=p[h];if(!D.active){u[h]!==0&&(u[h]=0,k=!0);continue}if(D.age+=W,D.age>=D.life){D.active=!1,u[h]=0,v[h*3+1]=-99,k=!0;continue}const ee=D.age/D.life,H=Math.exp(-D.drag*W);D.vx*=H,D.vy=D.vy*H-D.gravity*W,D.vz*=H,D.x+=D.vx*W,D.y+=D.vy*W,D.z+=D.vz*W,v[h*3]=D.x,v[h*3+1]=D.y,v[h*3+2]=D.z;const j=Math.min(1,D.age/.05),we=Math.pow(Math.max(0,1-ee),1.45);u[h]=j*we;const me=ee>.38?.45+.55*Math.sin(R*D.twinkleRate+D.twinklePhase):1;C[h]=me,c[h]=D.baseSize*(.48+.58*(1-ee*.72)),T[h*3]=D.r,T[h*3+1]=D.g,T[h*3+2]=D.b,k=!0}k&&(F.attributes.position.needsUpdate=!0,F.attributes.aColor.needsUpdate=!0,F.attributes.aSize.needsUpdate=!0,F.attributes.aAlpha.needsUpdate=!0,F.attributes.aTwinkle.needsUpdate=!0)}function ie(){_.playing=!1,_.onComplete=null;for(const R of s)R.dispose()}return{group:o,launchShow:q,isPlaying:ne,getFlash:oe,update:K,dispose:ie}}const ns=.58,ss=1.24,as=.76,is=1.18,rs=.88,ln=4.2,ls=17.5,cs=1.65,fs=11.5,ds=6,ua=1.6,wa=3.8,ma=1.3,ga={id:"tree",badge:"星光圣诞树",title:"冬夜心愿树",body:"暖金色灯串沿着覆雪枝桠盘旋而上，树顶星辰轻轻闪烁，把一整个冬夜的温柔都留在了庭院中央。",actionLabel:"点亮星光涟漪",focusTarget:[0,2.05,0],cameraPos:[.55,2.75,7.6]};function cn(e,t,o){const s=ae.clamp((o-e)/(t-e),0,1);return s*s*(3-2*s)}function Ks(e){const t=Math.PI*2;return((e+Math.PI)%t+t)%t-Math.PI}function ya(e,t,o,s){const n=Ks(t-e);return e+n*(1-Math.exp(-o*s))}function va(e){let t=e;for(;t;){if(t.userData&&typeof t.userData.hotspotId=="string")return t.userData.hotspotId;t=t.parent}return null}function fn(e){return!!(e&&e!=="overview"&&e!=="tree")}function xa(e,t,o,s){const n=e.x-t.x,a=e.y-t.y,r=e.z-t.z,l=Math.max(.001,Math.hypot(n,a,r)),i=ae.clamp(Math.acos(ae.clamp(a/l,-1,1)),o,s);return{azimuth:Math.atan2(n,r),polar:i,radius:l}}function Ma(e){const t=new y0(e);t.compileEquirectangularShader?.();const o=new Hs,s=[],n=[],a=c=>(s.push(c),c),r=c=>(n.push(c),c),l=new G(a(new xe(20,16,12)),r(new ot({color:727088,side:qs})));o.add(l);const i=new G(a(new Ao(12,20)),r(new ot({color:2505302})));i.rotation.x=-Math.PI/2,i.position.y=-4.2,o.add(i);const v=(c,u,C,p)=>{const F=new G(a(new eo(c,u)),r(new ot({color:C,side:Vs})));F.position.set(p[0],p[1],p[2]),F.lookAt(0,0,0),o.add(F)};v(8,5,16765578,[-6,3.2,4.5]),v(6,4.5,16771253,[4.5,5.8,6.2]),v(9,6,9423103,[7.2,5.2,-5.5]),v(8,3,5232314,[-3.2,7.2,-6.5]);const T=t.fromScene(o,.04);t.dispose();for(const c of s)c.dispose();for(const c of n)c.dispose();return T}function ba(e,{reduced:t=!1,onSelectSpot:o,onUserInteract:s,onFireworkBurst:n}={}){const a=Math.min(window.innerWidth,window.innerHeight)<680||matchMedia("(pointer: coarse)").matches,r=new f0({canvas:e,antialias:!a,powerPreference:"high-performance"});r.outputColorSpace=It,r.toneMapping=d0,r.toneMappingExposure=.95,r.shadowMap.enabled=!0,r.shadowMap.type=a?h0:p0,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;const l=new Hs,i=new te(463652),v=new te(661032);l.background=i.clone(),l.fog=new u0(i.getHex(),.016);let T=null;try{T=Ma(r),l.environment=T.texture,l.environmentIntensity=.58}catch{T=null}const c=new w0(40,1,.1,140),u=new te(8959720),C=new te(10139096),p=new te(1583168),F=new te(3812386),M=new m0(u.clone(),p.clone(),.78);l.add(M);const d=a?512:1024,f=new Qn(12902395,1.22);f.position.set(7.5,11.5,6.5),f.castShadow=!0,f.shadow.mapSize.set(d,d),f.shadow.camera.near=2,f.shadow.camera.far=28,f.shadow.camera.left=-8.5,f.shadow.camera.right=8.5,f.shadow.camera.top=8.5,f.shadow.camera.bottom=-8.5,f.shadow.bias=-5e-4,f.shadow.normalBias=.03,l.add(f);const P=new Qn(6268635,.45);P.position.set(-6.5,5.2,-7.2),l.add(P);const x=new ko(16760419,.16,11.5,1.65);x.position.set(0,1.9,.3),l.add(x);const L=new ko(16751682,.34,8.8,1.65);L.position.set(-2.5,1.1,-1.4),l.add(L);const g=new ko(16758876,.08,8.8,1.65);g.position.set(2.9,2,-.5),l.add(g);const b=a?null:new ko(16764028,.05,6.8,1.75);b&&(b.position.set(1.3,.9,1.6),l.add(b));const I=new ko(16765565,0,26,1.45);I.position.set(0,5.2,.5),l.add(I);const w=fa({compact:a,reduced:t}),B=ia({compact:a}),A=O0({compact:a}),_=pa({compact:a,reduced:t});l.add(w.group),l.add(B.group),l.add(A.group),l.add(_.group);let S=Math.max(1,window.innerWidth),z=Math.max(1,window.innerHeight),q=S/z,ne=q<1;const oe=new de(0,1.5,0);let J=.15,K=1.14,ie=10.2,R=ls;const Z=oe.clone(),O=oe.clone();let W=J,k=J,h=K,D=K,ee=ie,H=ie,j=null,we=J,me=null,pe=!1,ye=!1,Ce=!1,ce=!1,re=0,Le=0,Ke=0,Fe=0,Ee=!1,Ae=-100,Be=!1,$e=0,ft=1.25,mt=!1,lt=16.7,Se=0,Rt=!0,Zt=0;function Je(){Rt=!0}function po(E){return fn(j)?ae.clamp(E,as,is):ae.clamp(E,ns,ss)}function Go(E){if(!fn(j))return E;const he=Ks(E-we);return we+ae.clamp(he,-rs,rs)}function Xt(E){const he=ae.clamp(E,-.45,.45);k=Go(k+he)}function zo(E,he){const ve=E/Math.max(1,he);if(ve<1){const He=ae.clamp(51-(ve-.45)*10,45,51),Tt=Math.tan(ae.degToRad(He*.5)),tt=4.25/Math.max(.18,Tt*ve),dt=ae.clamp(tt,12.2,17.2);return{fov:He,target:new de(0,1.76,0),azimuth:.14,polar:1.14,radius:dt}}const Ye=ve<1.32;return{fov:Ye?42:40,target:new de(0,1.96,0),azimuth:.15,polar:1.15,radius:Ye?12.8:12.1}}function uo(){const E=q<1;O.set(0,E?2.85:2.7,0),k=J,D=1.2,H=ae.clamp(ie*1.05,ln,R),t&&(Z.copy(O),W=k,h=D,ee=H)}function no(){const E=q<1;O.set(0,E?2.35:2.45,0),k=J,D=1.17,H=ae.clamp(ie*.98,ln,R),t&&(Z.copy(O),W=k,h=D,ee=H)}function Ro(E=!1){S=Math.max(1,e.clientWidth||window.innerWidth),z=Math.max(1,e.clientHeight||window.innerHeight),q=S/z;const he=q<1,ve=he!==ne,Oe=a?ft:2;r.setPixelRatio(Math.min(window.devicePixelRatio||1,Oe)),r.setSize(S,z,!1);const Ye=zo(S,z);c.fov=Ye.fov,c.aspect=q,c.updateProjectionMatrix(),oe.copy(Ye.target),J=Ye.azimuth,K=Ye.polar,ie=Ye.radius,R=Math.max(ls,ie*1.15),E?(O.copy(oe),Z.copy(oe),k=J,W=J,D=K,h=K,H=ie,ee=ie):j?ve&&wo(j):ye?ve&&uo():Ce?ve&&no():(O.copy(oe),ve?H=ie:H=ae.clamp(H,ln,R)),ne=he}function Ot(E){return!E||E==="overview"?null:B.hotspots&&B.hotspots[E]?B.hotspots[E]:A.keepsakeHotspots&&A.keepsakeHotspots[E]?A.keepsakeHotspots[E]:E==="tree"?ga:null}function wo(E){const he=Ot(E);if(!he)return!1;const ve=new de(...he.focusTarget||[0,1.4,0]),Oe=new de(...he.cameraPos||[.4,2.5,6.2]),Ye=q<1,He=E==="cabin",Tt=He?Ye?.92:.78:Ye?.34:.16,tt=ve.clone();tt.y=Math.max(He?-.2:.05,tt.y-Tt);const dt=Oe.clone().sub(ve);if(Ye){const Xn=ae.clamp(.84/Math.max(.42,q),1.08,1.48);dt.multiplyScalar(He?Xn*1.14:Xn),dt.y+=.22}else He&&dt.multiplyScalar(1.18);const Qt=tt.clone().add(dt),Ut=fn(E)?as:ns,Rn=fn(E)?is:ss,Fo=xa(Qt,tt,Ut,Rn);return we=Fo.azimuth,O.copy(tt),k=Fo.azimuth,D=Fo.polar,H=ae.clamp(Fo.radius,cs,fs),!0}function Lt(E,{silent:he=!1}={}){const ve=j;if(!E||E==="overview"){const Ye=j!==null;return ve==="gift-gold"&&B.clearBlindBoxPreview?.(),j=null,ye=!1,Ce=!1,O.copy(oe),k=J,D=K,H=ie,t&&(Z.copy(O),W=k,h=D,ee=H),!he&&Ye&&o?.(null),null}const Oe=Ot(E);return Oe?(ve==="gift-gold"&&Oe.id!=="gift-gold"&&B.clearBlindBoxPreview?.(),ye=!1,Ce=!1,j=Oe.id,wo(Oe.id),t&&(Z.copy(O),W=k,h=D,ee=H),he||o?.(Oe),Oe):null}function mo(E){ce=!!E,t&&(re=ce?1:0)}function Lo(E){pe=!!E,pe&&(Ae=-100)}function _t(){return pe}function go(E){B.playGreenLaunchEffect?.(),j==="gift-gold"&&B.clearBlindBoxPreview?.();const he=j!==null;j=null,he&&o?.(null),Ce=!1,ye=!0,uo(),_.launchShow?.({rounds:6,onComplete(){ye=!1,!j&&!Ce&&(O.copy(oe),D=K,H=ie),E?.()}})}function so({onArrived:E}={}){j==="gift-gold"&&B.clearBlindBoxPreview?.();const he=j!==null;j=null,he&&o?.(null),ye=!1,Ce=!0,no(),B.launchWishStar?.({onArrived(){A.triggerWishStarPulse?.(),Ce=!1,!j&&!ye&&(O.copy(oe),D=K,H=ie),E?.()}})}function y(E){if(E){if(E==="tree"){A.triggerEffect?.();return}B.triggerEffect?.(E)}}function V(){Ae=performance.now()*.001,Ee||(Ee=!0,s?.())}const N=new g0,$=new ge,Y=new Map;let fe=0,ze=0,Te=0,Ne=!1,We=0;function ct(E,he){const ve=e.getBoundingClientRect();if(ve.width<=0||ve.height<=0)return null;$.x=(E-ve.left)/ve.width*2-1,$.y=-((he-ve.top)/ve.height)*2+1,N.setFromCamera($,c);const Oe=[];Array.isArray(A.keepsakePickables)&&Oe.push(...A.keepsakePickables),Array.isArray(B.pickables)&&Oe.push(...B.pickables),A.hitTarget&&Oe.push(A.hitTarget);const Ye=N.intersectObjects(Oe,!0);let He=null;for(const Tt of Ye){const tt=va(Tt.object);if(tt){if(!He){if(He={id:tt,distance:Tt.distance},tt!=="tree")return tt;continue}if(tt.startsWith("keepsake:")&&Tt.distance<=He.distance+.65)return tt}}return He?He.id:null}function xt(){const[E,he]=Y.values();return!E||!he?0:Math.hypot(E.x-he.x,E.y-he.y)}function at(E){return j?ae.clamp(E,cs,fs):ae.clamp(E,ln,R)}function et(E){E.button!==void 0&&E.button!==0&&E.pointerType==="mouse"||(e.setPointerCapture?.(E.pointerId),Y.set(E.pointerId,{x:E.clientX,y:E.clientY}),Y.size===1?(fe=E.clientX,ze=E.clientY,Te=0,Ne=!1,e.style.cursor="grabbing"):Ne=!0)}function st(E){const he=Y.get(E.pointerId);if(!he){if(E.pointerType!=="touch"&&Y.size===0){const He=performance.now();He-We>45&&(We=He,me=ct(E.clientX,E.clientY),e.style.cursor=me?"pointer":"grab")}return}const ve=Y.size===2?xt():0,Oe=E.clientX-he.x,Ye=E.clientY-he.y;if(he.x=E.clientX,he.y=E.clientY,Y.size===1&&!Ne)Te=Math.max(Te,Math.hypot(E.clientX-fe,E.clientY-ze)),Te>=ds&&(Xt(-Oe*.0072),D=po(D-Ye*.0056),V());else if(Y.size===2&&ve>0){const He=xt();He>0&&(H=at(H*(ve/He)),V())}}function Me(E){const he=Y.has(E.pointerId);if(Y.delete(E.pointerId),!!he&&Y.size===0&&(e.style.cursor=me?"pointer":"grab",!Ne&&Te<ds)){const ve=ct(E.clientX,E.clientY);ve?(V(),j===ve?y(ve):Lt(ve)):j&&(V(),Lt("overview"))}}function m(E){Y.delete(E.pointerId),Y.size===0&&(e.style.cursor="grab")}function X(){Y.size===0&&(me=null,e.style.cursor="grab")}function ue(E){E.preventDefault();const he=Math.exp(E.deltaY*.0011);H=at(H*he),V()}function le(E){let he=!0;switch(E.key){case"ArrowLeft":Xt(-.22);break;case"ArrowRight":Xt(.22);break;case"ArrowUp":D=po(D-.12);break;case"ArrowDown":D=po(D+.12);break;case"+":case"=":H=at(H*.9);break;case"-":case"_":H=at(H*1.1);break;case"Escape":j?Lt("overview"):he=!1;break;default:he=!1}he&&(E.preventDefault(),V())}e.addEventListener("pointerdown",et),e.addEventListener("pointermove",st),e.addEventListener("pointerup",Me),e.addEventListener("pointercancel",m),e.addEventListener("lostpointercapture",m),e.addEventListener("pointerleave",X),e.addEventListener("wheel",ue,{passive:!1}),e.addEventListener("keydown",le);const be=()=>Ro(!1);window.addEventListener("resize",be);const Ve=typeof ResizeObserver<"u"?new ResizeObserver(be):null;Ve?.observe(e),Ro(!0),e.style.cursor="grab";let ke=performance.now(),je=0,it=0,De=0,qe=-10;const rt=new te;function Ft(E,he){if(t)re=ce?1:0;else{const Ut=ce?1:0;if(re!==Ut){const Rn=Ut>re?1/wa:1/ma,Fo=he*Rn;re+=Math.sign(Ut-re)*Math.min(Fo,Math.abs(Ut-re))}}Le=cn(0,.38,re),Ke=cn(.2,.94,re),Fe=cn(.85,1,re);const ve=Le*.72+Fe*.28,Oe=cn(.16,.95,re)*.86+Fe*.14,Ye=t?1:1+Math.sin(E*2.4)*.045+Math.sin(E*5.1)*.02,He=t?1:1+Math.sin(E*3.1+1.3)*.055,Tt=t?1:1+Math.sin(E*1.9+2.4)*.035;r.toneMappingExposure=ae.lerp(.95,1.18,Le*.52+Fe*.48),T&&(l.environmentIntensity=ae.lerp(.58,.88,ve)),rt.copy(i).lerp(v,ve),l.background.copy(rt),l.fog.color.copy(rt),M.color.copy(u).lerp(C,ve),M.groundColor.copy(p).lerp(F,ve),M.intensity=ae.lerp(.78,.66,ve),f.intensity=ae.lerp(1.22,.64,ve),P.intensity=ae.lerp(.45,.34,ve);const tt=a?10.2:9.6;x.intensity=ae.lerp(.16,tt,Oe)*(1+Fe*.14)*Ye,L.intensity=ae.lerp(.36,7.2,Le)*(1+Fe*.1)*He,g.intensity=ae.lerp(.08,6.8,Le)*(1+Fe*.12)*Tt,b&&(b.intensity=ae.lerp(.05,3.9,Le*.65+Ke*.35)*Tt);const dt=_.getFlash?.(),Qt=dt&&typeof dt.intensity=="number"?dt.intensity:0;return Qt>.001?(dt.color!==void 0&&I.color.set(dt.color),I.intensity=Qt*16):I.intensity=0,Qt>De+.18&&Qt>.32&&E-qe>.22&&(qe=E,n?.()),De=Qt,{overallWarmth:ve,treeIgnition:Oe}}function yo(E,he){pe&&!t&&!j&&!ye&&!Ce&&Y.size===0&&he-Ae>ua&&(k+=E*.08);const ve=t?24:5.6,Oe=1-Math.exp(-ve*E);Z.lerp(O,Oe),W=ya(W,k,ve,E),h=ae.lerp(h,D,Oe),ee=ae.lerp(ee,H,Oe);const Ye=Math.sin(h);c.position.set(Z.x+ee*Ye*Math.sin(W),Z.y+ee*Math.cos(h),Z.z+ee*Ye*Math.cos(W));const He=nt(c.position.x,c.position.z)+.55;c.position.y<He&&(c.position.y=He),c.lookAt(Z)}function gt(E){if(Be)return;$e=requestAnimationFrame(gt);const he=E-ke,ve=Math.max(.001,he*.001),Oe=Math.min(.05,ve),Ye=Math.min(.25,ve);ke=E;const He=E*.001;je+=Oe,a&&!t&&he>1&&he<250&&(lt=lt*.92+he*.08,mt||(lt>29?(Se+=1,Se>=45&&(mt=!0,ft=1,r.setPixelRatio(Math.min(window.devicePixelRatio||1,ft)),r.setSize(S,z,!1))):Se=0));const Tt=t?0:je;let tt=Math.min(.18,ve);for(;tt>1e-4;){const Ut=Math.min(.05,tt);it+=Ut,_.update?.(it,Ut),tt-=Ut}const{overallWarmth:dt,treeIgnition:Qt}=Ft(je,Ye);yo(Oe,He),w.update?.(Tt,dt),B.update?.(je,dt,{activeHotspot:j,hoveredHotspot:me}),A.update?.(je,Qt,Ke,{activeHotspot:j,hoveredHotspot:me}),B.consumeShadowDirty?.()&&(Rt=!0),Rt&&(r.shadowMap.needsUpdate=!0,Zt+=1,Rt=!1),r.render(l,c)}$e=requestAnimationFrame(gt);function qo(){Be=!0,cancelAnimationFrame($e),window.removeEventListener("resize",be),Ve?.disconnect(),e.removeEventListener("pointerdown",et),e.removeEventListener("pointermove",st),e.removeEventListener("pointerup",Me),e.removeEventListener("pointercancel",m),e.removeEventListener("lostpointercapture",m),e.removeEventListener("pointerleave",X),e.removeEventListener("wheel",ue),e.removeEventListener("keydown",le),A.dispose?.(),B.dispose?.(),w.dispose?.(),_.dispose?.(),T?.dispose(),r.dispose()}function sn(){return{pixelRatio:r.getPixelRatio(),dprCap:a?ft:2,antialias:!a,shadowAutoUpdate:r.shadowMap.autoUpdate,shadowMapSize:d,shadowUpdatesCount:Zt,pointLightCount:a?4:5,avgFrameMs:Math.round(lt*10)/10,dprSteppedDown:mt}}return{setLit:mo,focusView:Lt,triggerSpotEffect:y,getHotspot:Ot,setAutoRotate:Lo,getAutoRotate:_t,showBlindBoxPreview(E){return Je(),B.showBlindBoxPreview?.(E)},clearBlindBoxPreview(){return Je(),B.clearBlindBoxPreview?.()},placeCollectible(E){return Je(),B.placeCollectible?.(E)??!1},removeCollectible(E){return Je(),B.removeCollectible?.(E)??!1},flyBlindBoxToSlot(E,he){return Je(),B.flyBlindBoxToSlot?.(E,he)??!1},setPlacedCollectibles(E){return Je(),B.setPlacedCollectibles?.(E)},clearPlacedCollectibles(){return Je(),B.clearPlacedCollectibles?.()},getPlacedCollectibles(){return B.getPlacedCollectibles?.()||[]},triggerCollectionCelebration(){return B.triggerCollectionCelebration?.()},playRedDrawEffect(){return Je(),B.playRedDrawEffect?.()},launchFireworksShow:go,setWishCount(E){return B.setWishCount?.(E)},launchWishFlight:so,triggerWishStarPulse(){return A.triggerWishStarPulse?.()},getPerfInfo:sn,getState(){const E=B.getPlacedCollectibles?.()||[],he=sn();return{lit:ce,masterProgress:re,envIgnition:Le,treeProgress:Ke,bloomBoost:Fe,activeHotspot:j,hoveredHotspot:me,autoRotate:pe,fireworksViewActive:ye,wishViewActive:Ce,fireworksPlaying:_.isPlaying?.()??!1,focusBaseAzimuth:we,azimuth:W,desiredAzimuth:k,polar:h,radius:ee,cameraPos:c.position.toArray(),placedCollectibles:E,placedCount:E.length,flyingCount:B.getFlyingCount?.()??0,isCompact:a,...he,perfInfo:he}},dispose:qo}}const hs=[{id:"warm-01",number:"第 01 签",styleTag:"暖心签",level:"上上签",title:"炉火可亲",verse:`不必急着赶完所有远路，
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
来年钱包厚实、快乐不打折。`,tip:"把喜欢的礼物放进愿望清单吧，新的一年值得把快乐明码标价地实现。"}];function Sa(e,t=-1){const o=Array.from({length:e},(s,n)=>n);for(let s=o.length-1;s>0;s--){const n=Math.floor(Math.random()*(s+1)),a=o[s];o[s]=o[n],o[n]=a}if(e>1&&t>=0&&o[0]===t){const s=1+Math.floor(Math.random()*(e-1)),n=o[0];o[0]=o[s],o[s]=n}return o}function Pa(){let e=[],t=-1;function o(){e=Sa(hs.length,t)}function s(){e.length===0&&o();const a=e.shift();return t=a,hs[a]}function n(){e=[],t=-1}return{draw:s,reset:n}}const ps={town:`<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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
</svg>`},_n="christmas-miracle:collectibles:v2",Ca="christmas-miracle:collectibles:v1",$s="christmas-miracle:wishes:v1",jt=3,Hn=8,Ia="本轮三份圣诞惊喜已经拆完啦，可以点击雪地上的小摆件欣赏或单独收起，也可以重开一轮盲盒。",Nn=matchMedia("(prefers-reduced-motion: reduce)").matches,Ta=document.querySelector("#scene"),us=document.querySelector("#sound"),xo=document.querySelector("#full"),Zo=document.querySelector("#light"),ws=Zo?.querySelector("span"),ms=document.querySelector("#views"),js=ms?Array.from(ms.querySelectorAll("[data-view]")):[],Ho=document.querySelector("#autorotate"),Js=document.querySelector("#hint"),gs=Js?.querySelector("b"),ao=document.querySelector("#toast"),qt=document.querySelector("#spot-card"),ys=document.querySelector("#spot-badge"),vs=document.querySelector("#spot-title"),Qe=document.querySelector("#spot-body"),Ie=document.querySelector("#spot-action"),Mn=document.querySelector("#spot-secondary"),xs=document.querySelector("#spot-close"),bn=document.querySelector("#gift-gold-panel"),No=document.querySelector("#gold-remaining"),ro=document.querySelector("#gold-reset"),$t=document.querySelector("#gold-reveal"),Ms=document.querySelector("#gold-item-name"),Mo=document.querySelector("#gold-item-tag"),bs=document.querySelector("#gold-item-blurb"),en=document.querySelector("#gift-red-panel"),dn=en?.querySelector(".fortune-ticket"),Ss=document.querySelector("#fortune-number"),Ps=document.querySelector("#fortune-style"),Cs=document.querySelector("#fortune-level"),Is=document.querySelector("#fortune-title"),Ts=document.querySelector("#fortune-verse"),As=document.querySelector("#fortune-tip"),_o=document.querySelector("#gifts-picker"),Aa=_o?Array.from(_o.querySelectorAll("[data-pick-gift]")):[],Sn=document.querySelector("#cabin-letter-panel"),Uo=document.querySelector("#mailbox-panel"),Gs=document.querySelector("#wish-count-label"),Qo=document.querySelector("#wish-toggle-book"),Eo=document.querySelector("#wish-compose"),Bt=document.querySelector("#wish-input"),zs=document.querySelector("#wish-char-count"),Ga=Uo?Array.from(Uo.querySelectorAll("[data-wish-prompt]")):[],Wo=document.querySelector("#wish-book"),Dn=document.querySelector("#wish-list"),Rs=document.querySelector("#wish-clear"),Pn=document.querySelector("#keepsake-panel"),Ls=document.querySelector("#keepsake-art"),Fs=document.querySelector("#keepsake-caption"),Bs=document.querySelector("#keepsake-prev"),ks=document.querySelector("#keepsake-index"),Ds=document.querySelector("#keepsake-next"),za=us?b0(us):()=>{},Ra=Pa(),e0=new Map(Gt.map(e=>[e.id,e])),Es=Gt.filter(e=>!e.isSecret),hn=Gt.find(e=>e.isSecret)||null;let Kt=!1,pt=null,Ko="",yt=null,lo=null,Cn=null,gn=0,To=0,Po=[],tn=!1,zt=[],to=!1,yn=!1,$o=0,jo=0;const Co=new Set;let Ws=0,Os=0;function t0(){jo&&(clearTimeout(jo),jo=0),qt?.classList.remove("is-peeking")}function Nt(e,t){if(!e)return;const o=e.querySelector("span");o?o.textContent=t:e.textContent=t}function Un(){$o&&(clearTimeout($o),$o=0)}function En(e){return Array.isArray(e)?Array.from(new Set(e.filter(t=>typeof t=="string"&&e0.has(t)))):[]}function La(){try{const e=localStorage.getItem(_n);if(e){const o=JSON.parse(e);if(o&&typeof o=="object"){const s=En(o.placedIds),n=En(o.roundDrawnIds).slice(0,jt),a=Number(o.roundDrawsUsed),r=Number.isFinite(a)?Math.max(n.length,Math.min(jt,Math.floor(a))):Math.min(jt,n.length);return{placedIds:s,roundDrawsUsed:r,roundDrawnIds:n}}}const t=localStorage.getItem(Ca);if(t){const o=JSON.parse(t),s=En(o),n={placedIds:s,roundDrawsUsed:Math.min(jt,s.length),roundDrawnIds:s.slice(0,jt)};return localStorage.setItem(_n,JSON.stringify(n)),n}}catch{}return{placedIds:[],roundDrawsUsed:0,roundDrawnIds:[]}}function Oo(){try{const t={placedIds:Array.from(new Set([...Ge.getPlacedCollectibles(),...Co])),roundDrawsUsed:Math.max(0,Math.min(jt,To)),roundDrawnIds:Array.from(new Set(Po)).slice(0,jt)};localStorage.setItem(_n,JSON.stringify(t))}catch{}}function Fa(e=new Date){const t=e.getMonth()+1,o=e.getDate(),s=String(e.getHours()).padStart(2,"0"),n=String(e.getMinutes()).padStart(2,"0");return`${t}月${o}日 ${s}:${n}`}function Ba(){try{const e=localStorage.getItem($s);if(!e)return[];const t=JSON.parse(e);return Array.isArray(t)?t.filter(o=>o&&typeof o.text=="string"&&o.text.trim()).slice(0,Hn).map(o=>({text:o.text.trim().slice(0,60),createdAt:typeof o.createdAt=="string"?o.createdAt:""})):[]}catch{return[]}}function o0(e){try{localStorage.setItem($s,JSON.stringify(e.slice(0,Hn)))}catch{}}function Tn(){return new Set([...Ge.getPlacedCollectibles(),...Co])}function Yn(){return Math.max(0,jt-To)}function ut(e,t=2600){!ao||!e||(clearTimeout(Ws),clearTimeout(Os),ao.textContent=e,ao.hidden=!1,ao.classList.remove("is-visible"),ao.offsetWidth,ao.classList.add("is-visible"),Ws=window.setTimeout(()=>{ao.classList.remove("is-visible"),Os=window.setTimeout(()=>{ao.hidden=!0},360)},t))}function Vn(e){const t=e?e.startsWith("gift")?"gifts":e:"overview";for(const o of js){const s=o.dataset.view===t;o.classList.toggle("is-active",s),o.setAttribute("aria-pressed",String(s))}}function ka(e){const t=e.keepsakeId||e.id.slice(9),o=Jt.findIndex(n=>n.id===t);gn=o>=0?o:0;const s=Jt[gn];Pn&&(Pn.hidden=!1),Qe&&(Qe.hidden=!0),Ie&&(Ie.hidden=!0),Ls&&(Ls.innerHTML=s&&ps[s.id]||ps[t]||""),Fs&&(Fs.textContent=e.body||s?.caption||""),ks&&(ks.textContent=`${gn+1} / ${Jt.length}`)}function n0(e){if(!Jt.length)return;const t=(gn+e+Jt.length)%Jt.length,o=Jt[t];o&&Ge.focusView(`keepsake:${o.id}`)}function An(){!zs||!Bt||(zs.textContent=`${Bt.value.length} / 60`)}function Da(){if(Dn){Dn.innerHTML="";for(const e of zt){const t=document.createElement("li");t.className="wish-item";const o=document.createElement("span");o.className="wish-item-star",o.setAttribute("aria-hidden","true"),o.textContent="✦";const s=document.createElement("span");s.className="wish-item-text",s.textContent=e.text;const n=document.createElement("span");n.className="wish-item-time",n.textContent=e.createdAt,t.append(o,s,n),Dn.appendChild(t)}}}function Zn(){Uo&&(Uo.hidden=!1,Gs&&(Gs.textContent=zt.length>0?`夜空已点亮 ${zt.length} 颗心愿星`:"点亮你的第一颗心愿星"),Qo&&(Qo.hidden=zt.length===0&&!to,Qo.textContent=to?"写新心愿":"心愿簿"),to?(Eo&&(Eo.hidden=!0),Wo&&(Wo.hidden=!1),Qe&&(Qe.hidden=!0),Ie&&(Ie.hidden=!0),Da()):(Eo&&(Eo.hidden=!1),Wo&&(Wo.hidden=!0),Qe&&(Qe.hidden=!1,Qe.textContent=Ko),Ie&&(Ie.hidden=!1,Ie.disabled=!1,Nt(Ie,"寄出心愿")),An()))}function Gn(){const e=Tn(),t=e.size>0,o=Yn();if(bn&&(bn.hidden=!1),No&&(o>0?(No.textContent=`本轮还可拆 ${o} 次`,No.classList.remove("is-depleted")):(No.textContent="本轮三份盲盒已拆完",No.classList.add("is-depleted"))),Mn&&(Mn.hidden=!0),yt){const s=!!yt.isSecret;$t&&($t.hidden=!1,$t.classList.toggle("is-secret",s)),Ms&&(Ms.textContent=yt.name),Mo&&(Mo.textContent=yt.tag,Mo.classList.toggle("is-secret",s)),bs&&(bs.textContent=yt.blurb),Qe&&(Qe.hidden=!0),ro&&(ro.hidden=!t);const n=e.has(yt.id);Ie&&(Ie.disabled=n,Nt(Ie,n?"已摆在庭院":"摆进庭院"));return}if($t&&($t.hidden=!0,$t.classList.remove("is-secret")),Mo&&Mo.classList.remove("is-secret"),o===0){ro&&(ro.hidden=!0),Qe&&(Qe.hidden=!1,Qe.textContent=Ia),Ie&&(Ie.disabled=!1,Nt(Ie,t?"收起摆件并重开一轮":"重开一轮盲盒"));return}ro&&(ro.hidden=!t),Qe&&(Qe.hidden=!1,Qe.textContent=Ko),Ie&&(Ie.disabled=!1,Nt(Ie,"拆开金色礼盒"))}function Ea(){if(!Gt.length)return null;const e=new Set(Po),t=Tn();if(hn&&To>=1&&!e.has(hn.id)&&!t.has(hn.id)&&Math.random()<.25)return hn;let o=Es.filter(s=>!e.has(s.id)&&!t.has(s.id));return o.length||(o=Es.filter(s=>!e.has(s.id))),o.length||(o=Gt.filter(s=>!e.has(s.id))),o.length||(o=Gt),o[Math.floor(Math.random()*o.length)]}function Wa(){if(Yn()<=0)return;const e=Ea();e&&(To=Math.min(jt,To+1),Po.includes(e.id)||(Po=[...Po,e.id]),yt=e,lo=e,Oo(),Ge.showBlindBoxPreview(e.id),co("openBox"),Gn(),e.isSecret&&ut(`✨ 哇！拆到了「隐藏款」${e.name}！`,3e3))}function Oa(){Co.clear(),To=0,Po=[],yt=null,lo=null,tn=!1,Ge.clearPlacedCollectibles(),Ge.clearBlindBoxPreview(),Oo(),Gn(),ut("✨ 已开启新一轮圣诞盲盒！")}function _a(e,{animate:t=!0}={}){e&&(en&&(en.hidden=!1),Qe&&(Qe.hidden=!0),Ss&&(Ss.textContent=e.number),Ps&&(Ps.textContent=e.styleTag),Cs&&(Cs.textContent=e.level),Is&&(Is.textContent=e.title),Ts&&(Ts.textContent=e.verse),As&&(As.textContent=e.tip),t&&dn&&!Nn&&(dn.classList.remove("is-drawing"),dn.offsetWidth,dn.classList.add("is-drawing")),Ie&&(Ie.disabled=!1,Nt(Ie,"再抽一签")))}function Ua(){Cn=Ra.draw(),Ge.playRedDrawEffect(),co("fortune"),_a(Cn,{animate:!0})}function _s(){bn&&(bn.hidden=!0),$t&&($t.hidden=!0,$t.classList.remove("is-secret")),Mo&&Mo.classList.remove("is-secret"),en&&(en.hidden=!0),_o&&(_o.hidden=!0),Sn&&(Sn.hidden=!0),Uo&&(Uo.hidden=!0),Pn&&(Pn.hidden=!0),Eo&&(Eo.hidden=!1),Wo&&(Wo.hidden=!0),to=!1,Mn&&(Mn.hidden=!0),Qe&&(Qe.hidden=!1),Ie&&(Ie.hidden=!1,Ie.disabled=!1)}function Vo(e){if(!qt)return;if(t0(),!e){pt=null,Ko="",yt=null,Cn=null,_s(),document.body.classList.remove("is-focused"),qt.hidden=!0,Vn(null);return}yn=!0,Un();const t=!qt.hidden&&pt!==e.id;pt=e.id,Ko=e.body||"",yt=null,Cn=null,_s(),ys&&(ys.textContent=e.badge||""),vs&&(vs.textContent=e.title||""),Qe&&(Qe.textContent=Ko),Ie&&Nt(Ie,e.actionLabel||"触碰惊喜"),e.id==="gift-gold"?(lo&&!Tn().has(lo.id)?(yt=lo,Ge.showBlindBoxPreview(lo.id)):lo=null,Gn()):e.id==="gift-red"?Ie&&Nt(Ie,"抽取新年好运签"):e.id==="gift-green"?Ie&&Nt(Ie,"点燃雪夜烟花"):e.id==="gifts"?_o&&(_o.hidden=!1):e.id==="cabin"?(Sn&&(Sn.hidden=!1),Qe&&(Qe.hidden=!0),Ie&&Nt(Ie,e.actionLabel||"拨亮暖炉火光")):e.id==="mailbox"?(to=!1,Zn()):e.id.startsWith("keepsake:")?(ka(e),co("keepsake")):e.id.startsWith("placed:")&&Ie&&Nt(Ie,e.actionLabel||"收起这个摆件"),t&&!Nn&&(qt.hidden=!0,qt.offsetWidth),qt.hidden=!1,qt.scrollTop=0,document.body.classList.add("is-focused"),Vn(e.id)}function zn(){Js?.classList.add("is-hidden")}const Ge=ba(Ta,{reduced:Nn,onSelectSpot(e){Vo(e)},onUserInteract(){zn()},onFireworkBurst(){co("firework")}});window.__christmasStage=Ge;const Jo=La();To=Jo.roundDrawsUsed;Po=Jo.roundDrawnIds;Jo.placedIds.length>0&&(Ge.setPlacedCollectibles(Jo.placedIds),Jo.placedIds.length>=Gt.length&&(tn=!0));zt=Ba();Ge.setWishCount(zt.length);Zo&&Zo.addEventListener("click",()=>{Kt=!Kt,Ge.setLit(Kt),document.body.classList.toggle("is-lit",Kt),Zo.setAttribute("aria-pressed",String(Kt)),ws?ws.textContent=Kt?"回归月夜":"点亮圣诞夜":Zo.textContent=Kt?"回归月夜":"点亮圣诞夜",Kt?(za(),co("ignite"),yn||(Un(),$o=window.setTimeout(()=>{$o=0,!(!Kt||pt||yn)&&(yn=!0,ut("✨ 点点树下的礼盒、邮筒、雪屋，或树枝上的小画片探索吧",3600))},3800))):Un()});for(const e of js)e.addEventListener("click",()=>{const t=e.dataset.view||"overview";zn(),t==="overview"?(Ge.focusView("overview"),Vo(null)):Ge.focusView(t)||Vn(t)});if(Ho){const e=t=>{Ho.setAttribute("aria-pressed",String(t));const o=t?"关闭自动旋转":"开启自动旋转";Ho.setAttribute("aria-label",o),Ho.title=t?"关闭自动旋转":"自动旋转"};e(Ge.getAutoRotate()),Ho.addEventListener("click",()=>{const t=!Ge.getAutoRotate();Ge.setAutoRotate(t),e(t),zn()})}for(const e of Aa)e.addEventListener("click",()=>{const t=e.dataset.pickGift;t&&(zn(),Ge.focusView(t))});Bs&&Bs.addEventListener("click",()=>n0(-1));Ds&&Ds.addEventListener("click",()=>n0(1));Bt&&Bt.addEventListener("input",()=>{An()});for(const e of Ga)e.addEventListener("click",()=>{const t=e.dataset.wishPrompt||"";!Bt||!t||(Bt.value=t,An(),Bt.focus())});Qo&&Qo.addEventListener("click",()=>{to=!to,Zn()});Rs&&Rs.addEventListener("click",()=>{zt=[],o0(zt),Ge.setWishCount(0),to=!1,Zn(),ut("已拂去心愿簿里的旧星尘")});Ie&&Ie.addEventListener("click",()=>{if(pt){if(pt==="gift-gold"){if(!yt){Yn()<=0?Oa():Wa();return}const e=yt;if(Tn().has(e.id))return;Co.add(e.id),yt=null,lo=null,Oo(),Ge.flyBlindBoxToSlot(e.id,{onLanded(){Co.delete(e.id);const t=Ge.getPlacedCollectibles();Oo(),co("placeToy"),t.length>=Gt.length&&!tn?(tn=!0,Ge.triggerCollectionCelebration(),ut("✨ 满院奇迹！所有冬日盲盒小手办都已齐聚庭院！",3600)):ut(`✨ 「${e.name}」已安家在雪地庭院`,2400)}}),Ge.focusView("overview"),ut(`✨ 「${e.name}」正飞向雪地庭院…`,1500);return}if(pt.startsWith("placed:")){const e=Ge.getHotspot(pt),t=e?.collectibleId||pt.slice(7),o=e?.title||e0.get(t)?.name||"小摆件";Ge.removeCollectible(t),Co.delete(t),Oo(),Ge.focusView("overview"),ut(`已收起「${o}」`,2200);return}if(pt==="gift-red"){Ua();return}if(pt==="gift-green"){Vo(null),ut("🎆 圣诞夜空烟花绽放中…",3e3),Ge.launchFireworksShow(()=>{ut("✨ 烟花余韵散落雪夜，可随时再放",2800)});return}if(pt==="cabin"){Ge.triggerSpotEffect("cabin"),t0(),qt?.classList.add("is-peeking"),jo=window.setTimeout(()=>{jo=0,qt?.classList.remove("is-peeking")},1600),ut("🔥 小木屋壁炉暖意更浓了",2200);return}if(pt==="mailbox"){if(to)return;const e=(Bt?.value||"").trim();if(!e){Bt?.focus(),ut("先写下一句心愿，或轻点上方灵感短句吧");return}zt=[{text:e.slice(0,60),createdAt:Fa()},...zt].slice(0,Hn),o0(zt),Bt&&(Bt.value=""),An(),Vo(null),co("wishSend"),ut("🌠 心愿正带着星光飞向树顶…",2200),Ge.launchWishFlight({onArrived(){Ge.setWishCount(zt.length),co("wishArrive"),ut("✨ 你的心愿已化作星辰，点亮在树顶夜空",3200)}});return}Ge.triggerSpotEffect(pt),Ie.classList.remove("is-pulsing"),Ie.offsetWidth,Ie.classList.add("is-pulsing")}});ro&&ro.addEventListener("click",()=>{Co.clear(),tn=!1,Ge.clearPlacedCollectibles(),Oo(),Gn(),ut("已收起全部雪地摆件")});xs&&xs.addEventListener("click",()=>{Ge.focusView("overview"),Vo(null)});window.addEventListener("keydown",e=>{e.key==="Escape"&&pt&&(Ge.focusView("overview"),Vo(null))});xo&&(xo.hidden=!document.fullscreenEnabled,xo.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()}),document.addEventListener("fullscreenchange",()=>{const e=!!document.fullscreenElement;xo.title=e?"退出全屏":"进入全屏",xo.setAttribute("aria-label",xo.title);const t=xo.querySelector("path");t&&t.setAttribute("d",e?"M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5":"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5")}));matchMedia("(pointer: coarse)").matches&&gs&&(gs.textContent="双指缩放");
