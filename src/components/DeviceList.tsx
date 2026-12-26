import DeviceCard from "./DeviceCard";
import type { Device } from "../types/device.ts";

type DeviceListBaseProps = {
    devices: Device[];
    emptyMessage: string;
};

type DeviceListReadOnlyProps = DeviceListBaseProps & {
    readOnly: true;
};

type DeviceListEditableProps = DeviceListBaseProps & {
    readOnly?: false;
    deleteDevice: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    toggleDeviceStatus: (id: string) => void;
};

type DeviceListProps = DeviceListReadOnlyProps | DeviceListEditableProps;

export default function DeviceList(props: DeviceListProps) {
    const { devices, emptyMessage } = props;

    if (devices.length === 0) {
        return <p className="muted">{emptyMessage}</p>;
    }

    return (
        <div className="device-list">
            {devices.map((device) =>
                props.readOnly ? (
                    <DeviceCard key={device.id} device={device} readOnly />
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