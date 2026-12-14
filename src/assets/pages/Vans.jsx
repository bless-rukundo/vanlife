import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/footer";
import Navbar from "../components/Navbar";
import VanDetail from "./Vandetail";
import { useState, useEffect } from "react";

export default function Van() {
    const [vans, setVans] = useState([]);

    useEffect(() => {
        fetch("/api/vans")
            .then(res => res.json())
            .then(data => setVans(data.vans));
    }, []);

    const vanElements = vans.map(van => (
        
        <div key={van.id} className="van-tile">
            <Link to={`/vans/${van.id}`}>
            <img src={van.imageUrl} alt={van.name} className="rounded-lg" />
            <div className="flex justify-between">
                <h3 className="text-2xl text-border">{van.name}</h3>
                <p className="text-2xl text-border">${van.price}</p>
                </div>
            <div className="flex justify-end">
                <p className="small">/day</p>
            </div>
            <b className={`van-type ${van.type} selected`}><button className="rounded-xl bg-orange-400 px-6 py-4">{van.type}</button></b>
            </Link>
        </div>
    ));

    return (
        <>
            <Navbar />
            <div className="max-w-6xl mx-auto px-6 gap-4">
                <h1 className="text-2xl text-bold">Expore Our Van options</h1>
                <div className="flex gap-4 gap-14">
                <button className="rounded bg-orange-400 px-8 py-4 text-gray-700">Simple</button>
                <button className="rounded bg-orange-400 px-8 py-4 text-gray-700">Luxury</button>
                <button className="rounded bg-orange-400 px-8 py-4 text-gray-700">Rugged</button>
                <Link to="/Vans" className="flex px-8 py-4">clear filters</Link>
                </div>
            </div>
            <div className="van-tile grid grid-cols-2 gap-8 max-w-6xl mx-auto px-4 mt-4">
                {vanElements}
            </div>

            <Footer /> 
        </>
    );
}