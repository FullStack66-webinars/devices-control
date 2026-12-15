import {NavLink, useLocation} from "react-router";

export default function Navbar() {
    const {search} = useLocation();

    return (
        <nav className="navbar" aria-label="Main">
            <strong>My devices lab</strong>
            <div className="navbar-links">
                <NavLink to={{pathname: "/", search}} end>Devices</NavLink>
                <NavLink to={{pathname: "/summary", search}} end>Summary</NavLink>
            </div>
        </nav>
    );
}
