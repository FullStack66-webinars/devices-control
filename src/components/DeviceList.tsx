import DeviceCard from "./DeviceCard";
import type {Device} from "../types/device.ts";
import type {Platform} from "../lesson45/device";
type DeviceListProps = {
    devices: Device[];
    deleteDevice: (id: string) => void;
    editDevice:(id: string, newName: string) => string;
    toggleDeviceStatus: (id: string) => void;
    visibleDevices: Device[];
    filterPlatform: Platform | "all";
}

export default function DeviceList({
    devices,
    deleteDevice,
    editDevice,
    toggleDeviceStatus,
    visibleDevices,
    filterPlatform
}: DeviceListProps) {
    if (devices.length === 0) {
        return <p className="muted">No devices found.</p>;
    }

    if(visibleDevices.length === 0)
        return <p className="muted">No {filterPlatform} devices found.</p>

    return (
        <div className="device-list">
            {visibleDevices.map((device) => (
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
