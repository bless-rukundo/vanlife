import { Outlet, Link } from "react-router-dom"
import Dashboard from "../pages/host/Dashboard"

export default function HostLayout(){
    return (
        <>
        <nav className="flex gap-4 p-4">
           <Link to="/host">Dashbord</Link>
           <Link to="/host/income">Income</Link>
           <Link to="/host/review">Review</Link>
        </nav>
        <Outlet />
        </>
    )
}