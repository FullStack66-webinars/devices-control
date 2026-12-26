

import DeviceCard from "./DeviceCard";
import type {Device} from "../types/device";
import {JSX} from "react";

type DeviceListProps = {
    devices: Device[];
    readOnly?: boolean;
    emptyMessage: string;
};

export default function DeviceList({
                                       devices,
                                       emptyMessage,
                                       readOnly = false
                                   }: DeviceListProps): JSX.Element {
    if (devices.length === 0) {
        return <p className="muted">{emptyMessage}</p>;
    }

    return (
        <div className="device-list">
            {devices.map((device) => (
                <DeviceCard
                    key={device.id}
                    device={device}
                    readOnly={readOnly}
                />
            ))}
        </div>
    );
}