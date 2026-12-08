import Header from "@/components/Header";
import PlayerOne from "@/components/PlayerOne";
import PlayerTwo from "@/components/PlayerTwo";
import Link from "next/link";



export default function Home() {

  
  return (
    <main  >
      <Header />
      <div className = "flex gap-15 justify-center pt-15 ">
      <PlayerOne /> 
      
      </div>
      
      
      
      </main>
  );
}
