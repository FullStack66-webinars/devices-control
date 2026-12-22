import {type FormEvent, type ChangeEvent, type KeyboardEvent, type JSX, useState} from "react";
import {Link, useNavigate, useParams} from "react-router";
import type {Device} from "../types/device";

interface DevicesDetailPageProps {
    devices: Device[];
    toggleDeviceStatus: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    deleteDevice: (id: string) => void;
}

interface DeviceNameEditorProps {
    name: string;
    onSave: (name: string) => string;
}

function DeviceNameEditor({name, onSave}: DeviceNameEditorProps) {
    const [draft, setDraft] = useState<string | null>(null);
    const [error, setError] = useState("");

    function handleCancel() {
        setDraft(null);
        setError("");
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (draft === null) return;

        const message = onSave(draft);
        setError(message);

        if (!message) {
            setDraft(null);
        }
    }

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        setDraft(event.currentTarget.value);
        setError("");
    }

    function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
        if (event.key === "Escape") {
            handleCancel();
        }
    }

    if (draft === null) {
        return (
            <div className="actions">
                <button type="button" onClick={() => setDraft(name)}>
                    Edit
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Device name
                <input
                    className="name-input"
                    autoFocus
                    value={draft}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "name-error" : undefined}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                />
            </label>

            {error && (
                <span className="field-error" id="name-error" role="alert">
                    {error}
                </span>
            )}

            <div className="actions">
                <button type="submit">Save</button>
                <button type="button" onClick={handleCancel}>
                    Cancel
                </button>
            </div>
        </form>
    );
}

export default function DevicesDetailPage({
                                              devices,
                                              toggleDeviceStatus,
                                              editDevice,
                                              deleteDevice,
                                          }: DevicesDetailPageProps): JSX.Element {
    const {id} = useParams();
    const navigate = useNavigate();

    const device = devices.find((item) => item.id === id);

    if (device === undefined) {
        return (
            <main className="page">
                <h1>Device not found</h1>
                <p>Device ID: {id}</p>
                <Link className="link" to="/">Back to devices</Link>
            </main>
        );
    }

    function handleDelete() {
        if (!device) return;
        deleteDevice(device.id);
        navigate("/", {replace: true});
    }

    return (
        <main className="page device-details">
            <h1>{device.name}</h1>

            <DeviceNameEditor
                key={device.id}
                name={device.name}
                onSave={(name) => editDevice(device.id, name)}
            />

            <p>Device ID: {device.id}</p>
            <p>Platform: {device.platform}</p>
            <p>Status: {device.isActive ? "Active" : "Inactive"}</p>

            <div className="actions">
                <button
                    type="button"
                    onClick={() => toggleDeviceStatus(device.id)}
                >
                    {device.isActive ? "Deactivate" : "Activate"}
                </button>
                <button
                    type="button"
                    className="danger"
                    onClick={handleDelete}
                >
                    Delete
                </button>
            </div>

            <Link className="link" to="/">Back to devices</Link>
        </main>
    );
}