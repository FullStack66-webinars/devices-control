import {Link} from "react-router";

interface SummaryPageProps {
    devicesLength: number;
    activeDeviceCount: number;
}

function SummaryPage({devicesLength, activeDeviceCount}: SummaryPageProps) {
    return (
        <main className="page">
            <h1>Device summary</h1>
            <p className="summary">
                Number of devices: {devicesLength}
            </p>
            <p className="summary">
                Active devices: {activeDeviceCount}
            </p>
            <p className="summary">
                Inactive devices: {devicesLength - activeDeviceCount}
            </p>
            <Link className="link" to="/">Back to devices</Link>
        </main>
    )
}

export default SummaryPage;