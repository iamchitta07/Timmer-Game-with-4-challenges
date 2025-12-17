import { useRef } from "react";
import { useState } from "react";
import ResultModal from "./ResultModal";

const TimmerChallenge = ({ title, targetTime }) => {
    const timmer = useRef();
    const dialog = useRef();

    const [timeRemaining, setTimeRemaining] = useState(targetTime * 1000);

    const timmerActive = timeRemaining > 0 && timeRemaining < targetTime * 1000;

    if (timeRemaining <= 0) {
        clearInterval(timmer.current);
        dialog.current.open();
    }

    const handleReset = () => setTimeRemaining(targetTime * 1000);

    const handleStart = () => {
        timmer.current = setInterval(() => {
            setTimeRemaining((prev) => prev - 10);
        }, 10);
    };

    const handleStop = () => {
        dialog.current.open();
        clearInterval(timmer.current);
    };

    return (
        <>
            <ResultModal
                targetTime={targetTime}
                remainingTime={timeRemaining}
                ref={dialog}
                onReset={handleReset}
            />
            <section className="challenge">
                <h2>{title}</h2>
                <p className="challenge-time">
                    {targetTime} second{targetTime > 1 ? "s" : ""}
                </p>
                <p>
                    <button onClick={timmerActive ? handleStop : handleStart}>
                        {timmerActive ? "Stop" : "Start"}
                    </button>
                </p>
                <p className={timmerActive ? "active" : undefined}>
                    {" "}
                    {timmerActive ? "Time is running..." : "Timmer inactive"}
                </p>
            </section>
        </>
    );
};

export default TimmerChallenge;
