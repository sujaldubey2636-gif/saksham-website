import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export default function HeroScene3D({
  activeFeature = null,
  onSelectFeature,
  calmMode = false,
}) {
  const containerRef = useRef(null);
  const activeFeatureRef = useRef(activeFeature);
  const onSelectFeatureRef = useRef(onSelectFeature);
  const calmModeRef = useRef(calmMode);

  useEffect(() => {
    activeFeatureRef.current = activeFeature;
  }, [activeFeature]);

  useEffect(() => {
    onSelectFeatureRef.current = onSelectFeature;
  }, [onSelectFeature]);

  useEffect(() => {
    calmModeRef.current = calmMode;
  }, [calmMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.innerWidth < 768;
    const lowCores =
      typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    const isLowPowerDevice = isSmallScreen || lowCores || prefersReducedMotion;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: false,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0d0f14);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 250);
    camera.position.set(0, 3.2, 30);
    camera.lookAt(0, 0, 0);

    const dpr = Math.min(window.devicePixelRatio || 1, isLowPowerDevice ? 1.3 : 1.85);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    // Subtle HDR optical bloom on bright solar highlights only
    let composer = null;
    if (!isLowPowerDevice) {
      try {
        composer = new EffectComposer(renderer);
        composer.addPass(new RenderPass(scene, camera));
        composer.addPass(new UnrealBloomPass(new THREE.Vector2(width, height), 0.36, 0.5, 0.78));
        composer.addPass(new OutputPass());
        composer.setPixelRatio(dpr);
        composer.setSize(width, height);
      } catch {
        composer = null;
      }
    }

    // =========================================================
    // 1. NATURAL STUDIO & SOLAR LIGHTING
    // =========================================================
    const ambientLight = new THREE.AmbientLight(0x283248, 1.3);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff4df, 1.6);
    keyLight.position.set(10, 14, 16);
    scene.add(keyLight);

    const sunPointLight = new THREE.PointLight(0xffb558, 70, 95, 1.4);
    scene.add(sunPointLight);

    const coolRimLight = new THREE.PointLight(0x52b6ff, 22, 80, 1.5);
    coolRimLight.position.set(-14, 4, 14);
    scene.add(coolRimLight);

    // =========================================================
    // 2. NATURAL LIT 3D SCULPTED TERRAIN / SILK OCEAN
    //    Continuous GLSL heightfield + analytical normals reflecting sunlight
    // =========================================================
    const terrainGeo = new THREE.PlaneGeometry(88, 52, isSmallScreen ? 64 : 96, isSmallScreen ? 42 : 64);
    terrainGeo.rotateX(-Math.PI / 2);

    const terrainUniforms = {
      uTime: { value: 0 },
      uMouseWorld: { value: new THREE.Vector2(0, 0) },
      uSunPos: { value: new THREE.Vector3(6.8, 1.8, 0) },
      uPulseRadius: { value: 0 },
      uPulseStrength: { value: 0 },
      uAccentTint: { value: new THREE.Color(0xe58e26) },
    };

    const terrainMat = new THREE.ShaderMaterial({
      uniforms: terrainUniforms,
      transparent: true,
      vertexShader: `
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
      `,
      fragmentShader: `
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
      `,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.position.set(0, -6.2, -3);
    scene.add(terrainMesh);

    // =========================================================
    // 3. SUBTLE NATURAL STAR DUST (Calm atmospheric depth)
    // =========================================================
    const starCount = isSmallScreen ? 180 : 380;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPos[i] = (Math.random() - 0.5) * 110;
      starPos[i + 1] = -2 + Math.random() * 44;
      starPos[i + 2] = -18 - Math.random() * 60;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffeacc,
      size: 0.12,
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const starMesh = new THREE.Points(starGeo, starMat);
    scene.add(starMesh);

    // =========================================================
    // 4. NATURAL PROPORTIONED 3D GLOWING SUN & GLASS ORBITAL SYSTEM
    //    Refined ~35% smaller footprint, natural limb darkening, zero clunky text boxes
    // =========================================================
    const sunGroup = new THREE.Group();
    const basePosition = new THREE.Vector3(6.8, 1.5, 0);
    sunGroup.position.copy(basePosition);
    scene.add(sunGroup);

    // Soft natural radial corona atmosphere (clean multi-stop smooth falloff)
    const createAtmosphericHalo = () => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(128, 128, 16, 128, 128, 128);
      g.addColorStop(0.0, 'rgba(255, 240, 200, 0.62)');
      g.addColorStop(0.22, 'rgba(255, 178, 76, 0.34)');
      g.addColorStop(0.55, 'rgba(229, 126, 36, 0.08)');
      g.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    const haloTex = createAtmosphericHalo();
    const haloMat = new THREE.SpriteMaterial({
      map: haloTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const haloSprite = new THREE.Sprite(haloMat);
    haloSprite.scale.set(8.6, 8.6, 1);
    sunGroup.add(haloSprite);

    const sunUniforms = {
      uTime: { value: 0 },
      uIntensity: { value: 1.0 },
    };

    // Natural Sun Core Sphere (radius 2.1 — clean, refined, balanced scale)
    const sunCoreGeo = new THREE.SphereGeometry(2.1, isSmallScreen ? 40 : 64, isSmallScreen ? 40 : 64);
    const sunCoreMat = new THREE.ShaderMaterial({
      uniforms: sunUniforms,
      vertexShader: `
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
      `,
      fragmentShader: `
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
      `,
    });
    const sunCoreMesh = new THREE.Mesh(sunCoreGeo, sunCoreMat);
    sunGroup.add(sunCoreMesh);

    // Subtle Atmospheric Rim Shell (smooth organic transition into space)
    const rimShellGeo = new THREE.SphereGeometry(2.38, isSmallScreen ? 36 : 56, isSmallScreen ? 36 : 56);
    const rimShellMat = new THREE.ShaderMaterial({
      uniforms: sunUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.BackSide,
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPosition.xyz);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float uIntensity;
        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main() {
          float rim = pow(clamp(0.70 - dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0), 3.2);
          vec3 col = mix(vec3(0.92, 0.44, 0.10), vec3(1.0, 0.88, 0.54), rim);
          gl_FragColor = vec4(col * uIntensity, rim * 0.82);
        }
      `,
    });
    const rimShellMesh = new THREE.Mesh(rimShellGeo, rimShellMat);
    sunGroup.add(rimShellMesh);

    // Ultra-Fine Translucent Frosted-Glass & Brushed Gold Orbital Arcs (clean, compact radius)
    const orbitTiltGroup = new THREE.Group();
    orbitTiltGroup.rotation.set(Math.PI * 0.41, -Math.PI * 0.08, Math.PI * 0.04);
    sunGroup.add(orbitTiltGroup);

    const orbitRadius = 3.75;
    const primaryArcGeo = new THREE.TorusGeometry(orbitRadius, 0.022, 16, 140);
    const primaryArcMat = new THREE.MeshPhysicalMaterial({
      color: 0xf7d08a,
      emissive: 0xd97f1e,
      emissiveIntensity: 0.35,
      metalness: 0.65,
      roughness: 0.18,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.85,
    });
    const primaryArc = new THREE.Mesh(primaryArcGeo, primaryArcMat);
    orbitTiltGroup.add(primaryArc);

    const innerHaloArcGeo = new THREE.TorusGeometry(2.95, 0.015, 12, 128);
    const innerHaloArcMat = new THREE.MeshPhysicalMaterial({
      color: 0x7dd3fc,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.28,
      metalness: 0.4,
      roughness: 0.15,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.42,
    });
    const innerHaloArc = new THREE.Mesh(innerHaloArcGeo, innerHaloArcMat);
    innerHaloArc.rotation.set(0.28, -0.35, 0);
    sunGroup.add(innerHaloArc);

    // 3 Sculpted Glass/Metallic Interactive Satellite Orbs (Zero cluttered text stickers in 3D!)
    const clickableObjects = [];
    const satelliteSpecs = [
      { key: 'github', color: 0xffd178, emissive: 0xe58e26, offset: 0 },
      { key: 'demos', color: 0x67e8f9, emissive: 0x38bdf8, offset: (Math.PI * 2) / 3 },
      { key: 'speed', color: 0x6ee7b7, emissive: 0x10b981, offset: (Math.PI * 4) / 3 },
    ];

    const satellites = [];
    const satGeos = [];
    const satMats = [];

    satelliteSpecs.forEach((spec) => {
      const orbGeo = new THREE.SphereGeometry(0.21, 28, 28);
      const orbMat = new THREE.MeshPhysicalMaterial({
        color: spec.color,
        emissive: spec.emissive,
        emissiveIntensity: 0.65,
        metalness: 0.45,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
      });
      const orbMesh = new THREE.Mesh(orbGeo, orbMat);
      orbMesh.userData.featureKey = spec.key;

      // Subtle glowing focus ring around each orb
      const ringGeo = new THREE.RingGeometry(0.29, 0.34, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: spec.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      orbMesh.add(ringMesh);

      orbitTiltGroup.add(orbMesh);
      clickableObjects.push(orbMesh);

      satGeos.push(orbGeo, ringGeo);
      satMats.push(orbMat, ringMat);
      satellites.push({
        key: spec.key,
        accentColor: new THREE.Color(spec.color),
        mesh: orbMesh,
        mat: orbMat,
        ringMesh,
        ringMat,
        baseOffset: spec.offset,
      });
    });

    // Expanding Solar Ripple Ring on Click
    const pulseRingGeo = new THREE.RingGeometry(0.3, 0.48, 64);
    const pulseRingMat = new THREE.MeshBasicMaterial({
      color: 0xffcf70,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    const pulseRingMesh = new THREE.Mesh(pulseRingGeo, pulseRingMat);
    sunGroup.add(pulseRingMesh);

    let pulseActive = false;
    let pulseScale = 0.8;
    let isHyperdrive = false;
    let hyperdriveSpeed = 1.0;

    const triggerPulse = () => {
      pulseActive = true;
      pulseScale = 0.8;
      terrainUniforms.uPulseRadius.value = 0;
      terrainUniforms.uPulseStrength.value = 0.9;
      pulseRingMesh.scale.setScalar(0.8);
      pulseRingMat.opacity = 0.78;
    };

    window.triggerHyperdrive = (state) => {
      isHyperdrive = state;
    };
    window.triggerSolarPulse = () => {
      triggerPulse();
    };

    // =========================================================
    // 5. POINTER INTERACTION (STEADY DRAG + HOVER + CLICK)
    // =========================================================
    const raycaster = new THREE.Raycaster();
    const pointerVec = new THREE.Vector2();
    let hoveredKey = null;
    let hoverDirty = false;
    let lastClientX = 0;
    let lastClientY = 0;

    let isDragging = false;
    let downX = 0;
    let downY = 0;
    let startX = 0;
    let startY = 0;
    let moveDist = 0;

    let orbitalPhase = -Math.PI * 0.4;
    let manualTiltX = Math.PI * 0.41;
    let normalizedMouseX = 0;
    let normalizedMouseY = 0;

    const raycastAt = (cx, cy) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      pointerVec.x = ((cx - rect.left) / rect.width) * 2 - 1;
      pointerVec.y = -((cy - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerVec, camera);
      const hits = raycaster.intersectObjects(clickableObjects, false);
      return hits.length > 0 ? hits[0].object.userData.featureKey : null;
    };

    const onPointerDown = (e) => {
      isDragging = true;
      const cx = e.clientX ?? (e.touches && e.touches[0]?.clientX) ?? 0;
      const cy = e.clientY ?? (e.touches && e.touches[0]?.clientY) ?? 0;
      downX = cx;
      downY = cy;
      startX = cx;
      startY = cy;
      moveDist = 0;
    };

    const onPointerMove = (e) => {
      const cx = e.clientX ?? (e.touches && e.touches[0]?.clientX) ?? 0;
      const cy = e.clientY ?? (e.touches && e.touches[0]?.clientY) ?? 0;
      lastClientX = cx;
      lastClientY = cy;
      normalizedMouseX = (cx / window.innerWidth) * 2 - 1;
      normalizedMouseY = -(cy / window.innerHeight) * 2 + 1;

      if (isDragging) {
        const dx = cx - startX;
        const dy = cy - startY;
        moveDist += Math.hypot(cx - downX, cy - downY);
        orbitalPhase += dx * 0.0055;
        manualTiltX = THREE.MathUtils.clamp(manualTiltX + dy * 0.004, Math.PI * 0.25, Math.PI * 0.48);
        startX = cx;
        startY = cy;
      } else {
        hoverDirty = true;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onClick = (e) => {
      if (moveDist > 8) return;
      const hitKey = raycastAt(e.clientX, e.clientY);
      triggerPulse();
      if (hitKey && onSelectFeatureRef.current) {
        onSelectFeatureRef.current(hitKey);
      }
    };

    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseup', onPointerUp);
    container.addEventListener('click', onClick);
    container.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    let scrollY = 0;
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // =========================================================
    // 6. SMOOTH 60FPS ANIMATION LOOP
    // =========================================================
    let animationFrameId;
    let customTime = 0;
    let lastTime = performance.now();

    const getDelta = () => {
      const now = performance.now();
      const d = (now - lastTime) / 1000;
      lastTime = now;
      return d;
    };

    const baseCameraPos = new THREE.Vector3(0, 3.2, 30);
    const defaultAccent = new THREE.Color(0xe58e26);
    let isVisible = true;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
      },
      { rootMargin: '250px 0px 250px 0px' }
    );
    observer.observe(container);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const rawDelta = getDelta();
      if (document.hidden || !isVisible) return;

      if (hoverDirty && !isDragging) {
        hoverDirty = false;
        const hitKey = raycastAt(lastClientX, lastClientY);
        if (hitKey !== hoveredKey) {
          hoveredKey = hitKey;
          container.style.cursor = hitKey ? 'pointer' : 'grab';
        }
      }

      const delta = Math.min(rawDelta, 0.04);
      const calmFactor = calmModeRef.current ? 0.35 : 1.0;
      hyperdriveSpeed = THREE.MathUtils.lerp(hyperdriveSpeed, isHyperdrive ? 1.85 : 1.0, 0.07);

      const motionFactor = (prefersReducedMotion ? 0.25 : 1.0) * calmFactor;
      const activeDelta = delta * motionFactor;
      customTime += activeDelta;
      const t = customTime;

      sunUniforms.uTime.value = t * hyperdriveSpeed;
      const targetInt = isHyperdrive ? 1.18 : hoveredKey ? 1.1 : 1.0 + Math.sin(t * 1.2) * 0.025;
      sunUniforms.uIntensity.value = THREE.MathUtils.lerp(sunUniforms.uIntensity.value, targetInt, 0.08);

      const haloPulse = 1 + Math.sin(t * 1.1) * 0.025 + (isHyperdrive ? 0.08 : 0);
      haloSprite.scale.setScalar(8.6 * haloPulse);
      sunPointLight.intensity = 70 * haloPulse;

      terrainUniforms.uTime.value = t * hyperdriveSpeed;
      terrainUniforms.uMouseWorld.value.set(normalizedMouseX * 18, normalizedMouseY * 14);

      const currentActive = activeFeatureRef.current;
      const activeSat = satellites.find((s) => s.key === currentActive);
      const targetAccent = activeSat ? activeSat.accentColor : defaultAccent;
      terrainUniforms.uAccentTint.value.lerp(targetAccent, 0.06);

      sunCoreMesh.rotation.y += 0.0014 * hyperdriveSpeed * calmFactor;
      innerHaloArc.rotation.z += 0.0018 * hyperdriveSpeed * calmFactor;

      const scrollShift = Math.min(scrollY * 0.01, 10);
      sunGroup.position.x = basePosition.x;
      sunGroup.position.y = basePosition.y + Math.sin(t * 0.65) * 0.1 - scrollShift * 0.25;
      sunGroup.position.z = basePosition.z - scrollShift * 0.12;
      sunPointLight.position.copy(sunGroup.position);
      terrainUniforms.uSunPos.value.copy(sunGroup.position);

      if (!isDragging) {
        orbitTiltGroup.rotation.x = THREE.MathUtils.lerp(orbitTiltGroup.rotation.x, manualTiltX, 0.06);

        if (activeSat) {
          const frontTarget = -Math.PI * 0.5 - activeSat.baseOffset;
          const diff = Math.atan2(Math.sin(frontTarget - orbitalPhase), Math.cos(frontTarget - orbitalPhase));
          orbitalPhase += diff * 0.08;
        } else if (!hoveredKey) {
          orbitalPhase += activeDelta * 0.14 * hyperdriveSpeed;
        }
      } else {
        orbitTiltGroup.rotation.x = manualTiltX;
      }

      for (let i = 0; i < satellites.length; i++) {
        const sat = satellites[i];
        const a = orbitalPhase + sat.baseOffset;
        sat.mesh.position.set(Math.cos(a) * orbitRadius, Math.sin(a) * orbitRadius, 0);
        sat.ringMesh.quaternion.copy(camera.quaternion);

        const isFocused = sat.key === hoveredKey || sat.key === currentActive;
        const targetScale = isFocused ? 1.42 : 1.0;
        sat.mesh.scale.setScalar(THREE.MathUtils.lerp(sat.mesh.scale.x, targetScale, 0.12));
        sat.mat.emissiveIntensity = isFocused ? 1.6 : 0.65;
        sat.ringMat.opacity = isFocused ? 0.85 : 0.25;
      }

      // Steady minimal camera breathing
      const targetCamX = baseCameraPos.x - normalizedMouseX * 0.7;
      const targetCamY = baseCameraPos.y - normalizedMouseY * 0.45;
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.04);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.04);
      camera.lookAt(0, 0, 0);

      if (pulseActive) {
        pulseScale += delta * 14;
        terrainUniforms.uPulseRadius.value += delta * 34;
        terrainUniforms.uPulseStrength.value = Math.max(0, terrainUniforms.uPulseStrength.value - delta * 1.3);
        pulseRingMesh.scale.setScalar(pulseScale);
        pulseRingMat.opacity -= delta * 1.3;
        if (pulseRingMat.opacity <= 0) {
          pulseActive = false;
          terrainUniforms.uPulseStrength.value = 0;
        }
      }

      starMesh.position.x = THREE.MathUtils.lerp(starMesh.position.x, -normalizedMouseX * 1.5, 0.02);
      starMesh.position.y = THREE.MathUtils.lerp(starMesh.position.y, normalizedMouseY * 1.5, 0.02);

      if (composer) {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }
    };

    let lastW = 0;
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      if (w === lastW && renderer.domElement.width > 0) return;
      lastW = w;

      camera.aspect = w / h;
      const zDist = w < 768 ? 34 : 30;
      baseCameraPos.set(0, w < 768 ? 2.4 : 3.2, zDist);
      camera.position.copy(baseCameraPos);

      const hHalf = Math.tan((camera.fov * Math.PI) / 360) * zDist;
      const wHalf = hHalf * camera.aspect;

      if (w < 1024) {
        basePosition.set(0, hHalf * 0.56, 0);
        sunGroup.scale.setScalar(w < 640 ? 0.72 : 0.85);
      } else {
        // Balanced right-sky framing leaving generous dark space around sun
        basePosition.set(wHalf * 0.44, hHalf * 0.24, 0);
        sunGroup.scale.setScalar(Math.min(1.05, Math.max(0.88, w / 1400)));
      }

      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (composer) {
        composer.setSize(w, h);
      }
    };

    handleResize();
    animate();
    window.addEventListener('resize', handleResize);

    const onVisibilityChange = () => {
      if (!document.hidden) getDelta();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.triggerHyperdrive = undefined;
      window.triggerSolarPulse = undefined;
      container.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      container.removeEventListener('click', onClick);
      container.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer.disconnect();

      if (composer) composer.dispose();
      scene.clear();
      [
        terrainGeo, starGeo, sunCoreGeo, rimShellGeo, primaryArcGeo,
        innerHaloArcGeo, pulseRingGeo,
        ...satGeos,
      ].forEach((g) => g.dispose());
      [
        terrainMat, starMat, sunCoreMat, rimShellMat, primaryArcMat,
        innerHaloArcMat, pulseRingMat, haloMat,
        ...satMats,
      ].forEach((m) => m.dispose());
      haloTex.dispose();

      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 overflow-hidden select-none cursor-grab active:cursor-grabbing"
      title="Drag to tilt orbital ring · Click glowing orbs to inspect guarantees"
    />
  );
}
