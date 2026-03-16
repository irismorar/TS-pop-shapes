import { useEffect, useRef } from "react";

export function useTimer(
  isPaused: boolean,
  page: string,
  totalSecondsRemaining: number,
  setPage: React.Dispatch<
    React.SetStateAction<"play" | "lose" | "tutorial" | "win">
  >,
  setTotalSecondsRemaining: React.Dispatch<React.SetStateAction<number>>,
) {
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (page === "play" && !isPaused) {
      timerRef.current = setInterval(() => {
        if (totalSecondsRemaining === 0) {
          setPage("lose");
          return;
        }
        setTotalSecondsRemaining((prev) => prev - 1);
      }, 1000);
    }

    return () => {
      if (timerRef.current === null) {
        return;
      }
      clearInterval(timerRef.current);
    };
  }, [
    isPaused,
    page,
    setPage,
    setTotalSecondsRemaining,
    totalSecondsRemaining,
  ]);
}
