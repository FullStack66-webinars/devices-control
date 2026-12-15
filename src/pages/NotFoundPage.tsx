import {Link} from "react-router";

export default function NotFoundPage() {
    return (
        <main className="page not-found">
            <h1>404 — Page Not Found</h1>
            <p className="muted">We couldn't find a page at this address.</p>
            <Link to="/">Back to devices</Link>
        </main>
    );
}
