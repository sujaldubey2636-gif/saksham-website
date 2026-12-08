import{n as e}from"./rolldown-runtime-CbXtAM7H.js";import{d as t,t as n}from"./react-vendor-BOs2f00i.js";import{A as r,C as i,D as a,E as o,F as s,I as c,M as l,N as u,O as d,P as ee,S as f,T as te,_ as ne,a as re,b as ie,c as p,d as ae,f as oe,g as m,h,i as se,j as ce,k as g,l as le,m as ue,n as de,o as fe,p as pe,r as me,s as _,t as he,u as v,v as ge,w as _e,x as ve,y as ye}from"./three-addons-CPX-8sry.js";var y=e(t(),1),be=n();function xe({activeFeature:e=null,onSelectFeature:t,calmMode:n=!1}){let xe=(0,y.useRef)(null),Se=(0,y.useRef)(e),Ce=(0,y.useRef)(t),we=(0,y.useRef)(n);return(0,y.useEffect)(()=>{Se.current=e},[e]),(0,y.useEffect)(()=>{Ce.current=t},[t]),(0,y.useEffect)(()=>{we.current=n},[n]),(0,y.useEffect)(()=>{let e=xe.current;if(!e)return;let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,n=window.innerWidth<768,y=typeof navigator<`u`&&navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4,be=n||y||t,b;try{b=new re({alpha:!1,antialias:!n,powerPreference:`high-performance`})}catch{return}let x=new d;x.background=new v(1184534);let S=e.clientWidth||window.innerWidth,C=e.clientHeight||window.innerHeight,w=new ye(40,S/C,.1,300);w.position.set(0,2.2,34),w.lookAt(0,0,0);let Te=Math.min(window.devicePixelRatio||1,be?1.25:1.75);b.setPixelRatio(Te),b.setSize(S,C),b.toneMapping=4,b.toneMappingExposure=1.05,e.appendChild(b.domElement);let T=null;if(!be)try{T=new se(b);let e=new me(x,w);T.addPass(e);let t=new de(new s(S,C),.45,.42,.74);T.addPass(t);let n=new he;T.addPass(n),T.setPixelRatio(Te),T.setSize(S,C)}catch{T=null}let Ee=new fe(2633796,1.4);x.add(Ee);let De=new ae(16773590,2);De.position.set(12,16,18),x.add(De);let Oe=new ve(16757828,85,110,1.3);x.add(Oe);let ke=new ve(5036022,34,90,1.4);ke.position.set(-14,-6,16),x.add(ke);let Ae=new v(16765035),je=new v(15044134),Me=new v(5036022),Ne=new v(1579812),E=n?32:46,D=n?18:26,Pe=E*D,Fe=1.88,O=new Float32Array(Pe*3),k=new Float32Array(Pe*3),A=0;for(let e=0;e<E;e++)for(let t=0;t<D;t++){let n=(e-E/2)*Fe,r=(t-D/2)*Fe-6,i=Math.sin(e*.25)*.9+Math.cos(t*.25)*.9-8.2;O[A*3]=n,O[A*3+1]=i,O[A*3+2]=r;let a=Math.hypot(n-6,r+6)/36,o=new v;a<.35?o.lerpColors(Ae,je,a/.35):a<.72?o.lerpColors(je,Me,(a-.35)/.37):o.lerpColors(Me,Ne,Math.min(1,(a-.72)/.35)),k[A*3]=o.r,k[A*3+1]=o.g,k[A*3+2]=o.b,A++}let Ie=new _(O,3),Le=new _(k,3),j=new p;j.setAttribute(`position`,Ie),j.setAttribute(`aColor`,Le);let M={uWaveTime:{value:0},uMouseWorld:{value:new s(0,0)},uShockCenter:{value:new s(7.5,0)},uShockRadius:{value:0},uShockStrength:{value:0},uPointSize:{value:n?10.5:13.5},uAccentColor:{value:new v(15044134)}},Re=`
      uniform float uWaveTime;
      uniform vec2 uMouseWorld;
      uniform vec2 uShockCenter;
      uniform float uShockRadius;
      uniform float uShockStrength;
      uniform float uPointSize;
      attribute vec3 aColor;
      varying vec3 vColor;

      void main() {
        vColor = aColor;
        vec3 pos = position;

        float w1 = sin(pos.x * 0.13 + uWaveTime) * 1.15;
        float w2 = cos(pos.z * 0.12 + uWaveTime * 0.8) * 1.15;
        float w3 = sin((pos.x + pos.z) * 0.075 + uWaveTime * 0.75) * 0.65;

        float mDist = distance(pos.xz, uMouseWorld);
        float mRipple = mDist < 12.0 ? -(12.0 - mDist) * 0.14 : 0.0;

        float swDist = abs(distance(pos.xz, uShockCenter) - uShockRadius);
        float swRipple = (uShockStrength > 0.001 && swDist < 4.5)
          ? sin(((4.5 - swDist) * 3.14159265) / 4.5) * 3.4 * uShockStrength
          : 0.0;

        pos.y += w1 + w2 + w3 + mRipple + swRipple;
        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = uPointSize * (28.0 / max(1.0, -mvPosition.z));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,ze=new g({uniforms:M,transparent:!0,blending:2,depthWrite:!1,vertexShader:Re,fragmentShader:`
        uniform vec3 uAccentColor;
        varying vec3 vColor;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float glow = pow(1.0 - d * 2.0, 1.8);
          vec3 tinted = mix(vColor, uAccentColor, 0.28);
          vec3 col = mix(tinted, vec3(1.0, 0.97, 0.88), glow * 0.42);
          gl_FragColor = vec4(col, glow * 0.84);
        }
      `}),Be=new f(j,ze);Be.frustumCulled=!1,x.add(Be);let Ve=[];for(let e=0;e<E;e++)for(let t=0;t<D;t++){let n=e*D+t;e<E-1&&Ve.push(n,(e+1)*D+t),t<D-1&&Ve.push(n,e*D+(t+1))}let N=new p;N.setAttribute(`position`,Ie),N.setAttribute(`aColor`,Le),N.setIndex(Ve);let He=new g({uniforms:M,transparent:!0,blending:2,depthWrite:!1,vertexShader:Re,fragmentShader:`
        uniform vec3 uAccentColor;
        varying vec3 vColor;
        void main() {
          gl_FragColor = vec4(mix(vColor, uAccentColor, 0.4), 0.13);
        }
      `}),Ue=new ue(N,He);Ue.frustumCulled=!1,x.add(Ue);let We=n?260:560,Ge=new p,Ke=new Float32Array(We*3);for(let e=0;e<We*3;e+=3)Ke[e]=(Math.random()-.5)*160,Ke[e+1]=(Math.random()-.5)*100,Ke[e+2]=-25-Math.random()*80;Ge.setAttribute(`position`,new _(Ke,3));let qe=new i({color:16771263,size:.15,transparent:!0,opacity:.36,blending:2,depthWrite:!1}),P=new f(Ge,qe);x.add(P);let F=new oe,I=new c(7.5,2,0);F.position.copy(I),x.add(F);let Je=(e=>{let t=document.createElement(`canvas`);t.width=256,t.height=256;let n=t.getContext(`2d`),r=n.createRadialGradient(128,128,18,128,128,128);e.forEach(([e,t])=>r.addColorStop(e,t)),n.fillStyle=r,n.fillRect(0,0,256,256);let i=new le(t);return i.colorSpace=a,i})([[0,`rgba(255, 246, 210, 0.68)`],[.3,`rgba(255, 185, 65, 0.38)`],[.62,`rgba(229, 130, 28, 0.09)`],[1,`rgba(0, 0, 0, 0)`]]),Ye=new l({map:Je,transparent:!0,blending:2,depthWrite:!1}),Xe=new ce(Ye);Xe.scale.set(11.8,11.8,1),F.add(Xe);let L={uTime:{value:0},uIntensity:{value:1}},Ze=new ie(15,15),Qe=new g({uniforms:L,transparent:!0,blending:2,depthWrite:!1,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uIntensity;
        varying vec2 vUv;

        void main() {
          vec2 centered = vUv - 0.5;
          float r = length(centered);
          float angle = atan(centered.y, centered.x);

          float rays1 = pow(max(0.0, sin(angle * 12.0 + uTime * 0.14)), 6.0);
          float rays2 = pow(max(0.0, cos(angle * 7.0 - uTime * 0.10)), 5.0);
          float streak = (rays1 * 0.65 + rays2 * 0.45);

          float radialMask = smoothstep(0.5, 0.16, r) * smoothstep(0.11, 0.21, r);
          float alpha = streak * radialMask * 0.38 * uIntensity;

          vec3 col = mix(vec3(0.95, 0.55, 0.12), vec3(1.0, 0.90, 0.52), rays1);
          gl_FragColor = vec4(col, alpha);
        }
      `}),$e=new m(Ze,Qe);$e.position.z=-.35,F.add($e);let et=new r(3.2,n?40:64,n?40:64),tt=new g({uniforms:L,vertexShader:`
        varying vec3 vNormal;
        varying vec3 vLocalPos;
        varying vec3 vViewDir;

        void main() {
          vLocalPos = position;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPosition.xyz);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uIntensity;
        varying vec3 vNormal;
        varying vec3 vLocalPos;
        varying vec3 vViewDir;

        float gyroid(vec3 p) {
          return dot(sin(p), cos(p.yzx));
        }

        float solarPlasma(vec3 p) {
          float g1 = gyroid(p * 1.9 + vec3(uTime * 0.26, -uTime * 0.18, uTime * 0.15));
          float g2 = gyroid(p * 3.9 - vec3(uTime * 0.38, uTime * 0.24, -uTime * 0.28));
          float g3 = gyroid(p * 7.4 + vec3(-uTime * 0.4, uTime * 0.32, uTime * 0.2));
          return g1 * 0.52 + g2 * 0.32 + g3 * 0.16;
        }

        void main() {
          vec3 dir = normalize(vLocalPos);
          float p = clamp(solarPlasma(dir) * 0.35 + 0.55, 0.0, 1.0);

          vec3 deepMagma = vec3(0.75, 0.22, 0.02);
          vec3 vividAmber = vec3(0.96, 0.54, 0.09);
          vec3 radiantGold = vec3(1.0, 0.84, 0.32);
          vec3 coreWhite = vec3(1.0, 0.98, 0.88);

          vec3 col = mix(deepMagma, vividAmber, smoothstep(0.18, 0.46, p));
          col = mix(col, radiantGold, smoothstep(0.42, 0.76, p));
          col = mix(col, coreWhite, smoothstep(0.74, 0.96, p));

          float ndotv = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
          float fresnel = pow(1.0 - ndotv, 2.3);
          col += vec3(1.0, 0.90, 0.52) * fresnel * 1.25;

          gl_FragColor = vec4(col * uIntensity, 1.0);
        }
      `}),nt=new m(et,tt);F.add(nt);let rt=new r(3.56,n?36:56,n?36:56),it=new g({uniforms:L,transparent:!0,blending:2,depthWrite:!1,side:1,vertexShader:`
        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPosition.xyz);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        uniform float uIntensity;
        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main() {
          float rim = pow(clamp(0.72 - dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0), 3.0);
          vec3 glow = mix(vec3(0.95, 0.46, 0.08), vec3(1.0, 0.92, 0.58), rim);
          gl_FragColor = vec4(glow * uIntensity, rim * 0.86);
        }
      `}),at=new m(rt,it);F.add(at);let ot=[],st=[],ct=[];[{startAngle:.4,span:1.05,height:4.25,tiltX:.35,tiltZ:.5,color:16758861},{startAngle:2.5,span:.95,height:4.1,tiltX:-.45,tiltZ:-.35,color:16765557},{startAngle:4.4,span:1,height:4.18,tiltX:.55,tiltZ:-.6,color:15044134}].forEach(e=>{let t=3.1,n=new c(Math.cos(e.startAngle)*t,Math.sin(e.startAngle)*t,0),r=e.startAngle+e.span*.5,i=new c(Math.cos(r)*e.height,Math.sin(r)*e.height,.5),a=e.startAngle+e.span,o=new c(Math.cos(a)*t,Math.sin(a)*t,0),s=new _e(n,i,o),l=new ee(s,28,.04,8,!1),u=new ne({color:e.color,transparent:!0,opacity:.62,blending:2}),d=new m(l,u);d.rotation.set(e.tiltX,0,e.tiltZ),nt.add(d),st.push(l),ct.push(u),ot.push(d)});let R=new oe;R.rotation.set(Math.PI*.39,-Math.PI*.08,Math.PI*.05),F.add(R);let lt=6.35,ut=new u(lt,.036,16,140),dt=new ge({color:16765040,emissive:15044134,emissiveIntensity:.72,metalness:.85,roughness:.16}),ft=new m(ut,dt);R.add(ft);let pt=new u(4.75,.024,14,128),mt=new ge({color:5036022,emissive:5036022,emissiveIntensity:.55,metalness:.75,roughness:.2,transparent:!0,opacity:.68}),ht=new m(pt,mt);ht.rotation.set(.25,-.3,0),F.add(ht);let z=new Float32Array(288);for(let e=0;e<48;e++){let t=e/48*Math.PI*2,n=e%4==0,r=6.529999999999999,i=r+(n?.34:.16);z[e*6]=Math.cos(t)*r,z[e*6+1]=Math.sin(t)*r,z[e*6+2]=0,z[e*6+3]=Math.cos(t)*i,z[e*6+4]=Math.sin(t)*i,z[e*6+5]=0}let gt=new p;gt.setAttribute(`position`,new _(z,3));let _t=new pe({color:16764784,transparent:!0,opacity:.32,blending:2}),vt=new ue(gt,_t);R.add(vt);let yt=[],bt=[],xt=[],St=(e,t)=>{let n=document.createElement(`canvas`);n.width=512,n.height=128;let r=n.getContext(`2d`);r.fillStyle=`rgba(18, 20, 26, 0.94)`,r.strokeStyle=t,r.lineWidth=4,r.beginPath(),r.roundRect(8,8,496,112,28),r.fill(),r.stroke(),r.fillStyle=t,r.beginPath(),r.arc(54,64,13,0,Math.PI*2),r.fill(),r.font=`600 42px "IBM Plex Mono", monospace`,r.fillStyle=`#F8FAFC`,r.textBaseline=`middle`,r.fillText(e,92,66);let i=new le(n);i.colorSpace=a,bt.push(i);let o=new l({map:i,transparent:!0,opacity:.96,depthWrite:!1});xt.push(o);let s=new ce(o);return s.scale.set(3.15,.78,1),s},Ct=[{key:`github`,text:`Day-1 GitHub`,hex:`#ffcf70`,color:16765286,emissive:15044134,offset:0},{key:`demos`,text:`3-Day Demos`,hex:`#4cd7f6`,color:5036022,emissive:5036022,offset:Math.PI*2/3},{key:`speed`,text:`99+ Speed`,hex:`#10b981`,color:1096065,emissive:1096065,offset:Math.PI*4/3}],B=[],wt=[],Tt=[];Ct.forEach(e=>{let t=new r(.28,24,24),n=new ge({color:e.color,emissive:e.emissive,emissiveIntensity:1,metalness:.55,roughness:.18}),i=new m(t,n);i.userData.featureKey=e.key;let a=St(e.text,e.hex);a.userData.featureKey=e.key,R.add(i),R.add(a),yt.push(i,a),wt.push(t),Tt.push(n),B.push({key:e.key,accentColor:new v(e.color),mesh:i,mat:n,sprite:a,baseOffset:e.offset,currentScale:1})});let Et=n?60:100,V=new p,Dt=new Float32Array(Et*3),H=new Float32Array(Et*4);for(let e=0;e<Et;e++)H[e*4]=4+Math.random()*3.5,H[e*4+1]=Math.random()*Math.PI*2,H[e*4+2]=Math.acos(Math.random()*2-1),H[e*4+3]=.14+Math.random()*.22;V.setAttribute(`position`,new _(Dt,3)),V.setAttribute(`aOrbit`,new _(H,4));let Ot=new g({uniforms:L,transparent:!0,blending:2,depthWrite:!1,vertexShader:`
        uniform float uTime;
        attribute vec4 aOrbit;

        void main() {
          float r = aOrbit.x + sin(uTime * 1.4 + aOrbit.y) * 0.2;
          float t = aOrbit.y + uTime * aOrbit.w;
          float phi = aOrbit.z;

          vec3 pos = vec3(
            r * sin(phi) * cos(t),
            r * sin(phi) * sin(t),
            r * cos(phi)
          );
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = 10.0 * (24.0 / max(1.0, -mvPosition.z));
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float glow = pow(1.0 - d * 2.0, 2.0);
          gl_FragColor = vec4(1.0, 0.85, 0.48, glow * 0.85);
        }
      `}),kt=new f(V,Ot);kt.frustumCulled=!1,F.add(kt);let At=new o(.45,.72,64),U=new ne({color:16766840,side:2,transparent:!0,opacity:0,blending:2}),jt=new m(At,U);F.add(jt);let Mt=!1,Nt=.7,W=!1,G=1,Pt=()=>{Mt=!0,Nt=.8,M.uShockRadius.value=0,M.uShockStrength.value=.95,jt.scale.setScalar(.8),U.opacity=.95};window.triggerHyperdrive=e=>{W=e},window.triggerSolarPulse=()=>{Pt()};let Ft=new te,It=new s,K=null,Lt=!1,Rt=0,zt=0,q=!1,Bt=0,Vt=0,Ht=0,Ut=0,Wt=0,J=-Math.PI*.35,Y=Math.PI*.39,X=0,Z=0,Gt=(t,n)=>{let r=e.getBoundingClientRect();if(!r.width||!r.height)return null;It.x=(t-r.left)/r.width*2-1,It.y=-((n-r.top)/r.height)*2+1,Ft.setFromCamera(It,w);let i=Ft.intersectObjects(yt,!1);return i.length>0?i[0].object.userData.featureKey:null},Q=e=>{q=!0;let t=e.clientX??(e.touches&&e.touches[0]?.clientX)??0,n=e.clientY??(e.touches&&e.touches[0]?.clientY)??0;Bt=t,Vt=n,Ht=t,Ut=n,Wt=0},$=e=>{let t=e.clientX??(e.touches&&e.touches[0]?.clientX)??0,n=e.clientY??(e.touches&&e.touches[0]?.clientY)??0;if(Rt=t,zt=n,X=t/window.innerWidth*2-1,Z=-(n/window.innerHeight)*2+1,q){let e=t-Ht,r=n-Ut;Wt+=Math.hypot(t-Bt,n-Vt),J+=e*.006,Y=h.clamp(Y+r*.004,Math.PI*.22,Math.PI*.48),Ht=t,Ut=n}else Lt=!0},Kt=()=>{q=!1},qt=e=>{if(Wt>8)return;let t=Gt(e.clientX,e.clientY);Pt(),t&&Ce.current&&Ce.current(t)};e.addEventListener(`mousedown`,Q),window.addEventListener(`mousemove`,$,{passive:!0}),window.addEventListener(`mouseup`,Kt),e.addEventListener(`click`,qt),e.addEventListener(`touchstart`,Q,{passive:!0}),window.addEventListener(`touchmove`,$,{passive:!0}),window.addEventListener(`touchend`,Kt);let Jt=0,Yt=()=>{Jt=window.scrollY};window.addEventListener(`scroll`,Yt,{passive:!0});let Xt,Zt=0,Qt=performance.now(),$t=()=>{let e=performance.now(),t=(e-Qt)/1e3;return Qt=e,t},en=new c(0,2.2,34),tn=new v(15044134),nn=!0,rn=new IntersectionObserver(e=>{nn=e[0].isIntersecting},{rootMargin:`250px 0px 250px 0px`});rn.observe(e);let an=()=>{Xt=requestAnimationFrame(an);let n=$t();if(document.hidden||!nn)return;if(Lt&&!q){Lt=!1;let t=Gt(Rt,zt);t!==K&&(K=t,e.style.cursor=t?`pointer`:`grab`)}let r=Math.min(n,.04),i=we.current?.35:1;G=h.lerp(G,W?2.1:1,.07);let a=(t?.25:1)*i*r;Zt+=a;let o=Zt;$e.quaternion.copy(w.quaternion),L.uTime.value=o*G;let s=W?1.24:K?1.14:1.03+Math.sin(o*1.4)*.03;L.uIntensity.value=h.lerp(L.uIntensity.value,s,.08);let c=1+Math.sin(o*1.3)*.03+(W?.1:0);Xe.scale.setScalar(11.8*c),Oe.intensity=82*c,M.uWaveTime.value=o*.55*G,M.uMouseWorld.value.set(X*22,Z*22);let l=Se.current,u=B.find(e=>e.key===l),d=u?u.accentColor:tn;M.uAccentColor.value.lerp(d,.06),ot.forEach((e,t)=>{e.scale.setScalar(1+Math.sin(o*1.6+t*2.1)*.028)}),nt.rotation.y+=.002*G*i,ht.rotation.z+=.0025*G*i,vt.rotation.z-=8e-4*i;let ee=Math.min(Jt*.012,12);if(F.position.x=I.x,F.position.y=I.y+Math.sin(o*.7)*.14-ee*.3,F.position.z=I.z-ee*.15,Oe.position.copy(F.position),M.uShockCenter.value.set(F.position.x,0),q)R.rotation.x=Y;else if(R.rotation.x=h.lerp(R.rotation.x,Y,.06),u){let e=-Math.PI*.5-u.baseOffset,t=Math.atan2(Math.sin(e-J),Math.cos(e-J));J+=t*.075}else K||(J+=a*.16*G);for(let e=0;e<B.length;e++){let t=B[e],n=J+t.baseOffset,r=Math.cos(n)*lt,i=Math.sin(n)*lt;t.mesh.position.set(r,i,0),t.sprite.position.set(Math.cos(n)*7.3,Math.sin(n)*7.3,.65);let a=t.key===K||t.key===l,o=t.key===K?1.18:t.key===l?1.14:1;t.currentScale=h.lerp(t.currentScale,o,.12),t.mesh.scale.setScalar(t.key===K||t.key===l?1.45:1),t.mat.emissiveIntensity=a?2:1,t.sprite.scale.set(3.15*t.currentScale,.78*t.currentScale,1),t.sprite.material.opacity=a?1:.88}let f=en.x-X*.9,te=en.y-Z*.6;w.position.x=h.lerp(w.position.x,f,.04),w.position.y=h.lerp(w.position.y,te,.04),w.lookAt(0,0,0),Mt&&(Nt+=r*18,M.uShockRadius.value+=r*46,M.uShockStrength.value=Math.max(0,M.uShockStrength.value-r*1.4),jt.scale.setScalar(Nt),U.opacity-=r*1.4,U.opacity<=0&&(Mt=!1,M.uShockStrength.value=0)),P.position.x=h.lerp(P.position.x,-X*2,.02),P.position.y=h.lerp(P.position.y,Z*2,.02),T?T.render():b.render(x,w)},on=0,sn=()=>{if(!e)return;let t=e.clientWidth||window.innerWidth,n=e.clientHeight||window.innerHeight;if(t===on&&b.domElement.width>0)return;on=t,w.aspect=t/n;let r=t<768?38:34;en.set(0,t<768?1.4:2.2,r),w.position.copy(en);let i=Math.tan(w.fov*Math.PI/360)*r,a=i*w.aspect;t<1024?(I.set(0,i*.56,0),F.scale.setScalar(t<640?.65:.8)):(I.set(a*.45,i*.24,0),F.scale.setScalar(Math.min(1.14,Math.max(.92,t/1320)))),w.updateProjectionMatrix(),b.setSize(t,n),T&&T.setSize(t,n)};sn(),an(),window.addEventListener(`resize`,sn);let cn=()=>{document.hidden||$t()};return document.addEventListener(`visibilitychange`,cn),()=>{cancelAnimationFrame(Xt),window.triggerHyperdrive=void 0,window.triggerSolarPulse=void 0,e.removeEventListener(`mousedown`,Q),window.removeEventListener(`mousemove`,$),window.removeEventListener(`mouseup`,Kt),e.removeEventListener(`click`,qt),e.removeEventListener(`touchstart`,Q),window.removeEventListener(`touchmove`,$),window.removeEventListener(`touchend`,Kt),window.removeEventListener(`resize`,sn),window.removeEventListener(`scroll`,Yt),document.removeEventListener(`visibilitychange`,cn),rn.disconnect(),T&&T.dispose(),x.clear(),[j,N,Ge,Ze,et,rt,ut,pt,gt,V,At,...st,...wt].forEach(e=>e.dispose()),[ze,He,qe,Qe,tt,it,dt,mt,_t,Ot,U,Ye,...ct,...Tt,...xt].forEach(e=>e.dispose()),[Je,...bt].forEach(e=>e.dispose()),b.dispose(),e.contains(b.domElement)&&e.removeChild(b.domElement)}},[]),(0,be.jsx)(`div`,{ref:xe,className:`absolute inset-0 z-0 overflow-hidden select-none cursor-grab active:cursor-grabbing`,title:`Drag to tilt orbital dial · Click satellites to lock focus`})}export{xe as default};