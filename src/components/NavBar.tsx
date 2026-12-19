import {Link} from "react-router";

function NavBar() {
    return (
        <nav className="actions page">
            <Link className="link" to="/">Devices</Link>
            <Link className="link" to="/summary">Summary</Link>
        </nav>
    )
}
export default NavBar;