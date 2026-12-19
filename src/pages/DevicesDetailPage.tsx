import {useParams,Link} from "react-router";
import  type {Device} from "../types/device";
import type {JSX} from "react";
interface DevicesDetailPageProps {
    devices: Device[];
}

export default function DevicesDetailPage({devices}: DevicesDetailPageProps): JSX.Element {
    const {id} = useParams();

    const device = devices.find((device) => device.id === id);
    if (device === undefined) {
        return (
            <main className='page'>
                <h1>Device not found</h1>
                <p>Device ID: {id}</p>
                <Link className="link" to="/">Back to devices</Link>
            </main>
        )
    }
    return (
        <main className="page">
            <h1>{device.name}</h1>
            <p>Device ID: {device.id}</p>
            <p>Device Platform: {device.platform}</p>
            <p>Status: {device.isActive ? "Active" : "Inactive"}</p>
            <Link className="link" to="/">Back to devices</Link>
        </main>
    )
}