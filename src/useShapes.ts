import { useCallback, useEffect, useRef, useState } from "react";
import { createShape } from "./createShape";
import type { ShapeType } from "./createShape";

type Shapes = ShapeType[];

export function useShapes() {
  const [page, setPage] = useState<"tutorial" | "play" | "win" | "lose">(
    "tutorial",
  );
  const [shapes, setShapes] = useState<Shapes>([]);
  const intervalRef = useRef<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [totalSecondsRemaining, setTotalSecondsRemaining] = useState(60);
  const timerRef = useRef<number | null>(null);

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

  useEffect(() => {
    if (page === "play" && !isPaused) {
      timerRef.current = setInterval(() => {
        if (totalSecondsRemaining === 0) {
          setPage("lose");
          return;
        }
        setTotalSecondsRemaining((prev) => prev - 1);
      }, 600);
    }

    return () => {
      if (timerRef.current === null) {
        return;
      }
      clearInterval(timerRef.current);
    };
  }, [isPaused, page, score, totalSecondsRemaining]);

  useEffect(() => {
    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.key === "p") {
        setIsPaused((prev) => !prev);
      }
    };
    document.addEventListener("keyup", handleKeyUp);

    return () => {
      document.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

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
    setTotalSecondsRemaining(60);
    setScore(0);
    setShapes([]);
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
