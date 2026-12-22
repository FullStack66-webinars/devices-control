import {useState} from "react";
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
            {request.status === 'idle' &&
                <div className="actions">
                    <button onClick={loadDevices}>Load Devices</button>
                </div>
            }
            {request.status === 'loading' &&
                <p>Loading...</p>}
            {request.status === 'success' &&
                <article>
                    <p className="summary">Number of devices: {request.data.length}</p>
                    <p className="summary">Active devices: {countActiveDevices(request.data)}</p>
                    <p className="summary">Inactive devices:
                        {request.data.length - countActiveDevices(request.data)}</p>
                    <DeviceList readOnly={true} devices={request.data} emptyMessage={"No devices found"}/>
                    <div className="actions">
                        <button onClick={loadDevices}>Refresh</button>
                    </div>
                </article>}
            {request.status === 'error' && <article>
                <p>{request.message}</p>
                <div className="actions">
                    <button onClick={loadDevices}>Retry</button>
                </div>
            </article>}
        </main>
    );
}