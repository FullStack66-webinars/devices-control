import DeviceCard from "./DeviceCard";
import type {Device} from "../types/device.ts";
import type {DeviceAccessProps} from "./DeviceCard";

type DeviceListProps = {
    devices: Device[];
    emptyMessage: string;
} & DeviceAccessProps;


export default function DeviceList(props: DeviceListProps) {
    const {devices, emptyMessage} = props;
    if (devices.length === 0) {
        return <p className="muted">{emptyMessage}</p>;
    }

    return (
        <div className="device-list">
            {devices.map(device =>
                props.readOnly ? (
                    <DeviceCard
                        key={device.id}
                        device={device}
                        readOnly
                    />
                ) : (
                    <DeviceCard
                        key={device.id}
                        device={device}
                        deleteDevice={props.deleteDevice}
                        editDevice={props.editDevice}
                        toggleDeviceStatus={props.toggleDeviceStatus}
                    />
                )
            )}
        </div>
    );
}
