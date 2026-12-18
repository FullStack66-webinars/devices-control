import {Link, useParams, useNavigate} from "react-router";
import type {Device} from "../types/device";
import type {JSX} from "react";
import {useState} from "react";
import {getDeviceStatusMessage} from "../utils/deviceStatus";

interface DevicesDetailPageProps {
    devices: Device[];
    toggleDeviceStatus: (id: string) => void;
    onEditDevice: (id: string, newName: string) => string
    onDeleteDevice: (id: string) => void
}

export default function DevicesDetailPage({
                                              devices,
                                              toggleDeviceStatus,
                                              onEditDevice,
    onDeleteDevice,
                                          }: DevicesDetailPageProps): JSX.Element {
    const {id} = useParams();
    const [isEditing, setIsEditing] = useState(false);
    const [draftName, setDraftName] = useState("");
    const [nameError, setNameError] = useState("");
    const navigate = useNavigate();

    const device = devices.find((device) => device.id === id);
    if (device === undefined) {
        return (
            <main className='page'>
                <h1>Device not found</h1>
                <p>Device ID: {id} is not found</p>
                <Link className="link" to="/">Back to devices</Link>
            </main>
        )
    }
    const currentDevice = device
    function handleDelete() {
        onDeleteDevice(currentDevice.id);
        navigate("/", {replace: true});
    }

    function handleSave() {
        const error = onEditDevice(currentDevice.id, draftName);
        setNameError(error);

        if (!error) {
            setIsEditing(false);
        }
    }

    function handleCancel() {
        setNameError("");
        setIsEditing(false);
    }

    function handleEdit() {
        setDraftName(currentDevice.name);
        setIsEditing(true);
        setNameError("");
    }


    return (
        <main className="page">
            {isEditing ? (
                <>
                    <input
                        className="name-input"
                        type="text"
                        aria-label="Device name"
                        aria-invalid={Boolean(nameError)}
                        aria-describedby={
                            nameError
                                ? `edit-name-error-${device.id}`
                                : undefined
                        }
                        value={draftName}
                        autoFocus
                        onBlur={handleSave}
                        onKeyDown={(event) => {
                            if (event.key === "Enter") handleSave();
                            if (event.key === "Escape") handleCancel();
                        }}
                        onChange={(event) => {
                            setDraftName(event.target.value);
                            setNameError("");
                        }}
                    />

                    {nameError && (
                        <span
                            className="field-error"
                            id={`edit-name-error-${device.id}`}
                            role="alert"
                        >
                            {nameError}
                        </span>
                    )}
                </>
            ):(
            <h1>{device.name}</h1>)}
            <p>Device ID: {device.id}</p>
            <p>Platform: {device.platform}</p>
            <p>Status: {getDeviceStatusMessage(device.isActive)}</p>
            <div className="actions">
                <button
                    disabled={isEditing}
                    onClick={() => toggleDeviceStatus(device.id)}
                >
                    {device.isActive ? "Deactivate" : "Activate"}
                </button>
                <button
                    disabled={isEditing}
                    onClick={handleEdit}
                >
                    Edit
                </button>
                <button
                    className="danger"
                    disabled={isEditing}
                    onClick={handleDelete}
                >
                    Delete
                </button>
                <Link className="link" to="/">Back to devices</Link>
            </div>

        </main>
    )
}