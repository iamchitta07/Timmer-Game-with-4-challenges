import { useState, useRef } from "react";

export default function Player() {
    const playerName = useRef();

    const [enteredPlaterName, setEnteredPlaterName] = useState(null);

    const hanldeClick = () => {
        setEnteredPlaterName(playerName.current.value);
        playerName.current.value = "";
    };

    return (
        <section id="player">
            <h2>Welcome {enteredPlaterName ?? "unknown entity"} </h2>
            <p>
                <input
                    ref={playerName}
                    type="text"
                />
                <button onClick={hanldeClick}> Set Name</button>
            </p>
        </section>
    );
}
