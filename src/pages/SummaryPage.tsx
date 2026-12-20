import {JSX} from "react";

interface SummaryPageProps {
    totalDevices: number;
    activeDevice: number;
}

export default function SummaryPage({totalDevices, activeDevice}: SummaryPageProps): JSX.Element {
    return (
        <main className="page">
            <h1>Device summary</h1>
            <p className="summary">
                Number of devices: {totalDevices}
            </p>
            <p className="summary">
                Active devices: {activeDevice}
            </p>
            <p className="summary">
                Inactive devices: {totalDevices - activeDevice}
            </p>
        </main>
    )
}