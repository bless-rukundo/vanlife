import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <>
    <div className="flex gap-4 p-4 justify-between">
    <nav>
        <Link to="/">#VANLIFE</Link>
    </nav>
    <nav className="flex gap-4">
      <Link to="/Vans">Van </Link>
      <Link to="/">Home</Link>
      <Link to="/host">Host</Link>
      <Link to="/about">About</Link>
    </nav>
    </div>
    </>
  );
}
