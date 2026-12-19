import { Link, useParams, useNavigate } from "react-router";
import { Device } from "../types/device";
import { JSX } from "react";
interface DevicesDetailPageProps {
  devices: Device[];
  toggleDeviceStatus: (id: string) => void;
  deleteDevice: (id: string) => void;
}

export default function DevicesDetailPage({
  devices,
  toggleDeviceStatus,
  deleteDevice,
}: DevicesDetailPageProps): JSX.Element {
  const { id } = useParams();
  const navigate = useNavigate();

  const device = devices.find((device) => device.id === id);
  if (device === undefined) {
    return (
      <main className="page">
        <h1>Device not found</h1>
        <h2>Device with ID: {id} not found</h2>
        <Link to="/">Back to Devices</Link>
      </main>
    );
  }
  return (
    <main className="page">
      <h1>{device.name}</h1>
      <p>Platform: {device.platform}</p>
      <p>Status: {device.isActive ? "Active" : "Inactive"}</p>
      <div className="actions">
        <button onClick={() => toggleDeviceStatus(device.id)}>
          {device.isActive ? "Deactivate" : "Activate"}
        </button>
        <button
          className="danger"
          onClick={() => {
            deleteDevice(device.id);
            navigate("/", { replace: true });
          }}
        >
          Delete
        </button>
      </div>
      <>Device ID: {id}</>
      <Link to="/">Back to Devices</Link>
    </main>
  );
}
