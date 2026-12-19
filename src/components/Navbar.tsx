import { Link } from "react-router";
import type {JSX} from "react";

export default function Navbar(): JSX.Element {
    return (
        <nav className="actions">
            <Link to="/">Devices</Link>
            <Link to="/summary">Summary</Link>
        </nav>
    )
}