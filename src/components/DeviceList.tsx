import DeviceCard from "./DeviceCard.tsx";
import type {Device} from "../types/device.ts";
type DeviceListProps = {
    devices: Device[];
    deleteDevice: (id: string) => void;
    editDevice:(id: string, newName: string) => string;
}


export default function DeviceList ({devices, deleteDevice, editDevice}: DeviceListProps) {
    if (devices.length === 0) {
        return <p className="muted">No devices found.</p>;
    }

    return (
        <div className="device-list">
            {devices.map((device) => (
                <DeviceCard
                    key={device.id}
                    device={device}
                    deleteDevice={deleteDevice}
                    editDevice={editDevice}
                />
            ))}
        </div>
    );
}