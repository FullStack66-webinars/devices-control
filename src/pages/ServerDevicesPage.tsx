import {useState} from "react";
import {Device} from "../types/device";
import {getDevices} from "../api/devicesApi";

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
            {
                request.status === 'idle' && (
                    <div className="actions">
                        <button onClick={loadDevices}>
                            Load devices
                        </button>
                    </div>
                )
            }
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
                        <button onClick={loadDevices}>Retry</button>
                    </div>
                )
            }
            {
                request.status === 'success' && (
                    request.data.length === 0 ?
                        <div className="muted">
                            <p>No devices found!</p>
                        </div> :
                        <div>
                            <ul>
                                {request.data.map((device: Device) => (
                                    <li key={device.id}>
                                        <p>{device.name}</p>
                                        <p>Platform: {device.platform}</p>
                                        <p>Status: {device.isActive ? "Active" : "Inactive"}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                )
            }
        </main>
    );
}