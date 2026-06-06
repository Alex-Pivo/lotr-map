export interface LocationPoint {
  id: string;
  title: string;
  // Позиция самой камеры в 3D пространстве [x, y, z]
  cameraPos: [number, number, number];
  // Точка на карте, куда объектив камеры направлен (фокус)
  lookAt: [number, number, number];
}

export const locations: LocationPoint[] = [
  {
    id: "shire",
    title: "Шир",
    cameraPos: [-4, 3, 0], // Ракурс камеры над Широм (сверху-сбоку)
    lookAt: [-4, 3, 0]     // Фокус на саму точку Шира
  },
  {
    id: "rivendell",
    title: "Ривенделл",
    cameraPos: [-1, 4, 3], // Ракурс камеры над Ривенделлом
    lookAt: [-1, 0, 0]     // Фокус на Ривенделл
  }
];