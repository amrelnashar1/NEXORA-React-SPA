
import { NavLink } from "react-router-dom";

function Navbar() {
return (
<nav className="navbar">
    <NavLink to="/" className="logo">
    NEXORA<span>.</span>
    </NavLink>

    <div className="nav-links">
    <NavLink to="/">Home</NavLink>
    <NavLink to="/about">About</NavLink>
    <NavLink to="/contact">Contact</NavLink>
    <NavLink to="/github">GitHub Explorer</NavLink>
    </div>
</nav>
);
}

export default Navbar;
