
import DeviceList from "../components/DeviceList";
import {countActiveDevices} from "../utils/deviceUtils";
import {useServerDevices} from "../hooks/useServerDevices";
import {useMutation} from "@tanstack/react-query";
import {updateDeviceStatus} from "../api/devicesApi";
import { DeviceActionsContext } from "../context/DeviceActionsContext";


export default function ServerDevicesPage() {

    const query = useServerDevices();
    const {data: devices, isPending, error} = query;
    const totalDevice = devices?.length ?? 0;
    const activeDevice = devices  ?countActiveDevices(devices) : 0
    const inactiveDevice = totalDevice - activeDevice
    function reload(){
       void query.refetch();
    }
    const statusMutation = useMutation({
        mutationFn: (options: {id: string//options у меня будет получать значение когда кто-то будет вызывать useMutate
        isActive: boolean}) => {//mutationFn это функция которуб будем выполнять при изменении устройства она принимает один аргумент по этому посылаем в нее объект который нам нужен
            return updateDeviceStatus(options.id, options.isActive)//непосредственно передаем функцию чтоб это можно было обновить isActive

    }
    });
    function handleToggleStatus(id: string) {
        const deviceToChange = devices?.find(device => device.id === id)
        if (deviceToChange === undefined) {
            return
        }
        statusMutation.mutate({id: deviceToChange.id, isActive: !deviceToChange.isActive})

    }
    return (
        <DeviceActionsContext.Provider
            value={{toggleDeviceStatus: handleToggleStatus, statusIsPending: statusMutation.isPending}}
            >
        <main className="page">
            <h1>Server Devices</h1>
            {
                statusMutation.isError && (
                    <div className="error">
                        <p>Error {statusMutation.error.message}</p>
                    </div>
                )
            }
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
                        {
                            query.isFetching &&
                            (
                            <p>Updating....</p>
                            )
                        }
                        {query.isRefetchError &&
                            (
                                <p>Refresh failed. Showing previous data.</p>
                            )}
                        <p className="summary">
                            Number of devices: {totalDevice} {" · "}
                            Active devices: {activeDevice} {" · "}
                            Inactive devices: {inactiveDevice}
                        </p>
                        <DeviceList
                            devices={devices}
                            emptyMessage="No devices found"
                            readOnly />
                        <div className="actions">
                            <button onClick={reload}
                            disabled={query.isFetching}>Refresh</button>
                        </div>

                    </>
                        )

            }
        </main>
        </DeviceActionsContext.Provider>
    );
}