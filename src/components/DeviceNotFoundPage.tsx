import {Link} from "react-router";
import {JSX} from "react";

type NotFoundDeviceProps = {
    id: string | undefined;
}

function DeviceNotFoundPage({ id }: NotFoundDeviceProps): JSX.Element {

    return (
        <main className="page not-found">
            <h1>Device not found</h1>
            <p>ID: {id}</p>
            <Link className="btn back-to-devices" to="/">Back to devices</Link>
        </main>
    )
}

export default DeviceNotFoundPage;