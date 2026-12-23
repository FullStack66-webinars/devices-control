import {useState} from "react";
import type {Device,DeviceControls} from "../types/device";
import {Link} from "react-router";

type DeviceCardProps = {
    device: Device;
} & DeviceControls;

const getDeviceStatusMessage = (isActive: boolean): string => {
    return isActive ? "Active" : "Inactive";
};

export default function DeviceCard({
                                       device,
                                       readOnly,
                                       deleteDevice,
                                       editDevice,
                                       toggleDeviceStatus
                                   }: DeviceCardProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [draftName, setDraftName] = useState(device.name);
    const [nameError, setNameError] = useState("");

    function handleSave() {
        if (readOnly) {
            return;
        }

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
        if (readOnly) {
            return;
        }
        setDraftName(device.name);
        setIsEditing(true);
    }

    return (
        <article className="device-card">
            {!readOnly && isEditing ? (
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
                <h2>
                    {readOnly ? (
                        device.name
                    ) : (
                        <Link to={`/devices/${device.id}`}>{device.name}</Link>
                    )}
                </h2>
            )}

            <p>Platform: {device.platform}</p>
            <p>Status: {getDeviceStatusMessage(device.isActive)}</p>

            {!readOnly && (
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
                    onClick={() => deleteDevice(device.id)}
                >
                    Delete
                </button>

                <button
                    disabled={isEditing}
                    onClick={() => toggleDeviceStatus(device.id)}
                >
                    {device.isActive ? "Deactivate" : "Activate"}
                </button>
            </div>
            )}
        </article>
    );
}
