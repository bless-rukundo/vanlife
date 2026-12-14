import Navbar from "../components/Navbar";
import BgImage from "../images/bgImage.jpg"
import { Link } from "react-router-dom";
export default function Home(){

    function findVans(){
        {}
    }
    return (
        <>
            <Navbar />
            <div className="relative w-full">
                <img
                    src={BgImage}
                    alt="Van in the mountains"
                    className="block h-auto w-full"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-20">
                    <h1 className="bg-black/60 px-6 py-3 text-5xl text-white">
                        You got the travel plans, we got the travel vans.
                    </h1>
                    <h2 className="text-xl text-white">
                        Add adventure to your life by joining the #vanlife movement. Rent the perfect van to make your perfect road trip.
                    </h2>
                    <div className="rounded-2xl bg-orange-500 md:px-12 md:py-4 px-24 py-8">
                        <button>
                            <Link to="/Vans">Find your van</Link>
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}