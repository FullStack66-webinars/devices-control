import {Link} from "react-router";


export const Navbar=()=>{
    return  <nav className="actions">
                <Link to="/">Devices</Link>
                <Link to="/summary">Summary</Link>
            </nav>

}
