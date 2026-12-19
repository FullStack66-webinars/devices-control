import {Link, useParams} from "react-router";
import {Device} from "../types/device";
import {JSX} from "react";

interface DevicesDetailPageProps {
    devices: Device[];
    toggleDeviceStatus: (id: string) => void;
}

export default function DevicesDetailPage({devices, toggleDeviceStatus}: DevicesDetailPageProps): JSX.Element {
    const {id} = useParams();

    const device = devices.find((device) => device.id === id);
    if (device === undefined) {
        return (
            <main className='page'>
                <h1>Device not found</h1>
                <p>No device with ID: {id}</p>
                <Link className="link" to="/">Back to devices</Link>
            </main>
        )
    }
    return (
        <main className="page">
            <h1>{device.name}</h1>
            <p>Device ID: <span className="detail-value">{id}</span></p>
            <p>Platform: <span className="detail-value">{device.platform}</span></p>
            <p>Status: <span className={device.isActive ? "detail-value" : "status-inactive"}>
                {device.isActive ? "Active" : "Inactive"}</span></p>
            <div className="actions">
                <button onClick={() => toggleDeviceStatus(device.id)}>
                    {device.isActive ? "Deactivate" : "Activate"}</button>
                <Link className="link" to="/">Back to devices</Link>
            </div>
        </main>
    )
}