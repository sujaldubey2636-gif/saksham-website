import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import lifeFirstPreview from '../assets/life-first-healthcare.jpg';

function createBrushedMetalTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);

  for (let y = 0; y < 128; y++) {
    const shade = 112 + Math.floor(Math.random() * 34);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, 128, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createKeyboardTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#081210';
  ctx.fillRect(0, 0, 512, 256);

  const rows = 5;
  const cols = 14;
  const padX = 16;
  const padY = 18;
  const keyW = (512 - padX * 2) / cols - 6;
  const keyH = (256 - padY * 2) / rows - 8;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (r === 4 && c >= 4 && c <= 9) {
        if (c > 4) continue;
      }
      const w = r === 4 && c === 4 ? keyW * 6 + 30 : keyW;
      const x = padX + c * (keyW + 6);
      const y = padY + r * (keyH + 8);
      ctx.fillStyle = '#11221e';
      ctx.fillRect(x, y, w, keyH);
      // Warm champagne backlit keycap rim accent
      ctx.fillStyle = r === 0 && c === 13 ? 'rgba(212,168,83,0.55)' : 'rgba(235,210,155,0.09)';
      ctx.fillRect(x, y, w, 2);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawScreenOverlay(ctx, w, h, clientImg, isMobile = false) {
  ctx.fillStyle = '#070e0d';
  ctx.fillRect(0, 0, w, h);

  // Subtle dark pine browser / phone bezel chrome bar
  const barH = isMobile ? 48 : 44;
  ctx.fillStyle = '#0d1917';
  ctx.fillRect(0, 0, w, barH);
  ctx.fillStyle = 'rgba(235,210,155,0.1)';
  ctx.fillRect(0, barH - 1, w, 1);

  if (isMobile) {
    // Dynamic Island pill
    ctx.fillStyle = '#050a09';
    ctx.beginPath();
    ctx.roundRect(w / 2 - 48, 12, 96, 22, 11);
    ctx.fill();
  } else {
    // Browser macOS window dots + live URL pill
    const dots = ['#ff5f57', '#febc2e', '#28c840'];
    dots.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(24 + i * 16, barH / 2, 5, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#070e0d';
    ctx.beginPath();
    ctx.roundRect(88, 10, w - 230, 24, 6);
    ctx.fill();

    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.arc(104, 22, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#b8c4bf';
    ctx.font = '600 12px monospace';
    ctx.fillText('life-first-healthcare.netlify.app', 116, 26);

    ctx.fillStyle = 'rgba(52,211,153,0.18)';
    ctx.beginPath();
    ctx.roundRect(w - 126, 10, 110, 24, 6);
    ctx.fill();
    ctx.fillStyle = '#34d399';
    ctx.font = '700 11px monospace';
    ctx.fillText('99+ SPEED', w - 108, 26);
  }

  // Render crisp client screenshot underneath chrome bar
  const contentY = barH;
  const contentH = h - barH;
  if (clientImg && clientImg.complete && clientImg.naturalWidth > 0) {
    const imgAspect = clientImg.naturalWidth / clientImg.naturalHeight;
    const boxAspect = w / contentH;
    let sx = 0;
    let sy = 0;
    let sw = clientImg.naturalWidth;
    let sh = clientImg.naturalHeight;

    if (imgAspect > boxAspect) {
      sw = sh * boxAspect;
      sx = (clientImg.naturalWidth - sw) * 0.5;
    } else {
      sh = sw / boxAspect;
      sy = 0; // Anchor at top of client website
    }
    ctx.drawImage(clientImg, sx, sy, sw, sh, 0, contentY, w, contentH);
  } else {
    // Immediate rich placeholder wireframe until JPG finishes decoding
    const grad = ctx.createLinearGradient(0, contentY, w, h);
    grad.addColorStop(0, '#0a1815');
    grad.addColorStop(1, '#112520');
    ctx.fillStyle = grad;
    ctx.fillRect(0, contentY, w, contentH);

    ctx.fillStyle = 'rgba(212,168,83,0.88)';
    ctx.fillRect(w * 0.08, contentY + 42, 130, 14);
    ctx.fillStyle = '#f5f6f2';
    ctx.font = '700 28px sans-serif';
    ctx.fillText('Life First Healthcare', w * 0.08, contentY + 95);
    ctx.fillStyle = '#9ca8a3';
    ctx.font = '400 15px sans-serif';
    ctx.fillText('Production Client Platform · Live', w * 0.08, contentY + 125);
  }

  // Subtle bottom trust overlay gradient bar on device screen
  const bottomGrad = ctx.createLinearGradient(0, h - 84, 0, h);
  bottomGrad.addColorStop(0, 'rgba(7,14,13,0)');
  bottomGrad.addColorStop(1, 'rgba(7,14,13,0.94)');
  ctx.fillStyle = bottomGrad;
  ctx.fillRect(0, h - 84, w, 84);

  ctx.fillStyle = '#ebd29b';
  ctx.font = isMobile ? '700 13px monospace' : '700 12px monospace';
  ctx.fillText(
    isMobile ? 'VERIFIED MOBILE UX · 2000+ FAMILIES' : 'BUILT BY TEAM SAKSHAM · LIVE CLIENT PRODUCTION',
    16,
    h - 18
  );
}

function createPlaqueTexture({ badge, title, metric, accent, subtext }) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Frosted Midnight Pine glass base
  const bg = ctx.createLinearGradient(0, 0, 512, 256);
  bg.addColorStop(0, '#122420');
  bg.addColorStop(1, '#081210');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle corner radial glow
  const glow = ctx.createRadialGradient(450, 30, 10, 450, 30, 260);
  glow.addColorStop(0, `${accent}38`);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 256);

  // Crisp luminous border frame
  ctx.strokeStyle = `${accent}88`;
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 248);

  // Accent indicator dot + badge
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(38, 46, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = accent;
  ctx.font = '700 20px monospace';
  ctx.fillText(badge, 58, 53);

  // Main metric callout
  ctx.fillStyle = '#f5f6f2';
  ctx.font = '700 44px sans-serif';
  ctx.fillText(metric, 30, 128);

  // Title + Subtext
  ctx.fillStyle = '#d1dbd6';
  ctx.font = '600 23px sans-serif';
  ctx.fillText(title, 30, 178);

  ctx.fillStyle = '#9ca8a3';
  ctx.font = '400 18px monospace';
  ctx.fillText(subtext, 30, 218);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function HeroScene3D({
  mode = 'assemble', // 'assemble' | 'explode' | 'wave'
  activeFeature = null,
  onSelectFeature,
}) {
  const containerRef = useRef(null);
  const modeRef = useRef(mode);
  const activeFeatureRef = useRef(activeFeature);
  const onSelectFeatureRef = useRef(onSelectFeature);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    activeFeatureRef.current = activeFeature;
  }, [activeFeature]);

  useEffect(() => {
    onSelectFeatureRef.current = onSelectFeature;
  }, [onSelectFeature]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let cleanupWebGL = null;

    // Defer WebGL setup briefly so Hero typography, CSS & interactive buttons respond instantaneously on first paint
    const initTimer = setTimeout(() => {
      if (cancelled || !container) return;

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isSmallScreen = window.innerWidth < 768;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        });
      } catch {
        return;
      }

      const width = container.clientWidth || 1024;
      const height = container.clientHeight || 680;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
      camera.position.set(0, 1.35, 9.8);
      camera.lookAt(0, 0.1, 0);

      const dpr = Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.0 : 1.25);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      renderer.domElement.style.opacity = '0';
      renderer.domElement.style.transition = 'opacity 360ms ease-out';
      container.appendChild(renderer.domElement);

      const maxAnisotropy = renderer.capabilities.getMaxAnisotropy
        ? Math.min(2, renderer.capabilities.getMaxAnisotropy())
        : 1;

      // =========================================================
      // 1. ULTRA-FAST STUDIO LIGHTING (Minimal fragment cost)
      // =========================================================
      const hemiLight = new THREE.HemisphereLight(0xf5f6f2, 0x0b1f1b, 1.65);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfff5de, 2.35);
      keyLight.position.set(5, 8, 6);
      scene.add(keyLight);

      const cyanRim = new THREE.DirectionalLight(0x8bb8a8, 1.7);
      cyanRim.position.set(-7, 4, 4);
      scene.add(cyanRim);

      const amberBounce = new THREE.PointLight(0xd4a853, 11, 15, 1.5);
      amberBounce.position.set(2.5, 1.2, 2.5);
      scene.add(amberBounce);

    const disposablesGeo = [];
    const disposablesMat = [];
    const disposablesTex = [];

    const brushedMetalTex = createBrushedMetalTexture();
    const keyboardTex = createKeyboardTexture();
    disposablesTex.push(brushedMetalTex, keyboardTex);

    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0x1b2c28,
      metalness: 0.9,
      roughness: 0.28,
      roughnessMap: brushedMetalTex,
      bumpMap: brushedMetalTex,
      bumpScale: 0.003,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x091311,
      metalness: 0.85,
      roughness: 0.22,
    });
    const chamferTrimMat = new THREE.MeshStandardMaterial({
      color: 0x9aa9a2,
      metalness: 0.96,
      roughness: 0.14,
    });
    disposablesMat.push(titaniumMat, darkMetalMat, chamferTrimMat);

    // =========================================================
    // 2. ROOT ARCHITECTURAL STUDIO SUITE GROUP
    // =========================================================
    const suiteGroup = new THREE.Group();
    suiteGroup.rotation.set(0.08, -0.36, 0);
    scene.add(suiteGroup);

    // Grounded Midnight Pine Studio Plinth
    const plinthGeo = new THREE.CylinderGeometry(3.45, 3.65, 0.08, 40);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x0a1614,
      metalness: 0.72,
      roughness: 0.22,
    });
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.set(0, -1.06, -0.15);
    suiteGroup.add(plinthMesh);

    const plinthRingGeo = new THREE.TorusGeometry(3.48, 0.011, 8, 64);
    const plinthRingMat = new THREE.MeshStandardMaterial({
      color: 0xd4a853,
      emissive: 0x876724,
      emissiveIntensity: 0.5,
      metalness: 0.92,
      roughness: 0.16,
    });
    const plinthRing = new THREE.Mesh(plinthRingGeo, plinthRingMat);
    plinthRing.rotation.x = Math.PI / 2;
    plinthRing.position.set(0, -1.02, -0.15);
    suiteGroup.add(plinthRing);
    disposablesGeo.push(plinthGeo, plinthRingGeo);
    disposablesMat.push(plinthMat, plinthRingMat);

    // =========================================================
    // 3. REALISTIC ANODIZED TITANIUM WORKSTATION (CENTERPIECE)
    // =========================================================
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(0.2, -0.82, -0.2);
    suiteGroup.add(laptopGroup);

    // Base Chassis Deck
    const baseDeckGeo = new RoundedBoxGeometry(3.25, 0.08, 2.18, 2, 0.032);
    const baseDeckMesh = new THREE.Mesh(baseDeckGeo, titaniumMat);
    laptopGroup.add(baseDeckMesh);

    // Backlit Keyboard Recessed Well
    const kbGeo = new THREE.PlaneGeometry(2.76, 1.06);
    const kbMat = new THREE.MeshStandardMaterial({
      map: keyboardTex,
      roughness: 0.45,
      metalness: 0.25,
    });
    const kbMesh = new THREE.Mesh(kbGeo, kbMat);
    kbMesh.rotation.x = -Math.PI / 2;
    kbMesh.position.set(0, 0.042, -0.34);
    laptopGroup.add(kbMesh);

    // Sleek Glass Trackpad
    const tpGeo = new RoundedBoxGeometry(1.12, 0.008, 0.66, 1, 0.004);
    const tpMat = new THREE.MeshStandardMaterial({
      color: 0x10201c,
      metalness: 0.6,
      roughness: 0.16,
    });
    const tpMesh = new THREE.Mesh(tpGeo, tpMat);
    tpMesh.position.set(0, 0.04, 0.62);
    laptopGroup.add(tpMesh);

    // Lid Assembly (hinged cleanly at back edge)
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.03, -1.04);
    lidGroup.rotation.x = -0.22; // Crisp open viewing posture
    laptopGroup.add(lidGroup);

    const lidBackGeo = new RoundedBoxGeometry(3.25, 2.04, 0.055, 2, 0.025);
    const lidBackMesh = new THREE.Mesh(lidBackGeo, titaniumMat);
    lidBackMesh.position.set(0, 1.04, 0);
    lidGroup.add(lidBackMesh);

    const bezelGeo = new RoundedBoxGeometry(3.12, 1.92, 0.015, 2, 0.014);
    const bezelMesh = new THREE.Mesh(bezelGeo, darkMetalMat);
    bezelMesh.position.set(0, 1.04, 0.028);
    lidGroup.add(bezelMesh);

    // Lightweight Crisp Client Canvas Textures
    const laptopScreenCanvas = document.createElement('canvas');
    laptopScreenCanvas.width = 768;
    laptopScreenCanvas.height = 480;
    const laptopCtx = laptopScreenCanvas.getContext('2d');

    const phoneScreenCanvas = document.createElement('canvas');
    phoneScreenCanvas.width = 384;
    phoneScreenCanvas.height = 768;
    const phoneCtx = phoneScreenCanvas.getContext('2d');

    drawScreenOverlay(laptopCtx, 768, 480, null, false);
    drawScreenOverlay(phoneCtx, 384, 768, null, true);

    const laptopScreenTex = new THREE.CanvasTexture(laptopScreenCanvas);
    laptopScreenTex.colorSpace = THREE.SRGBColorSpace;
    laptopScreenTex.anisotropy = maxAnisotropy;

    const phoneScreenTex = new THREE.CanvasTexture(phoneScreenCanvas);
    phoneScreenTex.colorSpace = THREE.SRGBColorSpace;
    phoneScreenTex.anisotropy = maxAnisotropy;
    disposablesTex.push(laptopScreenTex, phoneScreenTex);

    // Composite real live client site image once loaded
    const clientImg = new Image();
    clientImg.onload = () => {
      if (cancelled) return;
      drawScreenOverlay(laptopCtx, 768, 480, clientImg, false);
      drawScreenOverlay(phoneCtx, 384, 768, clientImg, true);
      laptopScreenTex.needsUpdate = true;
      phoneScreenTex.needsUpdate = true;
    };
    clientImg.src = lifeFirstPreview;

    const screenGeo = new THREE.PlaneGeometry(2.96, 1.77);
    const screenMat = new THREE.MeshStandardMaterial({
      map: laptopScreenTex,
      emissiveMap: laptopScreenTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.72,
      roughness: 0.12,
      metalness: 0.05,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 1.04, 0.038);
    lidGroup.add(screenMesh);

    disposablesGeo.push(baseDeckGeo, kbGeo, tpGeo, lidBackGeo, bezelGeo, screenGeo);
    disposablesMat.push(kbMat, tpMat, screenMat);

    // =========================================================
    // 4. FLOATING SAPPHIRE-GLASS MOBILE COMPANION DEVICE
    // =========================================================
    const phoneGroup = new THREE.Group();
    const phoneBasePos = new THREE.Vector3(-1.72, -0.02, 0.92);
    phoneGroup.position.copy(phoneBasePos);
    phoneGroup.rotation.set(-0.08, 0.28, 0.04);
    suiteGroup.add(phoneGroup);

    const phoneBodyGeo = new RoundedBoxGeometry(0.92, 1.84, 0.072, 2, 0.088);
    const phoneBodyMesh = new THREE.Mesh(phoneBodyGeo, chamferTrimMat);
    phoneGroup.add(phoneBodyMesh);

    const phoneBezelGeo = new RoundedBoxGeometry(0.86, 1.78, 0.02, 2, 0.072);
    const phoneBezelMesh = new THREE.Mesh(phoneBezelGeo, darkMetalMat);
    phoneBezelMesh.position.z = 0.03;
    phoneGroup.add(phoneBezelMesh);

    const phoneScrGeo = new THREE.PlaneGeometry(0.8, 1.66);
    const phoneScrMat = new THREE.MeshStandardMaterial({
      map: phoneScreenTex,
      emissiveMap: phoneScreenTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.78,
      roughness: 0.1,
      metalness: 0.06,
    });
    const phoneScrMesh = new THREE.Mesh(phoneScrGeo, phoneScrMat);
    phoneScrMesh.position.z = 0.042;
    phoneGroup.add(phoneScrMesh);

    disposablesGeo.push(phoneBodyGeo, phoneBezelGeo, phoneScrGeo);
    disposablesMat.push(phoneScrMat);

    // =========================================================
    // 5. 3 FLOATING FROSTED-GLASS PSYCHOLOGICAL TRUST PLAQUES
    // =========================================================
    const plaqueConfigs = [
      {
        key: 'github',
        badge: 'DAY-1 OWNERSHIP',
        metric: '100% Repo',
        title: 'Your GitHub From Day One',
        subtext: 'Zero agency lock-in · Full source',
        accent: '#EBD29B',
        basePos: new THREE.Vector3(-1.45, 1.38, 0.55),
        rotY: 0.22,
      },
      {
        key: 'speed',
        badge: 'VERIFIED PERFORMANCE',
        metric: '99+ Speed',
        title: '0.4s Sub-Second Edge Loads',
        subtext: 'Zero WordPress plugin bloat',
        accent: '#34D399',
        basePos: new THREE.Vector3(2.15, 1.02, 0.45),
        rotY: -0.26,
      },
      {
        key: 'demos',
        badge: 'MILESTONE SAFETY',
        metric: 'Every 72h',
        title: 'Live Working Demos On Phone',
        subtext: 'Approve milestone before final pay',
        accent: '#D4A853',
        basePos: new THREE.Vector3(1.88, -0.32, 1.15),
        rotY: -0.18,
      },
    ];

    const plaqueFrameGeo = new RoundedBoxGeometry(1.56, 0.78, 0.048, 2, 0.032);
    const plaqueFaceGeo = new THREE.PlaneGeometry(1.5, 0.74);
    const glassCarrierMat = new THREE.MeshStandardMaterial({
      color: 0x0f201c,
      metalness: 0.45,
      roughness: 0.18,
      transparent: true,
      opacity: 0.88,
    });
    disposablesGeo.push(plaqueFrameGeo, plaqueFaceGeo);
    disposablesMat.push(glassCarrierMat);

    const plaques = [];
    const interactiveMeshes = [];

    plaqueConfigs.forEach((cfg, idx) => {
      const pGroup = new THREE.Group();
      pGroup.position.copy(cfg.basePos);
      pGroup.rotation.y = cfg.rotY;

      const frameMesh = new THREE.Mesh(plaqueFrameGeo, glassCarrierMat);
      frameMesh.userData = { featureKey: cfg.key };

      const pTex = createPlaqueTexture(cfg);
      pTex.anisotropy = maxAnisotropy;
      disposablesTex.push(pTex);

      const faceMat = new THREE.MeshStandardMaterial({
        map: pTex,
        emissiveMap: pTex,
        emissive: 0xffffff,
        emissiveIntensity: 0.65,
        roughness: 0.15,
      });
      const faceMesh = new THREE.Mesh(plaqueFaceGeo, faceMat);
      faceMesh.position.z = 0.026;
      faceMesh.userData = { featureKey: cfg.key };
      disposablesMat.push(faceMat);

      pGroup.add(frameMesh);
      pGroup.add(faceMesh);
      suiteGroup.add(pGroup);

      interactiveMeshes.push(frameMesh, faceMesh);
      plaques.push({
        group: pGroup,
        faceMat,
        key: cfg.key,
        basePos: cfg.basePos.clone(),
        phase: idx * 1.4,
        scale: 1,
      });
    });

    // Subtle Optical Fiber Arc Connecting Desktop -> Phone -> Demo Node
    const fiberCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.68, -0.82, 0.9),
      new THREE.Vector3(-0.7, -0.96, 0.45),
      new THREE.Vector3(0.25, -0.86, 0.12),
      new THREE.Vector3(1.42, -0.68, 0.85),
    ]);
    const fiberGeo = new THREE.TubeGeometry(fiberCurve, 48, 0.01, 8, false);
    const fiberMat = new THREE.MeshStandardMaterial({
      color: 0xd4a853,
      emissive: 0x7a5c22,
      emissiveIntensity: 0.55,
      metalness: 0.78,
      roughness: 0.2,
    });
    const fiberMesh = new THREE.Mesh(fiberGeo, fiberMat);
    suiteGroup.add(fiberMesh);

    const pulseBeadGeo = new THREE.SphereGeometry(0.042, 12, 12);
    const pulseBeadMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
    const pulseBead = new THREE.Mesh(pulseBeadGeo, pulseBeadMat);
    suiteGroup.add(pulseBead);
    disposablesGeo.push(fiberGeo, pulseBeadGeo);
    disposablesMat.push(fiberMat, pulseBeadMat);

    // Subtle Depth Dust Particles
    const particleCount = isSmallScreen ? 28 : 52;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 11;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pPos[i * 3 + 2] = -1.5 - Math.random() * 4;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xebd29b,
      size: 0.036,
      transparent: true,
      opacity: 0.35,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);
    disposablesGeo.push(pGeo);
    disposablesMat.push(pMat);

    // =========================================================
    // 6. INTERACTIVE POINTER PARALLAX, DRAG ORBIT & RAYCAST
    // =========================================================
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);

    let hoveredKey = null;
    let pointerInside = false;
    let hoverDirty = false;
    let lastClientX = 0;
    let lastClientY = 0;
    let isDragging = false;
    let downX = 0;
    let downY = 0;
    let startX = 0;
    let startY = 0;
    let dragDist = 0;
    let manualRotY = -0.36;
    let manualRotX = 0.08;
    const pointerParallax = { x: 0, y: 0 };

    let isHyperdrive = false;
    let surgeImpulse = 0;
    let scrollTilt = 0;
    let isScrolling = false;
    let scrollTimeout = null;

    window.triggerHyperdrive = (state) => {
      isHyperdrive = state;
    };
    window.triggerSolarPulse = () => {
      surgeImpulse = 1.0;
    };

    const onScroll = () => {
      scrollTilt = Math.max(-0.22, Math.min(0.22, window.scrollY * 0.00035));
      isScrolling = true;
      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isScrolling = false;
      }, 140);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const updateNdc = (cx, cy) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerNdc.x = ((cx - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((cy - rect.top) / rect.height) * 2 + 1;
      pointerParallax.y = pointerNdc.x * 0.18;
      pointerParallax.x = -pointerNdc.y * 0.1;
    };

    const raycastPlaques = () => {
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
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
      dragDist = 0;
    };

    const onPointerMove = (e) => {
      const cx = e.clientX ?? (e.touches && e.touches[0]?.clientX) ?? 0;
      const cy = e.clientY ?? (e.touches && e.touches[0]?.clientY) ?? 0;
      lastClientX = cx;
      lastClientY = cy;
      pointerInside = true;

      if (isDragging) {
        updateNdc(cx, cy);
        const dx = cx - startX;
        const dy = cy - startY;
        dragDist += Math.hypot(cx - downX, cy - downY);
        manualRotY = Math.max(-1.35, Math.min(0.65, manualRotY + dx * 0.0065));
        manualRotX = Math.max(-0.18, Math.min(0.42, manualRotX + dy * 0.0045));
        startX = cx;
        startY = cy;
      } else {
        hoverDirty = true;
      }
    };

    const onPointerLeave = () => {
      pointerInside = false;
      isDragging = false;
      hoveredKey = null;
      pointerParallax.x = 0;
      pointerParallax.y = 0;
      container.style.cursor = 'grab';
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onClick = (e) => {
      if (dragDist > 8) return;
      updateNdc(e.clientX, e.clientY);
      const hitKey = raycastPlaques();
      surgeImpulse = 0.85;
      if (hitKey && onSelectFeatureRef.current) {
        onSelectFeatureRef.current(hitKey);
      }
    };

    container.addEventListener('mousedown', onPointerDown);
    container.addEventListener('mousemove', onPointerMove, { passive: true });
    container.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('mouseup', onPointerUp);
    container.addEventListener('click', onClick);
    container.addEventListener('touchstart', onPointerDown, { passive: true });
    container.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // =========================================================
    // 7. 60FPS ANIMATION LOOP & MODE CHOREOGRAPHY
    // =========================================================
    let animationFrameId;
    let t = 0;
    let lastTime = performance.now();
    let lastRenderTime = 0;
    let isVisible = true;
    let layoutTargetX = 1.45;
    let layoutTargetY = 0;
    let layoutTargetScale = 1;

    const getDelta = () => {
      const now = performance.now();
      const d = (now - lastTime) / 1000;
      lastTime = now;
      return d;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
      },
      { rootMargin: '150px 0px 150px 0px' }
    );
    observer.observe(container);

    const fiberPos = new THREE.Vector3();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const now = performance.now();
      // Pause WebGL redraws while hidden, offscreen, or actively scrolling so browser scrolling stays 100% smooth
      if (document.hidden || !isVisible || (isScrolling && !isDragging)) {
        lastTime = now;
        return;
      }

      // Run at full 60fps during drag/surge interaction, calm 30fps while idle to spare laptop/mobile GPU
      const minInterval = isDragging || surgeImpulse > 0.05 || hoverDirty ? 14 : 32;
      if (now - lastRenderTime < minInterval) return;
      lastRenderTime = now;

      const rawDelta = getDelta();

      if (hoverDirty && pointerInside && !isDragging) {
        hoverDirty = false;
        updateNdc(lastClientX, lastClientY);
        const hitKey = raycastPlaques();
        if (hitKey !== hoveredKey) {
          hoveredKey = hitKey;
          container.style.cursor = hitKey ? 'pointer' : 'grab';
        }
      }

      const delta = Math.min(rawDelta, 0.05);
      const speedScale = prefersReducedMotion ? 0.25 : 1.0;
      t += delta * speedScale;

      const currentMode = modeRef.current;
      const currentFeature = activeFeatureRef.current;

      surgeImpulse = Math.max(0, surgeImpulse - delta * 1.6);

      // Mode targets
      let focusRotOffset = 0;
      let phoneOffsetY = 0;
      let phoneOffsetZ = 0;
      let lidTargetX = -0.22;
      let explodeDist = 0;

      if (currentMode === 'explode') {
        explodeDist = 0.72;
        phoneOffsetZ = 0.55;
        phoneOffsetY = 0.35;
        lidTargetX = -0.14;
      } else if (currentMode === 'wave') {
        // Spotlight close angle on live client screen
        focusRotOffset = 0.28;
        phoneOffsetY = 0.15;
        lidTargetX = -0.16;
      }

      if (!isDragging) {
        const idleBreath = Math.sin(t * 0.48) * 0.055 * speedScale;
        const targetRotY = -0.36 + focusRotOffset + pointerParallax.y + idleBreath;
        const targetRotX = 0.08 + pointerParallax.x + scrollTilt * 0.4;
        manualRotY = THREE.MathUtils.lerp(manualRotY, targetRotY, 0.032);
        manualRotX = THREE.MathUtils.lerp(manualRotX, targetRotX, 0.042);
      }

      suiteGroup.rotation.y = THREE.MathUtils.lerp(suiteGroup.rotation.y, manualRotY, 0.12);
      suiteGroup.rotation.x = THREE.MathUtils.lerp(suiteGroup.rotation.x, manualRotX, 0.12);
      suiteGroup.position.x = THREE.MathUtils.lerp(suiteGroup.position.x, layoutTargetX, 0.09);
      suiteGroup.position.y = THREE.MathUtils.lerp(
        suiteGroup.position.y,
        layoutTargetY + Math.sin(t * 0.85) * 0.025,
        0.09
      );
      suiteGroup.scale.setScalar(THREE.MathUtils.lerp(suiteGroup.scale.x, layoutTargetScale, 0.1));

      // Hardware subtle breathing & exploded separation
      lidGroup.rotation.x = THREE.MathUtils.lerp(lidGroup.rotation.x, lidTargetX, 0.08);
      laptopGroup.position.y = THREE.MathUtils.lerp(
        laptopGroup.position.y,
        -0.82 + (currentMode === 'explode' ? 0.16 : 0),
        0.08
      );

      phoneGroup.position.y = THREE.MathUtils.lerp(
        phoneGroup.position.y,
        phoneBasePos.y + phoneOffsetY + Math.sin(t * 1.1) * 0.032 + surgeImpulse * 0.11,
        0.1
      );
      phoneGroup.position.z = THREE.MathUtils.lerp(
        phoneGroup.position.z,
        phoneBasePos.z + phoneOffsetZ,
        0.1
      );

      // 3 Floating Frosted Glass Guarantee Plaques
      for (let i = 0; i < plaques.length; i++) {
        const p = plaques[i];
        const isActive = hoveredKey === p.key || currentFeature === p.key;
        const targetY =
          p.basePos.y +
          Math.sin(t * 0.95 + p.phase) * 0.042 +
          (currentMode === 'explode' ? (i === 2 ? -0.14 : 0.34) : 0);
        const dirX = p.basePos.x >= 0 ? 1 : -1;
        const targetX = p.basePos.x + dirX * explodeDist * 0.6;
        const targetZ = p.basePos.z + (isActive ? 0.42 : 0) + explodeDist * 0.42 + surgeImpulse * 0.18;

        p.group.position.x = THREE.MathUtils.lerp(p.group.position.x, targetX, 0.09);
        p.group.position.y = THREE.MathUtils.lerp(p.group.position.y, targetY, 0.09);
        p.group.position.z = THREE.MathUtils.lerp(p.group.position.z, targetZ, 0.09);

        const nextScale = THREE.MathUtils.lerp(p.scale, isActive ? 1.1 : 1.0, 0.12);
        p.scale = nextScale;
        p.group.scale.setScalar(nextScale);

        p.faceMat.emissiveIntensity = THREE.MathUtils.lerp(
          p.faceMat.emissiveIntensity,
          isActive ? 1.0 : 0.68 + surgeImpulse * 0.3,
          0.12
        );
      }

      // Data Packet Bead gliding along optical cable
      const beadProgress = ((t * (isHyperdrive ? 0.55 : 0.24)) % 1 + 1) % 1;
      fiberCurve.getPointAt(beadProgress, fiberPos);
      pulseBead.position.copy(fiberPos);
      pulseBead.scale.setScalar(1 + surgeImpulse * 0.75);

      amberBounce.intensity = 13 + surgeImpulse * 12 + Math.sin(t * 1.5) * 1.2;
      particles.rotation.y = Math.sin(t * 0.2) * 0.06;

      renderer.render(scene, camera);
    };

    let lastW = 0;
    let lastH = 0;
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h || (w === lastW && h === lastH)) return;
      lastW = w;
      lastH = h;

      const aspect = w / h;
      camera.aspect = aspect;

      if (w >= 1024) {
        // Desktop wide full-bleed: offset realistic 3D workstation suite cleanly to the right-center
        layoutTargetX = 1.62;
        layoutTargetY = 0.06;
        layoutTargetScale = aspect > 1.75 ? 1.05 : 0.96;
        camera.position.set(0, 1.15, 9.1);
      } else if (w >= 640) {
        // Tablet: upper-right stage overlapping cleanly above lower copy scrim
        layoutTargetX = 0.35;
        layoutTargetY = 0.58;
        layoutTargetScale = 0.84;
        camera.position.set(0, 1.05, 10.6);
      } else {
        // Mobile: showcase hardware clearly at upper stage before flowing behind frosted copy
        layoutTargetX = 0.0;
        layoutTargetY = 1.1;
        layoutTargetScale = 0.72;
        camera.position.set(0, 1.0, 11.4);
      }
      camera.lookAt(0, 0.05, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

      handleResize();
      animate();
      requestAnimationFrame(() => {
        if (!cancelled && renderer?.domElement) {
          renderer.domElement.style.opacity = '1';
        }
      });

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);

      const onVisibilityChange = () => {
        if (!document.hidden) getDelta();
      };
      document.addEventListener('visibilitychange', onVisibilityChange);

      cleanupWebGL = () => {
        cancelAnimationFrame(animationFrameId);
        if (scrollTimeout) clearTimeout(scrollTimeout);
        window.triggerHyperdrive = undefined;
        window.triggerSolarPulse = undefined;
        window.removeEventListener('scroll', onScroll);
        container.removeEventListener('mousedown', onPointerDown);
        container.removeEventListener('mousemove', onPointerMove);
        container.removeEventListener('mouseleave', onPointerLeave);
        window.removeEventListener('mouseup', onPointerUp);
        container.removeEventListener('click', onClick);
        container.removeEventListener('touchstart', onPointerDown);
        container.removeEventListener('touchmove', onPointerMove);
        window.removeEventListener('touchend', onPointerUp);
        resizeObserver.disconnect();
        document.removeEventListener('visibilitychange', onVisibilityChange);
        observer.disconnect();

        scene.clear();
        disposablesGeo.forEach((g) => g.dispose());
        disposablesMat.forEach((m) => m.dispose());
        disposablesTex.forEach((tx) => tx.dispose());

        renderer.dispose();
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      };
    }, 60);

    return () => {
      cancelled = true;
      clearTimeout(initTimer);
      if (cleanupWebGL) cleanupWebGL();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full select-none cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D Client System Workstation Showcase"
    />
  );
}
