import DeviceList from "../components/DeviceList";
import {countActiveDevices} from "../utils/deviceUtils";
import {useServerDevices} from "../hooks/useServerDevices";


export default function ServerDevicesPage() {

    const query = useServerDevices();
    const {data: devices, isPending, error} = query;
    const totalDevice = devices?.length ?? 0;
    const activeDevice = devices ? countActiveDevices(devices) : 0
    const inactiveDevice = totalDevice - activeDevice

    function reload() {
        query.refetch();
    }

    return (
        <main className="page">
            <h1>Server Devices</h1>

            {
                isPending && (
                    <div className="muted">
                        <p>Loading devices...</p>
                    </div>
                )
            }
            {
                error && devices === undefined && (
                    <div className="warning">
                        <p>{error.message}</p>
                        <button onClick={reload}>Retry</button>
                    </div>
                )
            }
            {
                devices !== undefined && (
                    <>
                        <p className="summary">
                            Number of devices: {totalDevice} {" · "}
                            Active devices: {activeDevice} {" · "}
                            Inactive devices: {inactiveDevice}
                        </p>
                        <DeviceList
                            devices={devices}
                            emptyMessage="No devices found"
                            readOnly/>
                        <div className="actions">
                            {query.isFetching && (
                                <p className={"muted"}>
                                    Updating...
                                </p>
                            )}
                            {query.isRefetchError && (
                                <p className={"warning"}>
                                    Refresh failed. Showing previous data.
                                </p>
                            )}
                            <button onClick={reload} disabled={query.isFetching}>Refresh</button>
                        </div>

                    </>
                )

            }
        </main>
    );
}