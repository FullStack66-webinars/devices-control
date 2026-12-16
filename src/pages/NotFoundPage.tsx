import {Link} from "react-router";

export default function NotFoundPage() {
    return (
        <main className="page">
            <h1>404 — Page Not Found</h1>
            <p className="muted">
                The page you are looking for does not exist or the address is incorrect.
            </p>
            <div className="actions">
                <Link to="/">Back to devices</Link>
            </div>
        </main>
    );
}