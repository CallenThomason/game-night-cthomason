"use client"

import { useState } from "react";

const Counter = () => {
    console.log("PlayerTwo rendering"); 

    const [playerTwoCount, setPlayerTwoCount] = useState(0);

    const handleClick = () => {
        setPlayerTwoCount(playerTwoCount + 1); 
        console.log("Player Two Now has", playerTwoCount, "points");
    }
    return(
          <div className="border rounded-lg p-4 bg-white">
            <p className="font-semibold text-lg">Player Two: {playerTwoCount}</p>
            <button onClick={handleClick}  className="border rounded-lg p-1">Player Two: +1</button>
        </div>   
    ); 
}
export default Counter; 