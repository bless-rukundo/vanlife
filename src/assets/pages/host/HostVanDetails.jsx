import { useState, useEffect } from "react"

export default function HostVanDetail(){
    const [vanDetail, setVansDetail] = useState("");
    useEffect(()=>{
        async ()=>{
            const res = await fetch("/api/vans");
            const data = await res.json();

            setVansDetail(data);
        }
    }, [])
    return (
        <>
        </>
    )
}