import {useEffect, useState, useContext} from "react";
import DeviceList from "../components/DeviceList";
import {countActiveDevices} from "../utils/deviceUtils";
// import {QueryClientContext, useQueryClient} from "@tanstack/react-query";
import {useServerDevices} from "../hooks/useServerDevices";



export default function ServerDevicesPage() {
    // const fromContext = useContext(QueryClientContext);
    // const fromHook = useQueryClient();
    // console.log(fromContext === fromHook);
    // const [request, setRequest] = useState<RequestState>({status: 'loading'});

    const query = useServerDevices();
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
                        <DeviceList
                            devices={devices}
                            emptyMessage="No devices found"
                            readOnly />
                        <div className="actions">
                            <button disabled={isFetching} onClick={reload}>Refresh</button>
                        </div>

                    </>
                        )

            }
        </main>
    );
}