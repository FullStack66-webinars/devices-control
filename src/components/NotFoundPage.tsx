import {Link} from "react-router";

function NotFoundPage() {

    return (
        <main className="page not-found">
            <h1>404: Page not found</h1>
            <p> We checked every device. This page isn't one of them.</p>

            <Link className="btn back-to-devices" to="/">Back to devices</Link>
        </main>
    )
}

export default NotFoundPage;