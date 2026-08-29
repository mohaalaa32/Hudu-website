'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Builds a soft radial-glow sprite on a canvas at runtime, so the particle
// field needs no external image asset.
function createGlowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  gradient.addColorStop(0, 'rgba(255, 244, 214, 1)');
  gradient.addColorStop(0.35, 'rgba(228, 201, 120, 0.55)');
  gradient.addColorStop(1, 'rgba(228, 201, 120, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function ThreeBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.z = 12;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    // --- Particle field: warm floating "fireflies" ---
    const PARTICLE_COUNT = 420;
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const seeds = new Float32Array(PARTICLE_COUNT); // per-particle drift phase
    const scales = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      const radius = 6 + Math.random() * 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      positions[i * 3 + 2] = radius * Math.cos(phi) * 0.6 - 4;

      seeds[i] = Math.random() * Math.PI * 2;
      scales[i] = 0.4 + Math.random() * 1.1;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));

    const glowTexture = createGlowTexture();
    const material = new THREE.PointsMaterial({
      size: 0.5,
      map: glowTexture,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      color: new THREE.Color('#e4c978'),
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // A second, dimmer, farther layer for parallax depth.
    const backPositions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      const radius = 14 + Math.random() * 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      backPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      backPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      backPositions[i * 3 + 2] = radius * Math.cos(phi) * 0.6 - 10;
    }
    const backGeometry = new THREE.BufferGeometry();
    backGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(backPositions, 3)
    );
    const backMaterial = material.clone();
    backMaterial.opacity = 0.35;
    backMaterial.size = 0.35;
    backMaterial.color = new THREE.Color('#a79fc9');
    const backPoints = new THREE.Points(backGeometry, backMaterial);
    scene.add(backPoints);

    // --- Interaction state ---
    const pointer = { x: 0, y: 0 };
    const targetRotation = { x: 0, y: 0 };
    let scrollProgress = 0;

    const handlePointerMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const handleScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    const handleResize = () => {
      const { clientWidth, clientHeight } = mount;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight);
    };

    window.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    // --- Animation loop ---
    const clock = new THREE.Clock();
    let frameId;

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        targetRotation.x += (pointer.y * 0.15 - targetRotation.x) * 0.03;
        targetRotation.y += (pointer.x * 0.2 - targetRotation.y) * 0.03;

        points.rotation.x = targetRotation.x + Math.sin(elapsed * 0.05) * 0.03;
        points.rotation.y = targetRotation.y + elapsed * 0.015;
        backPoints.rotation.y = targetRotation.y * 0.5 + elapsed * 0.008;

        points.position.y = -scrollProgress * 2.2;
        backPoints.position.y = -scrollProgress * 1.1;
        camera.position.x += (targetRotation.y * 1.2 - camera.position.x) * 0.02;
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      geometry.dispose();
      backGeometry.dispose();
      material.dispose();
      backMaterial.dispose();
      glowTexture.dispose();
      renderer.dispose();

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}
