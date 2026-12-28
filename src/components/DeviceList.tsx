import DeviceCard from "./DeviceCard";
import type {Device} from "../types/device.ts";
import {JSX} from "react";

type DeviceListProps = {
    devices: Device[];
    emptyMessage: string;
    readOnly?: boolean;
};

export default function DeviceList(props: DeviceListProps): JSX.Element {
    const {devices, emptyMessage, readOnly} = props;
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
