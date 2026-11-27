"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface ThreeNavCanvasProps {
  scrolled: boolean;
}

export default function ThreeNavCanvas({ scrolled }: ThreeNavCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrolledRef = useRef(scrolled);

  useEffect(() => {
    scrolledRef.current = scrolled;
  }, [scrolled]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // ── Create warm golden glow dust particles ─────────────────────
    const particleCount = 75;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const initialPositions = new Float32Array(particleCount * 3);
    const speeds: number[] = [];
    const driftY: number[] = [];

    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 36;
      const y = (Math.random() - 0.5) * 4;
      const z = (Math.random() - 0.5) * 6;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      initialPositions[i * 3] = x;
      initialPositions[i * 3 + 1] = y;
      initialPositions[i * 3 + 2] = z;

      speeds.push(0.008 + Math.random() * 0.015);
      driftY.push((Math.random() - 0.5) * 0.003);
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // Particle sprite: soft warm golden flour / glow
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d")!;
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(225, 175, 105, 1)");
    grad.addColorStop(0.35, "rgba(196, 131, 66, 0.55)");
    grad.addColorStop(0.8, "rgba(196, 131, 66, 0.12)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);

    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
      size: 0.65,
      map: texture,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      opacity: 0.7,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // ── Interactive Cursor Follower Beam ───────────────────────────
    let mouseX = 0;
    let targetMouseX = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        const norm = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        targetMouseX = norm * 16;
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth cursor lerp
      mouseX += (targetMouseX - mouseX) * 0.08;

      const pos = particles.geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        // Float left-to-right gently
        pos[i3] += speeds[i];
        pos[i3 + 1] += Math.sin(elapsedTime * 1.5 + i) * 0.003 + driftY[i];

        // Wrap around horizontally
        if (pos[i3] > 18) {
          pos[i3] = -18;
          pos[i3 + 1] = initialPositions[i3 + 1];
        }

        // Particle attraction towards cursor position when close
        const dx = mouseX - pos[i3];
        if (Math.abs(dx) < 4) {
          pos[i3] += dx * 0.015;
        }
      }

      particles.geometry.attributes.position.needsUpdate = true;

      // Adjust opacity depending on scroll state
      material.opacity = scrolledRef.current ? 0.85 : 0.6;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      texture.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden z-0 transition-opacity duration-500"
      aria-hidden="true"
    />
  );
}
