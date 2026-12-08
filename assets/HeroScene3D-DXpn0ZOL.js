import{n as e}from"./rolldown-runtime-CbXtAM7H.js";import{d as t,t as n}from"./react-vendor-BOs2f00i.js";import{A as r,C as i,D as a,E as o,F as s,M as c,N as ee,O as l,P as u,S as te,T as d,_ as ne,a as re,b as ie,c as f,d as ae,f as oe,g as se,h as p,i as ce,j as le,k as ue,l as de,m,n as fe,o as pe,p as me,r as he,s as h,t as ge,u as g,v as _e,w as ve,x as ye,y as be}from"./three-addons-CxzFRIWl.js";var _=e(t(),1),xe=n();function Se({activeFeature:e=null,onSelectFeature:t}){let n=(0,_.useRef)(null),Se=(0,_.useRef)(e),Ce=(0,_.useRef)(t);return(0,_.useEffect)(()=>{Se.current=e},[e]),(0,_.useEffect)(()=>{Ce.current=t},[t]),(0,_.useEffect)(()=>{let e=n.current;if(!e)return;let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,_=window.innerWidth<768,xe=typeof navigator<`u`&&navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4,we=_||xe||t,v;try{v=new re({alpha:!1,antialias:!_,powerPreference:`high-performance`})}catch{return}let y=new a;y.background=new g(1184534);let b=e.clientWidth||window.innerWidth,x=e.clientHeight||window.innerHeight,S=new _e(42,b/x,.1,300);S.position.set(0,2.5,34),S.lookAt(0,0,0);let Te=Math.min(window.devicePixelRatio||1,we?1.25:1.75);v.setPixelRatio(Te),v.setSize(b,x),v.toneMapping=4,v.toneMappingExposure=1.06,e.appendChild(v.domElement);let C=null;if(!we)try{C=new ce(v);let e=new he(y,S);C.addPass(e);let t=new fe(new u(b,x),.48,.42,.72);C.addPass(t);let n=new ge;C.addPass(n),C.setPixelRatio(Te),C.setSize(b,x)}catch{C=null}let Ee=new pe(2633796,1.4);y.add(Ee);let De=new ae(16773590,2);De.position.set(12,16,18),y.add(De);let Oe=new ie(16757828,85,110,1.3);y.add(Oe);let ke=new ie(5036022,34,90,1.4);ke.position.set(-14,-6,16),y.add(ke);let Ae=new g(16765035),je=new g(15044134),Me=new g(5036022),Ne=new g(1579812),w=_?32:46,T=_?18:26,Pe=w*T,Fe=1.88,E=new Float32Array(Pe*3),D=new Float32Array(Pe*3),O=0;for(let e=0;e<w;e++)for(let t=0;t<T;t++){let n=(e-w/2)*Fe,r=(t-T/2)*Fe-6,i=Math.sin(e*.25)*1.1+Math.cos(t*.25)*1.1-8.2;E[O*3]=n,E[O*3+1]=i,E[O*3+2]=r;let a=Math.hypot(n-6,r+6)/36,o=new g;a<.35?o.lerpColors(Ae,je,a/.35):a<.72?o.lerpColors(je,Me,(a-.35)/.37):o.lerpColors(Me,Ne,Math.min(1,(a-.72)/.35)),D[O*3]=o.r,D[O*3+1]=o.g,D[O*3+2]=o.b,O++}let Ie=new h(E,3),Le=new h(D,3),k=new f;k.setAttribute(`position`,Ie),k.setAttribute(`aColor`,Le);let A={uWaveTime:{value:0},uMouseWorld:{value:new u(0,0)},uShockCenter:{value:new u(7.5,0)},uShockRadius:{value:0},uShockStrength:{value:0},uPointSize:{value:_?11:14}},Re=`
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

        float w1 = sin(pos.x * 0.13 + uWaveTime) * 1.45;
        float w2 = cos(pos.z * 0.12 + uWaveTime * 0.8) * 1.45;
        float w3 = sin((pos.x + pos.z) * 0.075 + uWaveTime * 0.75) * 0.85;

        float mDist = distance(pos.xz, uMouseWorld);
        float mRipple = mDist < 12.0 ? -(12.0 - mDist) * 0.18 : 0.0;

        float swDist = abs(distance(pos.xz, uShockCenter) - uShockRadius);
        float swRipple = (uShockStrength > 0.001 && swDist < 4.5)
          ? sin(((4.5 - swDist) * 3.14159265) / 4.5) * 3.8 * uShockStrength
          : 0.0;

        pos.y += w1 + w2 + w3 + mRipple + swRipple;
        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = uPointSize * (28.0 / max(1.0, -mvPosition.z));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,ze=new l({uniforms:A,transparent:!0,blending:2,depthWrite:!1,vertexShader:Re,fragmentShader:`
        varying vec3 vColor;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float glow = pow(1.0 - d * 2.0, 1.8);
          vec3 col = mix(vColor, vec3(1.0, 0.96, 0.85), glow * 0.45);
          gl_FragColor = vec4(col, glow * 0.85);
        }
      `}),Be=new ye(k,ze);Be.frustumCulled=!1,y.add(Be);let Ve=[];for(let e=0;e<w;e++)for(let t=0;t<T;t++){let n=e*T+t;e<w-1&&Ve.push(n,(e+1)*T+t),t<T-1&&Ve.push(n,e*T+(t+1))}let j=new f;j.setAttribute(`position`,Ie),j.setAttribute(`aColor`,Le),j.setIndex(Ve);let He=new l({uniforms:A,transparent:!0,blending:2,depthWrite:!1,vertexShader:Re,fragmentShader:`
        varying vec3 vColor;
        void main() {
          gl_FragColor = vec4(mix(vColor, vec3(0.90, 0.56, 0.15), 0.35), 0.14);
        }
      `}),Ue=new me(j,He);Ue.frustumCulled=!1,y.add(Ue);let We=_?280:620,Ge=new f,M=new Float32Array(We*3);for(let e=0;e<We*3;e+=3)M[e]=(Math.random()-.5)*160,M[e+1]=(Math.random()-.5)*100,M[e+2]=-25-Math.random()*80;Ge.setAttribute(`position`,new h(M,3));let Ke=new te({color:16771263,size:.16,transparent:!0,opacity:.4,blending:2,depthWrite:!1}),N=new ye(Ge,Ke);y.add(N);let P=new oe,F=new s(7.5,2,0),I=new s(.28,.3,.18);P.position.copy(F),y.add(P);let qe=(e=>{let t=document.createElement(`canvas`);t.width=256,t.height=256;let n=t.getContext(`2d`),r=n.createRadialGradient(128,128,18,128,128,128);e.forEach(([e,t])=>r.addColorStop(e,t)),n.fillStyle=r,n.fillRect(0,0,256,256);let i=new de(t);return i.colorSpace=o,i})([[0,`rgba(255, 245, 200, 0.72)`],[.3,`rgba(255, 185, 65, 0.42)`],[.6,`rgba(229, 130, 28, 0.1)`],[1,`rgba(0, 0, 0, 0)`]]),Je=new le({map:qe,transparent:!0,blending:2,depthWrite:!1}),Ye=new r(Je);Ye.scale.set(12.2,12.2,1),P.add(Ye);let L={uTime:{value:0},uIntensity:{value:1}},Xe=new be(15.5,15.5),Ze=new l({uniforms:L,transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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

          float rays1 = pow(max(0.0, sin(angle * 12.0 + uTime * 0.18)), 6.0);
          float rays2 = pow(max(0.0, cos(angle * 7.0 - uTime * 0.12)), 5.0);
          float streak = (rays1 * 0.65 + rays2 * 0.45);

          float radialMask = smoothstep(0.5, 0.16, r) * smoothstep(0.11, 0.21, r);
          float alpha = streak * radialMask * 0.42 * uIntensity;

          vec3 col = mix(vec3(0.95, 0.55, 0.12), vec3(1.0, 0.90, 0.52), rays1);
          gl_FragColor = vec4(col, alpha);
        }
      `}),Qe=new p(Xe,Ze);Qe.position.z=-.35,P.add(Qe);let $e=new ue(3.25,_?40:64,_?40:64),et=new l({uniforms:L,vertexShader:`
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
          float g1 = gyroid(p * 1.9 + vec3(uTime * 0.32, -uTime * 0.22, uTime * 0.18));
          float g2 = gyroid(p * 3.9 - vec3(uTime * 0.45, uTime * 0.28, -uTime * 0.36));
          float g3 = gyroid(p * 7.4 + vec3(-uTime * 0.5, uTime * 0.4, uTime * 0.25));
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
      `}),tt=new p($e,et);P.add(tt);let nt=new ue(3.62,_?36:56,_?36:56),rt=new l({uniforms:L,transparent:!0,blending:2,depthWrite:!1,side:1,vertexShader:`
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
          gl_FragColor = vec4(glow * uIntensity, rim * 0.88);
        }
      `}),it=new p(nt,rt);P.add(it);let at=[],ot=[],st=[];[{startAngle:.4,span:1.05,height:4.35,tiltX:.35,tiltZ:.5,color:16758861},{startAngle:2.5,span:.95,height:4.15,tiltX:-.45,tiltZ:-.35,color:16765557},{startAngle:4.4,span:1,height:4.25,tiltX:.55,tiltZ:-.6,color:15044134}].forEach(e=>{let t=3.15,n=new s(Math.cos(e.startAngle)*t,Math.sin(e.startAngle)*t,0),r=e.startAngle+e.span*.5,a=new s(Math.cos(r)*e.height,Math.sin(r)*e.height,.55),o=e.startAngle+e.span,c=new s(Math.cos(o)*t,Math.sin(o)*t,0),l=new i(n,a,c),u=new ee(l,28,.045,8,!1),te=new se({color:e.color,transparent:!0,opacity:.65,blending:2}),d=new p(u,te);d.rotation.set(e.tiltX,0,e.tiltZ),tt.add(d),ot.push(u),st.push(te),at.push(d)});let R=new oe;P.add(R);let ct=new c(4.85,.042,16,128),lt=new ne({color:16765040,emissive:15044134,emissiveIntensity:.8,metalness:.85,roughness:.15}),ut=new p(ct,lt);ut.rotation.set(Math.PI/2.6,Math.PI/7,0),R.add(ut);let dt=new c(5.95,.032,16,128),ft=new ne({color:5036022,emissive:5036022,emissiveIntensity:.75,metalness:.75,roughness:.2,transparent:!0,opacity:.85}),pt=new p(dt,ft);pt.rotation.set(-Math.PI/3.1,Math.PI/10,Math.PI/6),R.add(pt);let mt=new c(7.05,.025,12,128),ht=new se({color:1096065,transparent:!0,opacity:.36,blending:2}),gt=new p(mt,ht);gt.rotation.set(Math.PI/2.1,-Math.PI/5,0),R.add(gt);let _t=[],vt=[{key:`github`,ringRadius:4.85,tilt:ut.rotation,size:.28,color:16765286,emissive:15044134,speed:.45,offset:.5},{key:`demos`,ringRadius:5.95,tilt:pt.rotation,size:.26,color:5036022,emissive:5036022,speed:.32,offset:2.6},{key:`speed`,ringRadius:7.05,tilt:gt.rotation,size:.24,color:1096065,emissive:1096065,speed:.24,offset:4.4}],yt=[],bt=[],xt=[];vt.forEach(e=>{let t=new oe;t.rotation.copy(e.tilt),R.add(t);let n=new ue(e.size,24,24),r=new ne({color:e.color,emissive:e.emissive,emissiveIntensity:1,metalness:.5,roughness:.15}),i=new p(n,r);i.userData.featureKey=e.key,t.add(i),_t.push(i),bt.push(n),xt.push(r),yt.push({key:e.key,mesh:i,mat:r,radius:e.ringRadius,speed:e.speed,angle:e.offset})});let St=[{key:`github`,text:`Day-1 GitHub`,color:`#ffcf70`},{key:`speed`,text:`99+ Speed`,color:`#10b981`},{key:`demos`,text:`3-Day Demos`,color:`#4cd7f6`}],Ct=[],wt=[],Tt=(e,t)=>{let n=document.createElement(`canvas`);n.width=512,n.height=128;let i=n.getContext(`2d`);i.fillStyle=`rgba(18, 20, 26, 0.94)`,i.strokeStyle=t,i.lineWidth=4,i.beginPath(),i.roundRect(8,8,496,112,28),i.fill(),i.stroke(),i.fillStyle=t,i.beginPath(),i.arc(54,64,13,0,Math.PI*2),i.fill(),i.font=`600 42px "IBM Plex Mono", monospace`,i.fillStyle=`#F8FAFC`,i.textBaseline=`middle`,i.fillText(e,92,66);let a=new de(n);a.colorSpace=o,Ct.push(a);let s=new le({map:a,transparent:!0,opacity:.96,depthWrite:!1});wt.push(s);let c=new r(s);return c.scale.set(3.2,.8,1),c},Et=7.45,z=[],Dt=[new s(.4,1,.35).normalize(),new s(-.35,1,-.3).normalize(),new s(.2,1,.65).normalize()];St.forEach((e,t)=>{let n=Tt(e.text,e.color);n.userData.featureKey=e.key,_t.push(n);let r=t/St.length*Math.PI*2,i=.2+t*.035,a=Dt[t],o=new s(1,0,0),c=new s().crossVectors(a,o).normalize();P.add(n),z.push({key:e.key,sprite:n,angle:r,speed:i,axis:a,startVec:c,originalRadius:Et,currentRadius:Et,currentScale:1})});let Ot=_?64:110,B=new f,kt=new Float32Array(Ot*3),V=new Float32Array(Ot*4);for(let e=0;e<Ot;e++)V[e*4]=4.1+Math.random()*3.8,V[e*4+1]=Math.random()*Math.PI*2,V[e*4+2]=Math.acos(Math.random()*2-1),V[e*4+3]=.2+Math.random()*.32;B.setAttribute(`position`,new h(kt,3)),B.setAttribute(`aOrbit`,new h(V,4));let At=new l({uniforms:L,transparent:!0,blending:2,depthWrite:!1,vertexShader:`
        uniform float uTime;
        attribute vec4 aOrbit;

        void main() {
          float r = aOrbit.x + sin(uTime * 1.6 + aOrbit.y) * 0.28;
          float t = aOrbit.y + uTime * aOrbit.w;
          float phi = aOrbit.z;

          vec3 pos = vec3(
            r * sin(phi) * cos(t),
            r * sin(phi) * sin(t),
            r * cos(phi)
          );
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = 11.0 * (24.0 / max(1.0, -mvPosition.z));
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float glow = pow(1.0 - d * 2.0, 2.0);
          gl_FragColor = vec4(1.0, 0.85, 0.48, glow * 0.9);
        }
      `}),jt=new ye(B,At);jt.frustumCulled=!1,P.add(jt);let Mt=new d(.45,.72,64),H=new se({color:16766840,side:2,transparent:!0,opacity:0,blending:2}),Nt=new p(Mt,H);P.add(Nt);let Pt=!1,Ft=.7,U=!1,W=1;window.triggerHyperdrive=e=>{U=e};let It=new ve,Lt=new u,G=null,Rt=!1,zt=0,Bt=0,K=!1,Vt=0,Ht=0,Ut=0,Wt=0,Gt=0,q={x:5e-4,y:.002},J=0,Y=0,Kt=()=>{Pt=!0,Ft=.8,A.uShockRadius.value=0,A.uShockStrength.value=.95,Nt.scale.setScalar(.8),H.opacity=.95,z.forEach(e=>{e.currentRadius=e.originalRadius*1.16})},qt=(t,n)=>{let r=e.getBoundingClientRect();if(!r.width||!r.height)return null;Lt.x=(t-r.left)/r.width*2-1,Lt.y=-((n-r.top)/r.height)*2+1,It.setFromCamera(Lt,S);let i=It.intersectObjects(_t,!1);return i.length>0?i[0].object.userData.featureKey:null},X=e=>{K=!0;let t=e.clientX??(e.touches&&e.touches[0]?.clientX)??0,n=e.clientY??(e.touches&&e.touches[0]?.clientY)??0;Vt=t,Ht=n,Ut=t,Wt=n,Gt=0},Z=e=>{let t=e.clientX??(e.touches&&e.touches[0]?.clientX)??0,n=e.clientY??(e.touches&&e.touches[0]?.clientY)??0;if(zt=t,Bt=n,J=t/window.innerWidth*2-1,Y=-(n/window.innerHeight)*2+1,K){let e=t-Ut,r=n-Wt;Gt+=Math.hypot(t-Vt,n-Ht),q.y=e*.005,q.x=r*.005,Ut=t,Wt=n}else Rt=!0},Q=()=>{K=!1},Jt=e=>{if(Gt>8)return;let t=qt(e.clientX,e.clientY);Kt(),t&&Ce.current&&Ce.current(t)};e.addEventListener(`mousedown`,X),window.addEventListener(`mousemove`,Z,{passive:!0}),window.addEventListener(`mouseup`,Q),e.addEventListener(`click`,Jt),e.addEventListener(`touchstart`,X,{passive:!0}),window.addEventListener(`touchmove`,Z,{passive:!0}),window.addEventListener(`touchend`,Q);let Yt=0,Xt=()=>{Yt=window.scrollY};window.addEventListener(`scroll`,Xt,{passive:!0});let Zt,Qt=0,$t=performance.now(),en=()=>{let e=performance.now(),t=(e-$t)/1e3;return $t=e,t},tn=new s,$=new s(0,2.5,34),nn=!0,rn=new IntersectionObserver(e=>{nn=e[0].isIntersecting},{rootMargin:`250px 0px 250px 0px`});rn.observe(e);let an=()=>{Zt=requestAnimationFrame(an);let n=en();if(document.hidden||!nn)return;if(Rt&&!K){Rt=!1;let t=qt(zt,Bt);t!==G&&(G=t,e.style.cursor=t?`pointer`:`grab`)}let r=Math.min(n,.04);W=m.lerp(W,U?2.4:1,.07);let i=r*(t?.25:1);Qt+=i;let a=Qt;Qe.quaternion.copy(S.quaternion),L.uTime.value=a*W;let o=U?1.25:G?1.15:1.04+Math.sin(a*1.5)*.04;L.uIntensity.value=m.lerp(L.uIntensity.value,o,.08);let s=1+Math.sin(a*1.4)*.04+(U?.12:0);Ye.scale.setScalar(12.2*s),Oe.intensity=82*s,A.uWaveTime.value=a*.65*W,A.uMouseWorld.value.set(J*26,Y*26),at.forEach((e,t)=>{let n=1+Math.sin(a*1.8+t*2.1)*.035;e.scale.setScalar(n)}),R.rotation.y+=q.y*W,R.rotation.x+=q.x*W,tt.rotation.y+=.0028*W,K||(q.x=m.lerp(q.x,Math.sin(a*.3)*8e-4*W,.02),q.y=m.lerp(q.y,.002*W,.02));let c=Se.current;for(let e=0;e<yt.length;e++){let t=yt[e],n=t.key===G||t.key===c,r=t.key===G?.15:1;t.angle+=t.speed*i*W*r,t.mesh.position.set(Math.cos(t.angle)*t.radius,Math.sin(t.angle)*t.radius,0);let a=n?1.45:1;t.mesh.scale.setScalar(m.lerp(t.mesh.scale.x,a,.12)),t.mat.emissiveIntensity=n?1.9:1}let ee=Math.min(Yt*.015,14);P.position.x=F.x+Math.sin(a*.4)*I.x,P.position.y=F.y+Math.cos(a*.35)*I.y-ee*.35,P.position.z=F.z+Math.sin(a*.5)*I.z-ee*.2,Oe.position.copy(P.position),A.uShockCenter.value.set(P.position.x,0);for(let e=0;e<z.length;e++){let t=z[e],n=t.key===G||t.key===c,r=t.key===G?.1:1;t.angle+=t.speed*i*W*r,t.currentRadius=m.lerp(t.currentRadius,t.originalRadius,.06);let a=t.key===G?1.18:t.key===c?1.1:1;t.currentScale=m.lerp(t.currentScale,a,.12),t.sprite.scale.set(3.2*t.currentScale,.8*t.currentScale,1),t.sprite.material.opacity=n?1:.86,tn.copy(t.startVec).applyAxisAngle(t.axis,t.angle).multiplyScalar(t.currentRadius),t.sprite.position.copy(tn)}let l=$.x-J*2.5,u=$.y-Y*1.8;S.position.x=m.lerp(S.position.x,l,.035),S.position.y=m.lerp(S.position.y,u,.035),S.lookAt(0,0,0),Pt&&(Ft+=r*18,A.uShockRadius.value+=r*46,A.uShockStrength.value=Math.max(0,A.uShockStrength.value-r*1.4),Nt.scale.setScalar(Ft),H.opacity-=r*1.4,H.opacity<=0&&(Pt=!1,A.uShockStrength.value=0)),N.position.x=m.lerp(N.position.x,-J*4.5,.02),N.position.y=m.lerp(N.position.y,Y*4.5,.02),C?C.render():v.render(y,S)},on=0,sn=()=>{if(!e)return;let t=e.clientWidth||window.innerWidth,n=e.clientHeight||window.innerHeight;if(t===on&&v.domElement.width>0)return;on=t,S.aspect=t/n;let r=t<768?38:34;$.set(0,t<768?1.5:2.5,r),S.position.copy($);let i=Math.tan(S.fov*Math.PI/360)*r,a=i*S.aspect;t<1024?(F.set(0,i*.56,0),I.set(.18,.2,.12),P.scale.setScalar(t<640?.66:.82)):(F.set(a*.45,i*.24,0),I.set(.28,.3,.18),P.scale.setScalar(Math.min(1.16,Math.max(.92,t/1320)))),S.updateProjectionMatrix(),v.setSize(t,n),C&&C.setSize(t,n)};sn(),an(),window.addEventListener(`resize`,sn);let cn=()=>{document.hidden||en()};return document.addEventListener(`visibilitychange`,cn),()=>{cancelAnimationFrame(Zt),window.triggerHyperdrive=void 0,e.removeEventListener(`mousedown`,X),window.removeEventListener(`mousemove`,Z),window.removeEventListener(`mouseup`,Q),e.removeEventListener(`click`,Jt),e.removeEventListener(`touchstart`,X),window.removeEventListener(`touchmove`,Z),window.removeEventListener(`touchend`,Q),window.removeEventListener(`resize`,sn),window.removeEventListener(`scroll`,Xt),document.removeEventListener(`visibilitychange`,cn),rn.disconnect(),C&&C.dispose(),y.clear(),[k,j,Ge,Xe,$e,nt,ct,dt,mt,B,Mt,...ot,...bt].forEach(e=>e.dispose()),[ze,He,Ke,Ze,et,rt,lt,ft,ht,At,H,Je,...st,...xt,...wt].forEach(e=>e.dispose()),[qe,...Ct].forEach(e=>e.dispose()),v.dispose(),e.contains(v.domElement)&&e.removeChild(v.domElement)}},[]),(0,xe.jsx)(`div`,{ref:n,className:`absolute inset-0 z-0 overflow-hidden select-none cursor-grab active:cursor-grabbing`,title:`Drag sky to orbit Sun · Click orbiting badges to inspect guarantees`})}export{Se as default};