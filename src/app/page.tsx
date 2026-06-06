'use client';

import { useState } from 'react';
import MapCanvas from './components/3d/MapCanvas';

export default function Home() {
  // Флаг: закончилось ли интро
  const [introFinished, setIntroFinished] = useState(false);

  return (
    // Если интро не закончено, блокируем скролл через overflow-hidden
    <div className={`relative w-full ${introFinished ? 'h-[500vh]' : 'h-screen overflow-hidden'} bg-black`}>
      
      {/* Передаем функцию завершения интро в Canvas */}
      <MapCanvas onIntroComplete={() => setIntroFinished(true)} />

    </div>
  );
}