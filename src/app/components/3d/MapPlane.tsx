'use client';

import { useTexture } from '@react-three/drei';
import { DoubleSide } from 'three';

export default function MapPlane() {

  const texture = useTexture('/assets/images/middle-earth-map.webp');

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[30, 20]} />
      <meshStandardMaterial 
        map={texture} 
        side={DoubleSide} 
        roughness={0.8} 
      />
    </mesh>
  );
}