import DeviceCard, {type DeviceMode} from "./DeviceCard";
import type {Device} from "../types/device.ts";

type DeviceListProps = {
    devices: Device[];
    emptyMessage: string;
} & DeviceMode;

export default function DeviceList({devices, emptyMessage, ...mode}: DeviceListProps) {
    if (devices.length === 0) {
        return <p className="muted">{emptyMessage}</p>;
    }

    return (
        <div className="device-list">
            {devices.map((device) => (
                <DeviceCard
                    key={device.id}
                    device={device}
                    {...mode}
                />
            ))}
        </div>
    );
}
