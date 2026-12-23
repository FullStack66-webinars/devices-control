import DeviceCard from "./DeviceCard";
import type {Device,DeviceControls} from "../types/device.ts";

type DeviceListProps = {
    devices: Device[];
    emptyMessage: string;
}& DeviceControls;


export default function DeviceList({
                                       devices,
                                       readOnly,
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
                readOnly ? (
                    <DeviceCard
                        key={device.id}
                        device={device}
                        readOnly
                    />
                ) : (
                    <DeviceCard
                        key={device.id}
                        device={device}
                        deleteDevice={deleteDevice}
                        editDevice={editDevice}
                        toggleDeviceStatus={toggleDeviceStatus}
                    />
                )
            ))}
        </div>
    );
}
