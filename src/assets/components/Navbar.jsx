import { NavLink } from "react-router-dom";

const classLink = ({isActive})=> isActive ? "font-bold text-underline" : "hover:underline"

export default function Navbar() {
  return (
    <>
    <div className="flex gap-4 p-4 justify-between">
    <nav>
        <NavLink to="/" className={classLink}>#VANLIFE</NavLink>
    </nav>
    <nav className="flex gap-4">
      <NavLink className={classLink} to="/Vans">Van </NavLink>
      <NavLink className={classLink} end to="/">Home</NavLink>
      <NavLink className={classLink} to="/host">Host</NavLink>
      <NavLink className={classLink} to="/about">About</NavLink>
    </nav>
    </div>
    </>
  );
}
