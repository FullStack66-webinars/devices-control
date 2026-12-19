import { Link, useParams, useNavigate } from "react-router";
import { Device } from "../types/device";
import { JSX } from "react";
import { useState } from "react";

interface DevicesDetailPageProps {
  devices: Device[];
  toggleDeviceStatus: (id: string) => void;
  deleteDevice: (id: string) => void;
  editDevice: (id: string, newName: string) => string;
}

export default function DevicesDetailPage({
  devices,
  toggleDeviceStatus,
  deleteDevice,
  editDevice,
}: DevicesDetailPageProps): JSX.Element {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState("");
  const [editError, setEditError] = useState("");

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

        {isEditing && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const error = editDevice(device.id, newName);
              setEditError(error);
              if (!error) {
                setIsEditing(false);
              }
            }}
          >
            <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} />
            {editError && <p className="field-error">{editError}</p>}
            <button type="submit">Save</button>
            <button
              type="button"
              onClick={() => {
                setIsEditing(false);
                setEditError("");
              }}
            >
              Cancel
            </button>
          </form>
        )}

        <button
          className="editing"
          onClick={() => {
            setNewName(device.name);
            setIsEditing(true);
          }}
          disabled={isEditing}
        >
          Edit
        </button>
      </div>
      <>Device ID: {id}</>
      <Link to="/">Back to Devices</Link>
    </main>
  );
}

// Подсказка useParams дает читать с поисковой строки параметры марщрута
// useNavigate позволяет программно менять маршрут,например после удаления устройства перейти обратно на список устройств а replace говорит о том что даже если нажмем на кнопку назад в браузере мы не вернемся к тому устройству что мы там удалили.
// import JSX - нужно для типизации возвращаемого значения компонента как JSX.Element
