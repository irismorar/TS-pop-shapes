import "./App.css";
import { Shape } from "./Shape";
import { useShapes } from "./useShapes";

export default function App() {
  const {
    shapes,
    page,
    isPaused,
    score,
    totalSecondsRemaining,
    popShape,
    togglePause,
    setPage,
    restart,
  } = useShapes();

  return (
    <section className="game-container">
      {isPaused && <div className="pause-box">Pause</div>}
      {page === "tutorial" && (
        <section className="tutorial-box">
          <h1>Hey, famous!</h1>
          In order to beat the Shape Master you need to have a score higher than{" "}
          <span style={{ color: "hsl(0, 0%, 100%)" }}>250</span> at the end of
          the battle.
          <br />
          Whatch out: the battle only lasts{" "}
          <span style={{ color: "hsl(0, 0%, 100%)" }}>30</span> seconds!
          <br /> <br /> Crack on!
          <div>
            <button
              className="start-game-button"
              onClick={() => {
                setPage("play");
              }}
            >
              Play
            </button>
          </div>
        </section>
      )}
      {page === "play" && (
        <>
          <span className="timer">{totalSecondsRemaining}</span>
          {shapes.map((shape) => {
            return <Shape key={shape.id} shape={shape} onPopShape={popShape} />;
          })}
          <div className="side-box">
            <div>Score: {score}</div>
            <button onClick={() => togglePause()}>
              {isPaused ? "Unpause" : "Pause"}
            </button>
          </div>
        </>
      )}
      {page === "win" && (
        <section className="finish-message-box">
          Winner detected!
          <br />
          Ego level increasing...
        </section>
      )}
      {page === "lose" && (
        <section className="finish-message-box">
          <div>You lost.</div>
          <div>The restart button is judging you!</div>
          <button onClick={() => restart()}>Restart</button>
        </section>
      )}
    </section>
  );
}
