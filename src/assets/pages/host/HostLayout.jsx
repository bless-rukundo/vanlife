import { Outlet, NavLink } from "react-router-dom";

export default function HostLayout(){
    
    const linkclass = ({isActive})=> isActive 
        ? "font-bold underline" : "hover underline"
    return (
        <>
        <nav className="flex gap-4">
            <NavLink to="/host" end className={linkclass}>Dashboard</NavLink>
            <NavLink to="/host/income" className={linkclass}>income</NavLink>
            <NavLink to="/host/van" className={linkclass}>vans</NavLink>
            <NavLink to="/host/review" className={linkclass}>review</NavLink>
        </nav>
        <Outlet />
        </>
    )
}