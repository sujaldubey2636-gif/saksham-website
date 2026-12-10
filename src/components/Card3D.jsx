import React, { useRef, useEffect } from 'react';

export default function Card3D({
  children,
  className = '',
  maxTilt = 10,
  glare = true,
  scale = 1.02,
  borderGlow = true,
  glowColor = 'rgba(56,189,248,0.55)',
  style = {},
}) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const borderRef = useRef(null);
  const rafId = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let targetRotateX = 0;
    let targetRotateY = 0;
    let currentRotateX = 0;
    let currentRotateY = 0;
    let currentScale = 1;
    let targetScale = 1;
    let glareX = 50;
    let glareY = 50;
    let glareOpacity = 0;
    let isHovered = false;

    const updateTransform = () => {
      currentRotateX += (targetRotateX - currentRotateX) * 0.14;
      currentRotateY += (targetRotateY - currentRotateY) * 0.14;
      currentScale += (targetScale - currentScale) * 0.14;

      card.style.transform = `perspective(1100px) rotateX(${currentRotateX.toFixed(2)}deg) rotateY(${currentRotateY.toFixed(2)}deg) scale3d(${currentScale.toFixed(3)}, ${currentScale.toFixed(3)}, 1)`;

      if (glareRef.current) {
        glareRef.current.style.opacity = glareOpacity;
        glareRef.current.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.22) 0%, rgba(56,189,248,0.09) 36%, transparent 72%)`;
      }

      if (borderRef.current) {
        borderRef.current.style.opacity = isHovered ? '1' : '0';
        borderRef.current.style.background = `radial-gradient(650px circle at ${glareX}% ${glareY}%, ${glowColor}, transparent 42%)`;
      }

      if (
        isHovered ||
        Math.abs(currentRotateX) > 0.04 ||
        Math.abs(currentRotateY) > 0.04 ||
        Math.abs(currentScale - 1) > 0.002
      ) {
        rafId.current = requestAnimationFrame(updateTransform);
      } else {
        card.style.transform = '';
        card.style.willChange = 'auto';
      }
    };

    const handlePointerMove = (e) => {
      // Avoid sticky hover-tilt artifacts on coarse touch pointers
      if (e.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      targetRotateX = ((y - centerY) / centerY) * -maxTilt;
      targetRotateY = ((x - centerX) / centerX) * maxTilt;
      targetScale = scale;

      glareX = (x / rect.width) * 100;
      glareY = (y / rect.height) * 100;
      glareOpacity = 0.18;

      if (!isHovered) {
        isHovered = true;
        card.style.willChange = 'transform';
        cancelAnimationFrame(rafId.current);
        rafId.current = requestAnimationFrame(updateTransform);
      }
    };

    const handlePointerLeave = () => {
      isHovered = false;
      targetRotateX = 0;
      targetRotateY = 0;
      targetScale = 1;
      glareOpacity = 0;
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(updateTransform);
    };

    card.addEventListener('pointermove', handlePointerMove, { passive: true });
    card.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    return () => {
      card.removeEventListener('pointermove', handlePointerMove);
      card.removeEventListener('pointerleave', handlePointerLeave);
      cancelAnimationFrame(rafId.current);
    };
  }, [maxTilt, scale, glowColor]);

  return (
    <div
      ref={cardRef}
      className={`relative ${className}`}
      style={{
        perspective: 1100,
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      {children}

      {/* Mouse-following border glow */}
      {borderGlow && (
        <div
          ref={borderRef}
          className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-500 z-20"
          style={{
            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            maskComposite: 'exclude',
            WebkitMaskComposite: 'xor',
            padding: '1px',
          }}
        />
      )}

      {/* Glare overlay */}
      {glare && (
        <div
          ref={glareRef}
          className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden transition-opacity duration-300 z-30 opacity-0"
        />
      )}
    </div>
  );
}
