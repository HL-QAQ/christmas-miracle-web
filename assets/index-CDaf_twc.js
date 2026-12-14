import{G as it,M as Q,C as q,a as dt,b as _t,c as v,B as At,F as Ut,V as gt,d as mo,T as go,e as Ie,S as Ce,I as Io,f as Co,g as Nt,h as De,O as Ke,i as J,j as ct,A as Gt,P as de,k as Lt,D as To,l as We,m as Ne,n as He,R as Qe,o as Ve,p as ot,q as ze,r as Be,E as Oe,s as ue,Q as Ao,t as Go,u as Lo,N as Ro,W as Fo,v as Eo,w as Do,x as Wo,y as Bo,z as Oo,H as _o,J as ke,K as Fe,L as Uo,U as No}from"./three-BToVpa7B.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&n(c)}).observe(document,{childList:!0,subtree:!0});function o(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=o(s);fetch(s.href,a)}})();function Ho(t){let e,o,n=0;function s(){const c=[76,79,83,86,83,79,74,78,81,83,78,74,72,76,79,83,81,76,71,74,78,81,78,74],h=e.currentTime,i=e.createOscillator(),y=e.createGain();i.frequency.value=440*2**((c[n]-69)/12),y.gain.setValueAtTime(0,h),y.gain.linearRampToValueAtTime(n%3?.042:.064,h+.018),y.gain.exponentialRampToValueAtTime(1e-4,h+1.8),i.connect(y).connect(e.destination),i.start(h),i.stop(h+1.85),n=(n+1)%c.length}function a(c){c?(e??=new AudioContext,e.resume(),s(),o=setInterval(s,440)):(clearInterval(o),e?.suspend(),o=null),t.setAttribute("aria-pressed",String(c)),t.title=c?"暂停音乐":"播放音乐",t.setAttribute("aria-label",t.title)}return t.onclick=()=>a(!o),()=>{e||a(!0)}}const Pt=Math.PI*2,to=4.25,Ze=.42,je=3.22;function Vo(t){let e=t>>>0;return()=>{e=e+1831565813|0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}const Wt=[{yBase:.44,yTop:1.24,rOuter:1.26,rInner:.14,lobes:11,twist:.12,droop:.15,snowLift:.044},{yBase:.88,yTop:1.64,rOuter:1.12,rInner:.13,lobes:10,twist:.44,droop:.14,snowLift:.041},{yBase:1.3,yTop:2.02,rOuter:.98,rInner:.12,lobes:10,twist:.78,droop:.13,snowLift:.039},{yBase:1.7,yTop:2.38,rOuter:.83,rInner:.1,lobes:9,twist:1.15,droop:.115,snowLift:.036},{yBase:2.08,yTop:2.72,rOuter:.69,rInner:.09,lobes:8,twist:1.54,droop:.1,snowLift:.033},{yBase:2.44,yTop:3.04,rOuter:.54,rInner:.08,lobes:8,twist:1.96,droop:.085,snowLift:.03},{yBase:2.78,yTop:3.34,rOuter:.39,rInner:.06,lobes:7,twist:2.42,droop:.07,snowLift:.026},{yBase:3.1,yTop:3.74,rOuter:.24,rInner:.015,lobes:6,twist:2.91,droop:.05,snowLift:.022}];function vo(t,e){const o=e-t.twist,n=Math.cos(o*t.lobes),s=Math.cos(o*t.lobes*2+.35)*.16,a=Math.sin(o*3+t.twist*2.1)*.045;return(n>=0?Math.pow(n,.86):-Math.pow(-n,1.14))+s+a}function Ot(t,e,o){const n=vo(t,e),s=Math.pow(o,.86),a=1+.145*n*Math.pow(o,1.25),c=J.lerp(t.rInner,t.rOuter,s)*a,h=J.lerp(t.yTop,t.yBase,Math.pow(o,.92)),i=t.yTop-t.yBase,y=Math.sin(o*Math.PI)*.058*i*(.38+.62*Math.max(0,n)),u=-t.droop*Math.pow(o,2.15)*(.52+.48*n),A=h+y+u;return{x:Math.sin(e)*c,y:A,z:Math.cos(e)*c,r:c,w:n}}function eo(t,e){let o=.12;for(let n=0;n<Wt.length;n++){const s=Wt[n],a=s.yBase-s.droop*.9;if(t>s.yTop+.02||t<a)continue;const c=J.clamp((s.yTop-t)/Math.max(.01,s.yTop-a),0,1),h=Ot(s,e,c);h.r>o&&(o=h.r)}return o}function Je(t,e,o){t.computeVertexNormals();const n=t.getAttribute("normal"),s=o+1;for(let a=0;a<e;a++){const c=a*s,h=a*s+o,i=n.getX(c)+n.getX(h),y=n.getY(c)+n.getY(h),u=n.getZ(c)+n.getZ(h),A=Math.hypot(i,y,u)||1;n.setXYZ(c,i/A,y/A,u/A),n.setXYZ(h,i/A,y/A,u/A)}n.needsUpdate=!0}function Yo(){const e=document.createElement("canvas");e.width=128,e.height=128;const o=e.getContext("2d"),n=128*.5,s=o.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255, 252, 236, 1.0)"),s.addColorStop(.18,"rgba(255, 230, 165, 0.88)"),s.addColorStop(.45,"rgba(255, 184, 78, 0.36)"),s.addColorStop(.75,"rgba(255, 142, 36, 0.09)"),s.addColorStop(1,"rgba(255, 120, 20, 0.0)"),o.fillStyle=s,o.fillRect(0,0,128,128);const a=new Ie(e);return a.colorSpace=Ce,a.needsUpdate=!0,a}function Xo(){const e=document.createElement("canvas");e.width=256,e.height=256;const o=e.getContext("2d"),n=256*.5,s=256*.5,a=o.createRadialGradient(n,s,256*.08,n,s,256*.5);a.addColorStop(0,"#5a1019"),a.addColorStop(.42,"#7d1622"),a.addColorStop(.84,"#921c29"),a.addColorStop(1,"#6a121c"),o.fillStyle=a,o.fillRect(0,0,256,256),o.strokeStyle="rgba(255, 224, 178, 0.08)",o.lineWidth=1.4;for(let y=0;y<48;y++){const u=y/48*Pt;o.beginPath(),o.moveTo(n+Math.cos(u)*256*.12,s+Math.sin(u)*256*.12),o.lineTo(n+Math.cos(u)*256*.49,s+Math.sin(u)*256*.49),o.stroke()}const c=(y,u,A)=>{o.strokeStyle=A,o.lineWidth=u,o.beginPath(),o.arc(n,s,y,0,Pt),o.stroke()};c(256*.37,3.2,"rgba(232, 193, 112, 0.72)"),c(256*.435,2.2,"rgba(244, 212, 138, 0.55)"),o.fillStyle="rgba(248, 222, 156, 0.78)";const h=24;for(let y=0;y<h;y++){const u=y/h*Pt,A=256*.402,p=n+Math.cos(u)*A,w=s+Math.sin(u)*A;o.save(),o.translate(p,w),o.rotate(u),o.beginPath(),o.moveTo(0,-3.2),o.lineTo(2.4,0),o.lineTo(0,3.2),o.lineTo(-2.4,0),o.closePath(),o.fill(),o.restore()}const i=new Ie(e);return i.colorSpace=Ce,i.needsUpdate=!0,i}function qo(t){const e=new it;e.name="tree-skirt";const o=48,n=[.18,.28,.44,.62,.78,.9,.945,.93],s=[.068,.082,.072,.056,.036,.018,.004,0],a=[],c=[],h=[],i=o+1;for(let I=0;I<n.length;I++){const m=n[I],z=s[I],l=Math.max(0,(I-1)/(n.length-2));for(let d=0;d<=o;d++){const S=d===o?0:d/o*Pt,x=Math.sin(S*12)*.022*l+Math.cos(S*6+.5)*.012*l,O=m+x,B=I===n.length-1?0:Math.max(0,Math.sin(S*12)*.009*l),G=Math.sin(S)*O,Z=Math.cos(S)*O;a.push(G,z+B,Z);const M=O/.97*.49;c.push(.5+Math.sin(S)*M,.5+Math.cos(S)*M)}}for(let I=0;I<n.length-1;I++)for(let m=0;m<o;m++){const z=I*i+m,l=(I+1)*i+m,d=(I+1)*i+m+1,S=I*i+m+1;h.push(z,l,S,l,d,S)}const y=t.geo(new At);y.setAttribute("position",new Ut(a,3)),y.setAttribute("uv",new Ut(c,2)),y.setIndex(h),Je(y,n.length,o);const u=t.tex(Xo()),A=t.mat(new Q({map:u,roughness:.9,metalness:.04})),p=new v(y,A);p.receiveShadow=!0,p.castShadow=!1,e.add(p);const w=[];for(let I=0;I<48;I++){const m=I/48*Pt,l=.935+(Math.sin(m*12)*.022+Math.cos(m*6+.5)*.012),d=.019+Math.max(0,Math.sin(m*12)*.006);w.push(new gt(Math.sin(m)*l,d,Math.cos(m)*l))}const g=new mo(w,!0),b=t.geo(new go(g,56,.017,6,!0)),r=t.mat(new Q({color:15122800,roughness:.34,metalness:.65})),f=new v(b,r);return f.receiveShadow=!0,e.add(f),e}function Zo(t){const e=t.geo(new dt(.055,.21,3.56,14,7)),o=e.getAttribute("position");for(let a=0;a<o.count;a++){const c=o.getX(a),h=o.getY(a),i=o.getZ(a),y=(h+1.78)/3.56,u=Math.atan2(c,i),A=y<.14?1+.18*Math.pow(1-y/.14,2):1,p=1+.045*Math.sin(u*7+y*4.5);o.setX(a,c*A*p),o.setZ(a,i*A*p)}e.computeVertexNormals();const n=t.mat(new Q({color:6043939,roughness:.9,metalness:.02})),s=new v(e,n);return s.position.y=1.8,s.castShadow=!0,s.receiveShadow=!0,s.name="tree-trunk",s}function jo(t,e,o,n){const s=t.lobes*4,a=s+1,c=.046+(1-e/Wt.length)*.036,h=[0,.24,.5,.76,.95,1,.91,.36],i=h.length,y=[],u=[],A=[],p=e/(Wt.length-1),w=new q(998186),g=new q(1794884),b=new q(3116126),r=new q;for(let m=0;m<i;m++){const z=h[m];for(let l=0;l<=s;l++){const d=l===s?0:l/s*Pt;let S,x,O,B;if(m<=4){const G=Ot(t,d,z);S=G.x,x=G.y,O=G.z,B=G.w}else if(m===5){const G=Ot(t,d,1),Z=1.01;S=G.x*Z,x=G.y-c*.42,O=G.z*Z,B=G.w}else if(m===6){const G=Ot(t,d,.94),Z=.9;S=G.x*Z,x=G.y-c*.88,O=G.z*Z,B=G.w}else{const G=Ot(t,d,.42),Z=Math.max(t.rInner,G.r*.58);S=Math.sin(d)*Z,x=t.yBase+.015,O=Math.cos(d)*Z,B=G.w}if(y.push(S,x,O),m>=6)r.copy(w).multiplyScalar(.82);else{const G=J.clamp((B+.9)/1.9,0,1),Z=Math.pow(z,.8);r.copy(w).lerp(g,.32+.48*G+.16*p),r.lerp(b,Z*(.28+.48*G+.14*p))}u.push(r.r,r.g,r.b)}}for(let m=0;m<i-1;m++)for(let z=0;z<s;z++){const l=m*a+z,d=(m+1)*a+z,S=(m+1)*a+z+1,x=m*a+z+1;A.push(l,d,x,d,S,x)}const f=n.geo(new At);f.setAttribute("position",new Ut(y,3)),f.setAttribute("color",new Ut(u,3)),f.setIndex(A),Je(f,i,s);const I=new v(f,o);return I.castShadow=!0,I.receiveShadow=!0,I}function Ko(t,e,o,n){const s=t.lobes*4,a=s+1,c=[0,.28,.62,.88,1],h=c.length,i=[],y=[],u=[],A=new q(16186111),p=new q(12967156),w=new q;for(let r=0;r<h;r++){const f=c[r];for(let I=0;I<=s;I++){const m=I===s?0:I/s*Pt,z=vo(t,m),l=J.clamp((z+.55)/1.55,0,1),d=Math.sin(m*(t.lobes+3)+e*2.1)*.022,S=J.clamp(.91-l*.19+d,.68,.93),x=J.lerp(S,1.008,f),O=Ot(t,m,Math.min(x,1));let B,G=1;if(r===0)B=-.004,G=.996;else if(r===h-1)B=t.snowLift*.16*(.25+.75*l)-.01,G=1.006+.012*l;else{const M=Math.sin(f*Math.PI*.94);B=t.snowLift*(.24+.88*M)*(.28+.72*l),G=1.002+.01*M*l}i.push(O.x*G,O.y+B,O.z*G);const Z=J.clamp(.36+.54*l*Math.sin(f*Math.PI*.85+.15),0,1);w.copy(p).lerp(A,Z),y.push(w.r,w.g,w.b)}}for(let r=0;r<h-1;r++)for(let f=0;f<s;f++){const I=r*a+f,m=(r+1)*a+f,z=(r+1)*a+f+1,l=r*a+f+1;u.push(I,m,l,m,z,l)}const g=n.geo(new At);g.setAttribute("position",new Ut(i,3)),g.setAttribute("color",new Ut(y,3)),g.setIndex(u),Je(g,h,s);const b=new v(g,o);return b.castShadow=!1,b.receiveShadow=!0,b}function $o(t,e,o,n){const s=new it;s.name="fairy-garlands";const a=[],c=96,h=5.25;for(let M=0;M<=c;M++){const W=M/c,P=.55+W*Pt*h,j=.5+W*3.04,L=-.042*Math.pow(Math.sin(P*4.5+W*5.2),2)*(1-W*.45),R=j+L,N=eo(R,P)+.062;a.push(new gt(Math.sin(P)*N,R,Math.cos(P)*N))}const i=new mo(a),y=n.geo(new go(i,136,.0082,3,!1)),u=n.mat(new Q({color:11964232,roughness:.4,metalness:.74})),A=new v(y,u);s.add(A);const p=[],w=128,g=new gt;for(let M=0;M<w;M++){const W=(M+.5)/w;i.getPointAt(W,g);const P=.015,j=Math.hypot(g.x,g.z)||1,L=g.x+g.x/j*P,R=g.y-.006,N=g.z+g.z/j*P,Y=J.clamp((R-Ze)/je,0,1);p.push({x:L,y:R,z:N,hNorm:Y,phase:o()*Pt,warmth:o(),size:.92+o()*.34})}for(let M=0;M<Wt.length-1;M++){const W=Wt[M],P=M<3?4:3;for(let j=0;j<P;j++){const L=Math.floor((j+.5)/P*W.lobes),R=W.twist+(L+.25)/W.lobes*Pt,N=Ot(W,R,.9),Y=N.x*1.058,F=N.y+.032,D=N.z*1.058,C=J.clamp((F-Ze)/je,0,1);p.push({x:Y,y:F,z:D,hNorm:C,phase:o()*Pt,warmth:o(),size:.98+o()*.28})}}const b={uTime:{value:0},uIgnition:{value:0},uProgress:{value:0},uWavePos:{value:-1},uWaveStrength:{value:0}},r=n.geo(new Io(.029,0)),f=new Float32Array(p.length*3);for(let M=0;M<p.length;M++)f[M*3+0]=p[M].hNorm,f[M*3+1]=p[M].phase,f[M*3+2]=p[M].warmth;r.setAttribute("aLightMeta",new Co(f,3));const I=n.mat(new Nt({uniforms:b,vertexShader:`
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
      `})),m=new De(r,I,p.length),z=new Ke;for(let M=0;M<p.length;M++){const W=p[M];z.position.set(W.x,W.y,W.z),z.scale.setScalar(W.size),z.updateMatrix(),m.setMatrixAt(M,z.matrix)}m.instanceMatrix.needsUpdate=!0,s.add(m);const l=t?14:28,d=p.length+l,S=new Float32Array(d*3),x=new Float32Array(d*4);for(let M=0;M<p.length;M++){const W=p[M];S[M*3+0]=W.x,S[M*3+1]=W.y,S[M*3+2]=W.z,x[M*4+0]=W.hNorm,x[M*4+1]=W.phase,x[M*4+2]=.78+W.size*.3,x[M*4+3]=W.warmth}for(let M=0;M<l;M++){const P=.56+(M+.5)/l*2.86,j=M*2.39996+.4,L=eo(P,j)*(.76+o()*.14),R=p.length+M;S[R*3+0]=Math.sin(j)*L,S[R*3+1]=P,S[R*3+2]=Math.cos(j)*L,x[R*4+0]=J.clamp((P-Ze)/je,0,1),x[R*4+1]=o()*Pt,x[R*4+2]=.95+o()*.45,x[R*4+3]=o()*.4}const O=n.geo(new At);O.setAttribute("position",new ct(S,3)),O.setAttribute("aMeta",new ct(x,4));const B={uMap:{value:e},uTime:{value:0},uIgnition:{value:0},uProgress:{value:0},uPointScale:{value:1},uWavePos:{value:-1},uWaveStrength:{value:0}},G=n.mat(new Nt({uniforms:B,transparent:!0,depthWrite:!1,blending:Gt,vertexShader:`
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
      `})),Z=new de(O,G);return Z.renderOrder=3,s.add(Z),{group:s,bulbUniforms:b,glowUniforms:B}}function Jo(t){const e=[],o=[],n=[],s=h=>{const i=e.length/3,y=10,u=.048,A=.026,p=.016;for(let w=0;w<=y;w++){const g=w/y*Pt,b=h*(.012+u*(.5+.5*Math.cos(g))),r=A*Math.sin(g),f=p*.5*(.4+.6*Math.sin(g*.5)),I=-f;e.push(b,r,f,b,r,I);const m=h*Math.cos(g)*.5,z=Math.sin(g);o.push(m,z,.6,m,z,-.6)}for(let w=0;w<y;w++){const g=i+w*2,b=g+1,r=g+2,f=g+3;n.push(g,b,r,b,f,r)}},a=h=>{const i=e.length/3,y=h*.008,u=h*.044,A=-.004,p=-.064,w=.012;e.push(y-w*.5,A,.006,y+w*.5,A,.006,u-w*.65,p,.01,u+w*.65,p,.01),o.push(0,0,1,0,0,1,0,0,1,0,0,1),n.push(i,i+2,i+1,i+1,i+2,i+3)};s(1),s(-1),a(1),a(-1);const c=t.geo(new At);return c.setAttribute("position",new Ut(e,3)),c.setAttribute("normal",new Ut(o,3)),c.setIndex(n),c.computeVertexNormals(),c}function Qo(t,e){const o=new it;o.name="tree-ornaments";const n=[],s=[],a=[],c=[],h=[],i=[7,7,6,5,4,4,3];let y=0;for(let m=0;m<i.length;m++){const z=Wt[m],l=i[m],d=new Set;for(let S=0;S<l;S++){let x=Math.round((S+m%2*.35)/l*z.lobes)%z.lobes;for(;d.has(x);)x=(x+1)%z.lobes;d.add(x);const O=z.twist+x/z.lobes*Pt,B=Ot(z,O,.96),G=1-m*.042,Z=(.068+t()*.018)*G,M=B.x*.992,W=B.y-(m===0?.004:.02),P=B.z*.992,j=Math.sin(O),L=Math.cos(O),R=M+j*.014,N=W-Z*.88,Y=P+L*.014,F={x:R,y:N,z:Y,r:Z},D=y%3;D===0?n.push(F):D===1?s.push(F):a.push(F),c.push({x:R,y:N+Z*.92,z:Y,scale:Z}),y++}if(m>=1&&m<=5){let S=0;for(let x=0;x<z.lobes&&S<2;x++){if(d.has(x)||(x+m)%2!==0)continue;const O=z.twist+x/z.lobes*Pt,B=Ot(z,O,.84);h.push({x:B.x*1.028,y:B.y+z.snowLift*.65+.012,z:B.z*1.028,theta:O,scale:.96-m*.06}),S++}}}const u=e.geo(new Lt(1,10,7)),A=e.mat(new Q({color:15385972,metalness:.88,roughness:.18,emissive:3875846,emissiveIntensity:.05})),p=e.mat(new Q({color:11082279,metalness:.28,roughness:.3,emissive:2884873,emissiveIntensity:.05})),w=e.mat(new Q({color:16182489,metalness:.18,roughness:.24,emissive:3023637,emissiveIntensity:.04})),g=(m,z)=>{const l=new De(u,z,m.length),d=new Ke;for(let S=0;S<m.length;S++){const x=m[S];d.position.set(x.x,x.y,x.z),d.scale.setScalar(x.r),d.updateMatrix(),l.setMatrixAt(S,d.matrix)}l.instanceMatrix.needsUpdate=!0,l.castShadow=!0,l.receiveShadow=!0,o.add(l)};g(n,A),g(s,p),g(a,w);const b=e.geo(new dt(.24,.3,.28,6)),r=e.mat(new Q({color:15253862,metalness:.9,roughness:.22})),f=new De(b,r,c.length),I=new Ke;for(let m=0;m<c.length;m++){const z=c[m];I.position.set(z.x,z.y,z.z),I.scale.setScalar(z.scale),I.updateMatrix(),f.setMatrixAt(m,I.matrix)}if(f.instanceMatrix.needsUpdate=!0,o.add(f),h.length>0){const m=Jo(e),z=e.mat(new Q({color:15912829,metalness:.72,roughness:.28,emissive:3876360,emissiveIntensity:.06,side:To})),l=new De(m,z,h.length);for(let d=0;d<h.length;d++){const S=h[d];I.position.set(S.x,S.y,S.z),I.rotation.set(-.28,S.theta,0),I.scale.setScalar(S.scale),I.updateMatrix(),l.setMatrixAt(d,I.matrix)}l.instanceMatrix.needsUpdate=!0,o.add(l)}return{group:o,materials:[A,p,w]}}function ko(t){const e=new it;e.name="tree-star-topper",e.position.set(0,3.96,0);const o=t.geo(new dt(.028,.062,.16,10)),n=t.mat(new Q({color:16768122,metalness:.86,roughness:.18,emissive:16756274,emissiveIntensity:.22})),s=new v(o,n);s.position.y=-.2,e.add(s);const a=.29,c=.125,h=.105,i=[];for(let r=0;r<10;r++){const f=r*Math.PI/5,I=r%2===0?a:c;i.push([Math.sin(f)*I,Math.cos(f)*I,0])}const y=[];for(let r=0;r<10;r++){const f=i[r],I=i[(r+1)%10];y.push(0,0,h,I[0],I[1],I[2],f[0],f[1],f[2]),y.push(0,0,-h,f[0],f[1],f[2],I[0],I[1],I[2])}const u=t.geo(new At);u.setAttribute("position",new Ut(y,3)),u.computeVertexNormals();const A=new v(u,n);A.castShadow=!1,e.add(A);const p={uTime:{value:0},uStrength:{value:.18},uScale:{value:1}},w=t.geo(new We(1.85,1.85)),g=t.mat(new Nt({uniforms:p,transparent:!0,depthWrite:!1,blending:Gt,vertexShader:`
        uniform float uScale;
        varying vec2 vUv;
        void main() {
          vUv = uv * 2.0 - 1.0;
          vec4 mvCenter = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          mvCenter.z += 0.14;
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
          float slowRot = uTime * 0.18;
          // 4 primary soft diffraction rays + 4 gentler diagonal rays
          float r4 = pow(abs(cos((ang + slowRot) * 2.0)), 14.0);
          float r4b = pow(abs(sin((ang - slowRot * 0.7) * 2.0)), 18.0) * 0.55;
          float rays = (r4 + r4b) * exp(-d * 3.8) * (1.0 - smoothstep(0.65, 1.0, d));

          float core = exp(-d * d * 24.0) * 0.95;
          float halo = exp(-d * 4.2) * (1.0 - smoothstep(0.55, 1.0, d)) * 0.62;

          float intensity = (core + halo + rays * 0.95) * uStrength;
          vec3 col = mix(vec3(1.0, 0.64, 0.20), vec3(1.0, 0.95, 0.78), clamp(core * 1.1 + rays * 0.4, 0.0, 1.0));
          gl_FragColor = vec4(col, clamp(intensity, 0.0, 1.0));
        }
      `})),b=new v(w,g);return b.renderOrder=4,e.add(b),{group:e,starMesh:A,starMat:n,haloUniforms:p}}function tn(t,e,o,n){const s=t?36:70,a=new Float32Array(s*4),c=new Float32Array(s*3),h=new Float32Array(s);for(let p=0;p<s;p++){const w=o(),g=o()*Pt,b=J.lerp(1.68,.45,w)+(o()-.5)*.36,r=.045+o()*.055;a[p*4+0]=g,a[p*4+1]=Math.max(.32,b),a[p*4+2]=w,a[p*4+3]=r,c[p*3+0]=Math.sin(g)*b,c[p*3+1]=.25+w*4.05,c[p*3+2]=Math.cos(g)*b,h[p]=.26+o()*.28}const i=n.geo(new At);i.setAttribute("position",new ct(c,3)),i.setAttribute("aSeed",new ct(a,4)),i.setAttribute("aSize",new ct(h,1));const y={uMap:{value:e},uTime:{value:0},uIgnition:{value:0},uEffectBoost:{value:0},uPointScale:{value:1}},u=n.mat(new Nt({uniforms:y,transparent:!0,depthWrite:!1,blending:Gt,vertexShader:`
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
      `})),A=new de(i,u);return A.renderOrder=4,A.name="tree-stardust",{points:A,uniforms:y}}function en({compact:t=!1}={}){const e=Vo(20251225),o=[],n=[],s=[],a={geo:P=>(o.push(P),P),mat:P=>(n.push(P),P),tex:P=>(s.push(P),P)},c=new it;c.name="christmas-tree",c.add(qo(a)),c.add(Zo(a));const h=a.mat(new Q({vertexColors:!0,roughness:.78,metalness:.03,emissive:new q(3811851),emissiveIntensity:0})),i=new q(2045526),y=new q(3943964),u=a.mat(new Q({vertexColors:!0,roughness:.68,metalness:.04,emissive:i.clone(),emissiveIntensity:.09})),A=new it;A.name="tree-foliage";for(let P=0;P<Wt.length;P++)A.add(jo(Wt[P],P,h,a)),A.add(Ko(Wt[P],P,u,a));c.add(A);const p=a.tex(Yo()),w=$o(t,p,e,a);c.add(w.group);const g=Qo(e,a);c.add(g.group);const b=ko(a);c.add(b.group);const r=tn(t,p,e,a);c.add(r.points);const f=a.geo(new dt(.18,1.48,to-.05,12,1)),I=a.mat(new _t({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})),m=new v(f,I);m.position.y=(to-.05)*.5,m.userData.hotspotId="tree",m.name="tree-hit-target",c.add(m);const z=t?1.75:2,l=()=>{const P=typeof window<"u"&&window.innerHeight||800,j=typeof window<"u"?Math.min(window.devicePixelRatio||1,z):1;return P*j/900};let d=l();const S=()=>{d=l()};typeof window<"u"&&window.addEventListener("resize",S,{passive:!0});let x=!1,O=-1,B=0;const G=1.85;function Z(){x=!0,O=B}function M(P=0,j=0,L=0){B=P;const R=J.clamp(j,0,1),N=J.clamp(L,0,1);let Y=-1,F=0,D=0,C=0;if(x){const U=P-O;if(U>=G||U<0)x=!1;else{const $=U/G;Y=-.08+$*1.24,F=Math.sin(Math.min(1,$/.85)*Math.PI);const k=Math.abs($-.74);D=Math.exp(-k*k*55),C=Math.sin($*Math.PI)}}w.bulbUniforms.uTime.value=P,w.bulbUniforms.uIgnition.value=R,w.bulbUniforms.uProgress.value=N,w.bulbUniforms.uWavePos.value=Y,w.bulbUniforms.uWaveStrength.value=F,w.glowUniforms.uTime.value=P,w.glowUniforms.uIgnition.value=R,w.glowUniforms.uProgress.value=N,w.glowUniforms.uPointScale.value=d,w.glowUniforms.uWavePos.value=Y,w.glowUniforms.uWaveStrength.value=F,h.emissiveIntensity=N*.22+F*.09,u.emissive.copy(i).lerp(y,R*.85),u.emissiveIntensity=.09+R*.06+F*.06;const _=.04+N*.16+F*.12;for(let U=0;U<g.materials.length;U++)g.materials[U].emissiveIntensity=_;const H=J.smoothstep(N,.78,1),V=.5+.5*Math.sin(P*2);b.starMesh.rotation.y=Math.sin(P*.65)*.16,b.group.scale.setScalar(1+D*.16),b.starMat.emissiveIntensity=.2+V*.08+H*(1.42+V*.24)+D*.95,b.haloUniforms.uTime.value=P,b.haloUniforms.uStrength.value=.16+V*.05+H*(.98+V*.14)+D*.58,b.haloUniforms.uScale.value=.84+H*.42+D*.3,r.uniforms.uTime.value=P,r.uniforms.uIgnition.value=R,r.uniforms.uEffectBoost.value=C,r.uniforms.uPointScale.value=d}function W(){typeof window<"u"&&window.removeEventListener("resize",S);for(let P=0;P<o.length;P++)o[P].dispose();for(let P=0;P<n.length;P++)n[P].dispose();for(let P=0;P<s.length;P++)s[P].dispose()}return{group:c,hitTarget:m,update:M,triggerEffect:Z,dispose:W}}const oe=7.85;function Ft(t,e,o){const n=Math.max(0,Math.min(1,(o-t)/(e-t)));return n*n*(3-2*n)}function xt(t,e){const o=Math.hypot(t,e);if(o<=1.55)return 0;const n=Ft(1.55,2.85,o),s=1-Ft(6.6,7.85,o)*.45,a=Ft(-.6,-5.8,e)*.3,c=Math.sin(t*.46+.65)*Math.cos(e*.44-.3)*.13+Math.sin((t-e)*.31+1.15)*.08+Math.cos(o*.72-.4)*.045;let h=(a+c+.055)*n*s;const i=Ft(6.95,7.85,o);h-=i*.24;const y=Math.hypot(t-1.48,e-1.68),u=1-Ft(.68,1.55,y);h=h*(1-u*.76)+.02*(u*.76);const A=Math.hypot(t+3.2,e+2.1),p=1-Ft(1.15,2.25,A);return h=h*(1-p*.88)+.17*(p*.88),h}function on(t,e){const n=(xt(t+.12,e)-xt(t-.12,e))/.24,s=(xt(t,e+.12)-xt(t,e-.12))/(2*.12);return new gt(-n,1,-s).normalize()}function nn(t,e,o="rgba(0,0,0,0)",n=128){const s=document.createElement("canvas");s.width=n,s.height=n;const a=s.getContext("2d"),c=n/2,h=a.createRadialGradient(c,c,0,c,c,c);h.addColorStop(0,t),h.addColorStop(.42,e),h.addColorStop(1,o),a.fillStyle=h,a.fillRect(0,0,n,n);const i=new Ie(s);return i.colorSpace=Ce,i}function sn(t=256){const e=document.createElement("canvas");e.width=t,e.height=t;const o=e.getContext("2d"),n=o.createImageData(t,t),s=n.data;let a=918273;const c=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let i=0;i<s.length;i+=4){const y=175+Math.floor((c()-.5)*42),u=c()>.978?255:y;s[i]=u,s[i+1]=u,s[i+2]=Math.min(255,u+8),s[i+3]=255}o.putImageData(n,0,0);const h=new Ie(e);return h.wrapS=Qe,h.wrapT=Qe,h.repeat.set(7,7),h}function an(t=96){const e=document.createElement("canvas");e.width=t,e.height=t;const o=e.getContext("2d"),n=t*.5,s=o.createRadialGradient(n,n,t*.04,n,n,n);s.addColorStop(0,"rgba(235, 240, 248, 0.72)"),s.addColorStop(.48,"rgba(210, 222, 238, 0.34)"),s.addColorStop(1,"rgba(190, 205, 225, 0)"),o.fillStyle=s,o.fillRect(0,0,t,t);const a=new Ie(e);return a.colorSpace=Ce,a}function yo(t,e,o){t.traverse(n=>{n.isMesh&&(n.userData.hotspotId=e,o.push(n))})}function rn(t,e,o){const n=new it;n.name="SnowIsland";const s=t?52:72,a=t?24:34,c=1+a*s,h=new Float32Array(c*3),i=new Float32Array(c*2),y=new Float32Array(c*3),u=new q("#eef4fc"),A=new q("#f7faff"),p=new q("#ceddf0"),w=new q("#d7e5f5"),g=new q;h[0]=0,h[1]=xt(0,0),h[2]=0,i[0]=.5,i[1]=.5,y[0]=u.r,y[1]=u.g,y[2]=u.b;let b=1;for(let C=1;C<=a;C++){const _=C/a,H=oe*(.12*_+.88*Math.pow(_,1.08));for(let V=0;V<s;V++){const U=V/s*Math.PI*2,$=Math.cos(U)*H,k=Math.sin(U)*H,rt=xt($,k);h[b*3]=$,h[b*3+1]=rt,h[b*3+2]=k,i[b*2]=.5+$/(oe*2),i[b*2+1]=.5+k/(oe*2);const at=Ft(-.08,.36,rt),E=Ft(6.2,oe,H);g.copy(p).lerp(A,.38+at*.62),g.lerp(w,E*.45),y[b*3]=g.r,y[b*3+1]=g.g,y[b*3+2]=g.b,b++}}const r=[];for(let C=0;C<s;C++){const _=(C+1)%s;r.push(0,1+_,1+C)}for(let C=1;C<a;C++){const _=1+(C-1)*s,H=1+C*s;for(let V=0;V<s;V++){const U=(V+1)%s,$=_+V,k=_+U,rt=H+V,at=H+U;r.push($,k,at),r.push($,at,rt)}}const f=e(new At);f.setAttribute("position",new ct(h,3)),f.setAttribute("uv",new ct(i,2)),f.setAttribute("color",new ct(y,3)),f.setIndex(r),f.computeVertexNormals();const I=e(new Q({vertexColors:!0,roughness:.78,metalness:.04,bumpMap:o,bumpScale:.035,roughnessMap:o})),m=new v(f,I);m.receiveShadow=!0,n.add(m);const z=[{rScale:1,yOff:0,col:new q("#d8e6f5")},{rScale:1.018,yOff:-.14,col:new q("#c3d5ea")},{rScale:.992,yOff:-.34,col:new q("#97abc4")},{rScale:.945,yOff:-.58,col:new q("#3b495c")},{rScale:.855,yOff:-1.05,col:new q("#273242")},{rScale:.68,yOff:-1.52,col:new q("#1a2230")}],l=z.length*s+1,d=new Float32Array(l*3),S=new Float32Array(l*3);let x=0;for(let C=0;C<z.length;C++){const _=z[C];for(let H=0;H<s;H++){const V=H/s*Math.PI*2,U=Math.cos(V),$=Math.sin(V),k=U*oe,rt=$*oe,at=xt(k,rt),E=C===0?0:C<=2?Math.sin(V*9+.5)*.045+Math.cos(V*5)*.03:Math.sin(V*11+C*1.1)*.075,X=oe*_.rScale+E,tt=C===0?0:C===2?Math.sin(V*7+1.2)*.055:Math.cos(V*6-C)*.03;d[x*3]=U*X,d[x*3+1]=at+_.yOff+tt,d[x*3+2]=$*X,S[x*3]=_.col.r,S[x*3+1]=_.col.g,S[x*3+2]=_.col.b,x++}}const O=x;d[x*3]=0,d[x*3+1]=-1.78,d[x*3+2]=0,S[x*3]=.08,S[x*3+1]=.11,S[x*3+2]=.16;const B=[];for(let C=0;C<z.length-1;C++){const _=C*s,H=(C+1)*s;for(let V=0;V<s;V++){const U=(V+1)%s,$=_+V,k=_+U,rt=H+V,at=H+U;B.push($,k,at),B.push($,at,rt)}}const G=(z.length-1)*s;for(let C=0;C<s;C++){const _=(C+1)%s;B.push(G+C,G+_,O)}const Z=e(new At);Z.setAttribute("position",new ct(d,3)),Z.setAttribute("color",new ct(S,3)),Z.setIndex(B),Z.computeVertexNormals();const M=e(new Q({vertexColors:!0,roughness:.9,metalness:.02,flatShading:!1})),W=new v(Z,M);W.receiveShadow=!0,n.add(W);const P=t?90:170,j=new Float32Array(P*3),L=new Float32Array(P);let R=445566;const N=()=>(R=R*1664525+1013904223>>>0,R/4294967296);for(let C=0;C<P;C++){const _=N()*Math.PI*2,H=.7+Math.sqrt(N())*6.5,V=Math.cos(_)*H,U=Math.sin(_)*H;j[C*3]=V,j[C*3+1]=xt(V,U)+.025,j[C*3+2]=U,L[C]=N()*Math.PI*2}const Y=e(new At);Y.setAttribute("position",new ct(j,3)),Y.setAttribute("aPhase",new ct(L,1));const F=e(new Nt({uniforms:{uTime:{value:0},uIgnition:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:Gt})),D=new de(Y,F);return n.add(D),{islandGroup:n,glintMat:F}}function cn(t,e,o,n){const{id:s,pos:a,rotY:c,size:h,boxColor:i,boxRough:y,boxMetal:u,ribbonColor:A,ribbonMetal:p}=t,[w,g,b]=h,r=xt(a[0],a[2]),f=new it;f.name=`Gift_${s}`,f.position.set(a[0],r,a[2]),f.rotation.y=c;const I=e(new Ve(Math.max(w,b)*.92,24)),m=e(new _t({map:o,color:new q("#ffcf78"),transparent:!0,opacity:0,depthWrite:!1,blending:Gt})),z=new v(I,m);z.rotation.x=-Math.PI/2,z.position.y=.015,f.add(z);const l=new it;f.add(l);const d=e(new Q({color:new q(i),roughness:y,metalness:u,emissive:new q(i),emissiveIntensity:.02})),S=e(new Q({color:new q(A),roughness:.3,metalness:p,emissive:new q(A),emissiveIntensity:.04})),x=g*.78,O=e(new ot(w,x,b)),B=new v(O,d);B.position.y=x*.5,B.castShadow=!0,B.receiveShadow=!0,l.add(B);const G=Math.min(w,b)*.17,Z=e(new ot(G,x+.008,b+.014)),M=new v(Z,S);M.position.y=x*.5,l.add(M);const W=e(new ot(w+.014,x+.008,G)),P=new v(W,S);P.position.y=x*.5,l.add(P);const j=new it;j.position.y=x,l.add(j);const L=g*.26,R=w+.042,N=b+.042,Y=e(new ot(R,L,N)),F=new v(Y,d);F.position.y=L*.42,F.castShadow=!0,F.receiveShadow=!0,j.add(F);const D=e(new ot(G*1.04,L+.012,N+.014)),C=new v(D,S);C.position.y=L*.42,j.add(C);const _=e(new ot(R+.014,L+.012,G*1.04)),H=new v(_,S);H.position.y=L*.42,j.add(H);const V=L*.92+.015,U=new it;U.position.y=V,j.add(U);const $=e(new Lt(G*.52,10,8)),k=new v($,S);k.scale.set(1.1,.85,1.1),k.position.y=.025,U.add(k);const rt=e(new ze(G*.92,G*.27,8,18)),at=[{yRot:0,tilt:.46,scaleX:1.25,scaleY:.72,scaleZ:.62,rOff:G*.82},{yRot:Math.PI,tilt:.46,scaleX:1.25,scaleY:.72,scaleZ:.62,rOff:G*.82},{yRot:Math.PI*.5,tilt:.54,scaleX:1.05,scaleY:.64,scaleZ:.56,rOff:G*.7},{yRot:-Math.PI*.5,tilt:.54,scaleX:1.05,scaleY:.64,scaleZ:.56,rOff:G*.7}];for(const X of at){const tt=new it;tt.rotation.y=X.yRot;const nt=new v(rt,S);nt.scale.set(X.scaleX,X.scaleY,X.scaleZ),nt.position.set(X.rOff,.048,0),nt.rotation.z=X.tilt,nt.castShadow=!0,tt.add(nt),U.add(tt)}const E=e(new ot(G*.72,.012,Math.min(w,b)*.34));for(const X of[-1,1]){const tt=new v(E,S);tt.position.set(X*G*.55,.012,X*G*.85),tt.rotation.y=X*.52,tt.rotation.x=.08*X,U.add(tt)}return yo(l,s,n),{id:s,root:f,body:l,lidGroup:j,boxMat:d,auraMat:m,basePos:new gt(a[0],r,a[2]),height:g,hoverFactor:0,effectTimer:-1,effectDelay:0}}function ln(t,e,o,n,s){const h=xt(-3.2,-2.1),i=new it;i.name="CozyCabin",i.position.set(-3.2,h,-2.1),i.rotation.y=.72;const y=e(new Q({color:"#4d2f1f",roughness:.86,metalness:.04})),u=e(new Q({color:"#784a2d",roughness:.82,metalness:.04})),A=e(new Q({color:"#8f5b38",roughness:.78,metalness:.05})),p=e(new Q({color:"#3b2419",roughness:.88,metalness:.05})),w=e(new Q({color:"#6b727d",roughness:.92,metalness:.04})),g=e(new Q({color:"#eef5fc",roughness:.72,metalness:.05})),b=e(new Q({color:"#ccebff",roughness:.16,metalness:.12,transparent:!0,opacity:.82})),r=e(new Q({color:"#242930",roughness:.52,metalness:.65})),f=e(new Q({color:"#dfb152",roughness:.34,metalness:.72})),I=e(new Q({color:"#ffce78",emissive:new q("#ff9d3b"),emissiveIntensity:.35,roughness:.25,metalness:.05})),m=e(new Q({color:"#ffe09e",emissive:new q("#ffb14a"),emissiveIntensity:.35,roughness:.2})),z=1.85,l=1.18,d=1.55,S=e(new ot(z+.18,.36,d+.2)),x=new v(S,w);x.position.y=.02,x.receiveShadow=!0,x.castShadow=!0,i.add(x);const O=e(new ot(z-.06,l,d-.06)),B=new v(O,y);B.position.y=.2+l*.5,B.castShadow=!0,B.receiveShadow=!0,i.add(B);const G=.088,Z=7,M=e(new dt(G,G,z+.26,8));M.rotateZ(Math.PI/2);const W=e(new dt(G,G,d+.26,8));W.rotateX(Math.PI/2);for(let st=0;st<Z;st++){const lt=.26+st*(l/Z),St=st%2===0?u:A,Tt=new v(M,St);Tt.position.set(0,lt,d*.5),Tt.castShadow=!0,Tt.receiveShadow=!0,i.add(Tt);const yt=new v(M,St);yt.position.set(0,lt,-d*.5),yt.castShadow=!0,yt.receiveShadow=!0,i.add(yt);const qt=lt+G*.42;if(qt<.22+l){const Zt=new v(W,St);Zt.position.set(-z*.5,qt,0),Zt.castShadow=!0,i.add(Zt);const Rt=new v(W,St);Rt.position.set(z*.5,qt,0),Rt.castShadow=!0,i.add(Rt)}}const P=new Be;P.moveTo(-z*.52,0),P.lineTo(z*.52,0),P.lineTo(0,.86),P.closePath();const j=e(new Oe(P,{depth:d,bevelEnabled:!1}));j.translate(0,0,-d*.5);const L=new v(j,u);L.position.y=.2+l-.02,L.castShadow=!0,L.receiveShadow=!0,i.add(L);const R=new it;R.position.y=.2+l,i.add(R);const N=Math.atan2(.86,z*.52),Y=Math.hypot(.86,z*.52)+.34,F=d+.58,D=e(new ot(Y,.09,F)),C=e(new ot(Y+.08,.17,F+.1)),_=e(new dt(.095,.085,F+.1,10));_.rotateX(Math.PI/2);for(const st of[-1,1]){const lt=new it;lt.position.set(0,.88,0),lt.rotation.z=st*-N;const St=new v(D,p);St.position.set(st*(Y*.48),-.02,0),St.castShadow=!0,St.receiveShadow=!0,lt.add(St);const Tt=new v(C,g);Tt.position.set(st*(Y*.48),.105,0),Tt.castShadow=!0,Tt.receiveShadow=!0,lt.add(Tt);const yt=new v(_,g);yt.position.set(st*(Y*.96),.075,0),yt.scale.set(1.15,.95,1),lt.add(yt);const qt=t?5:7,Zt=e(new ue(.024,.15,5));for(let Rt=0;Rt<qt;Rt++){const Le=((Rt+.5)/qt-.5)*(F-.25),Se=.72+Rt*37%10*.065,Re=new v(Zt,b),Po=st*(Math.cos(N)*Y*.95),zo=.88-Math.sin(N)*Y*.95-.05;Re.position.set(Po,zo-.06*Se,Le),Re.rotation.x=Math.PI,Re.scale.set(1,Se,1),R.add(Re)}R.add(lt)}const H=e(new dt(.135,.135,F+.12,12));H.rotateX(Math.PI/2);const V=new v(H,g);V.position.set(0,.97,0),V.scale.set(1.25,.85,1),V.castShadow=!0,R.add(V);const U=d*.5+.28,$=e(new ot(1.12,.16,.58)),k=new v($,y);k.position.set(-.22,.14,U),k.castShadow=!0,k.receiveShadow=!0,i.add(k);const rt=e(new ot(.76,.1,.24)),at=new v(rt,A);at.position.set(-.22,.05,U+.34),at.receiveShadow=!0,i.add(at);const E=e(new dt(.042,.048,.96,7));for(const st of[-.68,.24]){const lt=new v(E,y);lt.position.set(st,.68,U+.2),lt.castShadow=!0,i.add(lt)}const X=e(new ot(1.06,.07,.09)),tt=new v(X,y);tt.position.set(-.22,1.14,U+.2),i.add(tt);const nt=e(new ot(1.18,.09,.64)),ut=new v(nt,p);ut.position.set(-.22,1.21,U+.02),ut.rotation.x=.22,ut.castShadow=!0,i.add(ut);const Ct=e(new ot(1.22,.11,.66)),ft=new v(Ct,g);ft.position.set(-.22,1.29,U+.02),ft.rotation.x=.22,i.add(ft);const vt=e(new ot(.56,.88,.08)),ht=new v(vt,p);ht.position.set(-.26,.64,d*.5+.05),i.add(ht);const bt=e(new ot(.46,.8,.07)),$t=new v(bt,A);$t.position.set(-.26,.63,d*.5+.07),i.add($t);const Et=e(new Lt(.028,8,8)),fe=new v(Et,f);fe.position.set(-.1,.58,d*.5+.12),i.add(fe);const he=e(new Q({color:"#1f5e3b",roughness:.82})),Mt=e(new Q({color:"#b81d2c",roughness:.55})),Te=e(new ze(.1,.032,7,14)),pe=new v(Te,he);pe.position.set(-.26,.78,d*.5+.115),i.add(pe);const Jt=e(new Lt(.032,7,7)),Ht=new v(Jt,Mt);Ht.position.set(-.26,.68,d*.5+.125),Ht.scale.set(1.4,.85,.7),i.add(Ht);const Dt=new it;Dt.position.set(.08,1.02,U+.19),i.add(Dt);const Ae=e(new dt(.01,.01,.13,5)),we=new v(Ae,r);we.position.y=.06,Dt.add(we);const ae=e(new ue(.075,.065,6)),me=new v(ae,r);me.position.y=-.01,Dt.add(me);const Ge=e(new dt(.052,.044,.11,6)),ge=new v(Ge,m);ge.position.y=-.09,Dt.add(ge);const ie=e(new dt(.058,.042,.028,6)),ve=new v(ie,r);ve.position.y=-.155,Dt.add(ve);const ye=e(new Ne({map:o,color:new q("#ffbe66"),transparent:!0,opacity:.2,depthWrite:!1,blending:Gt})),Qt=new He(ye);Qt.position.set(0,-.09,0),Qt.scale.set(.62,.62,1),Dt.add(Qt);function kt(st,lt,St,Tt=0){const yt=new it;yt.position.set(St[0],St[1],St[2]),yt.rotation.y=Tt;const qt=new v(e(new ot(st+.09,lt+.09,.07)),p);yt.add(qt);const Zt=new v(e(new We(st,lt)),I);Zt.position.z=.038,yt.add(Zt);const Rt=new v(e(new ot(.032,lt+.02,.03)),p);Rt.position.z=.045,yt.add(Rt);const qe=new v(e(new ot(st+.02,.032,.03)),p);qe.position.z=.045,yt.add(qe);const Le=new v(e(new ot(st+.14,.055,.12)),y);Le.position.set(0,-lt*.5-.04,.03),yt.add(Le);const Se=new v(e(new ot(st+.13,.048,.11)),g);Se.position.set(0,-lt*.5-.005,.04),yt.add(Se),i.add(yt)}kt(.42,.42,[.46,.78,d*.5+.06],0),kt(.56,.46,[z*.5+.06,.78,.02],Math.PI/2),kt(.42,.38,[-z*.5-.06,.78,-.05],-Math.PI/2);const be=new v(e(new ze(.145,.028,7,16)),p);be.position.set(0,.2+l+.34,d*.5+.035),i.add(be);const Me=new v(e(new Ve(.138,16)),I);Me.position.set(0,.2+l+.34,d*.5+.03),i.add(Me);const Bt=e(new _t({map:o,color:new q("#ffaa4c"),transparent:!0,opacity:.1,depthWrite:!1,blending:Gt})),Vt=new v(e(new We(2.1,1.8)),Bt);Vt.rotation.x=-Math.PI/2,Vt.position.set(.15,.035,d*.5+1.05),i.add(Vt);const re=new v(e(new We(1.75,1.55)),Bt);re.rotation.x=-Math.PI/2,re.position.set(z*.5+.85,.035,.05),i.add(re);const te=-.44,Yt=-.22,Xe=e(new ot(.36,1.15,.36)),T=new v(Xe,w);T.position.set(te,1.75,Yt),T.castShadow=!0,i.add(T);const et=e(new ot(.44,.1,.44)),K=new v(et,w);K.position.set(te,2.34,Yt),i.add(K);const pt=e(new ot(.45,.065,.45)),wt=new v(pt,g);wt.position.set(te,2.41,Yt),i.add(wt);const mt=e(new ot(.24,.04,.24)),zt=e(new _t({color:"#181416"})),It=new v(mt,zt);It.position.set(te,2.445,Yt),i.add(It),i.traverse(st=>{st.isMesh&&st!==Vt&&st!==re&&(st.userData.hotspotId="cabin",s.push(st))});const ee=new gt(te,2.48,Yt),Xt=[],xe=t?8:11;for(let st=0;st<xe+5;st++){const lt=st>=xe,St=e(new Ne({map:n,color:new q("#dfe8f5"),transparent:!0,opacity:0,depthWrite:!1})),Tt=new He(St);i.add(Tt),Xt.push({sprite:Tt,mat:St,isExtra:lt,age:lt?99:st/xe*4.4,life:4.4+st%3*.45,driftX:.14+st%4*.05,driftZ:-.06+(st+1)%3*.06,wobblePhase:st*1.37})}return{cabinRoot:i,windowMat:I,lanternGlassMat:m,porchHalo:Qt,porchHaloMat:ye,spillMat:Bt,smokeOrigin:ee,smokePuffs:Xt,effectTimer:-1,hoverFactor:0,porchWorldPos:new gt(-3.2+.55,h+.9,-2.1+.65)}}function dn(t,e){const o=new it;o.name="LampPathFences";const n=t(new Q({color:"#212730",roughness:.45,metalness:.72})),s=t(new Q({color:"#eef5fc",roughness:.75,metalness:.04})),a=t(new Q({color:"#88a4bd",emissive:new q("#ffb347"),emissiveIntensity:.05,roughness:.22,metalness:.08})),c=t(new _t({color:"#fff2cc"})),h=2.9,i=-.5,y=xt(h,i),u=new it;u.position.set(h,y,i),u.rotation.y=-.45,o.add(u);const A=new v(t(new dt(.16,.22,.28,8)),n);A.position.y=.06,A.castShadow=!0,u.add(A);const p=new v(t(new dt(.11,.15,.24,8)),n);p.position.y=.28,u.add(p);const w=new v(t(new dt(.045,.072,1.85,8)),n);w.position.y=1.28,w.castShadow=!0,u.add(w);const g=new v(t(new ze(.075,.022,6,12)),n);g.rotation.x=Math.PI/2,g.position.y=1.98,u.add(g);const b=new v(t(new ot(.28,.036,.036)),n);b.position.set(-.08,2.02,0),u.add(b);const r=2.22,f=new v(t(new dt(.14,.08,.08,6)),n);f.position.y=r-.14,u.add(f);const I=new v(t(new dt(.165,.115,.34,6)),a);I.position.y=r+.04,u.add(I);const m=new v(t(new Lt(.045,8,8)),c);m.position.y=r+.03,u.add(m);const z=t(new dt(.011,.011,.36,5));for(let F=0;F<6;F++){const D=F/6*Math.PI*2,C=new v(z,n);C.position.set(Math.cos(D)*.145,r+.04,Math.sin(D)*.145),C.rotation.z=-Math.cos(D)*.14,C.rotation.x=Math.sin(D)*.14,u.add(C)}const l=new v(t(new ue(.22,.17,6)),n);l.position.y=r+.29,l.castShadow=!0,u.add(l);const d=new v(t(new ue(.21,.14,7)),s);d.position.y=r+.34,d.scale.set(1.06,.85,1.06),u.add(d);const S=new v(t(new Lt(.035,7,7)),n);S.position.y=r+.42,u.add(S);const x=t(new Ne({map:e,color:new q("#ffbe60"),transparent:!0,opacity:.04,depthWrite:!1,blending:Gt})),O=new He(x);O.position.set(0,r+.04,0),O.scale.set(1.55,1.55,1),u.add(O);const B=t(new _t({map:e,color:new q("#ffb555"),transparent:!0,opacity:.02,depthWrite:!1,blending:Gt})),G=new v(t(new Ve(1.75,24)),B);G.rotation.x=-Math.PI/2,G.position.y=.03,u.add(G);const Z=[[2.32,2.38,.26,.18],[2.52,1.72,.24,-.12],[2.48,1.04,.27,.25],[2.32,.36,.25,-.22],[2.16,-.34,.27,.14],[1.92,-1.02,.24,.42],[1.46,-1.62,.27,-.3],[.82,-2.02,.25,.18],[.1,-2.18,.26,-.16],[-.62,-2.08,.25,.35],[-1.3,-1.78,.27,-.12],[-1.88,-1.32,.25,.22]],M=t(new Q({color:"#6b7584",roughness:.9,metalness:.04})),W=t(new Q({color:"#7a736c",roughness:.88,metalness:.04})),P=t(new dt(1,1.08,.09,7)),j=new gt(0,1,0);Z.forEach(([F,D,C,_],H)=>{const V=xt(F,D),U=new v(P,H%2===0?M:W);U.position.set(F,V+.015,D),U.scale.set(C*1.15,1,C*.88);const $=on(F,D),k=new Ao().setFromUnitVectors(j,$);U.quaternion.copy(k),U.rotateY(_),U.receiveShadow=!0,o.add(U)});const L=t(new Q({color:"#654632",roughness:.88,metalness:.02})),R=t(new dt(.052,.062,.62,6)),N=t(new Lt(.068,8,6));function Y(F){const D=new it;for(let C=0;C<F.length;C++){const[_,H]=F[C],V=xt(_,H),U=new v(R,L);U.position.set(_,V+.24,H),U.rotation.z=(C%2*2-1)*.04,U.castShadow=!0,D.add(U);const $=new v(N,s);if($.position.set(_,V+.56,H),$.scale.set(1.15,.65,1.15),D.add($),C<F.length-1){const[k,rt]=F[C+1],at=xt(k,rt),E=new gt(_,V,H),X=new gt(k,at,rt),tt=E.distanceTo(X),nt=E.clone().add(X).multiplyScalar(.5),ut=Math.atan2(k-_,rt-H),Ct=-Math.atan2(at-V,Math.hypot(k-_,rt-H));for(const ft of[.22,.42]){const vt=new v(t(new ot(.055,.065,tt)),L);if(vt.position.set(nt.x,nt.y+ft,nt.z),vt.rotation.order="YXZ",vt.rotation.y=ut,vt.rotation.x=Ct,vt.castShadow=!0,D.add(vt),ft>.35){const ht=new v(t(new ot(.072,.042,tt*.94)),s);ht.position.set(nt.x,nt.y+ft+.045,nt.z),ht.rotation.order="YXZ",ht.rotation.y=ut,ht.rotation.x=Ct,D.add(ht)}}}}o.add(D)}return Y([[-1.45,-4.35],[-.58,-4.55],[.32,-4.52],[1.18,-4.3]]),Y([[2.65,-3.72],[3.42,-3.22],[4.04,-2.54]]),{envGroup:o,lanternGlassMat:a,filamentMat:c,lampHalo:O,lampHaloMat:x,lampPoolMat:B}}function un(t,e,o){const a=xt(-1.6,1.55),c=new it;c.name="WishMailbox",c.position.set(-1.6,a,1.55),c.rotation.y=.28;const h=t(new Ve(.68,24)),i=t(new _t({map:e,color:new q("#ffd07a"),transparent:!0,opacity:0,depthWrite:!1,blending:Gt})),y=new v(h,i);y.rotation.x=-Math.PI/2,y.position.y=.018,c.add(y);const u=new it;c.add(u);const A=t(new Q({color:"#613d26",roughness:.84,metalness:.04})),p=t(new Q({color:"#a81e2c",roughness:.38,metalness:.22,emissive:new q("#6b1018"),emissiveIntensity:.04})),w=t(new Q({color:"#e2b755",roughness:.3,metalness:.72})),g=t(new Q({color:"#eef5fc",roughness:.72,metalness:.04})),b=t(new Q({color:"#1d5b3b",roughness:.8})),r=t(new Q({color:"#fff1c2",emissive:new q("#ffb84d"),emissiveIntensity:.2,roughness:.2})),f=new v(t(new Lt(.24,12,8)),g);f.scale.set(1.15,.38,1.15),f.position.y=.02,f.receiveShadow=!0,u.add(f);const I=new v(t(new dt(.056,.068,.76,8)),A);I.position.y=.36,I.castShadow=!0,u.add(I);const m=new v(t(new ot(.24,.05,.42)),A);m.position.y=.72,u.add(m);const z=new v(t(new ot(.05,.24,.05)),A);z.position.set(0,.62,.11),z.rotation.x=.72,u.add(z);const l=new v(t(new ze(.092,.036,7,14)),b);l.rotation.x=Math.PI/2,l.position.y=.63,u.add(l);const d=t(new Lt(.021,7,7));for(let tt=0;tt<6;tt++){const nt=tt/6*Math.PI*2,ut=new v(d,r);ut.position.set(Math.cos(nt)*.112,.635+tt%2*.015,Math.sin(nt)*.112),u.add(ut)}const S=.28,x=.19,O=.46,B=S*.5,G=new v(t(new ot(S,x,O)),p);G.position.y=.84,G.castShadow=!0,G.receiveShadow=!0,u.add(G);const Z=new Be;Z.absarc(0,0,B,0,Math.PI,!1),Z.lineTo(B,0);const M=t(new Oe(Z,{depth:O,bevelEnabled:!1,curveSegments:16}));M.translate(0,0,-O*.5);const W=new v(M,p);W.position.y=.935,W.castShadow=!0,W.receiveShadow=!0,u.add(W);const P=new Be;P.moveTo(-B-.008,-x*.5-.004),P.lineTo(B+.008,-x*.5-.004),P.lineTo(B+.008,x*.5),P.absarc(0,x*.5,B+.008,0,Math.PI,!1),P.closePath();const j=t(new Oe(P,{depth:.022,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:2,curveSegments:14})),L=new v(j,p);L.position.set(0,.84,O*.5-.004),L.castShadow=!0,u.add(L);const R=new v(t(new ot(S+.026,.026,O+.024)),w);R.position.y=.755,u.add(R);const N=new v(t(new ot(.082,.024,.032)),w);N.position.set(0,.98,O*.5+.022),u.add(N);const Y=new v(t(new ot(.14,.018,.016)),w);Y.position.set(0,.89,O*.5+.022),u.add(Y);const F=B-.004,D=B+.036,C=.34,_=Math.PI-.34,H=new Be;H.absarc(0,0,D,C,_,!1),H.absarc(0,0,F,_,C,!0),H.closePath();const V=t(new Oe(H,{depth:O+.018,bevelEnabled:!0,bevelThickness:.014,bevelSize:.011,bevelSegments:3,curveSegments:14}));V.translate(0,0,-.47800000000000004*.5);const U=new v(V,g);U.position.y=.936,U.castShadow=!0,U.receiveShadow=!0,u.add(U);const $=new it;$.position.set(S*.5+.016,.88,.05),u.add($);const k=new v(t(new dt(.018,.018,.032,8)),w);k.rotation.z=Math.PI/2,$.add(k);const rt=new v(t(new ot(.016,.028,.17)),w);rt.position.set(.012,0,-.08),$.add(rt);const at=t(new Q({color:"#d92638",roughness:.36,metalness:.16,emissive:new q("#7a121c"),emissiveIntensity:.12})),E=new v(t(new ot(.02,.076,.082)),at);E.position.set(.014,.032,-.155),$.add(E);const X=new v(t(new ot(.56,1.16,.64)),t(new _t({visible:!1})));return X.position.y=.58,u.add(X),yo(u,"mailbox",o),{root:c,bodyGroup:u,flagPivot:$,auraMat:i,bulbMat:r,redPaintMat:p,launchPos:new gt(-1.6,a+1.04,1.55),hoverFactor:0,flagTimer:-1}}function fn(t){const e=new it;e.name="PerimeterPines";const o=t(new Q({color:"#4c3222",roughness:.9,metalness:.02})),n=[t(new Q({color:"#174938",roughness:.84,metalness:.03})),t(new Q({color:"#1e5740",roughness:.82,metalness:.03})),t(new Q({color:"#133d33",roughness:.86,metalness:.03}))],s=t(new Q({color:"#ebf3fc",roughness:.74,metalness:.04})),a=t(new dt(.07,.11,.5,7)),c=t(new ue(1,1,9)),h=t(new ue(.86,.56,9));[{x:-5.35,z:1.55,s:.88,lean:.03},{x:-6.15,z:.35,s:1.12,lean:-.02},{x:-5.65,z:-1.15,s:1.24,lean:.02},{x:-5.65,z:-2.85,s:1.05,lean:-.03},{x:-4.45,z:-4.45,s:1.32,lean:.02},{x:-2.85,z:-5.25,s:1.18,lean:-.02},{x:-1.35,z:-5.85,s:1.42,lean:.01},{x:.18,z:-6.05,s:1.28,lean:-.02},{x:1.65,z:-5.65,s:1.36,lean:.03},{x:2.95,z:-5.05,s:1.04,lean:-.02},{x:4.35,z:-4.15,s:1.26,lean:.02},{x:5.35,z:-2.75,s:1.16,lean:-.03},{x:5.85,z:-1.15,s:1.3,lean:.02},{x:5.55,z:.45,s:.98,lean:-.02},{x:4.85,z:1.72,s:.84,lean:.03}].forEach((w,g)=>{const b=xt(w.x,w.z),r=new it;r.position.set(w.x,b-.08,w.z),r.rotation.y=g*1.17,r.rotation.z=w.lean;const f=w.s,I=n[g%n.length],m=new v(a,o);m.scale.set(f,f,f),m.position.y=.24*f,m.castShadow=!0,r.add(m);const z=[{y:.78,r:.78,h:.92},{y:1.3,r:.62,h:.82},{y:1.76,r:.45,h:.7},{y:2.15,r:.28,h:.52}];for(let l=0;l<z.length;l++){const d=z[l],S=new v(c,I);S.scale.set(d.r*f,d.h*f,d.r*f),S.position.y=d.y*f,S.rotation.y=l*.55,S.castShadow=!0,S.receiveShadow=!0,r.add(S);const x=new v(h,s);x.scale.set(d.r*.9*f,d.h*.78*f,d.r*.9*f),x.position.y=(d.y+d.h*.19)*f,x.rotation.y=l*.55+.2,x.receiveShadow=!0,r.add(x)}e.add(r)});const y=t(new Q({color:"#5c6675",roughness:.92,metalness:.03})),u=t(new Go(.24,0)),A=t(new Lt(.22,8,6,0,Math.PI*2,0,Math.PI*.55)),p=[[-2,-3.55,1.15],[-4.35,-.85,.95],[3.85,-1.65,1.1],[1.85,-3.65,.85],[-3.75,1.35,.8]];for(const[w,g,b]of p){const r=xt(w,g),f=new it;f.position.set(w,r+.04,g),f.rotation.y=w*1.4,f.scale.set(b*1.15,b*.72,b);const I=new v(u,y);I.castShadow=!0,I.receiveShadow=!0,f.add(I);const m=new v(A,s);m.position.y=.06,f.add(m),e.add(f)}return e}function hn(t,e){const o=new Float32Array(t*3),n=new Float32Array(t),s=new Float32Array(t),a=new Float32Array(t*3),c=Array.from({length:t},()=>({active:!1,x:0,y:-50,z:0,vx:0,vy:0,vz:0,age:0,life:1,size:4,r:1,g:.88,b:.55})),h=e(new At);h.setAttribute("position",new ct(o,3)),h.setAttribute("aAlpha",new ct(n,1)),h.setAttribute("aSize",new ct(s,1)),h.setAttribute("aColor",new ct(a,3));const i=e(new Nt({uniforms:{uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:Gt})),y=new de(h,i);y.frustumCulled=!1;let u=0;function A(w,g,b,r,f,I,m,z,l="#ffd878"){const d=c[u];u=(u+1)%t;const S=new q(l);d.active=!0,d.x=w,d.y=g,d.z=b,d.vx=r,d.vy=f,d.vz=I,d.age=0,d.life=m,d.size=z,d.r=S.r,d.g=S.g,d.b=S.b}function p(w){let g=!1;for(let b=0;b<t;b++){const r=c[b];if(!r.active){n[b]!==0&&(n[b]=0,g=!0);continue}if(r.age+=w,r.age>=r.life){r.active=!1,n[b]=0,o[b*3+1]=-50,g=!0;continue}const f=r.age/r.life;r.vy-=w*.45,r.vx*=1-w*.85,r.vz*=1-w*.85,r.x+=r.vx*w,r.y+=r.vy*w,r.z+=r.vz*w,o[b*3]=r.x,o[b*3+1]=r.y,o[b*3+2]=r.z,n[b]=Math.sin(f*Math.PI)*(1-f*.35),s[b]=r.size*(.65+.55*(1-f)),a[b*3]=r.r,a[b*3+1]=r.g,a[b*3+2]=r.b,g=!0}g&&(h.attributes.position.needsUpdate=!0,h.attributes.aAlpha.needsUpdate=!0,h.attributes.aSize.needsUpdate=!0,h.attributes.aColor.needsUpdate=!0)}return{points:y,spawn:A,update:p}}function pn({compact:t=!1}={}){const e=new it;e.name="CozyCourtyard";const o=[],n=L=>(o.push(L),L),s=[],a=n(nn("rgba(255, 244, 210, 1)","rgba(255, 190, 96, 0.48)","rgba(255, 160, 60, 0)")),c=n(sn(t?128:256)),h=n(an(96)),{islandGroup:i,glintMat:y}=rn(t,n,c);e.add(i);const u=[{id:"gift-gold",pos:[1.22,0,1.68],rotY:.34,size:[.52,.42,.52],boxColor:"#d7b164",boxRough:.38,boxMetal:.32,ribbonColor:"#fff6e6",ribbonMetal:.14},{id:"gift-red",pos:[1.84,0,1.42],rotY:-.26,size:[.46,.52,.44],boxColor:"#9c1b2c",boxRough:.62,boxMetal:.08,ribbonColor:"#e7ba4e",ribbonMetal:.48},{id:"gift-green",pos:[1.54,0,2.08],rotY:.68,size:[.42,.34,.38],boxColor:"#1c6b4d",boxRough:.52,boxMetal:.12,ribbonColor:"#ecd08f",ribbonMetal:.36}],A=new Map;for(const L of u){const R=cn(L,n,a,s);e.add(R.root),A.set(L.id,R)}const p=ln(t,n,a,h,s);e.add(p.cabinRoot);const w=dn(n,a);e.add(w.envGroup);const g=un(n,a,s);e.add(g.root);const b=fn(n);e.add(b);const r=hn(t?110:180,n);e.add(r.points);const f=new it;f.visible=!1;const I=new v(n(new Lt(.052,10,10)),n(new _t({color:"#fff9e2",toneMapped:!1})));f.add(I);const m=n(new Ne({map:a,color:new q("#ffdf78"),transparent:!0,opacity:.96,depthWrite:!1,toneMapped:!1,blending:Gt})),z=new He(m);z.scale.set(.76,.76,1),f.add(z),e.add(f);const l={active:!1,age:0,duration:1.65,trailAccum:0,p0:g.launchPos.clone(),p1:new gt(-1.05,3.35,1.05),p2:new gt(0,4.15,0)},d={tree:{id:"tree",badge:"庭院中央 · 许愿松",title:"星光圣诞树",body:"覆着初雪的松枝轻轻托起漫天暖灯，树梢那颗金星正静静守候着今夜的第一个心愿。",actionLabel:"洒下星光",focusTarget:[0,2.05,0],cameraPos:[.55,2.75,7.6]},gifts:{id:"gifts",badge:"雪地右隅 · 圣诞礼盒",title:"丝带里的冬日祝福",body:"香槟金、丝绒红与松柏绿三只礼盒整齐歇在雪毯上，每一枚蝴蝶结里都系着未拆封的温柔惊喜。",actionLabel:"轻晃礼盒",focusTarget:[1.48,.42,1.66],cameraPos:[2.95,1.9,4.35]},"gift-gold":{id:"gift-gold",badge:"香槟金礼盒",title:"微光与顺遂",body:"象牙白丝带缠绕着温润金匣，愿新岁里的每一次奔赴，都有星火相伴、顺意常随。",actionLabel:"拆开微光",focusTarget:[1.22,.3,1.68],cameraPos:[2.35,1.38,3.4]},"gift-red":{id:"gift-red",badge:"丝绒红礼盒",title:"热忱与偏爱",body:"暖金绸带扎住深红绒盒，藏着冬夜壁炉般的炙热祝福——愿你被爱意长久包围。",actionLabel:"唤醒暖意",focusTarget:[1.84,.34,1.42],cameraPos:[3.15,1.45,3.1]},"gift-green":{id:"gift-green",badge:"松柏绿礼盒",title:"常青与安宁",body:"松针清香封进翠绿小盒，愿往后的朝暮安稳从容，四季皆有常青的好风景。",actionLabel:"送出安宁",focusTarget:[1.54,.25,2.08],cameraPos:[2.78,1.3,3.76]},cabin:{id:"cabin",badge:"庭院深处 · 覆雪木屋",title:"炉火小木屋",body:"厚雪盖满斜斜的木屋顶，烟囱缓缓吐出白雾，窗格里摇曳的暖橙灯火正等你推门取暖。",actionLabel:"添柴生暖",focusTarget:[-3.1,1.18,-2],cameraPos:[-.45,2.35,2.15]},mailbox:{id:"mailbox",badge:"小径旁 · 心愿邮筒",title:"冬夜心愿邮筒",body:"雪帽落在复古红漆邮筒上，轻轻投进一张写给明年的明信片，让星辰替你寄往树梢。",actionLabel:"寄出心愿",focusTarget:[-1.6,.78,1.55],cameraPos:[.1,1.48,3.6]}};function S(L){const R=t?16:24,N=L.basePos.y+L.height+.06,Y=["#ffe499","#ffc662","#fff7d9"];for(let F=0;F<R;F++){const D=F/R*Math.PI*2+Math.random()*.4,C=.45+Math.random()*.95,_=Math.cos(D)*C,H=Math.sin(D)*C,V=1.15+Math.random()*1.25;r.spawn(L.basePos.x+(Math.random()-.5)*.16,N,L.basePos.z+(Math.random()-.5)*.16,_,V,H,.95+Math.random()*.55,3.4+Math.random()*2.8,Y[F%Y.length])}}function x(L){if(L==="gifts"){let R=0;for(const N of A.values())N.effectDelay=R,N.effectTimer=0,R+=.12;return}if(A.has(L)){const R=A.get(L);R.effectDelay=0,R.effectTimer=0,S(R);return}if(L==="cabin"){p.effectTimer=0;let R=0;for(const Y of p.smokePuffs)Y.isExtra&&(Y.age=-R*.24,R++);const N=t?10:16;for(let Y=0;Y<N;Y++)r.spawn(p.porchWorldPos.x+(Math.random()-.5)*.65,p.porchWorldPos.y+(Math.random()-.3)*.45,p.porchWorldPos.z+(Math.random()-.5)*.65,(Math.random()-.5)*.4,.65+Math.random()*.65,(Math.random()-.5)*.4,1.1+Math.random()*.5,3.2+Math.random()*2.2,Y%2===0?"#ffbb5c":"#ffe49e");return}if(L==="mailbox"){g.flagTimer=0,l.active=!0,l.age=0,l.trailAccum=0,f.visible=!0,f.position.copy(l.p0);for(let R=0;R<10;R++){const N=R/10*Math.PI*2;r.spawn(l.p0.x,l.p0.y,l.p0.z,Math.cos(N)*.55,.7+Math.random()*.5,Math.sin(N)*.55,.75+Math.random()*.35,3.4,"#ffe79e")}}}let O=0;const B=new q("#6f8ca6"),G=new q("#ffcf78"),Z=new q("#8ca6be"),M=new q("#fff5d4"),W=new gt;function P(L,R=0,{activeHotspot:N=null,hoveredHotspot:Y=null}={}){const F=O===0?.016:Math.min(.05,Math.max(0,L-O));O=L;const D=J.clamp(R,0,1);y.uniforms.uTime.value=L,y.uniforms.uIgnition.value=D;for(const E of A.values()){const tt=Y===E.id||N===E.id||N==="gifts"?1:0;E.hoverFactor+=(tt-E.hoverFactor)*Math.min(1,F*8);let nt=0,ut=0,Ct=0,ft=0;if(E.effectTimer>=0)if(E.effectDelay>0)E.effectDelay-=F,E.effectDelay<=0&&S(E);else{E.effectTimer+=F;const ht=1.05;if(E.effectTimer>=ht)E.effectTimer=-1;else{const bt=E.effectTimer/ht,$t=Math.sin(bt*Math.PI)*(1-bt*.28),Et=bt>.55?Math.sin((bt-.55)/.45*Math.PI)*.25:0;nt=$t*.28+Et*.14,ut=Math.sin(bt*Math.PI*5)*(1-bt)*.18,Ct=Math.cos(bt*Math.PI*4)*(1-bt)*.09,ft=Math.sin(Math.min(1,bt*1.4)*Math.PI)*.085}}const vt=E.hoverFactor*(.042+Math.sin(L*3.1)*.009);E.body.position.y=vt+nt,E.body.rotation.z=ut,E.body.rotation.x=Ct,E.lidGroup.position.y=E.height*.78+ft,E.lidGroup.rotation.z=-ut*.55,E.auraMat.opacity=E.hoverFactor*(.34+D*.24)+(nt>.01?.35:0),E.boxMat.emissiveIntensity=.02+D*.06+E.hoverFactor*.14}let C=0;if(p.effectTimer>=0){p.effectTimer+=F;const E=1.65;if(p.effectTimer>=E)p.effectTimer=-1;else{const X=p.effectTimer/E;C=Math.sin(X*Math.PI)*(.75+.25*Math.sin(X*Math.PI*6))}}const _=Y==="cabin"||N==="cabin";p.hoverFactor+=((_?1:0)-p.hoverFactor)*Math.min(1,F*7);const H=.92+.05*Math.sin(L*6.3)+.03*Math.sin(L*11.7+1.4),V=J.lerp(.32,2.05,D);p.windowMat.emissiveIntensity=(V+p.hoverFactor*.32+C*1.15)*H;const U=J.lerp(.28,2.15,D);p.lanternGlassMat.emissiveIntensity=(U+C*1.45)*H,p.porchHaloMat.opacity=J.lerp(.14,.72,D)+C*.32+p.hoverFactor*.1;const $=.55+D*.42+C*.38;p.porchHalo.scale.set($,$,1),p.spillMat.opacity=(J.lerp(.08,.48,D)+C*.24+p.hoverFactor*.08)*H;const k=p.smokeOrigin;for(const E of p.smokePuffs){if(E.age+=F,E.age<0){E.mat.opacity=0;continue}if(E.age>=E.life){if(E.isExtra){E.mat.opacity=0;continue}E.age%=E.life}const X=E.age/E.life,tt=k.y+X*1.95,nt=Math.sin(L*.9+E.wobblePhase+X*2.4)*.14*X;E.sprite.position.set(k.x+E.driftX*X*2.4+nt,tt,k.z+E.driftZ*X*2.2);const ut=.2+X*.72;E.sprite.scale.set(ut,ut,1);const Ct=Ft(0,.16,X),ft=1-Ft(.45,1,X),vt=J.lerp(.32,.44,D)+(E.isExtra?.14:0);E.mat.opacity=Ct*ft*vt}w.lanternGlassMat.color.copy(B).lerp(G,D),w.lanternGlassMat.emissiveIntensity=J.lerp(.06,2.3,D)*(.97+.03*Math.sin(L*4.5)),w.filamentMat.color.copy(Z).lerp(M,D),w.lampHaloMat.opacity=J.lerp(.03,.78,D);const rt=.9+D*.95;w.lampHalo.scale.set(rt,rt,1),w.lampPoolMat.opacity=J.lerp(.02,.46,D);const at=Y==="mailbox"||N==="mailbox";if(g.hoverFactor+=((at?1:0)-g.hoverFactor)*Math.min(1,F*8),g.auraMat.opacity=g.hoverFactor*(.36+D*.26),g.bulbMat.emissiveIntensity=(J.lerp(.16,1.85,D)+g.hoverFactor*.45)*(.88+.12*Math.sin(L*4.2)),g.redPaintMat.emissiveIntensity=.03+g.hoverFactor*.12,g.flagTimer>=0)if(g.flagTimer+=F,g.flagTimer>=2.6)g.flagTimer=-1,g.flagPivot.rotation.x=0;else{const X=g.flagTimer;let tt=0;if(X<.35){const nt=X/.35;tt=(1-Math.pow(1-nt,3))*1.28+Math.sin(nt*Math.PI*2)*.12*(1-nt)}else if(X<2.1)tt=1.24+Math.sin((X-.35)*6)*.05;else{const nt=(X-2.1)/.5;tt=1.24*(1-Ft(0,1,nt))}g.flagPivot.rotation.x=tt}if(l.active){l.age+=F;const E=Math.min(1,l.age/l.duration),X=E<.5?2*E*E:1-Math.pow(-2*E+2,2)/2,tt=1-X;W.set(tt*tt*l.p0.x+2*tt*X*l.p1.x+X*X*l.p2.x,tt*tt*l.p0.y+2*tt*X*l.p1.y+X*X*l.p2.y,tt*tt*l.p0.z+2*tt*X*l.p1.z+X*X*l.p2.z),f.position.copy(W),I.rotation.y+=F*5.2,I.rotation.x+=F*3.4;const nt=.72+Math.sin(E*Math.PI)*.52;f.scale.setScalar(nt),l.trailAccum+=F;const ut=t?.055:.036;for(;l.trailAccum>=ut;)l.trailAccum-=ut,r.spawn(W.x+(Math.random()-.5)*.08,W.y+(Math.random()-.5)*.08,W.z+(Math.random()-.5)*.08,(Math.random()-.5)*.2,.12+Math.random()*.25,(Math.random()-.5)*.2,.65+Math.random()*.3,2.8+Math.random()*1.6,"#ffe694");if(E>=1){l.active=!1,f.visible=!1;const Ct=t?14:22;for(let ft=0;ft<Ct;ft++){const vt=Math.random()*Math.PI*2,ht=Math.random()*Math.PI,bt=.55+Math.random()*.95;r.spawn(l.p2.x,l.p2.y,l.p2.z,Math.sin(ht)*Math.cos(vt)*bt,Math.cos(ht)*bt+.35,Math.sin(ht)*Math.sin(vt)*bt,.85+Math.random()*.45,3.6+Math.random()*2.2,ft%2===0?"#fff4c4":"#ffcf66")}}}r.update(F)}function j(){for(const L of o)L.dispose()}return{group:e,hotspots:d,pickables:s,update:P,triggerEffect:x,dispose:j}}function wn(){return new Nt({uniforms:{uTime:{value:0},uIgnition:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Gt})}function mn(t){return new Nt({uniforms:{uTime:{value:0},uIgnition:{value:0},uReduced:{value:t?1:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:Ro})}function gn(){return new Nt({uniforms:{uTime:{value:0},uIgnition:{value:0}},vertexShader:`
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
    `,side:Lo,depthWrite:!1,toneMapped:!1})}function vn({compact:t=!1,reduced:e=!1}={}){const o=new it;o.name="SkyAndSnow";const n=[],s=new Lt(56,36,24),a=gn(),c=new v(s,a);c.frustumCulled=!1,c.renderOrder=-10,o.add(c),n.push(s,a);let h=20251225;const i=()=>(h=h*1664525+1013904223>>>0,h/4294967296),y=t?260:480,u=new Float32Array(y*3),A=new Float32Array(y),p=new Float32Array(y),w=new Float32Array(y*3),g=[new q("#fff4db"),new q("#d8eeff"),new q("#ffe4ad"),new q("#eef6ff")];for(let M=0;M<y;M++){const W=i(),P=i(),j=W*Math.PI*2,L=-.04+Math.pow(P,.82)*1.02,R=Math.sqrt(Math.max(0,1-L*L)),N=44+i()*6;u[M*3]=Math.cos(j)*R*N,u[M*3+1]=L*N,u[M*3+2]=Math.sin(j)*R*N;const Y=i()>.86;A[M]=Y?3.2+i()*2.4:1.3+i()*1.5,p[M]=i()*Math.PI*2;const F=g[Math.floor(i()*g.length)];w[M*3]=F.r,w[M*3+1]=F.g,w[M*3+2]=F.b}const b=new At;b.setAttribute("position",new ct(u,3)),b.setAttribute("aSize",new ct(A,1)),b.setAttribute("aPhase",new ct(p,1)),b.setAttribute("aColor",new ct(w,3));const r=wn(),f=new de(b,r);f.frustumCulled=!1,f.renderOrder=-5,o.add(f),n.push(b,r);const I=t?420:780,m=new Float32Array(I*3),z=new Float32Array(I),l=new Float32Array(I),d=new Float32Array(I),S=new Float32Array(I);for(let M=0;M<I;M++){const W=i()*Math.PI*2,P=Math.pow(i(),.62)*14.5;m[M*3]=Math.cos(W)*P,m[M*3+1]=-1.2+i()*13.8,m[M*3+2]=Math.sin(W)*P;const j=i();z[M]=j>.82?2.4+i()*1.5:1+i()*1.4,l[M]=.42+i()*.68,d[M]=i()*Math.PI*2,S[M]=.22+i()*.58}const x=new At;x.setAttribute("position",new ct(m,3)),x.setAttribute("aScale",new ct(z,1)),x.setAttribute("aSpeed",new ct(l,1)),x.setAttribute("aPhase",new ct(d,1)),x.setAttribute("aDrift",new ct(S,1));const O=mn(e),B=new de(x,O);B.frustumCulled=!1,o.add(B),n.push(x,O);function G(M,W=0){const P=e?10:M,j=J.clamp(W,0,1);a.uniforms.uTime.value=P,a.uniforms.uIgnition.value=j,r.uniforms.uTime.value=P,r.uniforms.uIgnition.value=j,O.uniforms.uTime.value=e?0:M,O.uniforms.uIgnition.value=j}function Z(){for(const M of n)M.dispose()}return{group:o,update:G,dispose:Z}}const _e=.58,Ue=1.28,oo=4.2,no=17.5,so=2.2,ao=11.5,io=6,yn=4.5,bn=3.8,Mn=1.3,xn={id:"tree",badge:"星光圣诞树",title:"冬夜心愿树",body:"暖金色灯串沿着覆雪枝桠盘旋而上，树顶星辰轻轻闪烁，把一整个冬夜的温柔都留在了庭院中央。",actionLabel:"点亮星光涟漪",focusTarget:[0,1.85,0],cameraPos:[.4,2.55,6.2]};function Ee(t,e,o){const n=J.clamp((o-t)/(e-t),0,1);return n*n*(3-2*n)}function Sn(t,e,o,n){const s=Math.PI*2,a=((e-t+Math.PI)%s+s)%s-Math.PI;return t+a*(1-Math.exp(-o*n))}function Pn(t){let e=t;for(;e;){if(e.userData&&typeof e.userData.hotspotId=="string")return e.userData.hotspotId;e=e.parent}return null}function zn(t,e){const o=t.x-e.x,n=t.y-e.y,s=t.z-e.z,a=Math.max(.001,Math.hypot(o,n,s)),c=J.clamp(Math.acos(J.clamp(n/a,-1,1)),_e,Ue);return{azimuth:Math.atan2(o,s),polar:c,radius:a}}function In(t,{reduced:e=!1,onSelectSpot:o,onUserInteract:n}={}){const s=Math.min(window.innerWidth,window.innerHeight)<680||matchMedia("(pointer: coarse)").matches,a=new Fo({canvas:t,antialias:!0,powerPreference:"high-performance"});a.outputColorSpace=Ce,a.toneMapping=Eo,a.toneMappingExposure=.95,a.shadowMap.enabled=!0,a.shadowMap.type=Do;const c=new Wo,h=new q(463652),i=new q(661032);c.background=h.clone(),c.fog=new Bo(h.getHex(),.016);const y=new Oo(40,1,.1,140),u=new q(8959720),A=new q(10139096),p=new q(1583168),w=new q(3812386),g=new _o(u.clone(),p.clone(),.78);c.add(g);const b=new ke(12902395,1.22);b.position.set(7.5,11.5,6.5),b.castShadow=!0,b.shadow.mapSize.set(1024,1024),b.shadow.camera.near=2,b.shadow.camera.far=28,b.shadow.camera.left=-8.5,b.shadow.camera.right=8.5,b.shadow.camera.top=8.5,b.shadow.camera.bottom=-8.5,b.shadow.bias=-5e-4,b.shadow.normalBias=.03,c.add(b);const r=new ke(6268635,.45);r.position.set(-6.5,5.2,-7.2),c.add(r);const f=new Fe(16760419,.16,11.5,1.65);f.position.set(0,1.9,.3),c.add(f);const I=new Fe(16751682,.34,8.8,1.65);I.position.set(-2.5,1.1,-1.4),c.add(I);const m=new Fe(16758876,.08,8.8,1.65);m.position.set(2.9,2,-.5),c.add(m);const z=new Fe(16764028,.05,6.8,1.75);z.position.set(1.3,.9,1.6),c.add(z);const l=vn({compact:s,reduced:e}),d=pn({compact:s}),S=en({compact:s});c.add(l.group),c.add(d.group),c.add(S.group);const x=[];Array.isArray(d.pickables)&&x.push(...d.pickables),S.hitTarget&&x.push(S.hitTarget);let O=Math.max(1,window.innerWidth),B=Math.max(1,window.innerHeight),G=O/B;const Z=new gt(0,1.5,0);let M=.15,W=1.14,P=10.2,j=no;const L=Z.clone(),R=Z.clone();let N=M,Y=M,F=W,D=W,C=P,_=P,H=null,V=null,U=!1,$=0,k=0,rt=0,at=0,E=!1,X=-100,tt=!1,nt=0;function ut(T,et){const K=T/Math.max(1,et);if(K<1){const mt=J.clamp(51-(K-.45)*10,45,51),zt=Math.tan(J.degToRad(mt*.5)),It=4.25/Math.max(.18,zt*K),ee=J.clamp(It,12.2,17.2);return{fov:mt,target:new gt(0,1.76,0),azimuth:.14,polar:1.14,radius:ee}}const wt=K<1.32;return{fov:wt?42:40,target:new gt(0,1.96,0),azimuth:.15,polar:1.15,radius:wt?12.8:12.1}}function Ct(T=!1){O=Math.max(1,t.clientWidth||window.innerWidth),B=Math.max(1,t.clientHeight||window.innerHeight),G=O/B;const et=s?1.75:2;a.setPixelRatio(Math.min(window.devicePixelRatio||1,et)),a.setSize(O,B,!1);const K=ut(O,B);y.fov=K.fov,y.aspect=G,y.updateProjectionMatrix(),Z.copy(K.target),M=K.azimuth,W=K.polar,P=K.radius,j=Math.max(no,P+1.5),T?(R.copy(Z),L.copy(Z),Y=M,N=M,D=W,F=W,_=P,C=P):H?vt(H):(R.copy(Z),_=J.clamp(_,oo,j))}function ft(T){return!T||T==="overview"?null:d.hotspots&&d.hotspots[T]?d.hotspots[T]:T==="tree"?xn:null}function vt(T){const et=ft(T);if(!et)return!1;const K=new gt(...et.focusTarget||[0,1.4,0]),pt=new gt(...et.cameraPos||[.4,2.5,6.2]),wt=G<1,mt=wt?.34:.16,zt=K.clone();zt.y=Math.max(.05,zt.y-mt);const It=pt.clone().sub(K);if(wt){const xe=J.clamp(.84/Math.max(.42,G),1.08,1.48);It.multiplyScalar(xe),It.y+=.22}const ee=zt.clone().add(It),Xt=zn(ee,zt);return R.copy(zt),Y=Xt.azimuth,D=Xt.polar,_=J.clamp(Xt.radius,so,ao),!0}function ht(T,{silent:et=!1}={}){if(!T||T==="overview"){const pt=H!==null;return H=null,R.copy(Z),Y=M,D=W,_=P,e&&(L.copy(R),N=Y,F=D,C=_),!et&&pt&&o?.(null),null}const K=ft(T);return K?(H=K.id,vt(K.id),e&&(L.copy(R),N=Y,F=D,C=_),et||o?.(K),K):null}function bt(T){U=!!T,e&&($=U?1:0)}function $t(T){if(T){if(T==="tree"){S.triggerEffect?.();return}d.triggerEffect?.(T)}}function Et(){X=performance.now()*.001,E||(E=!0,n?.())}const fe=new Uo,he=new No,Mt=new Map;let Te=0,pe=0,Jt=0,Ht=!1,Dt=0;function Ae(T,et){const K=t.getBoundingClientRect();if(K.width<=0||K.height<=0)return null;he.x=(T-K.left)/K.width*2-1,he.y=-((et-K.top)/K.height)*2+1,fe.setFromCamera(he,y);const pt=fe.intersectObjects(x,!0);for(const wt of pt){const mt=Pn(wt.object);if(mt)return mt}return null}function we(){const[T,et]=Mt.values();return!T||!et?0:Math.hypot(T.x-et.x,T.y-et.y)}function ae(T){return H?J.clamp(T,so,ao):J.clamp(T,oo,j)}function me(T){T.button!==void 0&&T.button!==0&&T.pointerType==="mouse"||(t.setPointerCapture?.(T.pointerId),Mt.set(T.pointerId,{x:T.clientX,y:T.clientY}),Mt.size===1?(Te=T.clientX,pe=T.clientY,Jt=0,Ht=!1,t.style.cursor="grabbing"):Ht=!0)}function Ge(T){const et=Mt.get(T.pointerId);if(!et){if(T.pointerType!=="touch"&&Mt.size===0){const mt=performance.now();mt-Dt>45&&(Dt=mt,V=Ae(T.clientX,T.clientY),t.style.cursor=V?"pointer":"grab")}return}const K=Mt.size===2?we():0,pt=T.clientX-et.x,wt=T.clientY-et.y;if(et.x=T.clientX,et.y=T.clientY,Mt.size===1&&!Ht)Jt=Math.max(Jt,Math.hypot(T.clientX-Te,T.clientY-pe)),Jt>=io&&(Y-=pt*.0072,D=J.clamp(D-wt*.0056,_e,Ue),Et());else if(Mt.size===2&&K>0){const mt=we();mt>0&&(_=ae(_*(K/mt)),Et())}}function ge(T){const et=Mt.has(T.pointerId);if(Mt.delete(T.pointerId),!!et&&Mt.size===0&&(t.style.cursor=V?"pointer":"grab",!Ht&&Jt<io)){const K=Ae(T.clientX,T.clientY);K?(Et(),H===K?$t(K):ht(K)):H&&(Et(),ht("overview"))}}function ie(T){Mt.delete(T.pointerId),Mt.size===0&&(t.style.cursor="grab")}function ve(){Mt.size===0&&(V=null,t.style.cursor="grab")}function ye(T){T.preventDefault();const et=Math.exp(T.deltaY*.0011);_=ae(_*et),Et()}function Qt(T){let et=!0;switch(T.key){case"ArrowLeft":Y-=.22;break;case"ArrowRight":Y+=.22;break;case"ArrowUp":D=J.clamp(D-.12,_e,Ue);break;case"ArrowDown":D=J.clamp(D+.12,_e,Ue);break;case"+":case"=":_=ae(_*.9);break;case"-":case"_":_=ae(_*1.1);break;case"Escape":H?ht("overview"):et=!1;break;default:et=!1}et&&(T.preventDefault(),Et())}t.addEventListener("pointerdown",me),t.addEventListener("pointermove",Ge),t.addEventListener("pointerup",ge),t.addEventListener("pointercancel",ie),t.addEventListener("lostpointercapture",ie),t.addEventListener("pointerleave",ve),t.addEventListener("wheel",ye,{passive:!1}),t.addEventListener("keydown",Qt);const kt=()=>Ct(!1);window.addEventListener("resize",kt);const be=typeof ResizeObserver<"u"?new ResizeObserver(kt):null;be?.observe(t),Ct(!0),t.style.cursor="grab";let Me=performance.now(),Bt=0;const Vt=new q;function re(T,et){if(e)$=U?1:0;else{const It=U?1:0;if($!==It){const ee=It>$?1/bn:1/Mn,Xt=et*ee;$+=Math.sign(It-$)*Math.min(Xt,Math.abs(It-$))}}k=Ee(0,.38,$),rt=Ee(.2,.94,$),at=Ee(.85,1,$);const K=k*.72+at*.28,pt=Ee(.16,.95,$)*.86+at*.14,wt=e?1:1+Math.sin(T*2.4)*.045+Math.sin(T*5.1)*.02,mt=e?1:1+Math.sin(T*3.1+1.3)*.055,zt=e?1:1+Math.sin(T*1.9+2.4)*.035;return a.toneMappingExposure=J.lerp(.95,1.18,k*.52+at*.48),Vt.copy(h).lerp(i,K),c.background.copy(Vt),c.fog.color.copy(Vt),g.color.copy(u).lerp(A,K),g.groundColor.copy(p).lerp(w,K),g.intensity=J.lerp(.78,.66,K),b.intensity=J.lerp(1.22,.64,K),r.intensity=J.lerp(.45,.34,K),f.intensity=J.lerp(.16,9.6,pt)*(1+at*.14)*wt,I.intensity=J.lerp(.36,7.2,k)*(1+at*.1)*mt,m.intensity=J.lerp(.08,6.8,k)*(1+at*.12)*zt,z.intensity=J.lerp(.05,3.9,k*.65+rt*.35)*zt,{overallWarmth:K,treeIgnition:pt}}function te(T,et){!e&&!H&&Mt.size===0&&et-X>yn&&(Y+=T*.065);const K=e?24:5.6,pt=1-Math.exp(-K*T);L.lerp(R,pt),N=Sn(N,Y,K,T),F=J.lerp(F,D,pt),C=J.lerp(C,_,pt);const wt=Math.sin(F);y.position.set(L.x+C*wt*Math.sin(N),L.y+C*Math.cos(F),L.z+C*wt*Math.cos(N)),y.lookAt(L)}function Yt(T){if(tt)return;nt=requestAnimationFrame(Yt);const et=Math.max(.001,(T-Me)*.001),K=Math.min(.05,et),pt=Math.min(.25,et);Me=T;const wt=T*.001;Bt+=K;const mt=e?0:Bt,{overallWarmth:zt,treeIgnition:It}=re(Bt,pt);te(K,wt),l.update?.(mt,zt),d.update?.(Bt,zt,{activeHotspot:H,hoveredHotspot:V}),S.update?.(Bt,It,rt),a.render(c,y)}nt=requestAnimationFrame(Yt);function Xe(){tt=!0,cancelAnimationFrame(nt),window.removeEventListener("resize",kt),be?.disconnect(),t.removeEventListener("pointerdown",me),t.removeEventListener("pointermove",Ge),t.removeEventListener("pointerup",ge),t.removeEventListener("pointercancel",ie),t.removeEventListener("lostpointercapture",ie),t.removeEventListener("pointerleave",ve),t.removeEventListener("wheel",ye),t.removeEventListener("keydown",Qt),S.dispose?.(),d.dispose?.(),l.dispose?.(),a.dispose()}return{setLit:bt,focusView:ht,triggerSpotEffect:$t,getHotspot:ft,getState(){return{lit:U,masterProgress:$,envIgnition:k,treeProgress:rt,bloomBoost:at,activeHotspot:H,hoveredHotspot:V,isCompact:s}},dispose:Xe}}const bo=matchMedia("(prefers-reduced-motion: reduce)").matches,Cn=document.querySelector("#scene"),ro=document.querySelector("#sound"),ne=document.querySelector("#full"),Pe=document.querySelector("#light"),co=Pe?.querySelector("span"),lo=document.querySelector("#views"),Mo=lo?Array.from(lo.querySelectorAll("[data-view]")):[],xo=document.querySelector("#hint"),uo=xo?.querySelector("b"),ce=document.querySelector("#spot-card"),fo=document.querySelector("#spot-badge"),ho=document.querySelector("#spot-title"),po=document.querySelector("#spot-body"),Kt=document.querySelector("#spot-action"),wo=document.querySelector("#spot-close"),Tn=ro?Ho(ro):()=>{};let jt=!1,le=null;function $e(t){const e=t?t.startsWith("gift")?"gifts":t:"overview";for(const o of Mo){const n=o.dataset.view===e;o.classList.toggle("is-active",n),o.setAttribute("aria-pressed",String(n))}}function Ye(t){if(!ce)return;if(!t){le=null,document.body.classList.remove("is-focused"),ce.hidden=!0,$e(null);return}const e=!ce.hidden&&le!==t.id;if(le=t.id,fo&&(fo.textContent=t.badge||""),ho&&(ho.textContent=t.title||""),po&&(po.textContent=t.body||""),Kt){const o=t.actionLabel||"触碰惊喜",n=Kt.querySelector("span");n?n.textContent=o:Kt.textContent=o}e&&!bo&&(ce.hidden=!0,ce.offsetWidth),ce.hidden=!1,document.body.classList.add("is-focused"),$e(t.id)}function So(){xo?.classList.add("is-hidden")}const se=In(Cn,{reduced:bo,onSelectSpot(t){Ye(t)},onUserInteract(){So()}});window.__christmasStage=se;Pe&&Pe.addEventListener("click",()=>{jt=!jt,se.setLit(jt),document.body.classList.toggle("is-lit",jt),Pe.setAttribute("aria-pressed",String(jt)),co?co.textContent=jt?"回归月夜":"点亮圣诞夜":Pe.textContent=jt?"回归月夜":"点亮圣诞夜",jt&&Tn()});for(const t of Mo)t.addEventListener("click",()=>{const e=t.dataset.view||"overview";So(),e==="overview"?(se.focusView("overview"),Ye(null)):se.focusView(e)||$e(e)});Kt&&Kt.addEventListener("click",()=>{le&&(se.triggerSpotEffect(le),Kt.classList.remove("is-pulsing"),Kt.offsetWidth,Kt.classList.add("is-pulsing"))});wo&&wo.addEventListener("click",()=>{se.focusView("overview"),Ye(null)});window.addEventListener("keydown",t=>{t.key==="Escape"&&le&&(se.focusView("overview"),Ye(null))});ne&&(ne.hidden=!document.fullscreenEnabled,ne.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()}),document.addEventListener("fullscreenchange",()=>{const t=!!document.fullscreenElement;ne.title=t?"退出全屏":"进入全屏",ne.setAttribute("aria-label",ne.title);const e=ne.querySelector("path");e&&e.setAttribute("d",t?"M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5":"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5")}));matchMedia("(pointer: coarse)").matches&&uo&&(uo.textContent="双指缩放");
