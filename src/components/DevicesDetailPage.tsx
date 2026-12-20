import {Link, useParams} from "react-router";
import {Device} from "../types/device";
import {JSX} from "react";
import DeviceCard from "./DeviceCard";
import NotFoundPage from "./NotFoundPage";
import NotFoundDevice from "./NotFoundDevice";

interface DevicesDetailPageProps {
    devices: Device[];
    deleteDevice: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    toggleDeviceStatus: (id: string) => void;
}

export default function DevicesDetailPage({devices,
                                              deleteDevice,
                                              editDevice,
                                              toggleDeviceStatus}: DevicesDetailPageProps): JSX.Element {
    const {id} = useParams();

    const device = devices.find((device) => device.id === id);
    if (device === undefined) {
        return (
            <NotFoundDevice/>
        )
    }
    return (
        <main className="page">
            <div className="device-detail-card">
                <Link className="btn back-to-devices" to="/">Back to devices</Link>
                <DeviceCard
                    key={device.id}
                    device={device}
                    deleteDevice={deleteDevice}
                    editDevice={editDevice}
                    toggleDeviceStatus={toggleDeviceStatus}
                    isDetailCard={true}
                />
            </div>
        </main>
    )
}