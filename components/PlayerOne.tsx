"use client"

import { useState } from "react";

const Counter = () => {
    console.log("PlayerOne rendering"); 

    const [playerOneCount, setPlayerOneCount] = useState(0);

    const handleClick = () => {
        setPlayerOneCount(playerOneCount + 1); 
        console.log("Player One Now has", playerOneCount, "points");
    }
    return(
          <div className="border rounded-lg p-4 bg-white">
            <p className="font-semibold text-lg">Player One: {playerOneCount}</p>
            <button onClick={handleClick} className="border rounded-lg p-1">Player One: +1</button>
        </div>   
    ); 
}
export default Counter; 