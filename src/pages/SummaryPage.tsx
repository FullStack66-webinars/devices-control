


interface SummaryPageProps {
    activeDeviceCount: number;
    totalDeviceCount: number;
    
}
export const SummaryPage=({activeDeviceCount,totalDeviceCount}: SummaryPageProps)=>{
    return <main className="page">
            <h1>Device summary</h1>
            <p className="summary">
                Number of devices: {totalDeviceCount}
            </p>
            <p className="summary">
                Active devices: {activeDeviceCount}
            </p>
            <p className="summary">
                Inactive devices: {totalDeviceCount- activeDeviceCount}
            </p>
        </main>

}
