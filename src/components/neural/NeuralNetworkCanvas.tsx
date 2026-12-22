"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface NeuralNetworkCanvasProps {
  mode?: "intro" | "ambient";
  expanding?: boolean;
  className?: string;
}

interface NodeState {
  baseX: number;
  baseY: number;
  baseZ: number;
  x: number;
  y: number;
  z: number;
  phase: number;
  speed: number;
  radius: number;
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function createGlowTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.25, "rgba(255,255,255,0.75)");
    grad.addColorStop(0.6, "rgba(220,225,235,0.18)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function NeuralNetworkCanvas({
  mode = "intro",
  expanding = false,
  className = "",
}: NeuralNetworkCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const fallbackCanvasRef = useRef<HTMLCanvasElement>(null);
  const expandingRef = useRef(expanding);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    expandingRef.current = expanding;
  }, [expanding]);

  // WebGL Three.js implementation
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!detectWebGL()) {
      setUseFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setUseFallback(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 1000);
    camera.position.z = mode === "intro" ? 34 : 40;

    const isMobile = width < 768;
    const nodeCount =
      mode === "intro" ? (isMobile ? 68 : 115) : isMobile ? 42 : 68;
    const maxDistance = mode === "intro" ? 8.6 : 9.4;

    const nodes: NodeState[] = [];
    const spreadX = mode === "intro" ? 26 : 30;
    const spreadY = mode === "intro" ? 16 : 17;
    const spreadZ = 14;

    for (let i = 0; i < nodeCount; i++) {
      // Organic ellipsoid distribution
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = Math.cbrt(Math.random());
      const baseX = Math.sin(phi) * Math.cos(theta) * spreadX * 0.62 * r;
      const baseY = Math.sin(phi) * Math.sin(theta) * spreadY * 0.62 * r;
      const baseZ = Math.cos(phi) * spreadZ * 0.62 * r;

      nodes.push({
        baseX,
        baseY,
        baseZ,
        x: baseX,
        y: baseY,
        z: baseZ,
        phase: Math.random() * Math.PI * 2,
        speed: 0.25 + Math.random() * 0.45,
        radius: 0.4 + Math.random() * 0.85,
      });
    }

    // Points geometry
    const pointPositions = new Float32Array(nodeCount * 3);
    const pointGeometry = new THREE.BufferGeometry();
    pointGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(pointPositions, 3)
    );

    const glowTexture = createGlowTexture();
    const pointMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: mode === "intro" ? 0.68 : 0.48,
      map: glowTexture,
      transparent: true,
      opacity: mode === "intro" ? 0.92 : 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const pointsMesh = new THREE.Points(pointGeometry, pointMaterial);
    scene.add(pointsMesh);

    // LineSegments geometry (pre-allocated)
    const maxSegments = (nodeCount * (nodeCount - 1)) / 2;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineColors = new Float32Array(maxSegments * 6);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3)
    );
    lineGeometry.setAttribute(
      "color",
      new THREE.BufferAttribute(lineColors, 3)
    );

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: mode === "intro" ? 0.65 : 0.34,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(linesMesh);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };
    let expandProgress = 0;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.targetX = nx * 16;
      pointer.targetY = ny * 10;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      const elapsed = (now - startTime) * 0.001;

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      if (expandingRef.current) {
        expandProgress = Math.min(1, expandProgress + 0.022);
      }

      const easeExpand = 1 - Math.pow(1 - expandProgress, 3);
      const scaleFactor = 1 + easeExpand * 1.9;

      // Update node positions
      for (let i = 0; i < nodeCount; i++) {
        const n = nodes[i];
        const driftX = Math.sin(elapsed * n.speed + n.phase) * n.radius;
        const driftY = Math.cos(elapsed * n.speed * 0.85 + n.phase) * n.radius;
        const driftZ = Math.sin(elapsed * n.speed * 0.65 + n.phase * 1.3) * n.radius * 0.8;

        let nx = (n.baseX + driftX) * scaleFactor;
        let ny = (n.baseY + driftY) * scaleFactor;
        const nz = (n.baseZ + driftZ) * scaleFactor;

        if (pointer.active && !reducedMotion) {
          const dx = pointer.x - nx;
          const dy = pointer.y - ny;
          const distSq = dx * dx + dy * dy;
          const influenceRadius = 110;
          if (distSq < influenceRadius && distSq > 0.001) {
            const force = (1 - distSq / influenceRadius) * 1.35;
            nx += dx * force * 0.14;
            ny += dy * force * 0.14;
          }
        }

        n.x = nx;
        n.y = ny;
        n.z = nz;

        pointPositions[i * 3] = nx;
        pointPositions[i * 3 + 1] = ny;
        pointPositions[i * 3 + 2] = nz;
      }

      pointGeometry.attributes.position.needsUpdate = true;

      // Update synaptic connections
      let segmentIndex = 0;
      const effectiveMaxDist = maxDistance * (1 + easeExpand * 0.75);
      const maxDistSq = effectiveMaxDist * effectiveMaxDist;

      for (let i = 0; i < nodeCount; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodeCount; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dz = a.z - b.z;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            let alpha = 1 - dist / effectiveMaxDist;
            alpha = alpha * alpha;

            // Boost luminosity near cursor
            if (pointer.active) {
              const mx = (a.x + b.x) * 0.5 - pointer.x;
              const my = (a.y + b.y) * 0.5 - pointer.y;
              const pDist = Math.sqrt(mx * mx + my * my);
              if (pDist < 9) {
                alpha = Math.min(1, alpha + (1 - pDist / 9) * 0.55);
              }
            }

            // Subtle traveling pulse
            const pulse =
              0.82 + 0.18 * Math.sin(elapsed * 2.2 + (a.phase + b.phase) * 0.5);
            const brightness = Math.min(1, alpha * pulse * (1 + easeExpand * 0.45));

            const offset = segmentIndex * 6;
            linePositions[offset] = a.x;
            linePositions[offset + 1] = a.y;
            linePositions[offset + 2] = a.z;
            linePositions[offset + 3] = b.x;
            linePositions[offset + 4] = b.y;
            linePositions[offset + 5] = b.z;

            lineColors[offset] = brightness;
            lineColors[offset + 1] = brightness;
            lineColors[offset + 2] = brightness;
            lineColors[offset + 3] = brightness;
            lineColors[offset + 4] = brightness;
            lineColors[offset + 5] = brightness;

            segmentIndex++;
          }
        }
      }

      lineGeometry.setDrawRange(0, segmentIndex * 2);
      lineGeometry.attributes.position.needsUpdate = true;
      lineGeometry.attributes.color.needsUpdate = true;

      // Subtle camera parallax & expansion zoom
      const baseZ = mode === "intro" ? 34 : 40;
      camera.position.x = pointer.x * 0.11;
      camera.position.y = pointer.y * 0.11;
      camera.position.z = baseZ - easeExpand * 18;
      camera.lookAt(0, 0, 0);

      scene.rotation.y = elapsed * 0.025;
      scene.rotation.x = Math.sin(elapsed * 0.04) * 0.06;

      renderer.render(scene, camera);

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(startTime);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
      pointGeometry.dispose();
      pointMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      glowTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode]);

  // Canvas 2D fallback when WebGL is unavailable
  useEffect(() => {
    if (!useFallback) return;
    const canvas = fallbackCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const count = mode === "intro" ? 64 : 40;
    const pts = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
    }));

    const pointer = { x: -999, y: -999 };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onResize = () => {
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = 155;

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (mode === "intro" ? 0.32 : 0.18);
            ctx.strokeStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        const pDist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        const radius = pDist < 120 ? 2.4 : 1.4;
        ctx.fillStyle = pDist < 120 ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.5)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
    };
  }, [useFallback, mode]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {useFallback ? (
        <canvas ref={fallbackCanvasRef} className="h-full w-full" />
      ) : null}
    </div>
  );
}
