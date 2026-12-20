
type SummaryProps = {
    deviceLength: number;
    activeDeviceCount: number;

}

function SummaryPage({deviceLength, activeDeviceCount} :SummaryProps) {

    return (
        <main className="page">
            <h1>Device summary</h1>
            <p className="summary">
                Number of devices: {deviceLength}
            </p>
            <p className="summary">
                Active devices: {activeDeviceCount}
            </p>
            <p className="summary">
                Inactive devices: {deviceLength - activeDeviceCount}
            </p>
        </main>
    )
}

export default SummaryPage;