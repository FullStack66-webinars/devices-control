import {useContext, useState} from "react";
import type {Device} from "../types/device";
import {Link} from "react-router";
import {DeviceActionsContext} from "../context/DeviceActionsContext";

type DeviceCardProps = {
    device: Device;
    readOnly?: boolean;
};

const getDeviceStatusMessage = (isActive: boolean): string => {
    return isActive ? "Active" : "Inactive";
};

export default function DeviceCard({device, readOnly = false}: DeviceCardProps) {
    const actions = useContext(DeviceActionsContext);
    const [isEditing, setIsEditing] = useState(false);
    const [draftName, setDraftName] = useState(device.name);
    const [nameError, setNameError] = useState("");

    function handleSave() {
        if (readOnly || !actions?.editDevice) {
            return;
        }
        const error = actions.editDevice(device.id, draftName);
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

    const canEdit = !readOnly && Boolean(actions?.editDevice);
    const canDelete = !readOnly && Boolean(actions?.deleteDevice);
    const canToggle = Boolean(actions?.toggleDeviceStatus);

    return (
        <article className="device-card">
            {readOnly ? (
                <h2>{device.name}</h2>
            ) : isEditing ? (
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
                    <Link to={`/devices/${device.id}`}>{device.name}</Link>
                </h2>
            )}

            <p>Platform: {device.platform}</p>
            <p>Status: {getDeviceStatusMessage(device.isActive)}</p>

            {(canEdit || canDelete || canToggle) && (
                <div className="actions">
                    {canEdit && (
                        <button
                            disabled={isEditing}
                            onClick={handleEdit}
                        >
                            Edit
                        </button>
                    )}

                    {canDelete && (
                        <button
                            className="danger"
                            disabled={isEditing}
                            onClick={() => actions?.deleteDevice?.(device.id)}
                        >
                            Delete
                        </button>
                    )}

                    {canToggle && (
                        <button
                            disabled={isEditing || actions?.isTogglePending}
                            onClick={() =>
                                actions?.toggleDeviceStatus(
                                    device.id,
                                    !device.isActive
                                )
                            }
                        >
                            {device.isActive ? "Deactivate" : "Activate"}
                        </button>
                    )}
                </div>
            )}
        </article>
    );
}