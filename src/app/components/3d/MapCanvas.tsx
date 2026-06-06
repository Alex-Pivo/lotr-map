'use client';

import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import MapPlane from './MapPlane';
import SceneCamera from './SceneCamera'; // Импортируем нашу камеру

interface MapCanvasProps {
  onIntroComplete: () => void;
}

export default function MapCanvas({ onIntroComplete }: MapCanvasProps) {
  return (
    <div className="fixed inset-0 z-0 w-screen h-screen bg-black">
      {/* Стартовая позиция камеры установлена высоко [0, 20, 0] */}
      <Canvas camera={{ position: [0, 20, 0], fov: 50 }}>
        
        <ambientLight intensity={1.2} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        
        <MapPlane />
        
        {/* Управляет камерой */}
        <SceneCamera onIntroComplete={onIntroComplete} />
        
        <Environment preset="sunset" />
      </Canvas>
    </div>
  );
}