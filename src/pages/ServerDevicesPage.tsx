import DeviceList from "../components/DeviceList";
import {countActiveDevices} from "../utils/deviceUtils";
import {useServerDevices} from "../hooks/useServerDevices";
import {useMutation} from "@tanstack/react-query";
import {updateDevice} from "../api/devicesApi";
import {DeviceActionsContext} from "../context/DeviceActionsContext";


export default function ServerDevicesPage() {
    const query = useServerDevices();
    const mutation = useMutation({
        mutationFn: ({id, isActive}: { id: string; isActive: boolean }) => updateDevice(id, isActive),
    });
    const {data: devices, isPending, isFetching, isRefetchError, error} = query;
    const totalDevice = devices?.length ?? 0;
    const activeDevice = devices ? countActiveDevices(devices) : 0
    const inactiveDevice = totalDevice - activeDevice

    function reload() {
        query.refetch();
    }

    function toggleDeviceStatus(id: string, nextIsActive: boolean) {
        mutation.mutate({id, isActive: nextIsActive})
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
                        {isRefetchError && (<p className='warning'>Refresh failed. Showing previous data.</p>)}
                        {isFetching && (<p>Updating...</p>)}
                        {mutation.isError && (<p className="warning">Could not update the device</p>)}
                        <DeviceActionsContext.Provider value={{toggleDeviceStatus, isPending: mutation.isPending}}>
                            <DeviceList
                                devices={devices}
                                emptyMessage="No devices found"
                                readOnly/>
                        </DeviceActionsContext.Provider>
                        <div className="actions">
                            <button onClick={reload} disabled={isFetching}>Refresh</button>
                        </div>

                    </>
                )

            }
        </main>
    );
}