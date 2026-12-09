import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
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
    camera.position.set(0, 0.3, 9.6);
    camera.lookAt(0, 0, 0);

    const dpr = Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.5 : 2.0);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.appendChild(renderer.domElement);

    // =========================================================
    // 1. STUDIO PBR ENVIRONMENT REFLECTIONS (RoomEnvironment)
    // =========================================================
    let envRT = null;
    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      pmrem.compileEquirectangularShader();
      const roomEnv = new RoomEnvironment();
      envRT = pmrem.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.95;
      roomEnv.dispose();
      pmrem.dispose();
    } catch {
      envRT = null;
    }

    // Studio Accent Lights
    const warmKeyLight = new THREE.DirectionalLight(0xffe6bd, 2.0);
    warmKeyLight.position.set(5, 7, 6);
    scene.add(warmKeyLight);

    const cyanRimLight = new THREE.DirectionalLight(0x4cd7f6, 1.6);
    cyanRimLight.position.set(-6, -3, 4);
    scene.add(cyanRimLight);

    const coreLight = new THREE.PointLight(0xffaa3b, 20, 12, 1.5);
    coreLight.position.set(0, 0, 0);
    scene.add(coreLight);

    // =========================================================
    // 2. KINETIC 3D NEXUS GROUP
    // =========================================================
    const nexusGroup = new THREE.Group();
    nexusGroup.rotation.set(0.42, -0.62, 0.1);
    scene.add(nexusGroup);

    // Inner Glowing Energy Core + Optical Glow Aura
    const innerCoreGroup = new THREE.Group();
    nexusGroup.add(innerCoreGroup);

    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = 128;
    glowCanvas.height = 128;
    const gCtx = glowCanvas.getContext('2d');
    const gGrad = gCtx.createRadialGradient(64, 64, 4, 64, 64, 64);
    gGrad.addColorStop(0.0, 'rgba(255, 236, 179, 0.85)');
    gGrad.addColorStop(0.35, 'rgba(229, 142, 38, 0.42)');
    gGrad.addColorStop(0.7, 'rgba(229, 142, 38, 0.08)');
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
    coreGlowSprite.scale.set(4.6, 4.6, 1);
    innerCoreGroup.add(coreGlowSprite);

    const coreGeo = new THREE.OctahedronGeometry(0.76, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xffd078,
      emissive: 0xe58e26,
      emissiveIntensity: 1.6,
      metalness: 0.3,
      roughness: 0.18,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    innerCoreGroup.add(coreMesh);

    const coreCageGeo = new THREE.IcosahedronGeometry(1.08, 0);
    const coreCageMat = new THREE.MeshBasicMaterial({
      color: 0xffcf70,
      wireframe: true,
      transparent: true,
      opacity: 0.52,
    });
    const coreCageMesh = new THREE.Mesh(coreCageGeo, coreCageMat);
    innerCoreGroup.add(coreCageMesh);

    // Sleek Precision Orbit Rings framing the Nexus
    const outerRingGeo = new THREE.TorusGeometry(2.75, 0.016, 14, 120);
    const outerRingMat = new THREE.MeshStandardMaterial({
      color: 0x4cd7f6,
      emissive: 0x4cd7f6,
      emissiveIntensity: 0.5,
      metalness: 0.85,
      roughness: 0.15,
      transparent: true,
      opacity: 0.6,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.set(Math.PI / 2.25, 0.25, 0);
    nexusGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(2.38, 0.012, 12, 110);
    const innerRingMat = new THREE.MeshStandardMaterial({
      color: 0xffcf70,
      emissive: 0xe58e26,
      emissiveIntensity: 0.5,
      metalness: 0.9,
      roughness: 0.14,
      transparent: true,
      opacity: 0.55,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.set(-Math.PI / 3.1, 0.4, 0.2);
    nexusGroup.add(innerRing);

    // =========================================================
    // 3. 26 INTERACTIVE CHAMFERED TITANIUM & GLASS MODULES (3x3x3 shell)
    // =========================================================
    const blockGeo = new RoundedBoxGeometry(0.84, 0.84, 0.84, 4, 0.12);
    const blocks = [];
    const blockMeshes = [];
    const blockMats = [];

    const featureCorners = {
      '1,1,1': { key: 'github', emissive: 0xe58e26 },
      '-1,1,-1': { key: 'demos', emissive: 0x4cd7f6 },
      '1,-1,-1': { key: 'speed', emissive: 0x10b981 },
      '-1,-1,1': { key: 'github', emissive: 0xe58e26 },
    };

    const spacing = 0.98;
    for (let ix = -1; ix <= 1; ix++) {
      for (let iy = -1; iy <= 1; iy++) {
        for (let iz = -1; iz <= 1; iz++) {
          if (ix === 0 && iy === 0 && iz === 0) continue;

          const coordKey = `${ix},${iy},${iz}`;
          const featureInfo = featureCorners[coordKey] || null;
          const isGlass = (Math.abs(ix) + Math.abs(iy) + Math.abs(iz)) % 2 === 0;

          let mat;
          if (featureInfo) {
            mat = new THREE.MeshPhysicalMaterial({
              color: 0x1f2634,
              emissive: featureInfo.emissive,
              emissiveIntensity: 0.45,
              metalness: 0.72,
              roughness: 0.16,
              clearcoat: 1.0,
              clearcoatRoughness: 0.08,
            });
          } else if (isGlass) {
            mat = new THREE.MeshPhysicalMaterial({
              color: 0x1d2331,
              emissive: 0x0b0e14,
              emissiveIntensity: 0.22,
              metalness: 0.25,
              roughness: 0.12,
              clearcoat: 1.0,
              clearcoatRoughness: 0.06,
              transparent: true,
              opacity: 0.86,
            });
          } else {
            mat = new THREE.MeshPhysicalMaterial({
              color: 0x151924,
              emissive: 0x05070a,
              emissiveIntensity: 0.15,
              metalness: 0.88,
              roughness: 0.2,
              clearcoat: 0.7,
              clearcoatRoughness: 0.14,
            });
          }

          const mesh = new THREE.Mesh(blockGeo, mat);
          const restPos = new THREE.Vector3(ix * spacing, iy * spacing, iz * spacing);
          const radialDir = restPos.clone().normalize();
          mesh.position.copy(restPos);
          mesh.userData = {
            index: blocks.length,
            featureKey: featureInfo ? featureInfo.key : null,
          };

          nexusGroup.add(mesh);
          blockMeshes.push(mesh);
          blockMats.push(mat);

          blocks.push({
            mesh,
            mat,
            restPos,
            radialDir,
            baseEmissive: featureInfo ? 0.45 : isGlass ? 0.22 : 0.15,
            featureKey: featureInfo ? featureInfo.key : null,
            phase: ix * 1.1 + iy * 1.7 + iz * 2.3,
            hoverPush: 0,
            clickBounce: 0,
          });
        }
      }
    }

    // Subtle floating spatial motes
    const moteCount = isSmallScreen ? 35 : 70;
    const moteGeo = new THREE.BufferGeometry();
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 9;
      motePos[i * 3 + 1] = (Math.random() - 0.5) * 7;
      motePos[i * 3 + 2] = -2 - Math.random() * 4;
    }
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xffd584,
      size: 0.045,
      transparent: true,
      opacity: 0.45,
    });
    const motePoints = new THREE.Points(moteGeo, moteMat);
    scene.add(motePoints);

    // =========================================================
    // 4. INTERACTIVE HOVER MAGNET, CLICK PULSE & INERTIAL DRAG
    // =========================================================
    const raycaster = new THREE.Raycaster();
    const pointerVec = new THREE.Vector2();
    let hoveredIndex = -1;
    let pointerInside = false;
    let hoverDirty = false;
    let lastClientX = 0;
    let lastClientY = 0;

    let isDragging = false;
    let downX = 0;
    let downY = 0;
    let startX = 0;
    let startY = 0;
    let moveDist = 0;
    const rotVel = { x: 0.0012, y: 0.0038 };

    let isHyperdrive = false;
    let surgeImpulse = 0;

    window.triggerHyperdrive = (state) => {
      isHyperdrive = state;
    };
    window.triggerSolarPulse = () => {
      surgeImpulse = 1.0;
      blocks.forEach((b, idx) => {
        b.clickBounce = 0.7 + (idx % 4) * 0.12;
      });
    };

    const raycastAt = (cx, cy) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      pointerVec.x = ((cx - rect.left) / rect.width) * 2 - 1;
      pointerVec.y = -((cy - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerVec, camera);
      const hits = raycaster.intersectObjects(blockMeshes, false);
      return hits.length > 0 ? hits[0].object : null;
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
      pointerInside = true;

      if (isDragging) {
        const dx = cx - startX;
        const dy = cy - startY;
        moveDist += Math.hypot(cx - downX, cy - downY);
        rotVel.y = dx * 0.0085;
        rotVel.x = dy * 0.0085;
        startX = cx;
        startY = cy;
      } else {
        hoverDirty = true;
      }
    };

    const onPointerLeave = () => {
      pointerInside = false;
      hoveredIndex = -1;
      isDragging = false;
      container.style.cursor = 'grab';
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onClick = (e) => {
      if (moveDist > 8) return;
      const hitObj = raycastAt(e.clientX, e.clientY);
      surgeImpulse = 0.85;
      if (hitObj) {
        const idx = hitObj.userData.index;
        const hitBlock = blocks[idx];
        if (hitBlock) {
          hitBlock.clickBounce = 1.0;
          blocks.forEach((b) => {
            if (b.restPos.distanceTo(hitBlock.restPos) < 1.35) {
              b.clickBounce = Math.max(b.clickBounce, 0.45);
            }
          });
        }
        const fKey = hitObj.userData.featureKey;
        if (fKey && onSelectFeatureRef.current) {
          onSelectFeatureRef.current(fKey);
        }
      } else {
        window.triggerSolarPulse?.();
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
    // 5. 60FPS ANIMATION LOOP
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

    const tempTargetPos = new THREE.Vector3();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const rawDelta = getDelta();
      if (document.hidden || !isVisible) return;

      const delta = Math.min(rawDelta, 0.04);
      const speedScale = prefersReducedMotion ? 0.25 : 1.0;
      t += delta * speedScale;

      if (hoverDirty && pointerInside && !isDragging) {
        hoverDirty = false;
        const hitObj = raycastAt(lastClientX, lastClientY);
        const nextIdx = hitObj ? hitObj.userData.index : -1;
        if (nextIdx !== hoveredIndex) {
          hoveredIndex = nextIdx;
          container.style.cursor = nextIdx >= 0 ? 'pointer' : 'grab';
        }
      }

      const currentMode = modeRef.current;
      const currentFeature = activeFeatureRef.current;
      const hoveredBlock = hoveredIndex >= 0 ? blocks[hoveredIndex] : null;

      const autoSpeed = isHyperdrive ? 2.4 : 1.0;
      nexusGroup.rotation.y += rotVel.y * autoSpeed;
      nexusGroup.rotation.x += rotVel.x * autoSpeed;

      if (!isDragging) {
        rotVel.y = THREE.MathUtils.lerp(rotVel.y, 0.0036 * speedScale, 0.04);
        rotVel.x = THREE.MathUtils.lerp(rotVel.x, Math.sin(t * 0.5) * 0.0008 * speedScale, 0.04);
      }

      nexusGroup.position.y = Math.sin(t * 1.1) * 0.1;

      surgeImpulse = Math.max(0, surgeImpulse - delta * 1.8);
      coreMesh.rotation.y -= 0.014 * autoSpeed;
      coreMesh.rotation.x += 0.009 * autoSpeed;
      coreCageMesh.rotation.y += 0.008 * autoSpeed;

      const corePulse = 1 + Math.sin(t * 2.4) * 0.05 + surgeImpulse * 0.22;
      innerCoreGroup.scale.setScalar(corePulse);
      coreGlowSprite.scale.setScalar(4.6 + surgeImpulse * 2.2 + (currentMode === 'explode' ? 1.5 : 0));
      coreMat.emissiveIntensity = 1.65 + surgeImpulse * 1.4 + (currentMode === 'explode' ? 0.5 : 0);
      coreLight.intensity = 18 + surgeImpulse * 16 + (currentMode === 'explode' ? 10 : 0);

      outerRing.rotation.z += 0.0045 * autoSpeed;
      innerRing.rotation.z -= 0.0055 * autoSpeed;

      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];
        const isSelfHovered = i === hoveredIndex;
        const isNeighborHovered =
          hoveredBlock && !isSelfHovered && b.restPos.distanceTo(hoveredBlock.restPos) < 1.35;
        const isFeatureSelected = currentFeature && b.featureKey === currentFeature;

        const targetHover = isSelfHovered ? 0.48 : isNeighborHovered ? 0.18 : 0;
        b.hoverPush = THREE.MathUtils.lerp(b.hoverPush, targetHover, 0.16);
        b.clickBounce = Math.max(0, b.clickBounce - delta * 2.2);

        let explodeFactor = 0;
        let waveOffset = 0;
        if (currentMode === 'explode') {
          explodeFactor = 0.85;
        } else if (currentMode === 'wave') {
          waveOffset = Math.sin(t * 2.8 + b.phase) * 0.34;
        }

        const totalRadialOffset =
          explodeFactor +
          b.hoverPush +
          b.clickBounce * 0.45 +
          (isFeatureSelected ? 0.28 : 0) +
          waveOffset;

        tempTargetPos.copy(b.restPos).addScaledVector(b.radialDir, totalRadialOffset);
        b.mesh.position.lerp(tempTargetPos, 0.14);

        const tiltAngle = currentMode === 'explode' ? 0.24 * Math.sin(t * 1.2 + b.phase) : b.hoverPush * 0.22;
        b.mesh.rotation.x = THREE.MathUtils.lerp(b.mesh.rotation.x, tiltAngle, 0.12);
        b.mesh.rotation.y = THREE.MathUtils.lerp(b.mesh.rotation.y, -tiltAngle, 0.12);

        const targetEmissive =
          b.baseEmissive +
          (isSelfHovered ? 0.95 : isNeighborHovered ? 0.3 : 0) +
          (isFeatureSelected ? 1.1 : 0) +
          b.clickBounce * 0.7;
        b.mat.emissiveIntensity = THREE.MathUtils.lerp(b.mat.emissiveIntensity, targetEmissive, 0.14);
      }

      motePoints.rotation.y = Math.sin(t * 0.2) * 0.08;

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
      const dist = w < 480 ? 10.6 : 9.4;
      camera.position.set(0, 0.3, dist);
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

      [blockGeo, coreGeo, coreCageGeo, outerRingGeo, innerRingGeo, moteGeo].forEach((g) => g.dispose());
      [coreMat, coreCageMat, outerRingMat, innerRingMat, moteMat, coreGlowMat, ...blockMats].forEach((m) =>
        m.dispose()
      );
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
      aria-label="Interactive 3D Kinetic Sculpture"
    />
  );
}
