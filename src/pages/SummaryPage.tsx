import {JSX} from "react";

interface SummaryPageProps {
    totalCount: number;
    activeCount: number;
}

export default function SummaryPage({ totalCount, activeCount }: SummaryPageProps):JSX.Element {
    const inactiveCount = totalCount - activeCount;
    return (
        <main className="page">
            <h1>Device summary</h1>
            <p className="summary">
                Number of devices: {totalCount}
            </p>
            <p className="summary">
                Active devices: {activeCount}
            </p>
            <p className="summary">
                Inactive devices: {inactiveCount}
            </p>
        </main>
    );
}