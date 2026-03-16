export type ShapeType = {
  id: string;
  shapeForm: string;
  x: number;
  y: number;
  points: number;
};
const shapesType: ("circle" | "square")[] = ["circle", "square"];
const scoreDictionary = {
  circle: 5,
  square: 7,
};

export function createShape(): ShapeType {
  const shapeForm = getShapeType();
  return {
    id: crypto.randomUUID(),
    shapeForm,
    x: Math.random() * (window.innerWidth - 55),
    y: Math.random() * (window.innerHeight - 55),
    points: scoreDictionary[shapeForm],
  };
}

function getShapeType() {
  return shapesType[Math.floor(Math.random() * shapesType.length)];
}
