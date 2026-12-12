import DeviceCard from "./DeviceCard";
import type {Device} from "../types/device.ts";

type DeviceListProps = {
    devices: Device[];
    deleteDevice: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    toggleDeviceStatus: (id: string) => void;
    emptyMessage: string;
}


export default function DeviceList({
                                       devices,
                                       deleteDevice,
                                       editDevice,
                                       toggleDeviceStatus,
                                       emptyMessage
                                   }: DeviceListProps) {
    if (devices.length === 0) {
        return <p className="muted">{emptyMessage}</p>;
    }

    return (
        <div className="device-list">
            {devices.map((device) => (
                <DeviceCard
                    key={device.id}
                    device={device}
                    deleteDevice={deleteDevice}
                    editDevice={editDevice}
                    toggleDeviceStatus={toggleDeviceStatus}
                />
            ))}
        </div>
    );
}
