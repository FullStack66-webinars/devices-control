import {Link, useParams, useNavigate} from "react-router";
import {Device} from "../types/device";
import {JSX} from "react";
import {useState} from 'react'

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
                                              editDevice
                                          }: DevicesDetailPageProps): JSX.Element {
    const {id} = useParams();
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [draftName, setDraftName] = useState<string>("");
    const [error, setError] = useState<string>("");

    function handleDelete(deviceId: string): void {
        deleteDevice(deviceId);
        navigate("/", {replace: true});
    }

    function startEditing(currentName: string): void {
        setDraftName(currentName);
        setError("");
        setIsEditing(true);
    }

    function cancelEditing(): void {
        setIsEditing(false);
        setError("");
    }

    function saveName(deviceId: string): void {
        const validationError = editDevice(deviceId, draftName);

        if (validationError) {
            setError(validationError);
            return;
        }
        setError("");
        setIsEditing(false);
    }

    const device = devices.find((device) => device.id === id);
    if (device === undefined) {
        return (
            <main className='page'>
                <h1>Device not found</h1>

                <p>Requested ID: {id}</p>

                <Link className="link" to="/">Back to devices</Link>
            </main>
        )
    }
    return (
        <main className="page">
            <h1>{device.name}</h1>

            <p>Device ID: {id}</p>
            <p>Platform: {device.platform}</p>
            <p>Status: {device.isActive ? "Active" : "Inactive"}</p>

            {isEditing ? (
                <div>
                    <label>
                        Device name
                        <input
                            value={draftName}
                            onChange={(event) =>
                                setDraftName(event.currentTarget.value)
                            }
                        />
                    </label>

                    {error && <p role="alert">{error}</p>}

                    <div className="actions">
                        <button onClick={() => saveName(device.id)}>
                            Save
                        </button>

                        <button onClick={cancelEditing}>
                            Cancel
                        </button>
                    </div>
                </div>
            ) : (
                <div className="actions">
                    <button onClick={() => startEditing(device.name)}>
                        Edit
                    </button>
                </div>
            )}


            <div className="actions">
                <button onClick={() => toggleDeviceStatus(device.id)}>
                    {device.isActive ? "Deactivate" : "Activate"}
                </button>

                <button
                    className="danger"
                    onClick={() => handleDelete(device.id)}
                >
                    Delete
                </button>

                <Link className="link" to="/">Back to devices</Link>

            </div>
        </main>
    )


}

