import {Link, useNavigate, useParams} from "react-router";
import {Device} from "../types/device";
import {JSX} from "react";
import DeviceCard from "./DeviceCard";
import DeviceNotFoundPage from "./DeviceNotFoundPage";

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

    const navigate = useNavigate();
    function handleDelete(id:string) {
        deleteDevice(id);
        navigate("/", { replace: true });
    }

    const {id} = useParams();

    const device = devices.find((device) => device.id === id);
    if (device === undefined) {
        return (
            <DeviceNotFoundPage id={id}/>
        )
    }
    return (
        <main className="page">
            <div className="device-detail-card">
                <Link className="btn back-to-devices" to="/">Back to devices</Link>
                <DeviceCard
                    key={device.id}
                    device={device}
                    deleteDevice={handleDelete}
                    editDevice={editDevice}
                    toggleDeviceStatus={toggleDeviceStatus}
                    isDetailCard={true}
                />
            </div>
        </main>
    )
}