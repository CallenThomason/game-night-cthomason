import Link from "next/link"

const rules = () => {
    return(
        <main className="flex flex-col justify-center mx-auto">
            <h1 className="flex justify-center  font-extrabold text-7xl text-red-600 pb-4 ">RULES</h1>
            <ul className="p-2 bg-white border-2 border-black rounded-xl" >
                
                <li className="mx-auto p-2">1. No Eating The Donuts</li>
                <li className="mx-auto p-2">2. Only for Ages 1-99</li>
                <li className="mx-auto p-2">3. If Cal is present, he wins</li>
                <li className="mx-auto p-2">4. On a full moon you must make a sacrifice of Chicken and Rice to the all powerful Cal</li>
               
            </ul>

             <Link href="/" className="p-4 text-center mx-auto mt-4 rounded-xl border-2 border-black bg-green-200">Back To Score Board</Link>
        </main>
    )
}
export default rules