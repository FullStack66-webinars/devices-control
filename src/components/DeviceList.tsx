import DeviceCard from "./DeviceCard";
import type {Device} from "../types/device.ts";

type DeviceListProps = {
    devices: Device[];
    emptyMessage: string;
    deleteDevice: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    toggleDeviceStatus: (id: string) => void;
}


export default function DeviceList({
                                       devices,
                                       emptyMessage,
                                       deleteDevice,
                                       editDevice,
                                       toggleDeviceStatus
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
                    isDetailCard={false}
                />
            ))}
        </div>
    );
}
