import DeviceCard from "./DeviceCard";
import type {Device} from "../types/device.ts";
import {JSX} from "react";

type DeviceListProps = {
    devices: Device[];
    readOnly?: false;
    emptyMessage: string;
    deleteDevice: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    toggleDeviceStatus: (id: string) => void;
} |
{
    devices: Device[];
    readOnly: true;
    emptyMessage: string;
}


export default function DeviceList(props: DeviceListProps): JSX.Element {
    const {devices, emptyMessage} = props
    if (devices.length === 0) {
        return <p className="muted">{emptyMessage}</p>;
    }

    return (
        <div className="device-list">
            {devices.map((device) => (
                props.readOnly ?
                        <DeviceCard
                            key={device.id}
                            device={device}
                            readOnly
                        />  :
                        <DeviceCard
                            key={device.id}
                            device={device}
                            deleteDevice={props.deleteDevice}
                            editDevice={props.editDevice}
                            toggleDeviceStatus={props.toggleDeviceStatus}
                        />
            ))}
        </div>
    );
}
