import Navbar from "../components/Navbar";
import BgImage from "../images/bgImage.jpg"
export default function Home(){
    return (
        <>
            <Navbar />
            <div className="relative w-full">
                <img
                    src={BgImage}
                    alt="Van in the mountains"
                    className="block h-auto w-full"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
                    <h1 className="bg-black/60 px-6 py-3 text-5xl text-blue-300">
                        Home Page
                    </h1>
                    <div className="rounded-2xl bg-orange-500 px-8 py-3">
                        <button>Find your van</button>
                    </div>
                </div>
            </div>
        </>
    )
}