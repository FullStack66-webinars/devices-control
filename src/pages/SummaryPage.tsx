import type {JSX} from "react";

interface SummaryPageProps {
    totalCount: number;
    activeDeviceCount: number;

}

export default function SummaryPage({totalCount, activeDeviceCount}: SummaryPageProps): JSX.Element {
    return (
        <main className="page">
            <h1>Device summary</h1>
            <p className="summary">
                Number of devices: {totalCount}
            </p>
            <p className="summary">
                Active devices: {activeDeviceCount}
            </p>
            <p className="summary">
                Inactive devices: {totalCount - activeDeviceCount}
            </p>
        </main>
    )
}