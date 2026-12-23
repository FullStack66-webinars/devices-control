import {useState} from "react";
import {Device} from "../types/device";
import {getDevices} from "../api/devicesApi";
import {countActiveDevices} from "../utils/deviceUtils";
import SummaryPage from "./SummaryPage";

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

    const totalDevices = request.status === "success"
        ? request.data.length
        : 0;

    const activeDevices = request.status === "success"
        ? countActiveDevices(request.data)
        : 0;

    const inactiveDevices = totalDevices - activeDevices;

    return (
        <main className="page">
            <h1>Server Devices</h1>

            {request.status === "idle" && (
                <button onClick={loadDevices}>
                    Load devices
                </button>
            )}

            {request.status === "loading" && (
                <p>Loading devices...</p>
            )}


            {request.status === "success" && (
                <>
                    <p className="summary">Number of devices: {totalDevices}</p>
                    <p className="summary">Active devices: {activeDevices}</p>
                    <p className="summary">Inactive devices: {totalDevices - activeDevices}</p>
                {request.data.length === 0 ? (
                    <p>No devices found</p>
                ) : (
                    <ul>
                        {request.data.map(device => (
                            <li key={device.id}>
                                {`${device.name} - ${device.platform} - ${device.isActive ? "Active" : "Inactive"}`}
                            </li>
                        ))}
                    </ul>
                )}
                    <button onClick={loadDevices}>Refresh</button>
                </>
            )}

            {request.status === "error" && (
                <>
                    <p>{request.message}</p>
                    <button onClick={loadDevices}>Retry</button>
                </>
            )}

        </main>
    );
}