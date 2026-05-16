"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const Chain = () => {
  const chainRef = useRef<THREE.Group>(null);

  const chainGeometry = useMemo(() => {
    const geometry = new THREE.CylinderGeometry(0.1, 0.1, 1, 8);
    return geometry;
  }, []);

  const linkGeometry = useMemo(() => {
    const geometry = new THREE.SphereGeometry(0.15, 8, 8);
    return geometry;
  }, []);

  const chainMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#FFD700', metalness: 0.8, roughness: 0.2 }), []);
  const linkMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#FFD700', metalness: 0.9, roughness: 0.1 }), []);

  const chainLinks = useMemo(() => {
    const links = [];
    for (let i = 0; i < 20; i++) {
      links.push(
        <group key={i} position={[0, i * 1.2 - 10, -5]}>
          <mesh geometry={chainGeometry} material={chainMaterial} />
          <mesh position={[0, 0.6, 0]} geometry={linkGeometry} material={linkMaterial} />
          <mesh position={[0, -0.6, 0]} geometry={linkGeometry} material={linkMaterial} />
        </group>
      );
    }
    return links;
  }, [chainGeometry, linkGeometry, chainMaterial, linkMaterial]);

  return <group ref={chainRef}>{chainLinks}</group>;
};

const FallingCoins = () => {
  const coinsRef = useRef<THREE.InstancedMesh>(null);
  const count = 50;
  const tempObject = new THREE.Object3D();

  const coinGeometry = useMemo(() => new THREE.CylinderGeometry(0.5, 0.5, 0.1, 16), []);
  const coinMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#FFD700', metalness: 0.7, roughness: 0.3 }), []);

  const positions = useMemo(() => {
    const pos = [];
    for (let i = 0; i < count; i++) {
      pos.push({
        x: (Math.random() - 0.5) * 20,
        y: Math.random() * 20 + 10,
        z: (Math.random() - 0.5) * 10,
        speed: Math.random() * 0.02 + 0.01,
      });
    }
    return pos;
  }, []);

  useFrame(() => {
    if (coinsRef.current) {
      positions.forEach((pos, i) => {
        pos.y -= pos.speed;
        if (pos.y < -10) pos.y = 20;

        tempObject.position.set(pos.x, pos.y, pos.z);
        tempObject.rotation.x += 0.01;
        tempObject.rotation.y += 0.01;
        tempObject.updateMatrix();
        coinsRef.current!.setMatrixAt(i, tempObject.matrix);
      });
      coinsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return <instancedMesh ref={coinsRef} args={[coinGeometry, coinMaterial, count]} />;
};

const ThreeBackground = () => {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <Chain />
        <FallingCoins />
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;