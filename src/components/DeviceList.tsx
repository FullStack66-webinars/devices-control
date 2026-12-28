import DeviceCard from "./DeviceCard";
import type {Device} from "../types/device.ts";
import {JSX} from "react";


type DeviceListProps = {
    devices: Device[];
    readOnly?: boolean;
    emptyMessage: string;

} 


export default function DeviceList(props: DeviceListProps): JSX.Element {

    const {devices, emptyMessage} = props;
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

                        />
            ))}
        </div>
    );
}
