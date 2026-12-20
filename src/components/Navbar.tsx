import {Link} from "react-router";

export default function Navbar() {
    return (
        <nav className="actions">
            <Link to="/">Devices</Link>
            <Link to="/summary">Summary</Link>
        </nav>
    );
}