import { useState, useEffect } from "react";
import { useParams, Link, NavLink, Outlet } from "react-router-dom";

export default function HostVanDetail() {
    const { id } = useParams();
    const [van, setVan] = useState(null);

    useEffect(() => {
        fetch(`/api/host/vans/${id}`)
            .then(res => res.json())
            .then(data => setVan(data.vans));
    }, [id]);

    if (!van) {
        return <h2 className="p-6 text-xl">Loading...</h2>;
    }

    const linkClass = ({ isActive }) =>
        isActive ? "font-bold underline" : "text-gray-600 hover:underline";

    return (
        <section className="px-6 py-4">
            <Link to="/host/vans">
                <span className="underline">Back to all vans</span>
            </Link>

            <div className="bg-white rounded p-6 mt-6">
                <div className="flex items-center gap-5">
                    <img src={van.imageUrl} alt={van.name} className="w-40 rounded" />
                    <div>
                        <span className="inline-block rounded bg-orange-600 px-4 py-1 text-white capitalize">
                            {van.type}
                        </span>
                        <h1 className="text-2xl font-bold mt-3">{van.name}</h1>
                        <p><b className="text-xl">${van.price}</b>/day</p>
                    </div>
                </div>

                <nav className="flex gap-6 my-6">
                    <NavLink to="." end className={linkClass}>Details</NavLink>
                    <NavLink to="pricing" className={linkClass}>Pricing</NavLink>
                    <NavLink to="photos" className={linkClass}>Photos</NavLink>
                </nav>

                {/* The tab pages read this van with useOutletContext() */}
                <Outlet context={{ van }} />
            </div>
        </section>
    );
}
