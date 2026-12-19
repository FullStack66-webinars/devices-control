interface SummaryPageProps {
    totalDeviceCount: number,
    activeDeviceCount: number
}

export default function SummaryPage ({totalDeviceCount, activeDeviceCount}: SummaryPageProps) {
    const inactiveDeviceCount = totalDeviceCount - activeDeviceCount;
    return (
        <main className="page">
            <h1>Device summary</h1>
            <p className="summary">
                Number of devices: {totalDeviceCount}
            </p>
            <p className="summary">
                Active devices: {activeDeviceCount}
            </p>
            <p className="summary">
                Inactive devices: {inactiveDeviceCount}
            </p>
        </main>
    );
};