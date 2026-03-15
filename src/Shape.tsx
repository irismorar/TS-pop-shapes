import type { ShapeType } from "./createShape";

type Props = {
  shape: ShapeType;
  onPopShape: (shape: ShapeType) => void;
};

export function Shape({ shape, onPopShape }: Props) {
  return (
    <div
      className={`shape ${shape.shapeForm}`}
      style={{ left: `${shape.x}px`, top: `${shape.y}px` }}
      onClick={() => onPopShape(shape)}
    ></div>
  );
}
