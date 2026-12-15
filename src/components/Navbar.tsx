import {NavLink} from "react-router";

export default function Navbar() {
    return (
        <nav className="navbar" aria-label="Main">
            <strong>My devices lab</strong>
            <div className="navbar-links">
                <NavLink to="/" end>Devices</NavLink>
                <NavLink to="/summary" end>Summary</NavLink>
            </div>
        </nav>
    );
}
