"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface TwoImageThreeProps {
  image1: string;
  image2: string;
  className?: string;
}

export default function TwoImageThree({
  image1,
  image2,
  className = "w-full h-full min-h-[460px] rounded-3xl overflow-hidden",
}: TwoImageThreeProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationFrameId: number;
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0.1, 10);
    camera.position.z = 1;

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3. Texture Loader
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    const withBasePath = (src: string) =>
      src.startsWith("/") ? `${basePath}${src}` : src;
    const loader = new THREE.TextureLoader();
    const tex1 = loader.load(withBasePath(image1));
    const tex2 = loader.load(withBasePath(image2));

    tex1.minFilter = THREE.LinearFilter;
    tex1.generateMipmaps = false;
    tex2.minFilter = THREE.LinearFilter;
    tex2.generateMipmaps = false;

    // 4. Custom Shader Material mit Object-Fit Cover & Wave Morphing
    const uniforms = {
      uProgress: { value: 0 },
      uTexture1: { value: tex1 },
      uTexture2: { value: tex2 },
      uTime: { value: 0 },
      uIntensity: { value: 0.12 },
    };

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      uniform float uProgress;
      uniform float uTime;
      uniform float uIntensity;
      uniform sampler2D uTexture1;
      uniform sampler2D uTexture2;
      varying vec2 vUv;

      void main() {
        vec2 p = vUv;

        // Zusätzlicher Schutz: Sauberer Beschnitt oben & unten im UV-Raum (verhindert Rand-Artefakte)
        vec2 uv = vec2(p.x, clamp(p.y, 0.01, 0.99));

        // Sanfte Wellen-Verzerrung beim Übergang
        float wave = sin(uv.y * 10.0 + uTime * 2.5) * uIntensity * sin(uProgress * 3.14159);
        vec2 distortedUv = vec2(uv.x + wave, uv.y);

        vec4 t1 = texture2D(uTexture1, vec2(distortedUv.x, distortedUv.y + uProgress * 0.03));
        vec4 t2 = texture2D(uTexture2, vec2(distortedUv.x, distortedUv.y - (1.0 - uProgress) * 0.03));

        gl_FragColor = mix(t1, t2, uProgress);
      }
    `;

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
    });

    const geometry = new THREE.PlaneGeometry(1, 1);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // 5. Interaktiver State (Hover / Klick / Touch)
    let targetProgress = 0;
    let currentProgress = 0;

    const handleMouseEnter = () => {
      targetProgress = 1.0;
    };

    const handleMouseLeave = () => {
      targetProgress = 0.0;
    };

    const handleClick = () => {
      targetProgress = targetProgress === 0 ? 1.0 : 0.0;
    };

    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);
    container.addEventListener("click", handleClick);

    // 6. Animation Loop
    const clock = new THREE.Clock();
    const render = () => {
      const elapsedTime = clock.getElapsedTime();
      uniforms.uTime.value = elapsedTime;

      // Lerp für butterweichen Übergang
      currentProgress += (targetProgress - currentProgress) * 0.08;
      uniforms.uProgress.value = currentProgress;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // 7. Resize Event
    const handleResize = () => {
      if (!container) return;
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
      container.removeEventListener("click", handleClick);
      window.removeEventListener("resize", handleResize);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      tex1.dispose();
      tex2.dispose();
      renderer.dispose();
    };
  }, [image1, image2]);

  return (
    <div
      ref={mountRef}
      className={`relative cursor-pointer transition-transform duration-500 hover:scale-[1.01] ${className}`}
    >
      <div className="absolute bottom-4 left-4 z-20 pointer-events-none bg-black/40 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-white/20">
        Hover / Klick für 2. Ansicht
      </div>
    </div>
  );
}
