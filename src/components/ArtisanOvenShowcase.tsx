"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * ArtisanOvenShowcase:
 * Anspruchsvolle interaktive 3D-Bäcker-Animation.
 * - 3D Brotlaib mit lebendigen Einschnitten (Scores), Krusten-Glanz und Partikel-Mehlstaub.
 * - Interaktives 360°-Ziehen / Drehen mit Trägheit (Inertia damping).
 * - Animierte warme Ofenglut & schwebende Mehlpartikel.
 * - Umschaltbare Perspektiven (Kruste, Backhitze, Porung).
 */
export default function ArtisanOvenShowcase() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeMode, setActiveMode] = useState<"crust" | "glow" | "crumb">("crust");

  const modeRef = useRef(activeMode);
  useEffect(() => {
    modeRef.current = activeMode;
  }, [activeMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // ── 1. Scene, Camera, Renderer ─────────────────────────
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 2.5, 7.5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // ── 2. Lights (Artisan Warm Stone Oven Lighting) ────────
    const ambientLight = new THREE.AmbientLight(0xffecd2, 0.9);
    scene.add(ambientLight);

    // Warm oven front light
    const frontLight = new THREE.DirectionalLight(0xffe8cf, 1.8);
    frontLight.position.set(5, 8, 6);
    scene.add(frontLight);

    // Golden crust rim light
    const rimLight = new THREE.DirectionalLight(0xd48f4e, 2.2);
    rimLight.position.set(-6, -2, -4);
    scene.add(rimLight);

    // Glowing oven base light (Fireside stone hearth)
    const hearthGlow = new THREE.PointLight(0xff6e1a, 2.5, 12);
    hearthGlow.position.set(0, -3.5, 1);
    scene.add(hearthGlow);

    // ── 3. Bread Group & Geometry (Sculpted Sourdough Loaf) ─
    const breadGroup = new THREE.Group();
    scene.add(breadGroup);

    // Base bread geometry: Spheroid modified for rustic organic form
    const breadGeo = new THREE.SphereGeometry(1.8, 64, 48);
    breadGeo.scale(1.4, 0.85, 1.05);

    // Procedural deform for organic artisan loaf shape
    const pos = breadGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      // Flatten bottom slightly for bread sitting on baking stone
      if (y < -0.4) {
        y *= 0.65;
      }

      // Add gentle organic bumpiness
      const noise = Math.sin(x * 3.5) * Math.cos(z * 3.5) * 0.08;
      x += noise;
      z += noise;

      pos.setXYZ(i, x, y, z);
    }
    breadGeo.computeVertexNormals();

    // Procedural Crust Texture
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d")!;

    // Base crust color
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, "#7A4822");
    grad.addColorStop(0.35, "#C48342");
    grad.addColorStop(0.7, "#5c3315");
    grad.addColorStop(1, "#3c200c");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Flour dust splatters on top
    for (let i = 0; i < 450; i++) {
      const px = Math.random() * 512;
      const py = Math.random() * 512;
      const pr = 1 + Math.random() * 3.5;
      ctx.fillStyle = `rgba(245, 238, 226, ${0.15 + Math.random() * 0.45})`;
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
    }

    const crustTexture = new THREE.CanvasTexture(canvas);

    const breadMat = new THREE.MeshStandardMaterial({
      map: crustTexture,
      roughness: 0.68,
      metalness: 0.08,
      color: new THREE.Color("#d49052"),
    });

    const breadMesh = new THREE.Mesh(breadGeo, breadMat);
    breadGroup.add(breadMesh);

    // ── 4. Artisanal Score Marks (Baker's Scoring / Krusteneinschnitte) ──
    const scoreGroup = new THREE.Group();
    for (let j = -2; j <= 2; j++) {
      const curve = new THREE.CubicBezierCurve3(
        new THREE.Vector3(j * 0.65 - 0.2, 0.8, -0.6),
        new THREE.Vector3(j * 0.65, 0.95, -0.1),
        new THREE.Vector3(j * 0.65 + 0.1, 0.85, 0.4),
        new THREE.Vector3(j * 0.65 + 0.3, 0.7, 0.7)
      );
      const scoreGeo = new THREE.TubeGeometry(curve, 24, 0.045, 8, false);
      const scoreMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color("#f1d5ad"),
        roughness: 0.9,
      });
      const scoreMesh = new THREE.Mesh(scoreGeo, scoreMat);
      scoreGroup.add(scoreMesh);
    }
    breadGroup.add(scoreGroup);

    // ── 5. Swirling Golden Hearth & Flour Dust Particles ─────
    const pCount = 140;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    const pVelo = new Float32Array(pCount * 3);

    for (let k = 0; k < pCount; k++) {
      pPos[k * 3] = (Math.random() - 0.5) * 8;
      pPos[k * 3 + 1] = (Math.random() - 0.5) * 5;
      pPos[k * 3 + 2] = (Math.random() - 0.5) * 6;

      pVelo[k * 3] = (Math.random() - 0.5) * 0.005;
      pVelo[k * 3 + 1] = 0.003 + Math.random() * 0.008; // float upward
      pVelo[k * 3 + 2] = (Math.random() - 0.5) * 0.005;
    }

    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.12,
      color: new THREE.Color("#fce3b8"),
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ── 6. Interactive Drag & Orbit Interaction ─────────────
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let velX = 0;
    let velY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;

      velX = deltaX * 0.007;
      velY = deltaY * 0.007;

      breadGroup.rotation.y += velX;
      breadGroup.rotation.x += velY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // ── 7. Animation Loop ──────────────────────────────────
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Inertia & Auto-Gentle Rotation
      if (!isDragging) {
        velX *= 0.94;
        velY *= 0.94;
        breadGroup.rotation.y += velX + 0.004;
        breadGroup.rotation.x += velY;
      }

      // Floating breathing motion
      breadGroup.position.y = Math.sin(elapsed * 1.6) * 0.12;

      // Dynamic Hearth fire flicker
      hearthGlow.intensity = 2.4 + Math.sin(elapsed * 7) * 0.5 + Math.cos(elapsed * 13) * 0.3;

      // Mode switch reactive colors
      if (modeRef.current === "glow") {
        hearthGlow.color.setHex(0xff4a00);
        breadMat.color.setHex(0xe08b43);
      } else if (modeRef.current === "crumb") {
        hearthGlow.color.setHex(0xffaa44);
        breadMat.color.setHex(0xf3d29f);
      } else {
        hearthGlow.color.setHex(0xff6e1a);
        breadMat.color.setHex(0xd49052);
      }

      // Animate floating flour / oven ember dust
      const pArray = particles.geometry.attributes.position.array as Float32Array;
      for (let k = 0; k < pCount; k++) {
        pArray[k * 3] += pVelo[k * 3];
        pArray[k * 3 + 1] += pVelo[k * 3 + 1];
        pArray[k * 3 + 2] += pVelo[k * 3 + 2];

        // Wrap particles
        if (pArray[k * 3 + 1] > 3) {
          pArray[k * 3 + 1] = -2.5;
          pArray[k * 3] = (Math.random() - 0.5) * 8;
        }
      }
      particles.geometry.attributes.position.needsUpdate = true;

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
      cancelAnimationFrame(animId);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      breadGeo.dispose();
      breadMat.dispose();
      crustTexture.dispose();
      pGeo.dispose();
      pMat.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[520px] rounded-3xl overflow-hidden bg-gradient-to-b from-[#1C120B] via-[#2D1B11] to-[#120B07] border border-sand/30 shadow-2xl flex flex-col justify-between p-6 select-none">
      {/* 3D WebGL Canvas Mount */}
      <div
        ref={mountRef}
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
        title="Klicken & Ziehen zum 360° Drehen"
      />

      {/* Top Floating Badge */}
      <div className="relative z-20 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-amber-200">
            3D Steinofen Interaktion
          </span>
        </div>
        <span className="text-xs text-white/50 tracking-wider">
          ↺ Ziehen zum Drehen
        </span>
      </div>

      {/* Bottom Mode Switcher Controls */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10 bg-black/20 backdrop-blur-md -mx-6 -mb-6 p-6 rounded-b-3xl">
        <div>
          <p className="text-white font-serif text-lg font-bold">Natursauerteig-Laib</p>
          <p className="text-white/60 text-xs">24h Teigführung · Handgekerbt · 240°C Steinofen</p>
        </div>

        <div className="flex items-center gap-2">
          {[
            { id: "crust", label: "Kruste" },
            { id: "glow", label: "Ofenglut" },
            { id: "crumb", label: "Krume" },
          ].map((mode) => (
            <button
              key={mode.id}
              onClick={() => setActiveMode(mode.id as any)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-full uppercase tracking-wider transition-all duration-300 ${
                activeMode === mode.id
                  ? "bg-primary text-white shadow-lg shadow-primary/40 scale-105"
                  : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
