import{n as e,r as t,t as n}from"./index-Cyo0kCXJ.js";import{A as r,C as i,D as a,E as o,F as s,I as c,M as l,N as u,O as d,P as f,S as p,T as m,_ as ee,a as te,b as ne,c as h,d as re,f as ie,g,h as _,i as ae,j as oe,k as se,l as ce,m as le,n as ue,o as de,p as fe,r as pe,s as v,t as me,u as y,v as he,w as ge,x as _e,y as ve}from"./three-CPX-8sry.js";var b=t(e(),1),x=n();function ye({activeFeature:e=null,onSelectFeature:t}){let n=(0,b.useRef)(null),ye=(0,b.useRef)(e),be=(0,b.useRef)(t);return(0,b.useEffect)(()=>{ye.current=e},[e]),(0,b.useEffect)(()=>{be.current=t},[t]),(0,b.useEffect)(()=>{let e=n.current;if(!e)return;let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,b=window.innerWidth<768,x;try{x=new te({alpha:!1,antialias:!0,powerPreference:`high-performance`})}catch{return}let S=new d;S.background=new y(1184534);let C=e.clientWidth||window.innerWidth,w=e.clientHeight||window.innerHeight,T=new ve(42,C/w,.1,300);T.position.set(0,2.5,34),T.lookAt(0,0,0);let xe=Math.min(window.devicePixelRatio||1,2);x.setPixelRatio(xe),x.setSize(C,w),x.toneMapping=4,x.toneMappingExposure=1.05,e.appendChild(x.domElement);let E=null;try{E=new ae(x);let e=new pe(S,T);E.addPass(e);let t=new ue(new s(C,w),b?.38:.5,.45,.72);E.addPass(t);let n=new me;E.addPass(n),E.setPixelRatio(xe),E.setSize(C,w)}catch{E=null}let Se=new de(2633796,1.4);S.add(Se);let Ce=new re(16773590,2);Ce.position.set(12,16,18),S.add(Ce);let we=new _e(16757828,85,110,1.3);S.add(we);let Te=new _e(5036022,34,90,1.4);Te.position.set(-14,-6,16),S.add(Te);let Ee=new y(16765035),De=new y(15044134),Oe=new y(5036022),ke=new y(1579812),D=b?32:48,O=b?18:26,Ae=D*O,je=1.85,k=new Float32Array(Ae*3),A=new Float32Array(Ae*3),Me=new Float32Array(Ae),j=0;for(let e=0;e<D;e++)for(let t=0;t<O;t++){let n=(e-D/2)*je,r=(t-O/2)*je-6,i=Math.sin(e*.25)*1.1+Math.cos(t*.25)*1.1-8.2;k[j*3]=n,k[j*3+1]=i,k[j*3+2]=r,Me[j]=i;let a=Math.hypot(n-6,r+6)/36,o=new y;a<.35?o.lerpColors(Ee,De,a/.35):a<.72?o.lerpColors(De,Oe,(a-.35)/.37):o.lerpColors(Oe,ke,Math.min(1,(a-.72)/.35)),A[j*3]=o.r,A[j*3+1]=o.g,A[j*3+2]=o.b,j++}let M=new h;M.setAttribute(`position`,new v(k,3)),M.setAttribute(`color`,new v(A,3));let N=document.createElement(`canvas`);N.width=64,N.height=64;let Ne=N.getContext(`2d`),P=Ne.createRadialGradient(32,32,0,32,32,32);P.addColorStop(0,`rgba(255, 255, 255, 1)`),P.addColorStop(.22,`rgba(255, 215, 128, 0.92)`),P.addColorStop(.55,`rgba(229, 142, 38, 0.2)`),P.addColorStop(1,`rgba(0, 0, 0, 0)`),Ne.fillStyle=P,Ne.fillRect(0,0,64,64);let Pe=new ce(N),Fe=new i({size:.45,vertexColors:!0,map:Pe,transparent:!0,opacity:.85,blending:2,depthWrite:!1}),Ie=new p(M,Fe);S.add(Ie);let Le=[];for(let e=0;e<D;e++)for(let t=0;t<O;t++){let n=e*O+t;e<D-1&&Le.push(n,(e+1)*O+t),t<O-1&&Le.push(n,e*O+(t+1))}let F=new h;F.setAttribute(`position`,new v(k,3)),F.setIndex(Le);let Re=new fe({color:15044134,transparent:!0,opacity:.14,blending:2}),ze=new le(F,Re);S.add(ze);let Be=b?320:700,Ve=new h,I=new Float32Array(Be*3);for(let e=0;e<Be*3;e+=3)I[e]=(Math.random()-.5)*160,I[e+1]=(Math.random()-.5)*100,I[e+2]=-25-Math.random()*80;Ve.setAttribute(`position`,new v(I,3));let He=new i({color:16771263,size:.16,transparent:!0,opacity:.4,blending:2,depthWrite:!1}),L=new p(Ve,He);S.add(L);let R=new ie,z=new c(7.5,2,0),B=new c(.28,.3,.18);R.position.copy(z),S.add(R);let Ue=(e=>{let t=document.createElement(`canvas`);t.width=256,t.height=256;let n=t.getContext(`2d`),r=n.createRadialGradient(128,128,18,128,128,128);e.forEach(([e,t])=>r.addColorStop(e,t)),n.fillStyle=r,n.fillRect(0,0,256,256);let i=new ce(t);return i.colorSpace=a,i})([[0,`rgba(255, 245, 200, 0.72)`],[.3,`rgba(255, 185, 65, 0.42)`],[.6,`rgba(229, 130, 28, 0.1)`],[1,`rgba(0, 0, 0, 0)`]]),We=new l({map:Ue,transparent:!0,blending:2,depthWrite:!1}),Ge=new oe(We);Ge.scale.set(12.2,12.2,1),R.add(Ge);let V={uTime:{value:0},uIntensity:{value:1}},Ke=new ne(15.5,15.5),qe=new se({uniforms:V,transparent:!0,blending:2,depthWrite:!1,vertexShader:`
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
      `}),Je=new g(Ke,qe);Je.position.z=-.35,R.add(Je);let Ye=new r(3.25,64,64),Xe=new se({uniforms:V,vertexShader:`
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
      `}),Ze=new g(Ye,Xe);R.add(Ze);let Qe=new r(3.62,64,64),$e=new se({uniforms:V,transparent:!0,blending:2,depthWrite:!1,side:1,vertexShader:`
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
      `}),et=new g(Qe,$e);R.add(et);let tt=[],nt=[],rt=[];[{startAngle:.4,span:1.05,height:4.35,tiltX:.35,tiltZ:.5,color:16758861},{startAngle:2.5,span:.95,height:4.15,tiltX:-.45,tiltZ:-.35,color:16765557},{startAngle:4.4,span:1,height:4.25,tiltX:.55,tiltZ:-.6,color:15044134}].forEach(e=>{let t=3.15,n=new c(Math.cos(e.startAngle)*t,Math.sin(e.startAngle)*t,0),r=e.startAngle+e.span*.5,i=new c(Math.cos(r)*e.height,Math.sin(r)*e.height,.55),a=e.startAngle+e.span,o=new c(Math.cos(a)*t,Math.sin(a)*t,0),s=new ge(n,i,o),l=new f(s,32,.045,8,!1),u=new ee({color:e.color,transparent:!0,opacity:.65,blending:2}),d=new g(l,u);d.rotation.set(e.tiltX,0,e.tiltZ),Ze.add(d),nt.push(l),rt.push(u),tt.push(d)});let H=new ie;R.add(H);let it=new u(4.85,.042,16,128),at=new he({color:16765040,emissive:15044134,emissiveIntensity:.8,metalness:.85,roughness:.15}),ot=new g(it,at);ot.rotation.set(Math.PI/2.6,Math.PI/7,0),H.add(ot);let st=new u(5.95,.032,16,128),ct=new he({color:5036022,emissive:5036022,emissiveIntensity:.75,metalness:.75,roughness:.2,transparent:!0,opacity:.85}),lt=new g(st,ct);lt.rotation.set(-Math.PI/3.1,Math.PI/10,Math.PI/6),H.add(lt);let ut=new u(7.05,.025,12,128),dt=new ee({color:1096065,transparent:!0,opacity:.36,blending:2}),ft=new g(ut,dt);ft.rotation.set(Math.PI/2.1,-Math.PI/5,0),H.add(ft);let pt=[],mt=[{key:`github`,ringRadius:4.85,tilt:ot.rotation,size:.28,color:16765286,emissive:15044134,speed:.45,offset:.5},{key:`demos`,ringRadius:5.95,tilt:lt.rotation,size:.26,color:5036022,emissive:5036022,speed:.32,offset:2.6},{key:`speed`,ringRadius:7.05,tilt:ft.rotation,size:.24,color:1096065,emissive:1096065,speed:.24,offset:4.4}],ht=[],gt=[],_t=[];mt.forEach(e=>{let t=new ie;t.rotation.copy(e.tilt),H.add(t);let n=new r(e.size,24,24),i=new he({color:e.color,emissive:e.emissive,emissiveIntensity:1,metalness:.5,roughness:.15}),a=new g(n,i);a.userData.featureKey=e.key,t.add(a),pt.push(a),gt.push(n),_t.push(i),ht.push({key:e.key,mesh:a,mat:i,radius:e.ringRadius,speed:e.speed,angle:e.offset})});let vt=[{key:`github`,text:`Day-1 GitHub`,color:`#ffcf70`},{key:`speed`,text:`99+ Speed`,color:`#10b981`},{key:`demos`,text:`3-Day Demos`,color:`#4cd7f6`}],yt=[],bt=[],xt=(e,t)=>{let n=document.createElement(`canvas`);n.width=512,n.height=128;let r=n.getContext(`2d`);r.fillStyle=`rgba(18, 20, 26, 0.94)`,r.strokeStyle=t,r.lineWidth=4,r.beginPath(),r.roundRect(8,8,496,112,28),r.fill(),r.stroke(),r.fillStyle=t,r.beginPath(),r.arc(54,64,13,0,Math.PI*2),r.fill(),r.font=`600 42px "IBM Plex Mono", monospace`,r.fillStyle=`#F8FAFC`,r.textBaseline=`middle`,r.fillText(e,92,66);let i=new ce(n);i.colorSpace=a,yt.push(i);let o=new l({map:i,transparent:!0,opacity:.96,depthWrite:!1});bt.push(o);let s=new oe(o);return s.scale.set(3.2,.8,1),s},St=7.45,U=[],Ct=[new c(.4,1,.35).normalize(),new c(-.35,1,-.3).normalize(),new c(.2,1,.65).normalize()];vt.forEach((e,t)=>{let n=xt(e.text,e.color);n.userData.featureKey=e.key,pt.push(n);let r=t/vt.length*Math.PI*2,i=.2+t*.035,a=Ct[t],o=new c(1,0,0),s=new c().crossVectors(a,o).normalize();R.add(n),U.push({key:e.key,sprite:n,angle:r,speed:i,axis:a,startVec:s,originalRadius:St,currentRadius:St,currentScale:1})});let wt=b?70:120,W=new h,G=new Float32Array(wt*3),Tt=[];for(let e=0;e<wt;e++){let t=4.1+Math.random()*3.8,n=Math.random()*Math.PI*2,r=Math.acos(Math.random()*2-1);Tt.push({r:t,theta:n,phi:r,speed:.2+Math.random()*.32}),G[e*3]=t*Math.sin(r)*Math.cos(n),G[e*3+1]=t*Math.sin(r)*Math.sin(n),G[e*3+2]=t*Math.cos(r)}W.setAttribute(`position`,new v(G,3));let Et=new i({color:16766840,size:.2,map:Pe,transparent:!0,opacity:.9,blending:2,depthWrite:!1}),Dt=new p(W,Et);R.add(Dt);let Ot=new o(.45,.72,64),K=new ee({color:16766840,side:2,transparent:!0,opacity:0,blending:2}),kt=new g(Ot,K);R.add(kt);let q=!1,At=.7,jt=0,J=!1,Y=1;window.triggerHyperdrive=e=>{J=e};let Mt=new m,Nt=new s,X=null,Z=!1,Pt=0,Ft=0,It=0,Lt=0,Rt=0,Q={x:5e-4,y:.002},zt=0,$=0,Bt=()=>{q=!0,At=.8,jt=0,kt.scale.setScalar(.8),K.opacity=.95,U.forEach(e=>{e.currentRadius=e.originalRadius*1.16})},Vt=(t,n)=>{let r=e.getBoundingClientRect();if(!r.width||!r.height)return null;Nt.x=(t-r.left)/r.width*2-1,Nt.y=-((n-r.top)/r.height)*2+1,Mt.setFromCamera(Nt,T);let i=Mt.intersectObjects(pt,!1);return i.length>0?i[0].object.userData.featureKey:null},Ht=e=>{Z=!0;let t=e.clientX??(e.touches&&e.touches[0]?.clientX)??0,n=e.clientY??(e.touches&&e.touches[0]?.clientY)??0;Pt=t,Ft=n,It=t,Lt=n,Rt=0},Ut=t=>{let n=t.clientX??(t.touches&&t.touches[0]?.clientX)??0,r=t.clientY??(t.touches&&t.touches[0]?.clientY)??0;if(zt=n/window.innerWidth*2-1,$=-(r/window.innerHeight)*2+1,Z){let e=n-It,t=r-Lt;Rt+=Math.hypot(n-Pt,r-Ft),Q.y=e*.005,Q.x=t*.005,It=n,Lt=r}else{let t=Vt(n,r);X=t,e.style.cursor=t?`pointer`:`grab`}},Wt=()=>{Z=!1},Gt=e=>{if(Rt>8)return;let t=Vt(e.clientX,e.clientY);Bt(),t&&be.current&&be.current(t)};e.addEventListener(`mousedown`,Ht),window.addEventListener(`mousemove`,Ut,{passive:!0}),window.addEventListener(`mouseup`,Wt),e.addEventListener(`click`,Gt),e.addEventListener(`touchstart`,Ht,{passive:!0}),window.addEventListener(`touchmove`,Ut,{passive:!0}),window.addEventListener(`touchend`,Wt);let Kt=0,qt=()=>{Kt=window.scrollY};window.addEventListener(`scroll`,qt,{passive:!0});let Jt,Yt=0,Xt=performance.now(),Zt=()=>{let e=performance.now(),t=(e-Xt)/1e3;return Xt=e,t},Qt=new c,$t=new c(0,2.5,34),en=!0,tn=new IntersectionObserver(e=>{en=e[0].isIntersecting},{rootMargin:`250px 0px 250px 0px`});tn.observe(e);let nn=()=>{Jt=requestAnimationFrame(nn);let e=Zt();if(document.hidden||!en)return;let n=Math.min(e,.04);Y=_.lerp(Y,J?2.4:1,.07);let r=n*(t?.25:1);Yt+=r;let i=Yt;Je.quaternion.copy(T.quaternion),V.uTime.value=i*Y;let a=J?1.25:X?1.15:1.04+Math.sin(i*1.5)*.04;V.uIntensity.value=_.lerp(V.uIntensity.value,a,.08);let o=1+Math.sin(i*1.4)*.04+(J?.12:0);Ge.scale.setScalar(12.2*o),we.intensity=82*o;let s=M.attributes.position.array,c=.65*Y,l=0,u=zt*26,d=$*26;for(let e=0;e<D;e++)for(let t=0;t<O;t++){let n=Math.sin(e*.24+i*c)*1.45,r=Math.cos(t*.22+c*.8*i)*1.45,a=Math.sin((e+t)*.14+i*.5*Y)*.85,o=0,f=s[l*3],p=s[l*3+2],m=Math.hypot(f-u,p-d);if(m<12&&(o=-(12-m)*.18),q){let e=Math.abs(Math.hypot(f-R.position.x,p)-jt);e<4.5&&(o+=Math.sin((4.5-e)*Math.PI/4.5)*3.8*K.opacity)}s[l*3+1]=Me[l]+n+r+a+o,l++}M.attributes.position.needsUpdate=!0,F.attributes.position.needsUpdate=!0,tt.forEach((e,t)=>{let n=1+Math.sin(i*1.8+t*2.1)*.035;e.scale.setScalar(n)});let f=W.attributes.position.array;for(let e=0;e<wt;e++){let t=Tt[e],n=t.theta+i*t.speed*Y,r=t.r+Math.sin(i*1.6+e)*.3;f[e*3]=r*Math.sin(t.phi)*Math.cos(n),f[e*3+1]=r*Math.sin(t.phi)*Math.sin(n),f[e*3+2]=r*Math.cos(t.phi)}W.attributes.position.needsUpdate=!0,H.rotation.y+=Q.y*Y,H.rotation.x+=Q.x*Y,Ze.rotation.y+=.0028*Y,Z||(Q.x=_.lerp(Q.x,Math.sin(i*.3)*8e-4*Y,.02),Q.y=_.lerp(Q.y,.002*Y,.02));let p=ye.current;for(let e=0;e<ht.length;e++){let t=ht[e],n=t.key===X||t.key===p,i=t.key===X?.15:1;t.angle+=t.speed*r*Y*i,t.mesh.position.set(Math.cos(t.angle)*t.radius,Math.sin(t.angle)*t.radius,0);let a=n?1.45:1;t.mesh.scale.setScalar(_.lerp(t.mesh.scale.x,a,.12)),t.mat.emissiveIntensity=n?1.9:1}let m=Math.min(Kt*.015,14);R.position.x=z.x+Math.sin(i*.4)*B.x,R.position.y=z.y+Math.cos(i*.35)*B.y-m*.35,R.position.z=z.z+Math.sin(i*.5)*B.z-m*.2,we.position.copy(R.position);for(let e=0;e<U.length;e++){let t=U[e],n=t.key===X||t.key===p,i=t.key===X?.1:1;t.angle+=t.speed*r*Y*i,t.currentRadius=_.lerp(t.currentRadius,t.originalRadius,.06);let a=t.key===X?1.18:t.key===p?1.1:1;t.currentScale=_.lerp(t.currentScale,a,.12),t.sprite.scale.set(3.2*t.currentScale,.8*t.currentScale,1),t.sprite.material.opacity=n?1:.86,Qt.copy(t.startVec).applyAxisAngle(t.axis,t.angle).multiplyScalar(t.currentRadius),t.sprite.position.copy(Qt)}let ee=$t.x-zt*2.5,te=$t.y-$*1.8;T.position.x=_.lerp(T.position.x,ee,.035),T.position.y=_.lerp(T.position.y,te,.035),T.lookAt(0,0,0),q&&(At+=n*18,jt+=n*46,kt.scale.setScalar(At),K.opacity-=n*1.4,K.opacity<=0&&(q=!1)),L.position.x=_.lerp(L.position.x,-zt*4.5,.02),L.position.y=_.lerp(L.position.y,$*4.5,.02),E?E.render():x.render(S,T)};[Ie,ze,L,Dt].forEach(e=>{e&&(e.frustumCulled=!1)});let rn=0,an=()=>{if(!e)return;let t=e.clientWidth||window.innerWidth,n=e.clientHeight||window.innerHeight;if(t===rn&&x.domElement.width>0)return;rn=t,T.aspect=t/n;let r=t<768?38:34;$t.set(0,t<768?1.5:2.5,r),T.position.copy($t);let i=Math.tan(T.fov*Math.PI/360)*r,a=i*T.aspect;t<1024?(z.set(0,i*.56,0),B.set(.18,.2,.12),R.scale.setScalar(t<640?.66:.82)):(z.set(a*.45,i*.24,0),B.set(.28,.3,.18),R.scale.setScalar(Math.min(1.16,Math.max(.92,t/1320)))),T.updateProjectionMatrix(),x.setSize(t,n),E&&E.setSize(t,n)};an(),nn(),window.addEventListener(`resize`,an);let on=()=>{document.hidden||Zt()};return document.addEventListener(`visibilitychange`,on),()=>{cancelAnimationFrame(Jt),window.triggerHyperdrive=void 0,e.removeEventListener(`mousedown`,Ht),window.removeEventListener(`mousemove`,Ut),window.removeEventListener(`mouseup`,Wt),e.removeEventListener(`click`,Gt),e.removeEventListener(`touchstart`,Ht),window.removeEventListener(`touchmove`,Ut),window.removeEventListener(`touchend`,Wt),window.removeEventListener(`resize`,an),window.removeEventListener(`scroll`,qt),document.removeEventListener(`visibilitychange`,on),tn.disconnect(),E&&E.dispose(),S.clear(),[M,F,Ve,Ke,Ye,Qe,it,st,ut,W,Ot,...nt,...gt].forEach(e=>e.dispose()),[Fe,Re,He,qe,Xe,$e,at,ct,dt,Et,K,We,...rt,..._t,...bt].forEach(e=>e.dispose()),[Pe,Ue,...yt].forEach(e=>e.dispose()),x.dispose(),e.contains(x.domElement)&&e.removeChild(x.domElement)}},[]),(0,x.jsx)(`div`,{ref:n,className:`absolute inset-0 z-0 overflow-hidden select-none cursor-grab active:cursor-grabbing`,title:`Drag sky to orbit Sun · Click orbiting badges to inspect guarantees`})}export{ye as default};