import { useState } from "react";
import type { Device } from "../types/device";

type DeviceCardProps = {
    device: Device;
    deleteDevice: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    toggleDeviceStatus: (id: string) => void;
};

const getDeviceStatusMessage = (isActive: boolean): string => {
    return isActive ? "Active" : "Inactive";
};

export default function DeviceCard({
                                       device,
                                       deleteDevice,
                                       editDevice,
                                       toggleDeviceStatus,
                                   }: DeviceCardProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [draftName, setDraftName] = useState(device.name);
    const [nameError, setNameError] = useState("");

    function handleSave() {
        const error = editDevice(device.id, draftName);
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
        setDraftName(device.name);
        setIsEditing(true);
    }

    return (
        <article className="device-card">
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

            <p>Platform: {device.platform}</p>
            <p>Status: {getDeviceStatusMessage(device.isActive)}</p>

            <div className="actions">
                <button
                    type="button"
                    disabled={isEditing}
                    onClick={handleEdit}
                >
                    Edit
                </button>

                <button
                    type="button"
                    className="danger"
                    disabled={isEditing}
                    onClick={() => deleteDevice(device.id)}
                >
                    Delete
                </button>

                <button
                    type="button"
                    disabled={isEditing}
                    onClick={() => toggleDeviceStatus(device.id)}
                >
                    {device.isActive ? "Deactivate" : "Activate"}
                </button>
            </div>
        </article>
    );
}