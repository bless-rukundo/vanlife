import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export default function VanDetail() {
    const { id } = useParams();
    const [van, setVan] = useState(null);

    useEffect(() => {
        fetch(`/api/vans/${id}`)
            .then(res => res.json())
            .then(data => setVan(data.vans));
    }, [id]);

    if (!van) {
        return <h2 className="p-6 text-xl">Loading...</h2>;
    }

    return (
        <div className="max-w-3xl mx-auto px-6 py-4">
            <Link to="/vans">&larr; <span className="underline">Back to all vans</span></Link>
            <img src={van.imageUrl} alt={van.name} className="rounded-lg mt-4" />
            <p className="mt-4 capitalize">{van.type}</p>
            <h1 className="text-2xl font-bold">{van.name}</h1>
            <p>${van.price}/day</p>
            <p className="mt-2">{van.description}</p>
        </div>
    );
}
