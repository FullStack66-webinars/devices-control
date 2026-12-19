import {useParams,Link} from "react-router";
import  type {Device} from "../types/device";
import type {JSX} from "react";
import {useState} from "react";

interface DevicesDetailPageProps {
    devices: Device[];
    toggleDeviceStatus: (id: string) => void;
    editDevice: (id: string,newName:string) => string;
}

export default function DevicesDetailPage({devices,
                                          toggleDeviceStatus,
                                          editDevice}:
                                          DevicesDetailPageProps): JSX.Element {
    const {id} = useParams();
    const device = devices.find((device) => device.id === id);
    const [isEditing, setIsEditing] = useState(false);
    const [draftName, setDraftName] = useState("");
    const [nameError, setNameError] = useState("");

    if (device === undefined) {
        return (
            <main className='page'>
                <h1>Device not found</h1>
                <p>Device ID: {id}</p>
                <Link className="link" to="/">Back to devices</Link>
            </main>
        )
    }
    const handleEdit = () => {
        setDraftName(device.name)
        setIsEditing(true);
        setNameError("");
    }
    const handleCancel = () => {
        setDraftName(device.name)
        setNameError("")
        setIsEditing(false);
    }
    const handleSave = () => {
        const error = editDevice(device.id, draftName);
        if (error) {
            setNameError(error);
            return
        }
        setNameError("");
        setIsEditing(false);

    }

    return (
        <main className="page">
            { isEditing ? (
                <>
                <input type="text" className="name-input"
                       aria-label="Device name" value={draftName}
                       onChange={(e) => {
                           setDraftName(e.target.value);
                           setNameError("");
                       }} autoFocus={true}
                       aria-invalid={Boolean(nameError)}
                       aria-describedby={nameError ? "edit-name-error" : undefined}
                       onKeyDown={(event) => {
                           if (event.key === "Enter") {
                               event.preventDefault();
                               handleSave();
                           }

                           if (event.key === "Escape") {
                               event.preventDefault();
                               handleCancel();
                           }
                       }}/>
                    {nameError && (
                        <span className="field-error" role="alert" id="edit-name-error">
                             {nameError}
                        </span>
                    )}</>

                )
                :(
                    <h1>{device.name}</h1>
                )

            }
            <p>Device ID: {device.id}</p>
            <p>Device Platform: {device.platform}</p>
            <p>Status: {device.isActive ? "Active" : "Inactive"}</p>
            <div className="actions">
                {isEditing ? (
                    <>
                        <button type="button" onClick={handleSave}>
                            Save
                        </button>
                        <button type="button" onClick={handleCancel}>
                            Cancel
                        </button>
                    </>
                ) : (
                    <button type="button" onClick={handleEdit}>
                        Edit
                    </button>
                )}
            <button type="button" onClick={() => toggleDeviceStatus(device.id)}>
                {device.isActive ? "Deactivate" : "Activate"}
            </button>
            <Link className="link" to="/">Back to devices</Link>
            </div>
        </main>
    )
}