"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface Marquee3DProps {
  items?: string[];
  className?: string;
}

export default function Marquee3D({
  items = [
    "HANDGEMACHT",
    "REGIONALE ZUTATEN",
    "OHNE KÜNSTLICHE ZUSÄTZE",
    "STEINOFENKRUSTE",
    "TÄGLICH FRISCH",
    "SEIT 2024",
    "ECHTES HANDWERK",
  ],
  className = "w-full h-16 sm:h-20 relative overflow-hidden bg-primary",
}: Marquee3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animId: number;

    // 1. Scene & Orthographic Camera
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.z = 2;

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    const updateSize = () => {
      const w = container.clientWidth || window.innerWidth || 800;
      const h = container.clientHeight || 70;
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    updateSize();
    container.appendChild(renderer.domElement);

    // 3. Crisp High-Resolution Canvas Texture
    const textCanvas = document.createElement("canvas");
    textCanvas.width = 4096;
    textCanvas.height = 160;
    const ctx = textCanvas.getContext("2d")!;

    // Warm Baker Ribbon Background
    ctx.fillStyle = "#7A4822";
    ctx.fillRect(0, 0, textCanvas.width, textCanvas.height);

    // Golden accent lines top & bottom
    ctx.fillStyle = "rgba(196, 131, 66, 0.5)";
    ctx.fillRect(0, 0, textCanvas.width, 4);
    ctx.fillRect(0, textCanvas.height - 4, textCanvas.width, 4);

    // Text configuration
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 52px system-ui, -apple-system, sans-serif";
    ctx.textBaseline = "middle";

    const singleBlock = items.map((t) => `${t}   ✦   `).join("");
    const repeatedText = (singleBlock + "   ").repeat(4);
    ctx.fillText(repeatedText, 30, textCanvas.height / 2 + 2);

    const texture = new THREE.CanvasTexture(textCanvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.repeat.set(1, 1);
    texture.needsUpdate = true;

    // 4. Custom 3D Wave Shader Plane (Garantierte Sichtbarkeit)
    const vertexShader = `
      varying vec2 vUv;
      uniform float uTime;
      void main() {
        vUv = uv;
        vec3 pos = position;
        // 3D S-Curve Wave Motion
        pos.y += sin(pos.x * 3.5 + uTime * 2.0) * 0.08;
        pos.z += cos(pos.x * 2.5 + uTime * 1.5) * 0.15;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `;

    const fragmentShader = `
      varying vec2 vUv;
      uniform sampler2D uTexture;
      uniform float uOffset;
      uniform float uTime;

      void main() {
        vec2 uv = vUv;
        uv.x = fract(uv.x + uOffset);
        vec4 col = texture2D(uTexture, uv);

        // 3D Subtle lighting highlight based on wave
        float light = sin(vUv.x * 4.0 + uTime * 2.0) * 0.12;
        col.rgb += light;

        gl_FragColor = col;
      }
    `;

    const uniforms = {
      uTexture: { value: texture },
      uOffset: { value: 0 },
      uTime: { value: 0 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: false,
    });

    const geometry = new THREE.PlaneGeometry(2.2, 2.0, 64, 16);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.z = -0.015; // leichte Neigung
    scene.add(mesh);

    // 5. Speed & Hover Interaction
    let offset = 0;
    let speed = 0.0006;
    let targetSpeed = 0.0006;

    const handleMouseEnter = () => {
      targetSpeed = 0.0015;
    };
    const handleMouseLeave = () => {
      targetSpeed = 0.0006;
    };

    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);

    // 6. Animation Loop
    const clock = new THREE.Clock();
    const render = () => {
      const elapsedTime = clock.getElapsedTime();
      speed += (targetSpeed - speed) * 0.05;
      offset += speed;

      uniforms.uTime.value = elapsedTime;
      uniforms.uOffset.value = offset;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(render);
    };

    render();

    // 7. Resize Handler
    const handleResize = () => {
      if (!container) return;
      updateSize();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, [items]);

  return (
    <div
      ref={mountRef}
      className={`w-full relative select-none cursor-pointer ${className}`}
      style={{ minHeight: "60px", display: "block" }}
    />
  );
}
