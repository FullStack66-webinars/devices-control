import {useState} from "react";
import type {Device} from "../types/device";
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

    const activeDeviceCount = request.status === "success"
        ? countActiveDevices(request.data) : 0;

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
                <>
                    <p className="summary">Number of devices:{request.data.length}</p>
                    <p className="summary">Active devices: {activeDeviceCount}</p>
                    <p className="summary">Inactive devices: {request.data.length - activeDeviceCount}</p>
                <DeviceList
                devices={request.data}
                readOnly={true}
                emptyMessage="No devices found."/>
                </>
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