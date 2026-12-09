import{n as e}from"./rolldown-runtime-CbXtAM7H.js";import{d as t,t as n}from"./react-vendor-BOs2f00i.js";import{A as r,C as i,D as a,E as o,M as s,O as c,S as ee,T as l,_ as te,a as u,b as ne,c as re,d as ie,f as ae,g as d,h as oe,i as se,j as ce,k as le,l as ue,m as f,n as de,o as fe,p,r as pe,s as me,t as he,u as m,v as ge,w as _e,x as ve,y as ye}from"./three-addons-BkSQwqDa.js";var h=e(t(),1),g=n();function be({activeFeature:e=null,onSelectFeature:t,calmMode:n=!1}){let be=(0,h.useRef)(null),xe=(0,h.useRef)(e),_=(0,h.useRef)(t),Se=(0,h.useRef)(n);return(0,h.useEffect)(()=>{xe.current=e},[e]),(0,h.useEffect)(()=>{_.current=t},[t]),(0,h.useEffect)(()=>{Se.current=n},[n]),(0,h.useEffect)(()=>{let e=be.current;if(!e)return;let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,n=window.innerWidth<768,h=typeof navigator<`u`&&navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4,g=n||h||t,v;try{v=new u({alpha:!1,antialias:!0,powerPreference:`high-performance`})}catch{return}let y=new l;y.background=new m(855828);let b=e.clientWidth||window.innerWidth,x=e.clientHeight||window.innerHeight,S=new te(38,b/x,.1,250);S.position.set(0,3.2,30),S.lookAt(0,0,0);let Ce=Math.min(window.devicePixelRatio||1,g?1.3:1.85);v.setPixelRatio(Ce),v.setSize(b,x),v.toneMapping=4,v.toneMappingExposure=1.05,e.appendChild(v.domElement);let C=null;if(!g)try{C=new se(v),C.addPass(new pe(y,S)),C.addPass(new de(new ce(b,x),.36,.5,.78)),C.addPass(new he),C.setPixelRatio(Ce),C.setSize(b,x)}catch{C=null}let we=new fe(2634312,1.3);y.add(we);let Te=new ie(16774367,1.6);Te.position.set(10,14,16),y.add(Te);let w=new ye(16758104,70,95,1.4);y.add(w);let Ee=new ye(5420799,22,80,1.5);Ee.position.set(-14,4,14),y.add(Ee);let De=new ge(88,52,n?64:96,n?42:64);De.rotateX(-Math.PI/2);let T={uTime:{value:0},uMouseWorld:{value:new ce(0,0)},uSunPos:{value:new s(6.8,1.8,0)},uPulseRadius:{value:0},uPulseStrength:{value:0},uAccentTint:{value:new m(15044134)}},Oe=new o({uniforms:T,transparent:!0,vertexShader:`
        uniform float uTime;
        uniform vec2 uMouseWorld;
        uniform vec3 uSunPos;
        uniform float uPulseRadius;
        uniform float uPulseStrength;

        varying vec3 vWorldPos;
        varying vec3 vNormalDir;
        varying float vHeight;

        float waveHeight(vec2 xz) {
          float s1 = sin(xz.x * 0.14 + uTime * 0.55) * cos(xz.y * 0.12 - uTime * 0.4) * 1.1;
          float s2 = sin((xz.x + xz.y) * 0.08 + uTime * 0.35) * 0.65;
          float s3 = cos(xz.x * 0.27 - xz.y * 0.19 + uTime * 0.45) * 0.32;

          float md = distance(xz, uMouseWorld);
          float mWave = md < 9.0 ? -sin((1.0 - md / 9.0) * 1.5707) * 0.75 : 0.0;

          float sd = abs(distance(xz, uSunPos.xz) - uPulseRadius);
          float pWave = (uPulseStrength > 0.001 && sd < 4.2)
            ? sin(((4.2 - sd) * 3.14159265) / 4.2) * 1.6 * uPulseStrength
            : 0.0;

          return s1 + s2 + s3 + mWave + pWave;
        }

        void main() {
          vec3 pos = position;
          float h = waveHeight(pos.xz);
          pos.y += h;

          // Analytical finite-difference normal for smooth sunlit specular shading
          float eps = 0.25;
          float hx = waveHeight(pos.xz + vec2(eps, 0.0));
          float hz = waveHeight(pos.xz + vec2(0.0, eps));
          vec3 n = normalize(vec3(h - hx, eps, h - hz));

          vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
          vWorldPos = worldPosition.xyz;
          vNormalDir = normalize(mat3(modelMatrix) * n);
          vHeight = h;

          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,fragmentShader:`
        uniform vec3 uSunPos;
        uniform vec3 uAccentTint;
        varying vec3 vWorldPos;
        varying vec3 vNormalDir;
        varying float vHeight;

        void main() {
          vec3 N = normalize(vNormalDir);
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 L = normalize(uSunPos - vWorldPos);
          vec3 H = normalize(L + V);

          // Base deep silk-obsidian surface
          vec3 baseDark = vec3(0.048, 0.055, 0.078);
          vec3 crestSlate = vec3(0.09, 0.11, 0.155);
          vec3 surface = mix(baseDark, crestSlate, clamp(vHeight * 0.35 + 0.5, 0.0, 1.0));

          // Natural golden sunlight diffuse + smooth specular reflection path across water/silk waves
          float sunDist = length(uSunPos - vWorldPos);
          float atten = 1.0 / (1.0 + sunDist * sunDist * 0.0045);
          float diff = max(dot(N, L), 0.0);
          float spec = pow(max(dot(N, H), 0.0), 42.0);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

          surface += uAccentTint * diff * atten * 0.42;
          surface += mix(vec3(1.0, 0.88, 0.62), uAccentTint, 0.35) * spec * atten * 1.1;
          surface += vec3(0.28, 0.65, 0.92) * fresnel * 0.08;

          // Ultra-subtle architectural contour lines etched delicately on the waves
          vec2 grid = abs(fract(vWorldPos.xz * 0.32 - 0.5) - 0.5) / fwidth(vWorldPos.xz * 0.32);
          float line = 1.0 - min(min(grid.x, grid.y), 1.0);
          surface += mix(vec3(0.18, 0.22, 0.30), uAccentTint, 0.3) * line * 0.09;

          // Natural radial horizon vignette so edges melt seamlessly into #0d0f14
          float edgeX = smoothstep(42.0, 16.0, abs(vWorldPos.x));
          float edgeZ = smoothstep(25.0, 8.0, abs(vWorldPos.z + 2.0));
          float alpha = edgeX * edgeZ * 0.96;

          gl_FragColor = vec4(surface, alpha);
        }
      `}),ke=new f(De,Oe);ke.position.set(0,-6.2,-3),y.add(ke);let Ae=n?180:380,je=new re,E=new Float32Array(Ae*3);for(let e=0;e<Ae*3;e+=3)E[e]=(Math.random()-.5)*110,E[e+1]=-2+Math.random()*44,E[e+2]=-18-Math.random()*60;je.setAttribute(`position`,new me(E,3));let Me=new ve({color:16771788,size:.12,transparent:!0,opacity:.32,blending:2,depthWrite:!1}),D=new ne(je,Me);y.add(D);let O=new ae,k=new s(6.8,1.5,0);O.position.copy(k),y.add(O);let Ne=(()=>{let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`),n=t.createRadialGradient(128,128,16,128,128,128);n.addColorStop(0,`rgba(255, 240, 200, 0.62)`),n.addColorStop(.22,`rgba(255, 178, 76, 0.34)`),n.addColorStop(.55,`rgba(229, 126, 36, 0.08)`),n.addColorStop(1,`rgba(0, 0, 0, 0)`),t.fillStyle=n,t.fillRect(0,0,256,256);let r=new ue(e);return r.colorSpace=_e,r})(),Pe=new le({map:Ne,transparent:!0,blending:2,depthWrite:!1}),A=new c(Pe);A.scale.set(8.6,8.6,1),O.add(A);let j={uTime:{value:0},uIntensity:{value:1}},Fe=new a(2.1,n?40:64,n?40:64),Ie=new o({uniforms:j,vertexShader:`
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

        // Smooth natural convection flow
        float naturalPlasma(vec3 p) {
          float f1 = gyroid(p * 2.2 + vec3(uTime * 0.18, -uTime * 0.14, uTime * 0.12));
          float f2 = gyroid(p * 4.4 - vec3(uTime * 0.24, uTime * 0.16, -uTime * 0.2));
          float f3 = gyroid(p * 8.2 + vec3(-uTime * 0.28, uTime * 0.22, uTime * 0.14));
          return f1 * 0.56 + f2 * 0.30 + f3 * 0.14;
        }

        void main() {
          vec3 dir = normalize(vLocalPos);
          float cell = clamp(naturalPlasma(dir) * 0.32 + 0.54, 0.0, 1.0);
          float ndotv = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);

          // Real solar limb darkening & warm amber-gold convection gradient
          vec3 copperEdge = vec3(0.72, 0.26, 0.04);
          vec3 warmAmber = vec3(0.95, 0.56, 0.14);
          vec3 softGold = vec3(1.0, 0.84, 0.42);
          vec3 ivoryCore = vec3(1.0, 0.97, 0.88);

          vec3 surfaceCol = mix(copperEdge, warmAmber, smoothstep(0.15, 0.45, cell));
          surfaceCol = mix(surfaceCol, softGold, smoothstep(0.42, 0.78, cell));
          surfaceCol = mix(surfaceCol, ivoryCore, smoothstep(0.75, 0.98, cell) * (0.45 + 0.55 * ndotv));

          // Natural Rayleigh limb glow transition
          float limb = pow(1.0 - ndotv, 2.8);
          vec3 darkened = surfaceCol * mix(0.68, 1.08, pow(ndotv, 0.45));
          vec3 finalCol = darkened + vec3(1.0, 0.72, 0.32) * limb * 0.75;

          gl_FragColor = vec4(finalCol * uIntensity, 1.0);
        }
      `}),Le=new f(Fe,Ie);O.add(Le);let Re=new a(2.38,n?36:56,n?36:56),ze=new o({uniforms:j,transparent:!0,blending:2,depthWrite:!1,side:1,vertexShader:`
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
          float rim = pow(clamp(0.70 - dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0), 3.2);
          vec3 col = mix(vec3(0.92, 0.44, 0.10), vec3(1.0, 0.88, 0.54), rim);
          gl_FragColor = vec4(col * uIntensity, rim * 0.82);
        }
      `}),Be=new f(Re,ze);O.add(Be);let M=new ae;M.rotation.set(Math.PI*.41,-Math.PI*.08,Math.PI*.04),O.add(M);let Ve=3.75,He=new r(Ve,.022,16,140),Ue=new d({color:16240778,emissive:14253854,emissiveIntensity:.35,metalness:.65,roughness:.18,clearcoat:1,transparent:!0,opacity:.85}),We=new f(He,Ue);M.add(We);let Ge=new r(2.95,.015,12,128),Ke=new d({color:8246268,emissive:3718648,emissiveIntensity:.28,metalness:.4,roughness:.15,clearcoat:1,transparent:!0,opacity:.42}),qe=new f(Ge,Ke);qe.rotation.set(.28,-.35,0),O.add(qe);let Je=[],Ye=[{key:`github`,color:16765304,emissive:15044134,offset:0},{key:`demos`,color:6809849,emissive:3718648,offset:Math.PI*2/3},{key:`speed`,color:7268279,emissive:1096065,offset:Math.PI*4/3}],N=[],Xe=[],Ze=[];Ye.forEach(e=>{let t=new a(.21,28,28),n=new d({color:e.color,emissive:e.emissive,emissiveIntensity:.65,metalness:.45,roughness:.12,clearcoat:1,clearcoatRoughness:.1}),r=new f(t,n);r.userData.featureKey=e.key;let o=new i(.29,.34,32),s=new oe({color:e.color,side:2,transparent:!0,opacity:.28,blending:2}),c=new f(o,s);r.add(c),M.add(r),Je.push(r),Xe.push(t,o),Ze.push(n,s),N.push({key:e.key,accentColor:new m(e.color),mesh:r,mat:n,ringMesh:c,ringMat:s,baseOffset:e.offset})});let Qe=new i(.3,.48,64),P=new oe({color:16764784,side:2,transparent:!0,opacity:0,blending:2}),$e=new f(Qe,P);O.add($e);let F=!1,I=.8,L=!1,R=1,et=()=>{F=!0,I=.8,T.uPulseRadius.value=0,T.uPulseStrength.value=.9,$e.scale.setScalar(.8),P.opacity=.78};window.triggerHyperdrive=e=>{L=e},window.triggerSolarPulse=()=>{et()};let tt=new ee,z=new ce,B=null,V=!1,nt=0,rt=0,H=!1,it=0,at=0,U=0,W=0,G=0,K=-Math.PI*.4,q=Math.PI*.41,J=0,Y=0,ot=(t,n)=>{let r=e.getBoundingClientRect();if(!r.width||!r.height)return null;z.x=(t-r.left)/r.width*2-1,z.y=-((n-r.top)/r.height)*2+1,tt.setFromCamera(z,S);let i=tt.intersectObjects(Je,!1);return i.length>0?i[0].object.userData.featureKey:null},X=e=>{H=!0;let t=e.clientX??(e.touches&&e.touches[0]?.clientX)??0,n=e.clientY??(e.touches&&e.touches[0]?.clientY)??0;it=t,at=n,U=t,W=n,G=0},Z=e=>{let t=e.clientX??(e.touches&&e.touches[0]?.clientX)??0,n=e.clientY??(e.touches&&e.touches[0]?.clientY)??0;if(nt=t,rt=n,J=t/window.innerWidth*2-1,Y=-(n/window.innerHeight)*2+1,H){let e=t-U,r=n-W;G+=Math.hypot(t-it,n-at),K+=e*.0055,q=p.clamp(q+r*.004,Math.PI*.25,Math.PI*.48),U=t,W=n}else V=!0},Q=()=>{H=!1},st=e=>{if(G>8)return;let t=ot(e.clientX,e.clientY);et(),t&&_.current&&_.current(t)};e.addEventListener(`mousedown`,X),window.addEventListener(`mousemove`,Z,{passive:!0}),window.addEventListener(`mouseup`,Q),e.addEventListener(`click`,st),e.addEventListener(`touchstart`,X,{passive:!0}),window.addEventListener(`touchmove`,Z,{passive:!0}),window.addEventListener(`touchend`,Q);let ct=0,lt=()=>{ct=window.scrollY};window.addEventListener(`scroll`,lt,{passive:!0});let ut,dt=0,ft=performance.now(),pt=()=>{let e=performance.now(),t=(e-ft)/1e3;return ft=e,t},$=new s(0,3.2,30),mt=new m(15044134),ht=!0,gt=new IntersectionObserver(e=>{ht=e[0].isIntersecting},{rootMargin:`250px 0px 250px 0px`});gt.observe(e);let _t=()=>{ut=requestAnimationFrame(_t);let n=pt();if(document.hidden||!ht)return;if(V&&!H){V=!1;let t=ot(nt,rt);t!==B&&(B=t,e.style.cursor=t?`pointer`:`grab`)}let r=Math.min(n,.04),i=Se.current?.35:1;R=p.lerp(R,L?1.85:1,.07);let a=(t?.25:1)*i*r;dt+=a;let o=dt;j.uTime.value=o*R;let s=L?1.18:B?1.1:1+Math.sin(o*1.2)*.025;j.uIntensity.value=p.lerp(j.uIntensity.value,s,.08);let c=1+Math.sin(o*1.1)*.025+(L?.08:0);A.scale.setScalar(8.6*c),w.intensity=70*c,T.uTime.value=o*R,T.uMouseWorld.value.set(J*18,Y*14);let ee=xe.current,l=N.find(e=>e.key===ee),te=l?l.accentColor:mt;T.uAccentTint.value.lerp(te,.06),Le.rotation.y+=.0014*R*i,qe.rotation.z+=.0018*R*i;let u=Math.min(ct*.01,10);if(O.position.x=k.x,O.position.y=k.y+Math.sin(o*.65)*.1-u*.25,O.position.z=k.z-u*.12,w.position.copy(O.position),T.uSunPos.value.copy(O.position),H)M.rotation.x=q;else if(M.rotation.x=p.lerp(M.rotation.x,q,.06),l){let e=-Math.PI*.5-l.baseOffset,t=Math.atan2(Math.sin(e-K),Math.cos(e-K));K+=t*.08}else B||(K+=a*.14*R);for(let e=0;e<N.length;e++){let t=N[e],n=K+t.baseOffset;t.mesh.position.set(Math.cos(n)*Ve,Math.sin(n)*Ve,0),t.ringMesh.quaternion.copy(S.quaternion);let r=t.key===B||t.key===ee,i=r?1.42:1;t.mesh.scale.setScalar(p.lerp(t.mesh.scale.x,i,.12)),t.mat.emissiveIntensity=r?1.6:.65,t.ringMat.opacity=r?.85:.25}let ne=$.x-J*.7,re=$.y-Y*.45;S.position.x=p.lerp(S.position.x,ne,.04),S.position.y=p.lerp(S.position.y,re,.04),S.lookAt(0,0,0),F&&(I+=r*14,T.uPulseRadius.value+=r*34,T.uPulseStrength.value=Math.max(0,T.uPulseStrength.value-r*1.3),$e.scale.setScalar(I),P.opacity-=r*1.3,P.opacity<=0&&(F=!1,T.uPulseStrength.value=0)),D.position.x=p.lerp(D.position.x,-J*1.5,.02),D.position.y=p.lerp(D.position.y,Y*1.5,.02),C?C.render():v.render(y,S)},vt=0,yt=()=>{if(!e)return;let t=e.clientWidth||window.innerWidth,n=e.clientHeight||window.innerHeight;if(t===vt&&v.domElement.width>0)return;vt=t,S.aspect=t/n;let r=t<768?34:30;$.set(0,t<768?2.4:3.2,r),S.position.copy($);let i=Math.tan(S.fov*Math.PI/360)*r,a=i*S.aspect;t<1024?(k.set(0,i*.56,0),O.scale.setScalar(t<640?.72:.85)):(k.set(a*.44,i*.24,0),O.scale.setScalar(Math.min(1.05,Math.max(.88,t/1400)))),S.updateProjectionMatrix(),v.setSize(t,n),C&&C.setSize(t,n)};yt(),_t(),window.addEventListener(`resize`,yt);let bt=()=>{document.hidden||pt()};return document.addEventListener(`visibilitychange`,bt),()=>{cancelAnimationFrame(ut),window.triggerHyperdrive=void 0,window.triggerSolarPulse=void 0,e.removeEventListener(`mousedown`,X),window.removeEventListener(`mousemove`,Z),window.removeEventListener(`mouseup`,Q),e.removeEventListener(`click`,st),e.removeEventListener(`touchstart`,X),window.removeEventListener(`touchmove`,Z),window.removeEventListener(`touchend`,Q),window.removeEventListener(`resize`,yt),window.removeEventListener(`scroll`,lt),document.removeEventListener(`visibilitychange`,bt),gt.disconnect(),C&&C.dispose(),y.clear(),[De,je,Fe,Re,He,Ge,Qe,...Xe].forEach(e=>e.dispose()),[Oe,Me,Ie,ze,Ue,Ke,P,Pe,...Ze].forEach(e=>e.dispose()),Ne.dispose(),v.dispose(),e.contains(v.domElement)&&e.removeChild(v.domElement)}},[]),(0,g.jsx)(`div`,{ref:be,className:`absolute inset-0 z-0 overflow-hidden select-none cursor-grab active:cursor-grabbing`,title:`Drag to tilt orbital ring · Click glowing orbs to inspect guarantees`})}export{be as default};