import { useCallback, useEffect, useRef, useState } from "react";
import { createShape } from "./createShape";
import type { Shape } from "./createShape";

type Shapes = Shape[];

export function useShapes() {
  const [page, setPage] = useState<"tutorial" | "play" | "finish">("tutorial");
  const [shapes, setShapes] = useState<Shapes>([]);
  const intervalRef = useRef<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const popShape = useCallback(
    (id: number) => {
      if (isPaused || page !== "play") {
        return;
      }
      setShapes((prev) => {
        return prev.filter((shape) => Number(shape.id) !== id);
      });
    },
    [isPaused, page],
  );

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  useEffect(() => {
    if (!isPaused && page === "play") {
      intervalRef.current = setInterval(() => {
        setShapes((prev) => {
          return [...prev, createShape()];
        });
      }, 500);
    }

    return () => {
      if (intervalRef.current === null) {
        return;
      }
      clearInterval(intervalRef.current);
    };
  }, [isPaused, page]);

  return {
    shapes,
    isPaused,
    popShape,
    togglePause,
  };
}
