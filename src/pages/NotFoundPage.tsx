import {Link} from "react-router";

function NotFoundPage() {
    return (
        <main className="page">
            <h1>404 — Page Not Found</h1>
            <p className="muted">
                This page does not exist. Check the address or go back to your devices.
            </p>
            <Link to="/">Back to devices</Link>
        </main>
    );
}

export default NotFoundPage;