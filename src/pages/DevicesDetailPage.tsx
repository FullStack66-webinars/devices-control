import {Link, useNavigate, useParams} from "react-router";
import type {Device} from "../types/device";
import {JSX, useState} from "react";

interface DevicesDetailPageProps {
    devices: Device[];
    toggleDeviceStatus: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    deleteDevice: (id: string) => void;
}

export default function DevicesDetailPage({
                                              devices,
                                              toggleDeviceStatus,
                                              editDevice,
                                              deleteDevice
                                          }: DevicesDetailPageProps): JSX.Element {
    const {id} = useParams();
    const navigate = useNavigate();

    const [isEditing, setIsEditing] = useState(false);
    const [draftName, setDraftName] = useState("");
    const [nameError, setNameError] = useState("");

    const device = devices.find((device) => device.id === id);
    if (device === undefined) {
        return (
            <main className='page'>
                <h1>Device not found</h1>
                <p>Device with ID {id} does not exist.</p>
                <Link className="link" to="/">Back to devices</Link>
            </main>
        )
    }

    const handleSave = () => {
        const error = editDevice(device.id, draftName);
        setNameError(error);

        if (!error) {
            setIsEditing(false);
        }
    }

    const handleCancel = () => {
        setNameError("");
        setIsEditing(false);
    }

    const handleEdit = () => {
        setDraftName(device.name);
        setIsEditing(true);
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
            ) : (
                <h2>{device.name}</h2>
            )}
            <p>Device ID: {id}</p>
            <p>Platform: {device.platform}</p>
            <p>Status: {device.isActive ? "Active" : "Inactive"}</p>
            <div className="actions">
                <button
                    disabled={isEditing}
                    onClick={handleEdit}
                >
                    Edit
                </button>
                <button
                    className="danger"
                    disabled={isEditing}
                    onClick={() => {
                        deleteDevice(device.id)
                        navigate("/", {replace: true})
                    }}
                >
                    Delete
                </button>
                <button
                    disabled={isEditing}
                    onClick={() => toggleDeviceStatus(device.id)}
                >
                    {device.isActive ? "Deactivate" : "Activate"}
                </button>
                <Link className="link" to="/">Back to devices</Link>
            </div>
        </main>
    )
}