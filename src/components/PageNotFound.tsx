import {Link, useLocation} from "react-router";

export default function NotFoundPage() {
    const location = useLocation();

    return (
        <main className="page not-found">
            <p className="not-found-code" aria-hidden="true">404</p>
            <h1>404 — Page Not Found</h1>
            <p className="muted">
                There is no page at <span className="not-found-path">{location.pathname}</span><br/>
                Check the address or go back to your devices
            </p>
            <Link to="/" className="not-found-link">
                Back to devices
            </Link>
        </main>
    );
}