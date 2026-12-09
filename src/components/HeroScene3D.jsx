import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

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

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 9.5);
    camera.lookAt(0, 0, 0);

    const dpr = Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.5 : 2.0);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    container.appendChild(renderer.domElement);

    // =========================================================
    // 1. STUDIO PBR ENVIRONMENT & MULTI-SPECTRUM LIGHTING
    // =========================================================
    let envRT = null;
    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      pmrem.compileEquirectangularShader();
      const roomEnv = new RoomEnvironment();
      envRT = pmrem.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 1.25;
      roomEnv.dispose();
      pmrem.dispose();
    } catch {
      envRT = null;
    }

    const warmKeyLight = new THREE.DirectionalLight(0xfff0d4, 2.2);
    warmKeyLight.position.set(5, 7, 6);
    scene.add(warmKeyLight);

    const cyanRimLight = new THREE.DirectionalLight(0x4cd7f6, 2.0);
    cyanRimLight.position.set(-6, -3, 5);
    scene.add(cyanRimLight);

    const violetBackLight = new THREE.DirectionalLight(0xd0bcff, 1.3);
    violetBackLight.position.set(2, -6, -4);
    scene.add(violetBackLight);

    const coreLight = new THREE.PointLight(0xffaa3b, 22, 14, 1.4);
    coreLight.position.set(0, 0, 0);
    scene.add(coreLight);

    // =========================================================
    // 2. IRIDESCENT CRYSTAL KNOT + PLASMA SINGULARITY CORE
    // =========================================================
    const nexusGroup = new THREE.Group();
    nexusGroup.rotation.set(0.28, -0.4, 0.06);
    scene.add(nexusGroup);

    const coreGroup = new THREE.Group();
    nexusGroup.add(coreGroup);

    // Optical Radial Aura Glow Sprite (No harsh black alpha seam)
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = 128;
    glowCanvas.height = 128;
    const gCtx = glowCanvas.getContext('2d');
    const gGrad = gCtx.createRadialGradient(64, 64, 3, 64, 64, 64);
    gGrad.addColorStop(0.0, 'rgba(255, 240, 194, 0.92)');
    gGrad.addColorStop(0.28, 'rgba(229, 142, 38, 0.45)');
    gGrad.addColorStop(0.58, 'rgba(76, 215, 246, 0.16)');
    gGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    gCtx.fillStyle = gGrad;
    gCtx.fillRect(0, 0, 128, 128);
    const coreGlowTex = new THREE.CanvasTexture(glowCanvas);
    coreGlowTex.colorSpace = THREE.SRGBColorSpace;
    const coreGlowMat = new THREE.SpriteMaterial({
      map: coreGlowTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coreGlowSprite = new THREE.Sprite(coreGlowMat);
    coreGlowSprite.scale.set(4.9, 4.9, 1);
    coreGroup.add(coreGlowSprite);

    // Glowing Faceted Inner Plasma Core
    const plasmaGeo = new THREE.IcosahedronGeometry(0.48, 1);
    const plasmaMat = new THREE.MeshStandardMaterial({
      color: 0xffd27d,
      emissive: 0xe58e26,
      emissiveIntensity: 1.9,
      metalness: 0.25,
      roughness: 0.12,
      flatShading: true,
    });
    const plasmaMesh = new THREE.Mesh(plasmaGeo, plasmaMat);
    coreGroup.add(plasmaMesh);

    // Sculptural Iridescent Obsidian & Liquid Chrome Torus Knot
    const knotSegments = isSmallScreen ? 128 : 190;
    const knotGeo = new THREE.TorusKnotGeometry(0.96, 0.23, knotSegments, 30, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x1b2538,
      emissive: 0x0b1628,
      emissiveIntensity: 0.35,
      metalness: 0.72,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      iridescence: 1.0,
      iridescenceIOR: 1.78,
      iridescenceThicknessRange: [180, 560],
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    nexusGroup.add(knotMesh);

    // Delicate Holographic Wireframe Shell hugging the Knot
    const wireKnotGeo = new THREE.TorusKnotGeometry(0.96, 0.252, 84, 14, 2, 3);
    const wireKnotMat = new THREE.MeshBasicMaterial({
      color: 0x4cd7f6,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const wireKnotMesh = new THREE.Mesh(wireKnotGeo, wireKnotMat);
    nexusGroup.add(wireKnotMesh);

    // =========================================================
    // 3. 3-AXIS PRECISION GYROSCOPE GIMBALS & FEATURE SATELLITES
    // =========================================================
    const gimbals = [];
    const gimbalConfigs = [
      { radius: 2.38, tube: 0.022, color: 0x4cd7f6, emissive: 0x1c7a94, tilt: [1.18, 0.28, 0], speed: [0.0028, 0.0042, 0.0018] },
      { radius: 1.98, tube: 0.018, color: 0xffcf70, emissive: 0xe58e26, tilt: [-0.82, 0.55, 0.32], speed: [-0.0036, 0.0022, -0.0028] },
      { radius: 1.62, tube: 0.015, color: 0xd0bcff, emissive: 0x6b3ec7, tilt: [0.42, -0.95, 0.65], speed: [0.0024, -0.0048, 0.003] },
    ];

    const disposablesGeo = [plasmaGeo, knotGeo, wireKnotGeo];
    const disposablesMat = [plasmaMat, knotMat, wireKnotMat, coreGlowMat];

    gimbalConfigs.forEach((cfg) => {
      const gGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 14, 128);
      const gMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.emissive,
        emissiveIntensity: 0.75,
        metalness: 0.9,
        roughness: 0.15,
        transparent: true,
        opacity: 0.78,
      });
      const gMesh = new THREE.Mesh(gGeo, gMat);
      gMesh.rotation.set(cfg.tilt[0], cfg.tilt[1], cfg.tilt[2]);
      nexusGroup.add(gMesh);
      disposablesGeo.push(gGeo);
      disposablesMat.push(gMat);
      gimbals.push({ mesh: gMesh, baseScale: 1, speed: cfg.speed });
    });

    // Interactive Guarantee Beacon Satellites orbiting on the outer gimbal
    const satDefs = [
      { key: 'github', color: 0xffcf70, emissive: 0xe58e26, angle: 0.3, orbitIdx: 0 },
      { key: 'speed', color: 0x34d399, emissive: 0x10b981, angle: 2.39, orbitIdx: 0 },
      { key: 'demos', color: 0x4cd7f6, emissive: 0x22d3ee, angle: 4.49, orbitIdx: 0 },
    ];

    const satGeo = new THREE.OctahedronGeometry(0.16, 0);
    const satHaloGeo = new THREE.TorusGeometry(0.24, 0.012, 8, 36);
    disposablesGeo.push(satGeo, satHaloGeo);

    const satellites = [];
    const satMeshes = [];

    satDefs.forEach((def) => {
      const satGroup = new THREE.Group();
      const sMat = new THREE.MeshPhysicalMaterial({
        color: def.color,
        emissive: def.emissive,
        emissiveIntensity: 0.9,
        metalness: 0.35,
        roughness: 0.1,
        clearcoat: 1.0,
      });
      const sMesh = new THREE.Mesh(satGeo, sMat);
      sMesh.userData = { featureKey: def.key };

      const haloMat = new THREE.MeshBasicMaterial({
        color: def.color,
        transparent: true,
        opacity: 0.7,
      });
      const haloMesh = new THREE.Mesh(satHaloGeo, haloMat);
      haloMesh.rotation.x = Math.PI / 2;

      satGroup.add(sMesh);
      satGroup.add(haloMesh);
      gimbals[def.orbitIdx].mesh.add(satGroup);

      disposablesMat.push(sMat, haloMat);
      satMeshes.push(sMesh);
      satellites.push({
        group: satGroup,
        mesh: sMesh,
        mat: sMat,
        halo: haloMesh,
        key: def.key,
        angle: def.angle,
        scale: 1,
      });
    });

    // =========================================================
    // 4. 72 INSTANCED CRYSTALLINE SHARDS (1 DRAW CALL)
    // =========================================================
    const shardCount = isSmallScreen ? 48 : 72;
    const shardGeo = new THREE.OctahedronGeometry(0.068, 0);
    const shardMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      emissive: 0x1b3a50,
      emissiveIntensity: 0.35,
      metalness: 0.78,
      roughness: 0.12,
      clearcoat: 1.0,
      iridescence: 0.85,
    });
    const shardInstanced = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
    disposablesGeo.push(shardGeo);
    disposablesMat.push(shardMat);
    nexusGroup.add(shardInstanced);

    const shardData = [];
    const shardColor = new THREE.Color();
    const paletteHex = [0xffcf70, 0x4cd7f6, 0xd0bcff, 0x34d399];

    for (let i = 0; i < shardCount; i++) {
      // Fibonacci sphere base + orbit radius
      const phi = Math.acos(1 - (2 * (i + 0.5)) / shardCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const basePos = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta),
        Math.cos(phi) * 0.65,
        Math.sin(phi) * Math.sin(theta)
      );
      const radius = 2.45 + (i % 5) * 0.16;
      basePos.multiplyScalar(radius);

      shardColor.setHex(paletteHex[i % paletteHex.length]);
      shardInstanced.setColorAt(i, shardColor);

      shardData.push({
        basePos,
        currPos: basePos.clone(),
        dir: basePos.clone().normalize(),
        phase: i * 0.37,
        radius,
        theta,
      });
    }
    if (shardInstanced.instanceColor) {
      shardInstanced.instanceColor.needsUpdate = true;
    }

    // Subtle Distant Spatial Star Dust
    const dustCount = isSmallScreen ? 40 : 80;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 11;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      dustPos[i * 3 + 2] = -2.5 - Math.random() * 4;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xffd584,
      size: 0.04,
      transparent: true,
      opacity: 0.42,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);
    disposablesGeo.push(dustGeo);
    disposablesMat.push(dustMat);

    // =========================================================
    // 5. CURSOR MAGNET, RAYCAST SATELLITES, SCROLL TORQUE & DRAG
    // =========================================================
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    const worldCursor = new THREE.Vector3(99, 99, 0);
    const invMatrix = new THREE.Matrix4();
    const localCursor = new THREE.Vector3();

    let pointerInside = false;
    let hoveredFeatureKey = null;
    let isDragging = false;
    let downX = 0;
    let downY = 0;
    let startX = 0;
    let startY = 0;
    let dragDist = 0;
    const rotVel = { x: 0.001, y: 0.0042 };
    const tiltTarget = { x: 0, y: 0 };

    let isHyperdrive = false;
    let surgeImpulse = 0;
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;

    window.triggerHyperdrive = (state) => {
      isHyperdrive = state;
    };
    window.triggerSolarPulse = () => {
      surgeImpulse = 1.0;
    };

    const onScroll = () => {
      const nextY = window.scrollY;
      scrollVelocity = Math.max(-0.08, Math.min(0.08, (nextY - lastScrollY) * 0.00045));
      lastScrollY = nextY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const updateNdc = (cx, cy) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return false;
      pointerNdc.x = ((cx - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((cy - rect.top) / rect.height) * 2 + 1;
      tiltTarget.y = pointerNdc.x * 0.22;
      tiltTarget.x = -pointerNdc.y * 0.16;

      // Approximate 3D cursor location in front plane (z ~ 1.2)
      worldCursor.set(pointerNdc.x * 3.1, pointerNdc.y * 2.4, 1.4);
      return true;
    };

    const checkSatelliteHit = () => {
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(satMeshes, false);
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
      pointerInside = true;
      updateNdc(cx, cy);

      if (isDragging) {
        const dx = cx - startX;
        const dy = cy - startY;
        dragDist += Math.hypot(cx - downX, cy - downY);
        rotVel.y = dx * 0.0085;
        rotVel.x = dy * 0.0085;
        startX = cx;
        startY = cy;
      } else {
        const nextHit = checkSatelliteHit();
        if (nextHit !== hoveredFeatureKey) {
          hoveredFeatureKey = nextHit;
          container.style.cursor = nextHit ? 'pointer' : 'grab';
        }
      }
    };

    const onPointerLeave = () => {
      pointerInside = false;
      hoveredFeatureKey = null;
      isDragging = false;
      tiltTarget.x = 0;
      tiltTarget.y = 0;
      worldCursor.set(99, 99, 0);
      container.style.cursor = 'grab';
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onClick = (e) => {
      if (dragDist > 8) return;
      updateNdc(e.clientX, e.clientY);
      const hitKey = checkSatelliteHit();
      surgeImpulse = 0.95;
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
    // 6. 60FPS ANIMATION LOOP
    // =========================================================
    let animationFrameId;
    let t = 0;
    let lastTime = performance.now();
    let isVisible = true;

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

    const dummy = new THREE.Object3D();
    const targetShardPos = new THREE.Vector3();
    const pushVec = new THREE.Vector3();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const rawDelta = getDelta();
      if (document.hidden || !isVisible) return;

      const delta = Math.min(rawDelta, 0.04);
      const motionScale = prefersReducedMotion ? 0.25 : 1.0;
      t += delta * motionScale;

      const currentMode = modeRef.current;
      const currentFeature = activeFeatureRef.current;
      const speedBoost = (isHyperdrive ? 2.2 : 1.0) + Math.abs(scrollVelocity) * 14;

      scrollVelocity *= 0.9;
      surgeImpulse = Math.max(0, surgeImpulse - delta * 1.5);

      // Smooth nexus spin + cursor parallax inclination
      nexusGroup.rotation.y += (rotVel.y * speedBoost + scrollVelocity) * motionScale;
      nexusGroup.rotation.x += rotVel.x * motionScale;
      nexusGroup.position.y = Math.sin(t * 1.15) * 0.1 + tiltTarget.x * 0.45;
      nexusGroup.position.x = THREE.MathUtils.lerp(nexusGroup.position.x, tiltTarget.y * 0.45, 0.08);

      if (!isDragging) {
        rotVel.y = THREE.MathUtils.lerp(rotVel.y, 0.0042, 0.04);
        rotVel.x = THREE.MathUtils.lerp(rotVel.x, Math.sin(t * 0.45) * 0.0009, 0.04);
      }

      // Iridescent Crystal Knot & Energy Core choreography
      knotMesh.rotation.y += 0.0075 * speedBoost * motionScale;
      knotMesh.rotation.z -= 0.004 * motionScale;
      wireKnotMesh.rotation.copy(knotMesh.rotation);
      const knotScale = 1 + Math.sin(t * 2.0) * 0.025 + surgeImpulse * 0.12 + (currentMode === 'explode' ? 0.14 : 0);
      knotMesh.scale.setScalar(THREE.MathUtils.lerp(knotMesh.scale.x, knotScale, 0.12));
      wireKnotMesh.scale.setScalar(knotMesh.scale.x);

      plasmaMesh.rotation.y -= 0.02 * speedBoost;
      plasmaMesh.rotation.x += 0.015;
      const coreScale = 1 + Math.sin(t * 3.1) * 0.08 + surgeImpulse * 0.35;
      coreGroup.scale.setScalar(coreScale);
      coreGlowSprite.scale.setScalar(4.8 + surgeImpulse * 2.6 + (currentMode === 'explode' ? 1.4 : 0));
      plasmaMat.emissiveIntensity = 1.9 + surgeImpulse * 2.2;
      coreLight.intensity = 22 + surgeImpulse * 22 + (currentMode === 'explode' ? 10 : 0);

      // 3-Axis Precision Gimbal Counter-Rotation & Mode Separation
      for (let g = 0; g < gimbals.length; g++) {
        const gm = gimbals[g];
        gm.mesh.rotation.x += gm.speed[0] * speedBoost * motionScale;
        gm.mesh.rotation.y += gm.speed[1] * speedBoost * motionScale;
        gm.mesh.rotation.z += gm.speed[2] * speedBoost * motionScale;

        const targetGimbalScale =
          currentMode === 'explode' ? 1.18 + g * 0.12 : currentMode === 'wave' ? 1.06 : 1.0;
        const nextScale = THREE.MathUtils.lerp(gm.mesh.scale.x, targetGimbalScale + surgeImpulse * 0.08, 0.1);
        gm.mesh.scale.setScalar(nextScale);
      }

      // Orbiting Feature Guarantee Satellites
      for (let s = 0; s < satellites.length; s++) {
        const sat = satellites[s];
        sat.angle += delta * (currentMode === 'wave' ? 0.55 : 0.28) * motionScale;
        sat.group.position.set(Math.cos(sat.angle) * 2.38, Math.sin(sat.angle) * 2.38, 0);
        sat.mesh.rotation.y += 0.03;
        sat.mesh.rotation.x += 0.02;

        const isHighlighted = sat.key === hoveredFeatureKey || sat.key === currentFeature;
        const targetSatScale = isHighlighted ? 1.42 : 1.0;
        sat.scale = THREE.MathUtils.lerp(sat.scale, targetSatScale, 0.15);
        sat.group.scale.setScalar(sat.scale);
        sat.mat.emissiveIntensity = THREE.MathUtils.lerp(
          sat.mat.emissiveIntensity,
          isHighlighted ? 2.2 : 0.9,
          0.15
        );
      }

      // Cursor in local Nexus space for magnetic shard reaction
      if (pointerInside) {
        invMatrix.copy(nexusGroup.matrixWorld).invert();
        localCursor.copy(worldCursor).applyMatrix4(invMatrix);
      }

      // 72-Shard Living Kinetic Crystal Constellation
      for (let i = 0; i < shardCount; i++) {
        const s = shardData[i];

        if (currentMode === 'explode') {
          targetShardPos.copy(s.dir).multiplyScalar(s.radius * 1.38 + Math.sin(t * 2.2 + s.phase) * 0.25);
        } else if (currentMode === 'wave') {
          const vortexAngle = s.theta + t * 0.85 + i * 0.08;
          const helixR = 1.9 + Math.sin(i * 0.35 + t * 1.8) * 0.85;
          const helixY = Math.sin(t * 2.2 + i * 0.22) * 1.45;
          targetShardPos.set(Math.cos(vortexAngle) * helixR, helixY, Math.sin(vortexAngle) * helixR);
        } else {
          const orbitBreath = Math.sin(t * 1.6 + s.phase) * 0.14;
          targetShardPos.copy(s.basePos).addScaledVector(s.dir, orbitBreath);
        }

        // Radial Shockwave + Cursor Magnet Repulsion
        if (surgeImpulse > 0.02) {
          targetShardPos.addScaledVector(s.dir, surgeImpulse * 0.95);
        }
        if (pointerInside) {
          pushVec.copy(targetShardPos).sub(localCursor);
          const distSq = pushVec.lengthSq();
          if (distSq < 3.6 && distSq > 0.001) {
            const strength = (1 - distSq / 3.6) * 0.55;
            targetShardPos.addScaledVector(pushVec.normalize(), strength);
          }
        }

        s.currPos.lerp(targetShardPos, 0.12);
        dummy.position.copy(s.currPos);
        dummy.rotation.set(t * 0.9 + s.phase, t * 1.1 + s.phase, 0);
        const shardScale = (currentMode === 'explode' ? 1.25 : 1.0) + surgeImpulse * 0.45;
        dummy.scale.setScalar(shardScale);
        dummy.updateMatrix();
        shardInstanced.setMatrixAt(i, dummy.matrix);
      }
      shardInstanced.instanceMatrix.needsUpdate = true;

      dustPoints.rotation.y = Math.sin(t * 0.22) * 0.08;
      renderer.render(scene, camera);
    };

    let lastW = 0;
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h || (w === lastW && renderer.domElement.width > 0)) return;
      lastW = w;

      camera.aspect = w / h;
      const dist = w < 480 ? 10.5 : 9.3;
      camera.position.set(0, 0.2, dist);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    handleResize();
    animate();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const onVisibilityChange = () => {
      if (!document.hidden) getDelta();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      cancelAnimationFrame(animationFrameId);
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

      if (envRT) envRT.dispose();
      scene.clear();

      disposablesGeo.forEach((g) => g.dispose());
      disposablesMat.forEach((m) => m.dispose());
      coreGlowTex.dispose();

      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full select-none cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D Iridescent Crystal Gyroscope"
    />
  );
}
