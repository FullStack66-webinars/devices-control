import {useMutation, useQueryClient} from "@tanstack/react-query";
import {updateDevice} from "../api/devicesApi";
import {DeviceActionsContext} from "../context/DeviceActionsContext";
import DeviceList from "../components/DeviceList";
import {countActiveDevices} from "../utils/deviceUtils";
import {devicesKey, useServerDevices} from "../hooks/useServerDevices";



export default function ServerDevicesPage() {

    const query = useServerDevices();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: updateDevice,
        onSuccess: () => queryClient.invalidateQueries({queryKey: devicesKey}),
    });

    function toggleDeviceStatus(id: string, nextIsActive: boolean) {
        mutation.mutate({id, isActive: nextIsActive});
    }

    const {data: devices, isPending, error, isFetching, isRefetchError} = query;
    const totalDevice = devices?.length ?? 0;
    const activeDevice = devices  ?countActiveDevices(devices) : 0
    const inactiveDevice = totalDevice - activeDevice
    function reload(){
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
                        {
                            isFetching && (
                                <div className="muted">
                                    <p>Updating...</p>
                                </div>
                            )
                        }
                        {
                            isRefetchError && (
                                <div className="warning">
                                    <p>Refresh failed. Showing previous data.</p>
                                </div>
                            )
                        }
                        {mutation.isError && (
                            <p className="warning" role="alert">
                                Could not update device status. {mutation.error.message}
                            </p>
                        )}
                        <DeviceActionsContext.Provider value={{toggleDeviceStatus, isPending: mutation.isPending}}>
                            <DeviceList
                                devices={devices}
                                emptyMessage="No devices found"
                                readOnly />
                        </DeviceActionsContext.Provider>
                        <div className="actions">
                            <button disabled={isFetching} onClick={reload}>Refresh</button>
                        </div>

                    </>
                        )

            }
        </main>
    );
}