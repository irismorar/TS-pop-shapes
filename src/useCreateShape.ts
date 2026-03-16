import { useEffect, useRef } from "react";
import type { Shapes } from "./useShapes";
import { createShape } from "./createShape";

export function useCreateShape(
  isPaused: boolean,
  page: string,
  setShapes: (value: React.SetStateAction<Shapes>) => void,
) {
  const intervalRef = useRef<number | null>(null);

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
  }, [isPaused, page, setShapes]);
}
