"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Pause, Play, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { buildProductModel } from "@/components/product3d/buildProductModel";

interface Product3DViewerProps {
  slug: string;
  name: string;
  fallbackSrc: string;
  className?: string;
}

export function Product3DViewer({
  slug,
  name,
  fallbackSrc,
  className = "",
}: Product3DViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const defaultCamRef = useRef<{ pos: [number, number, number]; target: [number, number, number] }>({
    pos: [2.6, 2.2, 3.8],
    target: [0, 0.6, 0],
  });

  const [autoRotate, setAutoRotate] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 375;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const { group, cameraPosition, target } = buildProductModel(slug);
    defaultCamRef.current = { pos: cameraPosition, target };
    scene.add(group);

    // Subtle soft studio floor shadow receiver
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.ShadowMaterial({ opacity: 0.14 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.02;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // Crisp minimal studio lighting rig (warm key + cool fill + rim)
    const hemi = new THREE.HemisphereLight(0xffffff, 0xd8dde6, 0.95);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff9f0, 1.8);
    keyLight.position.set(5, 8, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe4eeff, 0.75);
    fillLight.position.set(-5, 3, -3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.55);
    rimLight.position.set(0, 4, -6);
    scene.add(rimLight);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    camera.position.set(...cameraPosition);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.0;
    controls.maxDistance = 8.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 1.6;
    controls.update();
    controlsRef.current = controls;

    // Pause hint flicker smoothly when dragging
    const stopAutoRotate = () => {
      if (controls.autoRotate) {
        controls.autoRotate = false;
        setAutoRotate(false);
      }
    };
    controls.addEventListener("start", stopAutoRotate);

    let rafId = 0;
    const renderLoop = () => {
      rafId = window.requestAnimationFrame(renderLoop);
      controls.update();
      renderer.render(scene, camera);
    };
    renderLoop();

    const observer = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    observer.observe(container);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      controls.removeEventListener("start", stopAutoRotate);
      controls.dispose();
      controlsRef.current = null;
      cameraRef.current = null;

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const mat of mats) {
            if ("map" in mat && mat.map instanceof THREE.Texture) {
              mat.map.dispose();
            }
            mat.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
    // Intentionally rebuild only when product slug changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const handleReset = () => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    cam.position.set(...defaultCamRef.current.pos);
    ctrl.target.set(...defaultCamRef.current.target);
    ctrl.update();
  };

  const handleZoom = (factor: number) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    const offset = cam.position.clone().sub(ctrl.target);
    const nextLen = THREE.MathUtils.clamp(offset.length() * factor, 2.0, 8.5);
    offset.setLength(nextLen);
    cam.position.copy(ctrl.target).add(offset);
    ctrl.update();
  };

  if (webglFailed) {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center bg-[#F4F5F7] ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={fallbackSrc}
          alt={name}
          className="h-full w-full object-contain p-4"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-slate-600 shadow-sm">
          3D preview unavailable on this device
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative h-full w-full select-none overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#FFFFFF_0%,#F1F3F6_68%,#E6EAF0_100%)] ${className}`}
      aria-label={`Interactive 3D view of ${name}`}
    >
      {/* Subtle 3D canvas host */}
      <div
        ref={containerRef}
        className="h-full w-full cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Minimal drag hint */}
      <div className="pointer-events-none absolute left-3.5 bottom-3.5 hidden items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/85 px-3 py-1 text-[10.5px] font-medium text-slate-600 shadow-sm backdrop-blur-sm sm:inline-flex">
        <span>Drag to rotate · Scroll to zoom</span>
      </div>

      {/* Minimal interactive 3D controls */}
      <div className="absolute bottom-3.5 right-3.5 flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/95 p-1 shadow-sm backdrop-blur-sm">
        <button
          type="button"
          onClick={() => setAutoRotate((v) => !v)}
          aria-label={autoRotate ? "Pause 3D rotation" : "Auto-rotate 3D model"}
          title={autoRotate ? "Pause rotation" : "Auto-rotate"}
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
            autoRotate
              ? "bg-[#861B49] text-white"
              : "text-slate-600 hover:bg-slate-100 hover:text-[#111827]"
          }`}
        >
          {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
        <button
          type="button"
          onClick={() => handleZoom(0.82)}
          aria-label="Zoom in 3D view"
          title="Zoom in"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#111827]"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => handleZoom(1.22)}
          aria-label="Zoom out 3D view"
          title="Zoom out"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#111827]"
        >
          <ZoomOut className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset 3D camera angle"
          title="Reset view"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#111827]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
