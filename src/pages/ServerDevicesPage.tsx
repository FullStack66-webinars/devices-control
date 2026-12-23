import {useState} from "react";
import {Device} from "../types/device";
import {getDevices} from "../api/devicesApi";
import DeviceList from "../components/DeviceList";
import {countActiveDevices} from "../utils/deviceUtils";

type RequestState =
    | {status : 'idle'}
    | {status: 'loading'}
    | {status : 'success'; data: Device[]}
    | {status: 'error'; message: string}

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

    const total = request.status === 'success' ? request.data.length : 0;
    const active = request.status === 'success' ? countActiveDevices(request.data) : 0;

    return (
        <main className="page">
            <h1>Server Devices</h1>
            <button onClick={loadDevices}
                    disabled={request.status === 'loading'}>
                Load devices
            </button>
            {request.status === 'loading' && <p>Loading...</p>}
            {request.status === 'error' && (
                <div>
                    <p>{request.message}</p>
                    <button onClick={loadDevices}>Retry</button>
                </div>
            )}
            {request.status === 'success' && (
                <>
                    <p>Total {total} · Active {active} · Inactive {total - active}</p>
                    <button onClick={loadDevices}>Refresh</button>
                    <DeviceList
                        devices={request.data}
                        emptyMessage="No devices found."
                        readOnly
                    />
                </>
            )}
        </main>
    );
}
