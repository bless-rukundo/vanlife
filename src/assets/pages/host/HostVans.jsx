import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function HostVans() {
    const [vans, setVans] = useState(null);

    useEffect(() => {
        fetch("/api/host/vans")
            .then(res => res.json())
            .then(data => setVans(data.vans));
    }, []);

    if (!vans) {
        return <h2 className="p-6 text-xl">Loading...</h2>;
    }

    return (
        <section className="px-6 py-4">
            <h1 className="text-3xl font-bold mb-6">Your listed vans</h1>
            <div className="flex flex-col gap-4">
                {vans.map(van => (
                    <Link
                        key={van.id}
                        to={`/host/vans/${van.id}`}
                        className="flex items-center gap-4 bg-white rounded p-5"
                    >
                        <img src={van.imageUrl} alt={van.name} className="w-20 rounded" />
                        <div>
                            <h2 className="text-xl font-semibold">{van.name}</h2>
                            <p className="text-gray-600">${van.price}/day</p>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
