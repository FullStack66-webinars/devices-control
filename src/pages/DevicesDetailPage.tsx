import {Link, useNavigate, useParams} from "react-router";
import type {Device} from "../types/device";
import {useState, type JSX} from "react";

interface DevicesDetailPageProps {
    devices: Device[];
    toggleDeviceStatus: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    deleteDevice: (id: string) => void;
}

export default function DevicesDetailPage({
    devices, toggleDeviceStatus, editDevice, deleteDevice
}: DevicesDetailPageProps): JSX.Element {
    const {id} = useParams();
    const navigate = useNavigate();

    const device = devices.find((device) => device.id === id);
    if (device === undefined) {
        return (
            <main className='page'>
                <h1>Device not found</h1>
                <p>Device ID: {id}</p>
                <Link className="link" to="/">Back to devices</Link>
            </main>
        )
    }
    const handleDelete = () => {
        deleteDevice(device.id);
        navigate("/", {replace: true});
    };

    return (
        <main className="page">
            <h1>{device.name}</h1>
            <DeviceNameEditor key={device.id} device={device} editDevice={editDevice}/>
            <p>Device ID: {id}</p>
            <p>Platform: {device.platform}</p>
            <p>Status: {device.isActive ? "Active" : "Inactive"}</p>
            <button onClick={() => toggleDeviceStatus(device.id)}>
                {device.isActive ? "Deactivate" : "Activate"}
            </button>
            <button onClick={handleDelete}>Delete</button>
            <Link className="link" to="/">Back to devices</Link>
        </main>
    )
}

interface DeviceNameEditorProps {
    device: Device;
    editDevice: DevicesDetailPageProps["editDevice"];
}

function DeviceNameEditor({device, editDevice}: DeviceNameEditorProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [draftName, setDraftName] = useState(device.name);
    const [nameError, setNameError] = useState("");

    function handleEdit() {
        setDraftName(device.name);
        setNameError("");
        setIsEditing(true);
    }

    function handleSave() {
        const error = editDevice(device.id, draftName);
        setNameError(error);
        if (!error) setIsEditing(false);
    }

    if (!isEditing) {
        return <button onClick={handleEdit}>Edit</button>;
    }

    return (
        <form onSubmit={event => {
            event.preventDefault();
            handleSave();
        }}>
            <input
                className="name-input"
                aria-label="Device name"
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? "name-error" : undefined}
                autoFocus
                value={draftName}
                onChange={event => {
                    setDraftName(event.target.value);
                    setNameError("");
                }}
            />
            {nameError && <span className="field-error" id="name-error" role="alert">{nameError}</span>}
            <button type="submit">Save</button>
            <button type="button" onClick={() => setIsEditing(false)}>Cancel</button>
        </form>
    );
}
