'use client';

import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, useTexture } from '@react-three/drei';
import * as THREE from 'three';

const CryptoGlobe = () => {
  const sphereRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += 0.001;
    }
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.0003;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={sphereRef} position={[0, 0, 0]}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshPhongMaterial
          emissive="#ffd700"
          emissiveIntensity={0.3}
          color="#1a1a1a"
          wireframe={false}
          shininess={100}
        />
      </mesh>
      
      {/* Rotating ring around globe */}
      <mesh rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[2.5, 0.05, 16, 32]} />
        <meshStandardMaterial emissive="#ffd700" emissiveIntensity={0.6} />
      </mesh>
      
      {/* Data point markers */}
      {[...Array(12)].map((_, i) => {
        const theta = (i / 12) * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        const x = 2 * Math.sin(phi) * Math.cos(theta);
        const y = 2 * Math.cos(phi);
        const z = 2 * Math.sin(phi) * Math.sin(theta);
        
        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial 
              emissive="#ffd700" 
              emissiveIntensity={0.8}
              color="#ffb500"
            />
          </mesh>
        );
      })}
    </group>
  );
};

interface CryptoGlobeCanvasProps {
  className?: string;
}

const CryptoGlobeCanvas: React.FC<CryptoGlobeCanvasProps> = ({ className = '' }) => {
  return (
    <div className={`crypto-globe-container ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.5} color="#ffffff" />
        <directionalLight position={[5, 3, 5]} intensity={1.2} color="#ffd700" />
        <pointLight position={[-5, -3, -5]} intensity={0.6} color="#ffb500" />
        <CryptoGlobe />
        <OrbitControls 
          autoRotate 
          autoRotateSpeed={2}
          enableZoom={false}
          enablePan={false}
        />
      </Canvas>
    </div>
  );
};

export default CryptoGlobeCanvas;
