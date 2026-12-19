import {useParams} from "react-router";
import {Device} from "../types/device";
import {JSX} from "react";
import {getDeviceStatusMessage} from "../utils/deviceFormatters";
import {BackToDevicesLink} from "../components/BackToDevicesLink";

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
                <p>The device with <b>ID: {id}</b> does not exist</p>
                <BackToDevicesLink/>
            </main>
        )
    }
    return (
        <main className="page">
            <h1>{device.name}</h1>
            <p>Device ID: {id}</p>
            <p>Platform: {device.platform}</p>
            <p>Status: {getDeviceStatusMessage(device.isActive)}</p>
            <div className="actions">
                <button
                    onClick={() => toggleDeviceStatus(device.id)}>
                    {device.isActive ? "Deactivate" : "Activate"}
                </button>
                <BackToDevicesLink/>
            </div>
        </main>
    )
}