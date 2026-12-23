import { useState } from "react";
import { Device } from "../types/device";
import { getDevices } from "../api/devicesApi";

type RequestState =
    | { status: 'idle' }
    | { status: 'loading' }
    | { status: 'success'; data: Device[] }
    | { status: 'error'; message: string };

export default function ServerDevicesPage() {
    const [request, setRequest] = useState<RequestState>({ status: 'idle' });

    async function loadDevices() {
        setRequest({ status: 'loading' });
        try {
            const data = await getDevices();
            setRequest({ status: 'success', data });
        } catch (error) {
            const message =
                error instanceof Error ? error.message : "Could not load devices.";
            setRequest({
                status: "error",
                message,
            });
        }
    }

    return (
        <main className="page">
            <h1>Server Devices</h1>

            {request.status === 'idle' && (
                <button type="button" onClick={loadDevices}>
                    Load devices
                </button>
            )}

            {request.status === 'loading' && (
                <div>
                    <p>Loading devices...</p>
                    <button type="button" disabled>
                        Loading...
                    </button>
                </div>
            )}

            {request.status === 'error' && (
                <div>
                    <p role="alert">{request.message}</p>
                    <button type="button" onClick={loadDevices}>
                        Retry
                    </button>
                </div>
            )}

            {request.status === 'success' && (
                request.data.length === 0 ? (
                    <p>No devices found</p>
                ) : (
                    <ul>
                        {request.data.map((device) => (
                            <li key={device.id}>
                                <strong>{device.name}</strong> — {device.platform} —{" "}
                                {device.isActive ? "Active" : "Inactive"}
                            </li>
                        ))}
                    </ul>
                )
            )}
        </main>
    );
}