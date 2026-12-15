import {Link} from "react-router";

export default function NotFoundPage() {
    return (
        <main className="page">
            <h1>404 — Page Not Found</h1>
            <p>The page you are looking for does not exist</p>
            <Link to="/">Back to devices</Link>
        </main>
    )}
