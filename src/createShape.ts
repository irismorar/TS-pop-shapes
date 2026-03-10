export type Shape = {
  id: string;
  shapeType: string;
  x: number;
  y: number;
  score: number;
};
const shapesType: ("circle" | "square")[] = ["circle", "square"];
const scoreDictionary = {
  circle: 5,
  square: 10,
};

export function createShape(): Shape {
  const shapeType = getShapeType();
  return {
    id: crypto.randomUUID(),
    shapeType,
    x: Math.random() * (window.innerWidth - 40),
    y: Math.random() * (window.innerHeight - 40),
    score: scoreDictionary[shapeType],
  };
}

function getShapeType() {
  return shapesType[Math.floor(Math.random() * shapesType.length)];
}
