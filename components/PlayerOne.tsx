"use client"

import Link from "next/link";
import { useEffect, useState } from "react";


const PlayerOne = () => {
    console.log("PlayerOne rendering"); 

    const [playerOneCount, setPlayerOneCount] = useState(0);
    useEffect(() => {
        console.log(`Player one scored: ${playerOneCount}`)
    }, [playerOneCount])
    const handleClick = () => {
        setPlayerOneCount(playerOneCount + 1); 
        console.log("Component: Player One Now has", playerOneCount, "points");
    }
    console.log("PlayerTwo rendering"); 

    const [playerTwoCount, setPlayerTwoCount] = useState(0);

    useEffect(() => {
            console.log(`Player two scored: ${playerTwoCount}`)
        }, [playerTwoCount])

    const handleClickTwo = () => {
        setPlayerTwoCount(playerTwoCount + 1); 
        console.log("Player Two Now has", playerTwoCount, "points");
    }

    const resetOne = () =>{
       setPlayerOneCount(0);
       setPlayerTwoCount(0); 
    }
    return(
          <div >
            <section className="flex gap-12">
            <div className="border rounded-lg p-4 bg-white" >
            <p className="font-semibold text-lg">Player One: {playerOneCount}</p>
            <button onClick={handleClick} className="border rounded-lg p-1">Player One: +1</button>
           </div>
            <div className="border rounded-lg p-4 bg-white ">
            <p className="font-semibold text-lg">Player Two: {playerTwoCount}</p>
           
           <button onClick={handleClickTwo}  className="border rounded-lg p-1">Player Two: +1</button>
            </div>
          </section>
          <div className="flex justify-center">
            <button onClick={resetOne} className="h-fit mt-4  w-fit p-4 rounded-xl border-2 border-black bg-blue-200">Reset</button>
             <Link href="/rules" className="flex justify-center mx-4 w-fit p-4 mt-4 rounded-xl border-2 border-black bg-red-200 font-bold">RULES</Link>
        </div>
        </div>
           
    ); 
}
export default PlayerOne; 

    
