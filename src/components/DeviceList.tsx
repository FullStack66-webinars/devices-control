import DeviceCard from "./DeviceCard";
import type {Device} from "../types/device.ts";
import {JSX} from "react";

type DeviceListProps = {
    devices: Device[];
    readOnly?: boolean;
    emptyMessage: string;
}


export default function DeviceList({devices, readOnly, emptyMessage}: DeviceListProps): JSX.Element {
    if (devices.length === 0) {
        return <p className="muted">{emptyMessage}</p>;
    }

    return (
        <div className="device-list">
            {devices.map((device) => (
                readOnly ?
                        <DeviceCard
                            key={device.id}
                            device={device}
                            readOnly
                        />  :
                        <DeviceCard
                            key={device.id}
                            device={device}
                        />
            ))}
        </div>
    );
}
