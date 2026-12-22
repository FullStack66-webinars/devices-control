import {useState} from "react";
import DeviceList from "../components/DeviceList";
import type {Device} from "../types/device";
import {getDevices} from "../api/devicesApi";
import {countActiveDevices} from "../utils/deviceUtils";

type RequestState =
    | {status : 'idle'}
    | {status: 'loading'}
    | {status : 'success'; data: Device[]}
    | {status: 'error'; message: string}

function DeviceStats({devices}: {devices: Device[]}) {
    const total = devices.length;
    const active = countActiveDevices(devices);
    const inactive = total - active;

    return <p>Total {total} · Active {active} · Inactive {inactive}</p>;
}

export default function ServerDevicesPage() {
    const [request, setRequest] = useState<RequestState>({status: 'idle'});

    async function loadDevices() {
        setRequest({status: 'loading'});
        try {
            const data = await getDevices();
            setRequest(
                {status: 'success', data});
        } catch (error) {
            const message = error instanceof Error ? error.message :
                "Could not load devices.";
            setRequest(
                {
                    status: "error", message
                }
            )
        }
    }

    return (
        <main className="page">
            <h1>Server Devices</h1>

            {request.status === "idle" && (
                <button onClick={loadDevices}>Load devices</button>
            )}

            {request.status === "loading" && (
                <p role="status">Loading devices...</p>
            )}

            {request.status === "success" && (
                <>
                    <DeviceStats devices={request.data}/>
                    <button onClick={loadDevices}>Refresh</button>
                    <DeviceList
                        devices={request.data}
                        emptyMessage="No devices found"
                        readOnly
                    />
                </>
            )}

            {request.status === "error" && (
                <>
                    <p role="alert">{request.message}</p>
                    <button onClick={loadDevices}>Retry</button>
                </>
            )}
        </main>
    );
}
