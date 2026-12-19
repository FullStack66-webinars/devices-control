interface SummaryPageProps {
    totalDevices: number;
    activeDeviceCount: number;
}

export default function SummaryPage({
                                        totalDevices,
                                        activeDeviceCount
                                    }: SummaryPageProps) {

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