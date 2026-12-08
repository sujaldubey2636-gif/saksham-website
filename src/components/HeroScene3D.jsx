import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export default function HeroScene3D({ activeFeature = null, onSelectFeature }) {
  const containerRef = useRef(null);
  const activeFeatureRef = useRef(activeFeature);
  const onSelectFeatureRef = useRef(onSelectFeature);

  useEffect(() => {
    activeFeatureRef.current = activeFeature;
  }, [activeFeature]);

  useEffect(() => {
    onSelectFeatureRef.current = onSelectFeature;
  }, [onSelectFeature]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.innerWidth < 768;
    const lowCores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    const isLowPowerDevice = isSmallScreen || lowCores || prefersReducedMotion;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: false,
        antialias: !isSmallScreen,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x121316);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 300);
    camera.position.set(0, 2.5, 34);
    camera.lookAt(0, 0, 0);

    const dpr = Math.min(window.devicePixelRatio || 1, isLowPowerDevice ? 1.25 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    // Selective HDR Bloom only on capable non-reduced-motion devices for locked 60 FPS
    let composer = null;
    if (!isLowPowerDevice) {
      try {
        composer = new EffectComposer(renderer);
        const renderPass = new RenderPass(scene, camera);
        composer.addPass(renderPass);

        const bloomPass = new UnrealBloomPass(
          new THREE.Vector2(width, height),
          0.48,
          0.42,
          0.72
        );
        composer.addPass(bloomPass);

        const outputPass = new OutputPass();
        composer.addPass(outputPass);
        composer.setPixelRatio(dpr);
        composer.setSize(width, height);
      } catch {
        composer = null;
      }
    }

    // =========================================================
    // 1. STUDIO & SOLAR LIGHTING
    // =========================================================
    const ambientLight = new THREE.AmbientLight(0x283044, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.0);
    keyLight.position.set(12, 16, 18);
    scene.add(keyLight);

    const sunPointLight = new THREE.PointLight(0xffb444, 85, 110, 1.3);
    scene.add(sunPointLight);

    const rimLight = new THREE.PointLight(0x4cd7f6, 34, 90, 1.4);
    rimLight.position.set(-14, -6, 16);
    scene.add(rimLight);

    // =========================================================
    // 2. 100% GPU-DRIVEN 3D HORIZON GRID & WAVE PARTICLES
    // =========================================================
    const COLOR_GOLD = new THREE.Color(0xffd06b);
    const COLOR_AMBER = new THREE.Color(0xe58e26);
    const COLOR_CYAN = new THREE.Color(0x4cd7f6);
    const COLOR_DARK = new THREE.Color(0x181b24);

    const cols = isSmallScreen ? 32 : 46;
    const rows = isSmallScreen ? 18 : 26;
    const count = cols * rows;
    const separation = 1.88;

    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    let pIdx = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iy = 0; iy < rows; iy++) {
        const x = (ix - cols / 2) * separation;
        const z = (iy - rows / 2) * separation - 6;
        const baseY = Math.sin(ix * 0.25) * 1.1 + Math.cos(iy * 0.25) * 1.1 - 8.2;

        positions[pIdx * 3] = x;
        positions[pIdx * 3 + 1] = baseY;
        positions[pIdx * 3 + 2] = z;

        const dist = Math.hypot(x - 6, z + 6) / 36;
        const c = new THREE.Color();
        if (dist < 0.35) {
          c.lerpColors(COLOR_GOLD, COLOR_AMBER, dist / 0.35);
        } else if (dist < 0.72) {
          c.lerpColors(COLOR_AMBER, COLOR_CYAN, (dist - 0.35) / 0.37);
        } else {
          c.lerpColors(COLOR_CYAN, COLOR_DARK, Math.min(1, (dist - 0.72) / 0.35));
        }

        colors[pIdx * 3] = c.r;
        colors[pIdx * 3 + 1] = c.g;
        colors[pIdx * 3 + 2] = c.b;
        pIdx++;
      }
    }

    const posAttr = new THREE.BufferAttribute(positions, 3);
    const colAttr = new THREE.BufferAttribute(colors, 3);

    const waveGeometry = new THREE.BufferGeometry();
    waveGeometry.setAttribute('position', posAttr);
    waveGeometry.setAttribute('aColor', colAttr);

    const waveUniforms = {
      uWaveTime: { value: 0 },
      uMouseWorld: { value: new THREE.Vector2(0, 0) },
      uShockCenter: { value: new THREE.Vector2(7.5, 0) },
      uShockRadius: { value: 0 },
      uShockStrength: { value: 0 },
      uPointSize: { value: isSmallScreen ? 11.0 : 14.0 },
    };

    const sharedWaveVertexShader = `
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
    `;

    const waveMaterial = new THREE.ShaderMaterial({
      uniforms: waveUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexShader: sharedWaveVertexShader,
      fragmentShader: `
        varying vec3 vColor;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float glow = pow(1.0 - d * 2.0, 1.8);
          vec3 col = mix(vColor, vec3(1.0, 0.96, 0.85), glow * 0.45);
          gl_FragColor = vec4(col, glow * 0.85);
        }
      `,
    });
    const waveParticles = new THREE.Points(waveGeometry, waveMaterial);
    waveParticles.frustumCulled = false;
    scene.add(waveParticles);

    const lineIndices = [];
    for (let ix = 0; ix < cols; ix++) {
      for (let iy = 0; iy < rows; iy++) {
        const current = ix * rows + iy;
        if (ix < cols - 1) lineIndices.push(current, (ix + 1) * rows + iy);
        if (iy < rows - 1) lineIndices.push(current, ix * rows + (iy + 1));
      }
    }
    const waveLineGeo = new THREE.BufferGeometry();
    waveLineGeo.setAttribute('position', posAttr);
    waveLineGeo.setAttribute('aColor', colAttr);
    waveLineGeo.setIndex(lineIndices);

    const waveLineMat = new THREE.ShaderMaterial({
      uniforms: waveUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexShader: sharedWaveVertexShader,
      fragmentShader: `
        varying vec3 vColor;
        void main() {
          gl_FragColor = vec4(mix(vColor, vec3(0.90, 0.56, 0.15), 0.35), 0.14);
        }
      `,
    });
    const waveLines = new THREE.LineSegments(waveLineGeo, waveLineMat);
    waveLines.frustumCulled = false;
    scene.add(waveLines);

    // =========================================================
    // 3. DEEP-SPACE STARFIELD
    // =========================================================
    const bgStarCount = isSmallScreen ? 280 : 620;
    const bgStarGeo = new THREE.BufferGeometry();
    const bgStarPos = new Float32Array(bgStarCount * 3);
    for (let i = 0; i < bgStarCount * 3; i += 3) {
      bgStarPos[i] = (Math.random() - 0.5) * 160;
      bgStarPos[i + 1] = (Math.random() - 0.5) * 100;
      bgStarPos[i + 2] = -25 - Math.random() * 80;
    }
    bgStarGeo.setAttribute('position', new THREE.BufferAttribute(bgStarPos, 3));
    const bgStarMat = new THREE.PointsMaterial({
      color: 0xffe8bf,
      size: 0.16,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const bgStarMesh = new THREE.Points(bgStarGeo, bgStarMat);
    scene.add(bgStarMesh);

    // =========================================================
    // 4. RADIANT 3D GLOWING SUN + INTERACTIVE TRUST NODES
    // =========================================================
    const sunGroup = new THREE.Group();
    const basePosition = new THREE.Vector3(7.5, 2.0, 0);
    const floatRange = new THREE.Vector3(0.28, 0.3, 0.18);
    sunGroup.position.copy(basePosition);
    scene.add(sunGroup);

    const createCrispHaloTex = (stops) => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(128, 128, 18, 128, 128, 128);
      stops.forEach(([pos, col]) => g.addColorStop(pos, col));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    const coronaBloomTex = createCrispHaloTex([
      [0.0, 'rgba(255, 245, 200, 0.72)'],
      [0.3, 'rgba(255, 185, 65, 0.42)'],
      [0.6, 'rgba(229, 130, 28, 0.1)'],
      [1.0, 'rgba(0, 0, 0, 0)'],
    ]);
    const coronaBloomMat = new THREE.SpriteMaterial({
      map: coronaBloomTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coronaBloomSprite = new THREE.Sprite(coronaBloomMat);
    coronaBloomSprite.scale.set(12.2, 12.2, 1);
    sunGroup.add(coronaBloomSprite);

    const sunUniforms = {
      uTime: { value: 0 },
      uIntensity: { value: 1.0 },
    };

    const raysGeo = new THREE.PlaneGeometry(15.5, 15.5);
    const raysMat = new THREE.ShaderMaterial({
      uniforms: sunUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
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
      `,
    });
    const raysMesh = new THREE.Mesh(raysGeo, raysMat);
    raysMesh.position.z = -0.35;
    sunGroup.add(raysMesh);

    const sunSurfaceGeo = new THREE.SphereGeometry(3.25, isSmallScreen ? 40 : 64, isSmallScreen ? 40 : 64);
    const sunSurfaceMat = new THREE.ShaderMaterial({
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
      `,
    });
    const sunSurfaceMesh = new THREE.Mesh(sunSurfaceGeo, sunSurfaceMat);
    sunGroup.add(sunSurfaceMesh);

    const coronaShellGeo = new THREE.SphereGeometry(3.62, isSmallScreen ? 36 : 56, isSmallScreen ? 36 : 56);
    const coronaShellMat = new THREE.ShaderMaterial({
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
          float rim = pow(clamp(0.72 - dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0), 3.0);
          vec3 glow = mix(vec3(0.95, 0.46, 0.08), vec3(1.0, 0.92, 0.58), rim);
          gl_FragColor = vec4(glow * uIntensity, rim * 0.88);
        }
      `,
    });
    const coronaShellMesh = new THREE.Mesh(coronaShellGeo, coronaShellMat);
    sunGroup.add(coronaShellMesh);

    // 3D Solar Prominence Flare Loops
    const flareLoops = [];
    const flareGeos = [];
    const flareMats = [];
    const flareConfigs = [
      { startAngle: 0.4, span: 1.05, height: 4.35, tiltX: 0.35, tiltZ: 0.5, color: 0xffb84d },
      { startAngle: 2.5, span: 0.95, height: 4.15, tiltX: -0.45, tiltZ: -0.35, color: 0xffd275 },
      { startAngle: 4.4, span: 1.0, height: 4.25, tiltX: 0.55, tiltZ: -0.6, color: 0xe58e26 },
    ];

    flareConfigs.forEach((cfg) => {
      const rCore = 3.15;
      const p0 = new THREE.Vector3(Math.cos(cfg.startAngle) * rCore, Math.sin(cfg.startAngle) * rCore, 0);
      const midAngle = cfg.startAngle + cfg.span * 0.5;
      const pMid = new THREE.Vector3(Math.cos(midAngle) * cfg.height, Math.sin(midAngle) * cfg.height, 0.55);
      const endAngle = cfg.startAngle + cfg.span;
      const p2 = new THREE.Vector3(Math.cos(endAngle) * rCore, Math.sin(endAngle) * rCore, 0);

      const curve = new THREE.QuadraticBezierCurve3(p0, pMid, p2);
      const tGeo = new THREE.TubeGeometry(curve, 28, 0.045, 8, false);
      const tMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
      });
      const flareMesh = new THREE.Mesh(tGeo, tMat);
      flareMesh.rotation.set(cfg.tiltX, 0, cfg.tiltZ);
      sunSurfaceMesh.add(flareMesh);
      flareGeos.push(tGeo);
      flareMats.push(tMat);
      flareLoops.push(flareMesh);
    });

    // Precision Orbital Rings
    const orbitSystem = new THREE.Group();
    sunGroup.add(orbitSystem);

    const goldRingGeo = new THREE.TorusGeometry(4.85, 0.042, 16, 128);
    const goldRingMat = new THREE.MeshStandardMaterial({
      color: 0xffd070,
      emissive: 0xe58e26,
      emissiveIntensity: 0.8,
      metalness: 0.85,
      roughness: 0.15,
    });
    const goldRing = new THREE.Mesh(goldRingGeo, goldRingMat);
    goldRing.rotation.set(Math.PI / 2.6, Math.PI / 7, 0);
    orbitSystem.add(goldRing);

    const cyanRingGeo = new THREE.TorusGeometry(5.95, 0.032, 16, 128);
    const cyanRingMat = new THREE.MeshStandardMaterial({
      color: 0x4cd7f6,
      emissive: 0x4cd7f6,
      emissiveIntensity: 0.75,
      metalness: 0.75,
      roughness: 0.2,
      transparent: true,
      opacity: 0.85,
    });
    const cyanRing = new THREE.Mesh(cyanRingGeo, cyanRingMat);
    cyanRing.rotation.set(-Math.PI / 3.1, Math.PI / 10, Math.PI / 6);
    orbitSystem.add(cyanRing);

    const emeraldRingGeo = new THREE.TorusGeometry(7.05, 0.025, 12, 128);
    const emeraldRingMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
    });
    const emeraldRing = new THREE.Mesh(emeraldRingGeo, emeraldRingMat);
    emeraldRing.rotation.set(Math.PI / 2.1, -Math.PI / 5, 0);
    orbitSystem.add(emeraldRing);

    // Clickable Orbiting Micro-Planets
    const clickableObjects = [];
    const planetSpecs = [
      { key: 'github', ringRadius: 4.85, tilt: goldRing.rotation, size: 0.28, color: 0xffd166, emissive: 0xe58e26, speed: 0.45, offset: 0.5 },
      { key: 'demos', ringRadius: 5.95, tilt: cyanRing.rotation, size: 0.26, color: 0x4cd7f6, emissive: 0x4cd7f6, speed: 0.32, offset: 2.6 },
      { key: 'speed', ringRadius: 7.05, tilt: emeraldRing.rotation, size: 0.24, color: 0x10b981, emissive: 0x10b981, speed: 0.24, offset: 4.4 },
    ];

    const planetMeshes = [];
    const planetGeos = [];
    const planetMats = [];

    planetSpecs.forEach((spec) => {
      const track = new THREE.Group();
      track.rotation.copy(spec.tilt);
      orbitSystem.add(track);

      const pGeo = new THREE.SphereGeometry(spec.size, 24, 24);
      const pMat = new THREE.MeshStandardMaterial({
        color: spec.color,
        emissive: spec.emissive,
        emissiveIntensity: 1.0,
        metalness: 0.5,
        roughness: 0.15,
      });
      const mesh = new THREE.Mesh(pGeo, pMat);
      mesh.userData.featureKey = spec.key;
      track.add(mesh);
      clickableObjects.push(mesh);

      planetGeos.push(pGeo);
      planetMats.push(pMat);
      planetMeshes.push({ key: spec.key, mesh, mat: pMat, radius: spec.ringRadius, speed: spec.speed, angle: spec.offset });
    });

    // Clickable High-DPI Trust Pills
    const nodeLabels = [
      { key: 'github', text: 'Day-1 GitHub', color: '#ffcf70' },
      { key: 'speed', text: '99+ Speed', color: '#10b981' },
      { key: 'demos', text: '3-Day Demos', color: '#4cd7f6' },
    ];

    const createdNodeTextures = [];
    const createdNodeMaterials = [];

    const createSharpNodeSprite = (label, colorHex) => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 128;
      const ctx = c.getContext('2d');

      ctx.fillStyle = 'rgba(18, 20, 26, 0.94)';
      ctx.strokeStyle = colorHex;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(8, 8, 496, 112, 28);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = colorHex;
      ctx.beginPath();
      ctx.arc(54, 64, 13, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '600 42px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#F8FAFC';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 92, 66);

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      createdNodeTextures.push(tex);
      const sMat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: 0.96,
        depthWrite: false,
      });
      createdNodeMaterials.push(sMat);
      const sprite = new THREE.Sprite(sMat);
      sprite.scale.set(3.2, 0.8, 1);
      return sprite;
    };

    const orbitRadius = 7.45;
    const orbitNodes = [];
    const nodeAxes = [
      new THREE.Vector3(0.4, 1.0, 0.35).normalize(),
      new THREE.Vector3(-0.35, 1.0, -0.3).normalize(),
      new THREE.Vector3(0.2, 1.0, 0.65).normalize(),
    ];

    nodeLabels.forEach((item, index) => {
      const sprite = createSharpNodeSprite(item.text, item.color);
      sprite.userData.featureKey = item.key;
      clickableObjects.push(sprite);

      const angle = (index / nodeLabels.length) * Math.PI * 2;
      const speed = 0.2 + index * 0.035;
      const axis = nodeAxes[index];

      const arbitrary = new THREE.Vector3(1, 0, 0);
      const startVec = new THREE.Vector3().crossVectors(axis, arbitrary).normalize();

      sunGroup.add(sprite);
      orbitNodes.push({
        key: item.key,
        sprite,
        angle,
        speed,
        axis,
        startVec,
        originalRadius: orbitRadius,
        currentRadius: orbitRadius,
        currentScale: 1.0,
      });
    });

    // GPU-Driven Golden Ember Dust (Zero per-frame CPU buffer re-uploads)
    const emberCount = isSmallScreen ? 64 : 110;
    const emberGeo = new THREE.BufferGeometry();
    const emberDummyPos = new Float32Array(emberCount * 3);
    const emberOrbitData = new Float32Array(emberCount * 4);
    for (let i = 0; i < emberCount; i++) {
      emberOrbitData[i * 4] = 4.1 + Math.random() * 3.8; // radius
      emberOrbitData[i * 4 + 1] = Math.random() * Math.PI * 2; // theta
      emberOrbitData[i * 4 + 2] = Math.acos(Math.random() * 2 - 1); // phi
      emberOrbitData[i * 4 + 3] = 0.2 + Math.random() * 0.32; // angular speed
    }
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberDummyPos, 3));
    emberGeo.setAttribute('aOrbit', new THREE.BufferAttribute(emberOrbitData, 4));
    const emberMat = new THREE.ShaderMaterial({
      uniforms: sunUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexShader: `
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
      `,
      fragmentShader: `
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float glow = pow(1.0 - d * 2.0, 2.0);
          gl_FragColor = vec4(1.0, 0.85, 0.48, glow * 0.9);
        }
      `,
    });
    const emberMesh = new THREE.Points(emberGeo, emberMat);
    emberMesh.frustumCulled = false;
    sunGroup.add(emberMesh);

    // Click Shockwave Ring
    const shockwaveGeo = new THREE.RingGeometry(0.45, 0.72, 64);
    const shockwaveMat = new THREE.MeshBasicMaterial({
      color: 0xffd778,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    const shockwaveMesh = new THREE.Mesh(shockwaveGeo, shockwaveMat);
    sunGroup.add(shockwaveMesh);

    let shockwaveActive = false;
    let shockwaveScale = 0.7;

    let isHyperdrive = false;
    let hyperdriveSpeed = 1.0;
    window.triggerHyperdrive = (state) => {
      isHyperdrive = state;
    };

    // =========================================================
    // 5. RAYCASTER CLICK/HOVER + DRAG-TO-ORBIT PHYSICS
    // =========================================================
    const raycaster = new THREE.Raycaster();
    const pointerVec = new THREE.Vector2();
    let hoveredFeatureKey = null;
    let hoverCheckDirty = false;
    let lastClientX = 0;
    let lastClientY = 0;

    let isDragging = false;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let pointerMoveDistance = 0;
    const orbitSpin = { x: 0.0005, y: 0.002 };
    let normalizedMouseX = 0;
    let normalizedMouseY = 0;

    const triggerPulse = () => {
      shockwaveActive = true;
      shockwaveScale = 0.8;
      waveUniforms.uShockRadius.value = 0;
      waveUniforms.uShockStrength.value = 0.95;
      shockwaveMesh.scale.setScalar(0.8);
      shockwaveMat.opacity = 0.95;
      orbitNodes.forEach((node) => {
        node.currentRadius = node.originalRadius * 1.16;
      });
    };

    const runRaycastAt = (clientX, clientY) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      pointerVec.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerVec.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerVec, camera);
      const hits = raycaster.intersectObjects(clickableObjects, false);
      return hits.length > 0 ? hits[0].object.userData.featureKey : null;
    };

    const onPointerDown = (e) => {
      isDragging = true;
      const clientX = e.clientX ?? (e.touches && e.touches[0]?.clientX) ?? 0;
      const clientY = e.clientY ?? (e.touches && e.touches[0]?.clientY) ?? 0;
      pointerDownX = clientX;
      pointerDownY = clientY;
      pointerStartX = clientX;
      pointerStartY = clientY;
      pointerMoveDistance = 0;
    };

    const onPointerMove = (e) => {
      const clientX = e.clientX ?? (e.touches && e.touches[0]?.clientX) ?? 0;
      const clientY = e.clientY ?? (e.touches && e.touches[0]?.clientY) ?? 0;

      lastClientX = clientX;
      lastClientY = clientY;
      normalizedMouseX = (clientX / window.innerWidth) * 2 - 1;
      normalizedMouseY = -(clientY / window.innerHeight) * 2 + 1;

      if (isDragging) {
        const deltaX = clientX - pointerStartX;
        const deltaY = clientY - pointerStartY;
        pointerMoveDistance += Math.hypot(clientX - pointerDownX, clientY - pointerDownY);
        orbitSpin.y = deltaX * 0.005;
        orbitSpin.x = deltaY * 0.005;
        pointerStartX = clientX;
        pointerStartY = clientY;
      } else {
        hoverCheckDirty = true;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onClick = (e) => {
      if (pointerMoveDistance > 8) return;
      const hitKey = runRaycastAt(e.clientX, e.clientY);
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

    let currentScrollY = 0;
    const onScroll = () => {
      currentScrollY = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // =========================================================
    // 6. SMOOTH 60FPS ANIMATION LOOP
    // =========================================================
    let animationFrameId;
    let customTime = 0;
    let lastFrameTime = performance.now();

    const getDelta = () => {
      const now = performance.now();
      const d = (now - lastFrameTime) / 1000;
      lastFrameTime = now;
      return d;
    };

    const tempNodePos = new THREE.Vector3();
    const baseCameraPos = new THREE.Vector3(0, 2.5, 34);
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

      // Run hover raycast at most once per animation frame when pointer moved
      if (hoverCheckDirty && !isDragging) {
        hoverCheckDirty = false;
        const hitKey = runRaycastAt(lastClientX, lastClientY);
        if (hitKey !== hoveredFeatureKey) {
          hoveredFeatureKey = hitKey;
          container.style.cursor = hitKey ? 'pointer' : 'grab';
        }
      }

      const delta = Math.min(rawDelta, 0.04);
      hyperdriveSpeed = THREE.MathUtils.lerp(hyperdriveSpeed, isHyperdrive ? 2.4 : 1.0, 0.07);

      const motionFactor = prefersReducedMotion ? 0.25 : 1.0;
      const activeDelta = delta * motionFactor;
      customTime += activeDelta;
      const elapsedTime = customTime;

      raysMesh.quaternion.copy(camera.quaternion);

      sunUniforms.uTime.value = elapsedTime * hyperdriveSpeed;
      const targetIntensity = isHyperdrive ? 1.25 : hoveredFeatureKey ? 1.15 : 1.04 + Math.sin(elapsedTime * 1.5) * 0.04;
      sunUniforms.uIntensity.value = THREE.MathUtils.lerp(sunUniforms.uIntensity.value, targetIntensity, 0.08);

      const haloPulse = 1 + Math.sin(elapsedTime * 1.4) * 0.04 + (isHyperdrive ? 0.12 : 0);
      coronaBloomSprite.scale.setScalar(12.2 * haloPulse);
      sunPointLight.intensity = 82 * haloPulse;

      // Update lightweight wave GPU uniforms
      waveUniforms.uWaveTime.value = elapsedTime * 0.65 * hyperdriveSpeed;
      waveUniforms.uMouseWorld.value.set(normalizedMouseX * 26, normalizedMouseY * 26);

      flareLoops.forEach((f, idxLoop) => {
        const s = 1 + Math.sin(elapsedTime * 1.8 + idxLoop * 2.1) * 0.035;
        f.scale.setScalar(s);
      });

      orbitSystem.rotation.y += orbitSpin.y * hyperdriveSpeed;
      orbitSystem.rotation.x += orbitSpin.x * hyperdriveSpeed;
      sunSurfaceMesh.rotation.y += 0.0028 * hyperdriveSpeed;

      if (!isDragging) {
        orbitSpin.x = THREE.MathUtils.lerp(orbitSpin.x, Math.sin(elapsedTime * 0.3) * 0.0008 * hyperdriveSpeed, 0.02);
        orbitSpin.y = THREE.MathUtils.lerp(orbitSpin.y, 0.002 * hyperdriveSpeed, 0.02);
      }

      const currentActive = activeFeatureRef.current;

      for (let i = 0; i < planetMeshes.length; i++) {
        const p = planetMeshes[i];
        const isFocused = p.key === hoveredFeatureKey || p.key === currentActive;
        const pauseFactor = p.key === hoveredFeatureKey ? 0.15 : 1.0;
        p.angle += p.speed * activeDelta * hyperdriveSpeed * pauseFactor;
        p.mesh.position.set(Math.cos(p.angle) * p.radius, Math.sin(p.angle) * p.radius, 0);

        const targetPlanetScale = isFocused ? 1.45 : 1.0;
        p.mesh.scale.setScalar(THREE.MathUtils.lerp(p.mesh.scale.x, targetPlanetScale, 0.12));
        p.mat.emissiveIntensity = isFocused ? 1.9 : 1.0;
      }

      const scrollShift = Math.min(currentScrollY * 0.015, 14);
      sunGroup.position.x = basePosition.x + Math.sin(elapsedTime * 0.4) * floatRange.x;
      sunGroup.position.y = basePosition.y + Math.cos(elapsedTime * 0.35) * floatRange.y - scrollShift * 0.35;
      sunGroup.position.z = basePosition.z + Math.sin(elapsedTime * 0.5) * floatRange.z - scrollShift * 0.2;
      sunPointLight.position.copy(sunGroup.position);
      waveUniforms.uShockCenter.value.set(sunGroup.position.x, 0);

      for (let n = 0; n < orbitNodes.length; n++) {
        const node = orbitNodes[n];
        const isFocused = node.key === hoveredFeatureKey || node.key === currentActive;
        const speedMod = node.key === hoveredFeatureKey ? 0.1 : 1.0;

        node.angle += node.speed * activeDelta * hyperdriveSpeed * speedMod;
        node.currentRadius = THREE.MathUtils.lerp(node.currentRadius, node.originalRadius, 0.06);

        const targetScale = node.key === hoveredFeatureKey ? 1.18 : node.key === currentActive ? 1.1 : 1.0;
        node.currentScale = THREE.MathUtils.lerp(node.currentScale, targetScale, 0.12);
        node.sprite.scale.set(3.2 * node.currentScale, 0.8 * node.currentScale, 1);
        node.sprite.material.opacity = isFocused ? 1.0 : 0.86;

        tempNodePos
          .copy(node.startVec)
          .applyAxisAngle(node.axis, node.angle)
          .multiplyScalar(node.currentRadius);

        node.sprite.position.copy(tempNodePos);
      }

      const targetCamX = baseCameraPos.x - normalizedMouseX * 2.5;
      const targetCamY = baseCameraPos.y - normalizedMouseY * 1.8;
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.035);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.035);
      camera.lookAt(0, 0, 0);

      if (shockwaveActive) {
        shockwaveScale += delta * 18;
        waveUniforms.uShockRadius.value += delta * 46;
        waveUniforms.uShockStrength.value = Math.max(0, waveUniforms.uShockStrength.value - delta * 1.4);
        shockwaveMesh.scale.setScalar(shockwaveScale);
        shockwaveMat.opacity -= delta * 1.4;
        if (shockwaveMat.opacity <= 0) {
          shockwaveActive = false;
          waveUniforms.uShockStrength.value = 0;
        }
      }

      bgStarMesh.position.x = THREE.MathUtils.lerp(bgStarMesh.position.x, -normalizedMouseX * 4.5, 0.02);
      bgStarMesh.position.y = THREE.MathUtils.lerp(bgStarMesh.position.y, normalizedMouseY * 4.5, 0.02);

      if (composer) {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }
    };

    let lastWidth = 0;
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      if (w === lastWidth && renderer.domElement.width > 0) return;
      lastWidth = w;

      camera.aspect = w / h;
      const zDist = w < 768 ? 38 : 34;
      baseCameraPos.set(0, w < 768 ? 1.5 : 2.5, zDist);
      camera.position.copy(baseCameraPos);

      const hHalf = Math.tan((camera.fov * Math.PI) / 360) * zDist;
      const wHalf = hHalf * camera.aspect;

      if (w < 1024) {
        basePosition.set(0, hHalf * 0.56, 0);
        floatRange.set(0.18, 0.2, 0.12);
        sunGroup.scale.setScalar(w < 640 ? 0.66 : 0.82);
      } else {
        basePosition.set(wHalf * 0.45, hHalf * 0.24, 0);
        floatRange.set(0.28, 0.3, 0.18);
        sunGroup.scale.setScalar(Math.min(1.16, Math.max(0.92, w / 1320)));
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

      if (composer) {
        composer.dispose();
      }
      scene.clear();
      [
        waveGeometry, waveLineGeo, bgStarGeo, raysGeo, sunSurfaceGeo, coronaShellGeo,
        goldRingGeo, cyanRingGeo, emeraldRingGeo, emberGeo, shockwaveGeo,
        ...flareGeos,
        ...planetGeos,
      ].forEach((g) => g.dispose());
      [
        waveMaterial, waveLineMat, bgStarMat, raysMat, sunSurfaceMat, coronaShellMat,
        goldRingMat, cyanRingMat, emeraldRingMat, emberMat, shockwaveMat,
        coronaBloomMat,
        ...flareMats,
        ...planetMats,
        ...createdNodeMaterials,
      ].forEach((m) => m.dispose());
      [coronaBloomTex, ...createdNodeTextures].forEach((t) => t.dispose());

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
      title="Drag sky to orbit Sun · Click orbiting badges to inspect guarantees"
    />
  );
}
