import { useOutletContext } from "react-router-dom";

export default function HostVanInfo() {
    const { van } = useOutletContext();

    return (
        <div className="flex flex-col gap-4">
            <p><b>Name:</b> {van.name}</p>
            <p><b>Category:</b> <span className="capitalize">{van.type}</span></p>
            <p><b>Description:</b> {van.description}</p>
            <p><b>Visibility:</b> Public</p>
        </div>
    );
}
