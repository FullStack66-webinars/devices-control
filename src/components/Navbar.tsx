import {NavLink} from "react-router";

export const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <NavLink className="navbar-link" to="/">Devices</NavLink>
                <NavLink className="navbar-link" to="/summary">Summary</NavLink>
            </div>
        </nav>
    );
};
