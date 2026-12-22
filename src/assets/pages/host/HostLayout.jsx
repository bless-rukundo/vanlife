import { Outlet, NavLink } from "react-router-dom";

export default function HostLayout(){
    
    const linkclass = ({isActive})=> isActive 
        ? "font-bold underline" : "hover:underline"
    return (
        <>
        <nav className="flex gap-6 px-6 py-4">
            <NavLink to="/host" end className={linkclass}>Dashboard</NavLink>
            <NavLink to="/host/income" className={linkclass}>Income</NavLink>
            <NavLink to="/host/vans" className={linkclass}>Vans</NavLink>
            <NavLink to="/host/review" className={linkclass}>Reviews</NavLink>
        </nav>
        <Outlet />
        </>
    )
}