import DeviceList from "../components/DeviceList";
import {countActiveDevices} from "../utils/deviceUtils";
import {useServerDevices} from "../hooks/useServerDevices";
import {useMutation} from "@tanstack/react-query";
import {updateDevice} from "../api/devicesApi";
import {DeviceActionsContext} from "../context/DeviceActionsContext";


export default function ServerDevicesPage() {
    const query = useServerDevices();
    const mutation = useMutation({
        mutationFn: updateDevice
    });

    const {data: devices, isPending, error, isFetching, isRefetchError} = query;

    const totalDevice = devices?.length ?? 0;
    const activeDevice = devices ? countActiveDevices(devices) : 0
    const inactiveDevice = totalDevice - activeDevice

    function reload() {
        query.refetch();
    }

    function toggleDeviceStatus(id: string, nextIsActive: boolean) {
        mutation.mutate({id, isActive: nextIsActive});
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
                        {isFetching && <p className="muted">Updating...</p>}
                        {isRefetchError && <p className='warning'>Refresh failed. Showing previous data.</p>}
                        {mutation.isError && (
                            <p className="warning">Could not update device status. {mutation.error.message}</p>
                        )}
                        <DeviceActionsContext value={{toggleDeviceStatus, isPending: mutation.isPending}}>
                            <DeviceList
                                devices={devices}
                                emptyMessage="No devices found"
                                readOnly/>
                        </DeviceActionsContext>
                        <div className="actions">
                            <button onClick={reload} disabled={isFetching}>Refresh</button>
                        </div>
                    </>
                )

            }
        </main>
    );
}