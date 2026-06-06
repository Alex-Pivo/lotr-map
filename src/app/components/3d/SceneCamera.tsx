'use client';

import { useEffect, useRef } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { Vector3 } from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { locations } from '@/utils/coordinates';

// Регистрируем плагин скролла
gsap.registerPlugin(ScrollTrigger);

interface SceneCameraProps {
  onIntroComplete: () => void;
}

export default function SceneCamera({ onIntroComplete }: SceneCameraProps) {
  const { camera } = useThree();
  // Рефы для хранения текущих целевых значений
  const targetPosition = useRef(new Vector3(0, 20, 0)); // Откуда начинаем (высоко над картой)
  const targetLookAt = useRef(new Vector3(0, 0, 0));   // Куда смотрим в начале (центр карты)
  const currentLookAt = useRef(new Vector3(0, 0, 0));

  useEffect(() => {
    // 1. Анимация появления (Intro)
    // Стартовая позиция для скролла (до полета в Шир)
    const startScrollPos = new Vector3(0, 8, 8); 
    const startLookAt = new Vector3(0, 0, 0);

    const tl = gsap.timeline({
      onComplete: () => {
        onIntroComplete(); // Разрешаем скролл
        initScrollAnimation(); // Запускаем логику скролла
      }
    });

    // Анимируем наезд камеры
    tl.to(targetPosition.current, {
      x: startScrollPos.x,
      y: startScrollPos.y,
      z: startScrollPos.z,
      duration: 3,
      ease: 'power3.inOut'
    }, 0);

    // Функция инициализации скролла
    const initScrollAnimation = () => {
      // Здесь будет логика GSAP ScrollTrigger
      // Пока просто подготовим заглушку для полета в Шир (index 0)
      const shire = locations[0];
      
      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1, // Плавная привязка к скроллу
        onUpdate: (self) => {
          // self.progress идет от 0 до 1
          // Позже мы усложним математику, но пока пусть просто летит в Шир
          
          targetPosition.current.lerpVectors(
            startScrollPos, 
            new Vector3(...shire.cameraPos), 
            self.progress
          );
          
          targetLookAt.current.lerpVectors(
            startLookAt, 
            new Vector3(...shire.lookAt), 
            self.progress
          );
        }
      });
    };

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [onIntroComplete]);

  // Каждый кадр (60 FPS) обновляем позицию камеры и заставляем её смотреть в нужную точку
  useFrame(() => {
    // Плавно приближаем реальную камеру к целевой позиции (для мягкости)
    camera.position.lerp(targetPosition.current, 0.05);
    
    // Плавно меняем точку фокусировки
    currentLookAt.current.lerp(targetLookAt.current, 0.05);
    camera.lookAt(currentLookAt.current);
  });

  return null; // Этот компонент не рендерит геометрию, он только управляет камерой
}