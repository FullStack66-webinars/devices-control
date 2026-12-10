import DeviceCard from "./DeviceCard";
import type {Device} from "../types/device.ts";
type DeviceListProps = {
    devices: Device[];
    deleteDevice: (id: string) => void;
    editDevice:(id: string, newName: string) => string;
    activateDevice: (id: string, newStatus: boolean) => void;
}


export default function DeviceList ({devices, deleteDevice, editDevice, activateDevice}: DeviceListProps) {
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
                    activateDevice={activateDevice}
                />
            ))}
        </div>
    );
}