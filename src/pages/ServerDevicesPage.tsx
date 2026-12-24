import {useEffect, useState} from "react";
import {Device} from "../types/device";
import {getDevices} from "../api/devicesApi";
import DeviceList from "../components/DeviceList";
import {countActiveDevices} from "../utils/deviceUtils";

type RequestState =
    | { status: 'idle' }
    | { status: 'loading' }
    | { status: 'success'; data: Device[] }
    | { status: 'error'; message: string }

export default function ServerDevicesPage() {
    const [request, setRequest] = useState<RequestState>({status: 'idle'});
    const [attempt, setAttempt] = useState<number>(0);
    const totalDevice = request.status === 'success' ? request.data.length: 0
    const activeDevice = request.status === 'success' ?countActiveDevices(request.data) : 0
    const inactiveDevice = totalDevice - activeDevice
    function reload(){
        setRequest({status: 'loading'});
        setAttempt(n => n + 1);
        console.log(attempt);
    }

    useEffect(() => {
        const controller = new AbortController();
        const signal = controller.signal;
        async function loadDevices() {
            try {
                const data = await getDevices(signal);
                if (signal.aborted) return;
                setRequest(
                    {status: 'success', data});
            } catch (error) {
                if (signal.aborted) return;
                const message = error instanceof Error ? error.message :
                    "Could not load devices.";
                setRequest(
                    {
                        status: "error", message
                    }
                )
            }
        }

        loadDevices();
        return () => controller.abort();
    }, [attempt]);
    return (
        <main className="page">
            <h1>Server Devices</h1>

            {
                request.status === 'loading' && (
                    <div className="muted">
                        <p>Loading devices...</p>
                    </div>
                )
            }
            {
                request.status === 'error' && (
                    <div className="warning">
                        <p>{request.message}</p>
                        <button onClick={reload}>Retry</button>
                    </div>
                )
            }
            {
                request.status === 'success' && (
                    <>
                        <p className="summary">
                            Number of devices: {totalDevice} {" · "}
                            Active devices: {activeDevice} {" · "}
                            Inactive devices: {inactiveDevice}
                        </p>
                        <DeviceList
                            devices={request.data}
                            emptyMessage="No devices found"
                            readOnly />
                        <div className="actions">
                            <button onClick={reload}>Refresh</button>
                        </div>

                    </>
                        )

            }
        </main>
    );
}