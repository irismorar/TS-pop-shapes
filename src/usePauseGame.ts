import { useEffect } from "react";

export function usePauseGame(
  setIsPaused: React.Dispatch<React.SetStateAction<boolean>>,
) {
  useEffect(() => {
    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.key !== "p") {
        return;
      }
      setIsPaused((prev) => !prev);
    };
    document.addEventListener("keyup", handleKeyUp);

    return () => {
      document.removeEventListener("keyup", handleKeyUp);
    };
  }, [setIsPaused]);
}
