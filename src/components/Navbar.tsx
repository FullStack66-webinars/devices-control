import {Link} from "react-router";

function Navbar() {

    return (
        <nav className="actions">

            <Link to="/">Devices</Link>
            <Link to="/summary">Summary</Link>

        </nav>
    )
}

export default Navbar;
