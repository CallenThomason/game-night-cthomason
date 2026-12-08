"use client"

import Link from "next/link";
import { useEffect, useState } from "react";

const PlayerTwo = () => {
    console.log("PlayerTwo rendering"); 

    const [playerTwoCount, setPlayerTwoCount] = useState(0);

    useEffect(() => {
            console.log(`Player two scored: ${playerTwoCount}`)
        }, [playerTwoCount])

    const handleClick = () => {
        setPlayerTwoCount(playerTwoCount + 1); 
        console.log("Player Two Now has", playerTwoCount, "points");
    }

  
    return(
          <div className="border rounded-lg p-4 bg-white">
            <p className="font-semibold text-lg">Player Two: {playerTwoCount}</p>
            <button onClick={handleClick}  className="border rounded-lg p-1">Player Two: +1</button>
             <Link href="./rules" className="flex justify-center mx-auto w-fit p-4 mt-4 rounded-xl border-2 border-black bg-red-200 font-bold">RULES</Link>
        </div>   
    ); 
}
export default PlayerTwo; 