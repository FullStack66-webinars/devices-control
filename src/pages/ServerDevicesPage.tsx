import {useState} from "react";
import {Device} from "../types/device";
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
            {request.status === 'idle'&&  <button type="button"  onClick={loadDevices}>Load Devices</button>}
            {request.status==="loading"&&
            <p>Loading devices...</p>}
            {request.status==="success" && request?.data.length===0 && <p>No devices found.</p>}
            {request.status==="success" && request?.data.length> 0 &&
            <ul>
                {request?.data.map(device =>
                    <li key={device.id}>
                        <p>{device.name}</p>
                        <p>{device.platform}</p>
                        <p>{device.isActive? "Active": "Inactive"}</p>
                    </li>
                )}
            </ul>}
            {request.status==="error" &&
                <div>
                    <p>{request.message}</p>
                    <button onClick={loadDevices}> Retry</button>
            </div>}
            
        </main>
    );
}
