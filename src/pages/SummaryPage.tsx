import type { JSX } from "react";

interface SummaryPageProps {
    totalDevices: number;
    activeDeviceCount: number;
}

function SummaryPage({ totalDevices, activeDeviceCount }: SummaryPageProps): JSX.Element {
    return (
        <main className="page">
            <h1>Device summary</h1>
            <p className="summary">
                Number of devices: {totalDevices}
            </p>
            <p className="summary">
                Active devices: {activeDeviceCount}
            </p>
            <p className="summary">
                Inactive devices: {totalDevices - activeDeviceCount}
            </p>
        </main>
    );
}

export default SummaryPage;