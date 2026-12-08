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
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 300);
    camera.position.set(0, 2.2, 34);
    camera.lookAt(0, 0, 0);

    const dpr = Math.min(window.devicePixelRatio || 1, isLowPowerDevice ? 1.25 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    // Adaptive Selective HDR Bloom
    let composer = null;
    if (!isLowPowerDevice) {
      try {
        composer = new EffectComposer(renderer);
        const renderPass = new RenderPass(scene, camera);
        composer.addPass(renderPass);

        const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.45, 0.42, 0.74);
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
    // 2. GPU-DRIVEN STEADY HORIZON WAVE GRID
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
        const baseY = Math.sin(ix * 0.25) * 0.9 + Math.cos(iy * 0.25) * 0.9 - 8.2;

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
      uPointSize: { value: isSmallScreen ? 10.5 : 13.5 },
      uAccentColor: { value: new THREE.Color(0xe58e26) },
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
    `;

    const waveMaterial = new THREE.ShaderMaterial({
      uniforms: waveUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexShader: sharedWaveVertexShader,
      fragmentShader: `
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
        uniform vec3 uAccentColor;
        varying vec3 vColor;
        void main() {
          gl_FragColor = vec4(mix(vColor, uAccentColor, 0.4), 0.13);
        }
      `,
    });
    const waveLines = new THREE.LineSegments(waveLineGeo, waveLineMat);
    waveLines.frustumCulled = false;
    scene.add(waveLines);

    // =========================================================
    // 3. CALM DEEP-SPACE STARFIELD
    // =========================================================
    const bgStarCount = isSmallScreen ? 260 : 560;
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
      size: 0.15,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const bgStarMesh = new THREE.Points(bgStarGeo, bgStarMat);
    scene.add(bgStarMesh);

    // =========================================================
    // 4. STEADY PRECISION 3D GLOWING SUN & EQUATORIAL DIAL
    // =========================================================
    const sunGroup = new THREE.Group();
    const basePosition = new THREE.Vector3(7.5, 2.0, 0);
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
      [0.0, 'rgba(255, 246, 210, 0.68)'],
      [0.3, 'rgba(255, 185, 65, 0.38)'],
      [0.62, 'rgba(229, 130, 28, 0.09)'],
      [1.0, 'rgba(0, 0, 0, 0)'],
    ]);
    const coronaBloomMat = new THREE.SpriteMaterial({
      map: coronaBloomTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coronaBloomSprite = new THREE.Sprite(coronaBloomMat);
    coronaBloomSprite.scale.set(11.8, 11.8, 1);
    sunGroup.add(coronaBloomSprite);

    const sunUniforms = {
      uTime: { value: 0 },
      uIntensity: { value: 1.0 },
    };

    // Volumetric Rays behind core
    const raysGeo = new THREE.PlaneGeometry(15.0, 15.0);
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

          float rays1 = pow(max(0.0, sin(angle * 12.0 + uTime * 0.14)), 6.0);
          float rays2 = pow(max(0.0, cos(angle * 7.0 - uTime * 0.10)), 5.0);
          float streak = (rays1 * 0.65 + rays2 * 0.45);

          float radialMask = smoothstep(0.5, 0.16, r) * smoothstep(0.11, 0.21, r);
          float alpha = streak * radialMask * 0.38 * uIntensity;

          vec3 col = mix(vec3(0.95, 0.55, 0.12), vec3(1.0, 0.90, 0.52), rays1);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const raysMesh = new THREE.Mesh(raysGeo, raysMat);
    raysMesh.position.z = -0.35;
    sunGroup.add(raysMesh);

    // Incandescent Solar Sphere
    const sunSurfaceGeo = new THREE.SphereGeometry(3.2, isSmallScreen ? 40 : 64, isSmallScreen ? 40 : 64);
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
      `,
    });
    const sunSurfaceMesh = new THREE.Mesh(sunSurfaceGeo, sunSurfaceMat);
    sunGroup.add(sunSurfaceMesh);

    const coronaShellGeo = new THREE.SphereGeometry(3.56, isSmallScreen ? 36 : 56, isSmallScreen ? 36 : 56);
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
          gl_FragColor = vec4(glow * uIntensity, rim * 0.86);
        }
      `,
    });
    const coronaShellMesh = new THREE.Mesh(coronaShellGeo, coronaShellMat);
    sunGroup.add(coronaShellMesh);

    // 3D Magnetic Solar Flare Arcs
    const flareLoops = [];
    const flareGeos = [];
    const flareMats = [];
    const flareConfigs = [
      { startAngle: 0.4, span: 1.05, height: 4.25, tiltX: 0.35, tiltZ: 0.5, color: 0xffb84d },
      { startAngle: 2.5, span: 0.95, height: 4.1, tiltX: -0.45, tiltZ: -0.35, color: 0xffd275 },
      { startAngle: 4.4, span: 1.0, height: 4.18, tiltX: 0.55, tiltZ: -0.6, color: 0xe58e26 },
    ];

    flareConfigs.forEach((cfg) => {
      const rCore = 3.1;
      const p0 = new THREE.Vector3(Math.cos(cfg.startAngle) * rCore, Math.sin(cfg.startAngle) * rCore, 0);
      const midAngle = cfg.startAngle + cfg.span * 0.5;
      const pMid = new THREE.Vector3(Math.cos(midAngle) * cfg.height, Math.sin(midAngle) * cfg.height, 0.5);
      const endAngle = cfg.startAngle + cfg.span;
      const p2 = new THREE.Vector3(Math.cos(endAngle) * rCore, Math.sin(endAngle) * rCore, 0);

      const curve = new THREE.QuadraticBezierCurve3(p0, pMid, p2);
      const tGeo = new THREE.TubeGeometry(curve, 28, 0.04, 8, false);
      const tMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
      });
      const flareMesh = new THREE.Mesh(tGeo, tMat);
      flareMesh.rotation.set(cfg.tiltX, 0, cfg.tiltZ);
      sunSurfaceMesh.add(flareMesh);
      flareGeos.push(tGeo);
      flareMats.push(tMat);
      flareLoops.push(flareMesh);
    });

    // =========================================================
    // 5. STEADY TILTED CHRONOMETER ORBIT RING (NO CROSSING CHAOS)
    // =========================================================
    const orbitTiltGroup = new THREE.Group();
    // Classic steady planetary tilt: tilted subtly forward so satellites orbit crisply
    orbitTiltGroup.rotation.set(Math.PI * 0.39, -Math.PI * 0.08, Math.PI * 0.05);
    sunGroup.add(orbitTiltGroup);

    // Primary Golden Ring
    const mainOrbitRadius = 6.35;
    const goldRingGeo = new THREE.TorusGeometry(mainOrbitRadius, 0.036, 16, 140);
    const goldRingMat = new THREE.MeshStandardMaterial({
      color: 0xffd070,
      emissive: 0xe58e26,
      emissiveIntensity: 0.72,
      metalness: 0.85,
      roughness: 0.16,
    });
    const goldRing = new THREE.Mesh(goldRingGeo, goldRingMat);
    orbitTiltGroup.add(goldRing);

    // Subtle Inner Cyan Accent Track
    const cyanRingGeo = new THREE.TorusGeometry(4.75, 0.024, 14, 128);
    const cyanRingMat = new THREE.MeshStandardMaterial({
      color: 0x4cd7f6,
      emissive: 0x4cd7f6,
      emissiveIntensity: 0.55,
      metalness: 0.75,
      roughness: 0.2,
      transparent: true,
      opacity: 0.68,
    });
    const cyanRing = new THREE.Mesh(cyanRingGeo, cyanRingMat);
    cyanRing.rotation.set(0.25, -0.3, 0);
    sunGroup.add(cyanRing);

    // Swiss Precision Degree Dial Ticks around main equatorial ring
    const tickCount = 48;
    const tickPositions = new Float32Array(tickCount * 2 * 3);
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 4 === 0;
      const rIn = mainOrbitRadius + 0.18;
      const rOut = rIn + (isMajor ? 0.34 : 0.16);
      tickPositions[i * 6] = Math.cos(angle) * rIn;
      tickPositions[i * 6 + 1] = Math.sin(angle) * rIn;
      tickPositions[i * 6 + 2] = 0;
      tickPositions[i * 6 + 3] = Math.cos(angle) * rOut;
      tickPositions[i * 6 + 4] = Math.sin(angle) * rOut;
      tickPositions[i * 6 + 5] = 0;
    }
    const dialGeo = new THREE.BufferGeometry();
    dialGeo.setAttribute('position', new THREE.BufferAttribute(tickPositions, 3));
    const dialMat = new THREE.LineBasicMaterial({
      color: 0xffcf70,
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
    });
    const dialTicks = new THREE.LineSegments(dialGeo, dialMat);
    orbitTiltGroup.add(dialTicks);

    // 3 Evenly Spaced (120°) Steady Satellites + Sharp Labels on Equatorial Track
    const clickableObjects = [];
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
      sprite.scale.set(3.15, 0.78, 1);
      return sprite;
    };

    const satelliteSpecs = [
      { key: 'github', text: 'Day-1 GitHub', hex: '#ffcf70', color: 0xffd166, emissive: 0xe58e26, offset: 0 },
      { key: 'demos', text: '3-Day Demos', hex: '#4cd7f6', color: 0x4cd7f6, emissive: 0x4cd7f6, offset: (Math.PI * 2) / 3 },
      { key: 'speed', text: '99+ Speed', hex: '#10b981', color: 0x10b981, emissive: 0x10b981, offset: (Math.PI * 4) / 3 },
    ];

    const satellites = [];
    const satGeos = [];
    const satMats = [];

    satelliteSpecs.forEach((spec) => {
      const pGeo = new THREE.SphereGeometry(0.28, 24, 24);
      const pMat = new THREE.MeshStandardMaterial({
        color: spec.color,
        emissive: spec.emissive,
        emissiveIntensity: 1.0,
        metalness: 0.55,
        roughness: 0.18,
      });
      const mesh = new THREE.Mesh(pGeo, pMat);
      mesh.userData.featureKey = spec.key;

      const sprite = createSharpNodeSprite(spec.text, spec.hex);
      sprite.userData.featureKey = spec.key;

      orbitTiltGroup.add(mesh);
      orbitTiltGroup.add(sprite);
      clickableObjects.push(mesh, sprite);

      satGeos.push(pGeo);
      satMats.push(pMat);
      satellites.push({
        key: spec.key,
        accentColor: new THREE.Color(spec.color),
        mesh,
        mat: pMat,
        sprite,
        baseOffset: spec.offset,
        currentScale: 1.0,
      });
    });

    // GPU-Driven Golden Ember Dust
    const emberCount = isSmallScreen ? 60 : 100;
    const emberGeo = new THREE.BufferGeometry();
    const emberDummyPos = new Float32Array(emberCount * 3);
    const emberOrbitData = new Float32Array(emberCount * 4);
    for (let i = 0; i < emberCount; i++) {
      emberOrbitData[i * 4] = 4.0 + Math.random() * 3.5;
      emberOrbitData[i * 4 + 1] = Math.random() * Math.PI * 2;
      emberOrbitData[i * 4 + 2] = Math.acos(Math.random() * 2 - 1);
      emberOrbitData[i * 4 + 3] = 0.14 + Math.random() * 0.22;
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
      `,
      fragmentShader: `
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float glow = pow(1.0 - d * 2.0, 2.0);
          gl_FragColor = vec4(1.0, 0.85, 0.48, glow * 0.85);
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

    const triggerPulse = () => {
      shockwaveActive = true;
      shockwaveScale = 0.8;
      waveUniforms.uShockRadius.value = 0;
      waveUniforms.uShockStrength.value = 0.95;
      shockwaveMesh.scale.setScalar(0.8);
      shockwaveMat.opacity = 0.95;
    };

    window.triggerHyperdrive = (state) => {
      isHyperdrive = state;
    };
    window.triggerSolarPulse = () => {
      triggerPulse();
    };

    // =========================================================
    // 6. STEADY INTERACTION: HOVER PAUSE + FOCUS-LOCK + GENTLE DRAG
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

    // Equatorial orbital phase (steady smooth sweep, or smoothly locks selected node front-center)
    let orbitalPhase = -Math.PI * 0.35;
    let manualTiltX = Math.PI * 0.39;
    let normalizedMouseX = 0;
    let normalizedMouseY = 0;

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
        orbitalPhase += deltaX * 0.006;
        manualTiltX = THREE.MathUtils.clamp(manualTiltX + deltaY * 0.004, Math.PI * 0.22, Math.PI * 0.48);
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
    // 7. STEADY 60FPS ANIMATION LOOP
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

    const baseCameraPos = new THREE.Vector3(0, 2.2, 34);
    const defaultAccentColor = new THREE.Color(0xe58e26);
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

      if (hoverCheckDirty && !isDragging) {
        hoverCheckDirty = false;
        const hitKey = runRaycastAt(lastClientX, lastClientY);
        if (hitKey !== hoveredFeatureKey) {
          hoveredFeatureKey = hitKey;
          container.style.cursor = hitKey ? 'pointer' : 'grab';
        }
      }

      const delta = Math.min(rawDelta, 0.04);
      const calmFactor = calmModeRef.current ? 0.35 : 1.0;
      hyperdriveSpeed = THREE.MathUtils.lerp(hyperdriveSpeed, isHyperdrive ? 2.1 : 1.0, 0.07);

      const motionFactor = (prefersReducedMotion ? 0.25 : 1.0) * calmFactor;
      const activeDelta = delta * motionFactor;
      customTime += activeDelta;
      const elapsedTime = customTime;

      raysMesh.quaternion.copy(camera.quaternion);

      sunUniforms.uTime.value = elapsedTime * hyperdriveSpeed;
      const targetIntensity = isHyperdrive ? 1.24 : hoveredFeatureKey ? 1.14 : 1.03 + Math.sin(elapsedTime * 1.4) * 0.03;
      sunUniforms.uIntensity.value = THREE.MathUtils.lerp(sunUniforms.uIntensity.value, targetIntensity, 0.08);

      const haloPulse = 1 + Math.sin(elapsedTime * 1.3) * 0.03 + (isHyperdrive ? 0.1 : 0);
      coronaBloomSprite.scale.setScalar(11.8 * haloPulse);
      sunPointLight.intensity = 82 * haloPulse;

      // Update wave shader uniforms & smooth focus accent color
      waveUniforms.uWaveTime.value = elapsedTime * 0.55 * hyperdriveSpeed;
      waveUniforms.uMouseWorld.value.set(normalizedMouseX * 22, normalizedMouseY * 22);

      const currentActive = activeFeatureRef.current;
      const activeSat = satellites.find((s) => s.key === currentActive);
      const targetWaveColor = activeSat ? activeSat.accentColor : defaultAccentColor;
      waveUniforms.uAccentColor.value.lerp(targetWaveColor, 0.06);

      flareLoops.forEach((f, idxLoop) => {
        f.scale.setScalar(1 + Math.sin(elapsedTime * 1.6 + idxLoop * 2.1) * 0.028);
      });

      sunSurfaceMesh.rotation.y += 0.002 * hyperdriveSpeed * calmFactor;
      cyanRing.rotation.z += 0.0025 * hyperdriveSpeed * calmFactor;
      dialTicks.rotation.z -= 0.0008 * calmFactor;

      // Steady position (gentle vertical breathing only — zero horizontal drift!)
      const scrollShift = Math.min(currentScrollY * 0.012, 12);
      sunGroup.position.x = basePosition.x;
      sunGroup.position.y = basePosition.y + Math.sin(elapsedTime * 0.7) * 0.14 - scrollShift * 0.3;
      sunGroup.position.z = basePosition.z - scrollShift * 0.15;
      sunPointLight.position.copy(sunGroup.position);
      waveUniforms.uShockCenter.value.set(sunGroup.position.x, 0);

      // Gentle tilt return when not dragging
      if (!isDragging) {
        orbitTiltGroup.rotation.x = THREE.MathUtils.lerp(orbitTiltGroup.rotation.x, manualTiltX, 0.06);

        if (activeSat) {
          // Focus-Lock: Smoothly glide selected satellite to the front-bottom angle (-PI/2)
          const frontTarget = -Math.PI * 0.5 - activeSat.baseOffset;
          const diff = Math.atan2(Math.sin(frontTarget - orbitalPhase), Math.cos(frontTarget - orbitalPhase));
          orbitalPhase += diff * 0.075;
        } else if (!hoveredFeatureKey) {
          // Calm continuous equatorial orbit
          orbitalPhase += activeDelta * 0.16 * hyperdriveSpeed;
        }
      } else {
        orbitTiltGroup.rotation.x = manualTiltX;
      }

      // Position all 3 satellites cleanly along the equatorial ring (never overlap!)
      for (let i = 0; i < satellites.length; i++) {
        const sat = satellites[i];
        const a = orbitalPhase + sat.baseOffset;
        const px = Math.cos(a) * mainOrbitRadius;
        const py = Math.sin(a) * mainOrbitRadius;

        sat.mesh.position.set(px, py, 0);
        // Place pill cleanly just outward & slightly elevated above its planet sphere
        sat.sprite.position.set(
          Math.cos(a) * (mainOrbitRadius + 0.95),
          Math.sin(a) * (mainOrbitRadius + 0.95),
          0.65
        );

        const isFocused = sat.key === hoveredFeatureKey || sat.key === currentActive;
        const targetScale = sat.key === hoveredFeatureKey ? 1.18 : sat.key === currentActive ? 1.14 : 1.0;
        sat.currentScale = THREE.MathUtils.lerp(sat.currentScale, targetScale, 0.12);

        sat.mesh.scale.setScalar(sat.key === hoveredFeatureKey || sat.key === currentActive ? 1.45 : 1.0);
        sat.mat.emissiveIntensity = isFocused ? 2.0 : 1.0;
        sat.sprite.scale.set(3.15 * sat.currentScale, 0.78 * sat.currentScale, 1);
        sat.sprite.material.opacity = isFocused ? 1.0 : 0.88;
      }

      // Rock-steady subtle camera parallax (max ±0.9 units so UI never feels shaky)
      const targetCamX = baseCameraPos.x - normalizedMouseX * 0.9;
      const targetCamY = baseCameraPos.y - normalizedMouseY * 0.6;
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.04);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.04);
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

      bgStarMesh.position.x = THREE.MathUtils.lerp(bgStarMesh.position.x, -normalizedMouseX * 2.0, 0.02);
      bgStarMesh.position.y = THREE.MathUtils.lerp(bgStarMesh.position.y, normalizedMouseY * 2.0, 0.02);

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
      baseCameraPos.set(0, w < 768 ? 1.4 : 2.2, zDist);
      camera.position.copy(baseCameraPos);

      const hHalf = Math.tan((camera.fov * Math.PI) / 360) * zDist;
      const wHalf = hHalf * camera.aspect;

      if (w < 1024) {
        basePosition.set(0, hHalf * 0.56, 0);
        sunGroup.scale.setScalar(w < 640 ? 0.65 : 0.8);
      } else {
        basePosition.set(wHalf * 0.45, hHalf * 0.24, 0);
        sunGroup.scale.setScalar(Math.min(1.14, Math.max(0.92, w / 1320)));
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

      if (composer) {
        composer.dispose();
      }
      scene.clear();
      [
        waveGeometry, waveLineGeo, bgStarGeo, raysGeo, sunSurfaceGeo, coronaShellGeo,
        goldRingGeo, cyanRingGeo, dialGeo, emberGeo, shockwaveGeo,
        ...flareGeos,
        ...satGeos,
      ].forEach((g) => g.dispose());
      [
        waveMaterial, waveLineMat, bgStarMat, raysMat, sunSurfaceMat, coronaShellMat,
        goldRingMat, cyanRingMat, dialMat, emberMat, shockwaveMat,
        coronaBloomMat,
        ...flareMats,
        ...satMats,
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
      title="Drag to tilt orbital dial · Click satellites to lock focus"
    />
  );
}
