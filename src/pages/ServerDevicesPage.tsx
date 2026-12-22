import {useState} from "react";
import {Device} from "../types/device";
import {getDevices} from "../api/devicesApi";
import DeviceList from "../components/DeviceList";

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
            {request.status === 'idle' && <button onClick={loadDevices}>Load Devices</button>}
            {request.status === 'loading' &&
                <article><p>Loading...</p></article>}
            {request.status === 'success' &&
                <article>
                    <button onClick={loadDevices}>Load Devices</button>
                    <DeviceList readOnly={true} devices={request.data} emptyMessage={"No devices found"}/>
                </article>}
            {request.status === 'error' && <article>
                <p>{request.message}</p>
                <button onClick={loadDevices}>Retry</button>
            </article>}
        </main>
    );
}