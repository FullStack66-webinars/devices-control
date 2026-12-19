import {Device} from "../types/device";
import {Link} from "react-router";

interface SummaryPageProps {
    devices: Device[];
    activeDeviceCount: number;
}

function SummaryPage({devices, activeDeviceCount}: SummaryPageProps) {
    return (
        <main className="page">
            <h1>Device summary</h1>
            <p className="summary">
                Number of devices: {devices.length}
            </p>
            <p className="summary">
                Active devices: {activeDeviceCount}
            </p>
            <p className="summary">
                Inactive devices: {devices.length - activeDeviceCount}
            </p>
            <Link className="link" to="/">Back to devices</Link>
        </main>
    )
}

export default SummaryPage;