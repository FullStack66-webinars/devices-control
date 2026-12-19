import {useNavigate, useParams} from "react-router";
import {Device} from "../types/device";
import {JSX, useState} from "react";
import {getDeviceStatusMessage} from "../utils/deviceFormatters";
import {BackToDevicesLink} from "../components/BackToDevicesLink";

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
    const device = devices.find((device) => device.id === id);

    const [isEditing, setIsEditing] = useState(false);
    const [draftName, setDraftName] = useState("");
    const [nameError, setNameError] = useState("");
    const navigate = useNavigate();

    if (device === undefined) {
        return (
            <main className='page'>
                <h1>Device not found</h1>
                <p>The device with <b>ID: {id}</b> does not exist</p>
                <BackToDevicesLink/>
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

    const handleDelete = () => {
        deleteDevice(device.id)
        navigate("/", {replace: true})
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
                        aria-describedby={nameError ? "name-error" : undefined}
                        value={draftName}
                        onChange={(event) => {
                            setDraftName(event.target.value);
                            setNameError("");
                        }}
                    />
                    {nameError && (
                        <span
                            className="field-error"
                            id="name-error"
                            role="alert"
                        >
                            {nameError}
                        </span>
                    )}
                    <div className="actions">
                        <button className="success" onClick={handleSave}>
                            Save
                        </button>
                        <button className="cancel" onClick={handleCancel}>
                            Cancel
                        </button>
                    </div>
                </>
            ) : (
                <h1>{device.name}</h1>
            )}

            <p>Device ID: {id}</p>
            <p>Platform: {device.platform}</p>
            <p>Status: {getDeviceStatusMessage(device.isActive)}</p>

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
                    onClick={handleDelete}
                >
                    Delete
                </button>
                <button
                    onClick={() => toggleDeviceStatus(device.id)}>
                    {device.isActive ? "Deactivate" : "Activate"}
                </button>
                <BackToDevicesLink/>
            </div>
        </main>
    )
}