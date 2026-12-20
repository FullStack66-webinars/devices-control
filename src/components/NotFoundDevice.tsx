import {Link} from "react-router";

function NotFoundPage() {

    return (
        <main className="page not-found">
            <h1>Device not found</h1>
            <Link className="btn back-to-devices" to="/">Back to devices</Link>
        </main>
    )
}

export default NotFoundPage;