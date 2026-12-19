import {BackToDevicesLink} from "../components/BackToDevicesLink";

function NotFoundPage() {

    return (
        <main className="page not-found">
            <h1>404: Page not found</h1>
            <p> We checked every device. This page isn't one of them.</p>
            <BackToDevicesLink />
        </main>
    )
}

export default NotFoundPage;