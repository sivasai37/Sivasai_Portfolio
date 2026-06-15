'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Particles() {
  const ref = useRef<THREE.Points>(null);
  
  // Create random points in a sphere shape
  const [points] = useState(() => {
    const arr = new Float32Array(400 * 3);
    for (let i = 0; i < 400; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = Math.cbrt(Math.random()) * 3.0; // Radius
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  });

  useFrame((state) => {
    if (!ref.current) return;
    // Rotate slowly
    ref.current.rotation.x = state.clock.getElapsedTime() * 0.03;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    
    // React to mouse coordinates
    const targetX = state.pointer.x * 0.3;
    const targetY = state.pointer.y * 0.3;
    ref.current.position.x += (targetX - ref.current.position.x) * 0.05;
    ref.current.position.y += (targetY - ref.current.position.y) * 0.05;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={points} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#8b5cf6"
          size={0.06}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.5}
        />
      </Points>
    </group>
  );
}

function FloatingShapes() {
  const meshRef1 = useRef<THREE.Mesh>(null);
  const meshRef2 = useRef<THREE.Mesh>(null);
  const meshRef3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (meshRef1.current) {
      meshRef1.current.rotation.x = time * 0.15;
      meshRef1.current.rotation.y = time * 0.2;
      meshRef1.current.position.y = Math.sin(time * 0.4) * 0.15 + 1.0;
      meshRef1.current.position.x = Math.cos(time * 0.3) * 0.08 - 1.8;
    }
    if (meshRef2.current) {
      meshRef2.current.rotation.x = time * -0.15;
      meshRef2.current.rotation.y = time * 0.18;
      meshRef2.current.position.y = Math.cos(time * 0.5) * 0.15 - 1.0;
      meshRef2.current.position.x = Math.sin(time * 0.35) * 0.08 + 1.8;
    }
    if (meshRef3.current) {
      meshRef3.current.rotation.x = time * 0.1;
      meshRef3.current.rotation.z = time * 0.15;
      
      // Follow mouse cursor with a lag
      const targetX = state.pointer.x * 0.6;
      const targetY = state.pointer.y * 0.6;
      meshRef3.current.position.x += (targetX - meshRef3.current.position.x) * 0.04;
      meshRef3.current.position.y += (targetY - meshRef3.current.position.y) * 0.04;
    }
  });

  return (
    <>
      {/* Central Interactive Sphere */}
      <mesh ref={meshRef3} position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshStandardMaterial
          color="#6366f1"
          wireframe
          transparent
          opacity={0.25}
        />
      </mesh>
      
      {/* Small floating torus knot */}
      <mesh ref={meshRef1} position={[-1.8, 1, -1]}>
        <torusKnotGeometry args={[0.25, 0.08, 48, 6]} />
        <meshStandardMaterial
          color="#06b6d4"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Floating octahedron */}
      <mesh ref={meshRef2} position={[1.8, -1, -1]}>
        <octahedronGeometry args={[0.35]} />
        <meshStandardMaterial
          color="#8b5cf6"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0 h-full w-full opacity-50">
      <Canvas camera={{ position: [0, 0, 4.0], fov: 60 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <pointLight position={[8, 8, 8]} intensity={1.8} color="#8b5cf6" />
        <pointLight position={[-8, -8, -8]} intensity={1.2} color="#06b6d4" />
        <FloatingShapes />
        <Particles />
      </Canvas>
    </div>
  );
}
