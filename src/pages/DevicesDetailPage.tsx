import {Link, useNavigate, useParams} from "react-router";
import type {Device} from "../types/device";
import {useState, type JSX} from "react";

interface DevicesDetailPageProps {
    devices: Device[];
    toggleDeviceStatus: (id: string, nextIsActive: boolean) => void;
    editDevice: (id: string, newName: string) => Promise<string>;
    deleteDevice: (id: string) => Promise<boolean>;
}

interface DeviceNameEditorProps {
    name: string;
    onSave: (name: string) => Promise<string>;
}

function DeviceNameEditor({name, onSave}: DeviceNameEditorProps) {
    const [draft, setDraft] = useState<string | null>(null);
    const [error, setError] = useState("");

    function cancel() {
        setDraft(null);
        setError("");
    }

    if (draft === null) {
        return (
            <div className="actions">
                <button type="button" onClick={() => setDraft(name)}>Edit</button>
            </div>
        );
    }

    return (
        <form onSubmit={async (event) => {
            event.preventDefault();
            const message = await onSave(draft);
            setError(message);
            if (!message) setDraft(null);
        }}>
            <label>
                Device name
                <input
                    className="name-input"
                    autoFocus
                    value={draft}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "name-error" : undefined}
                    onChange={(event) => {
                        setDraft(event.currentTarget.value);
                        setError("");
                    }}
                    onKeyDown={(event) => {
                        if (event.key === "Escape") cancel();
                    }}
                />
            </label>
            {error && <span className="field-error" id="name-error" role="alert">{error}</span>}
            <div className="actions">
                <button type="submit">Save</button>
                <button type="button" onClick={cancel}>Cancel</button>
            </div>
        </form>
    );
}

export default function DevicesDetailPage({
    devices, toggleDeviceStatus, editDevice, deleteDevice
}: DevicesDetailPageProps): JSX.Element {
    const {id} = useParams();
    const navigate = useNavigate();
    const [deleteError, setDeleteError] = useState("");

    const device = devices.find((device) => device.id === id);
    if (device === undefined) {
        return (
            <main className="page">
                <h1>Device not found</h1>
                <p>Device ID: {id}</p>
                <Link className="link" to="/">Back to devices</Link>
            </main>
        );
    }

    const handleDelete = async () => {
        const isDeleted = await deleteDevice(device.id);
        if (isDeleted) {
            navigate("/", {replace: true});
        } else {
            setDeleteError("Could not delete the device. Please try again.");
        }
    };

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
                <button type="button" onClick={() => toggleDeviceStatus(device.id, !device.isActive)}>
                    {device.isActive ? "Deactivate" : "Activate"}
                </button>
                <button type="button" className="danger" onClick={handleDelete}>
                    Delete
                </button>
            </div>
            {deleteError && <p className="warning" role="alert">{deleteError}</p>}
            <Link className="link" to="/">Back to devices</Link>
        </main>
    );
}
