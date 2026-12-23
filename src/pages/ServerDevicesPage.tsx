import {useState} from "react";
import type {Device} from "../types/device";
import {getDevices} from "../api/devicesApi";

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

    return (
        <main className="page">
            <h1>Server Devices</h1>
            {request.status === "idle" && (
                <div className="actions">
                    <button  type="button" onClick={loadDevices}>Load devices</button>
                </div>
            )}
            {request.status === "loading" && (
                <p className="muted">Loading devices...</p>
            )}
            {request.status === "success" && (
                request.data.length === 0 ? (
                    <p className="muted">No devices found</p>
                    ) : (
                <ul>
                    {request.data.map((device) => (
                        <li key={device.id}>
                            <h2>{device.name}</h2>
                            <p>Platform: {device.platform}</p>
                            <p>Status: {device.isActive ? "Active" : "Inactive"}</p>
                        </li>
                    ))}
                </ul>)
            )}
            {request.status === "error" && (
                <>
                    <p className="field-error" role="alert">{request.message}</p>
                    <div className="actions">
                        <button type="button" onClick={loadDevices}>Retry</button>
                    </div>
                </>
            )}

        </main>
    );
}