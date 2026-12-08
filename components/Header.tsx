"use client"
import { useEffect } from "react";

export default function Header(){
    console.log("Header rendering"); 
     useEffect(() => {
    console.log("scoreboard mounted")
  }, [])
    return (
        <header className="flex justify-center font-bold text-5xl">
            <h1>
                Utlimate Lost and Found
            </h1>
        </header>
    );
}