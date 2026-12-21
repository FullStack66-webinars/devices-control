import {Link, useParams} from "react-router";
import type {Device} from "../types/device";
import type {JSX} from "react";

interface DevicesDetailPageProps {
    devices: Device[];
    toggleDeviceStatus: (id: string) => void;
}

export default function DevicesDetailPage({
                                              devices,
                                              toggleDeviceStatus,
                                          }: DevicesDetailPageProps): JSX.Element {
    const {id} = useParams();

    const device = devices.find((device) => device.id === id);
    if (device === undefined) {
        return (
            <main className="page">
                <h1>Device not found</h1>
                <p>Device ID: {id}</p>
                <Link to="/">Back to devices</Link>
            </main>
        );
    }

    return (
        <main className="page">
            <h1>{device.name}</h1>
            <p>Device ID: {device.id}</p>
            <p>Platform: {device.platform}</p>
            <p>Status: {device.isActive ? "Active" : "Inactive"}</p>

            <div className="actions">
                <button
                    type="button"
                    onClick={() => toggleDeviceStatus(device.id)}
                >
                    {device.isActive ? "Deactivate" : "Activate"}
                </button>
                <Link to="/">Back to devices</Link>
            </div>
        </main>
    );
}