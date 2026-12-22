import { useOutletContext } from "react-router-dom";

export default function HostVanPricing() {
    const { van } = useOutletContext();

    return <p><b className="text-2xl">${van.price}</b>/day</p>;
}
