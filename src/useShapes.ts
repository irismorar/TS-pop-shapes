import { useCallback, useState } from "react";
import type { ShapeType } from "./createShape";
import { usePauseGame } from "./usePauseGame";
import { useTimer } from "./useTimer";
import { useCreateShape } from "./useCreateShape";

export type Shapes = ShapeType[];

export function useShapes() {
  const [page, setPage] = useState<"tutorial" | "play" | "win" | "lose">(
    "tutorial",
  );
  const [shapes, setShapes] = useState<Shapes>([]);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [totalSecondsRemaining, setTotalSecondsRemaining] = useState(30);

  useCreateShape(isPaused, page, setShapes);
  useTimer(
    isPaused,
    page,
    totalSecondsRemaining,
    setPage,
    setTotalSecondsRemaining,
  );
  usePauseGame(setIsPaused);

  const popShape = useCallback(
    (poppedShape: ShapeType) => {
      if (isPaused) {
        return;
      }

      setScore((prevScore) => prevScore + poppedShape.points);

      const afterRemovingShape = shapes.filter((shape) => {
        return shape.id !== poppedShape.id;
      });
      setShapes(afterRemovingShape);

      if (score >= 250) {
        setPage("win");
      }
    },
    [isPaused, shapes, score],
  );

  const restart = useCallback(() => {
    setPage("tutorial");
    setTotalSecondsRemaining(30);
    setScore(0);
    setShapes([]);
  }, []);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  return {
    shapes,
    page,
    isPaused,
    score,
    totalSecondsRemaining,
    popShape,
    togglePause,
    setPage,
    restart,
  };
}
