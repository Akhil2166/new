"use client";

import React, { useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Environment } from "@react-three/drei";
import * as THREE from "three";
import { useStore } from "@/lib/store";

function ToothModel() {
  const { scene } = useGLTF("/assets/3d/scene.gltf");
  const ref = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const scrollProgress = useStore((s) => s.scrollProgress);
  const initialY = useRef(0);

  useEffect(() => {
    if (!ref.current) return;
    const box = new THREE.Box3().setFromObject(ref.current);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    ref.current.position.sub(center);
    initialY.current = ref.current.position.y;

    scene.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material) {
        const mat = child.material as THREE.MeshStandardMaterial;
        if (!materialRef.current) {
          materialRef.current = mat;
          mat.transparent = true;
          mat.opacity = 0;
        }
      }
    });
  }, [scene]);

  useFrame((_, delta) => {
    if (!ref.current) return;

    const mat = materialRef.current;
    if (mat && mat.opacity < 1) {
      mat.opacity = Math.min(1, mat.opacity + delta * 0.5);
    }

    const t = scrollProgress;
    const wheel = window.innerWidth;

    const x = (wheel / 4) * Math.sin(1.17 * t * Math.PI * 4);
    const y = (window.innerHeight / 5) * Math.cos(0.87 * t * Math.PI * 4);
    const z = Math.sin(t * Math.PI * 2) * 0.5;

    ref.current.position.x = x;
    ref.current.position.y = y + initialY.current;
    ref.current.position.z = z;

    const baseScale = THREE.MathUtils.lerp(1.2, 0.6, t);
    ref.current.scale.setScalar(baseScale);

    ref.current.rotation.x = 0.1 + t * 1.75;
    ref.current.rotation.y = 0.4 + t * 3;
    ref.current.rotation.z = -0.15 + t * 1.5;
  });

  return <primitive ref={ref} object={scene} castShadow />;
}

export default function ToothScene({ className = "" }: { className?: string }) {
  return (
    <div className={`fixed inset-0 z-0 pointer-events-none ${className}`}>
      <Canvas
        shadows
        camera={{ position: [0, 0, 5.5], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
      >
        <Environment preset="city" />
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 6, 4]} intensity={1.5} castShadow />
        <pointLight position={[-3, 3, -3]} intensity={0.8} />
        <ToothModel />
      </Canvas>
    </div>
  );
}
