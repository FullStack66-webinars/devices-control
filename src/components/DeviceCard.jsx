import {useRef, useState} from "react";

export default function DeviceCard({device, deleteDevice, editDevice}) {
    const [isEditing, setIsEditing] = useState(false);
    const [draftName, setDraftName] = useState(device.name);
    const [error, setError] = useState("");
    const isCancellingRef = useRef(false);

    function handleStartEdit() {
        isCancellingRef.current = false;
        setDraftName(device.name);
        setError("");
        setIsEditing(true);
    }

    function handleSaveClick() {
        if (isCancellingRef.current) {
            isCancellingRef.current = false;
            return;
        }

        const validationError = editDevice(device.id, draftName);
        if (validationError) {
            setError(validationError);
            return;
        }

        setDraftName(draftName.trim());
        setError("");
        setIsEditing(false);
    }

    function handleCancelClick() {
        isCancellingRef.current = true;
        setDraftName(device.name);
        setError("");
        setIsEditing(false);
    }

    return (
        <article className="device-card">
            {isEditing ? (
                <div>
                    <input
                        className="name-input"
                        type="text"
                        value={draftName}
                        autoFocus
                        aria-invalid={Boolean(error)}
                        onBlur={handleSaveClick}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault();
                                handleSaveClick();
                            }
                            if (e.key === "Escape") {
                                e.preventDefault();
                                handleCancelClick();
                            }
                        }}
                        onChange={(e) => {
                            setDraftName(e.target.value);
                            if (error) setError("");
                        }}
                    />
                    {error && <p className="error-message" role="alert">{error}</p>}
                </div>
            ) : (
                <h2>{device.name}</h2>
            )}
            <p>Platform: {device.platform}</p>
            <div className="actions">
                <button disabled={isEditing} onClick={handleStartEdit}>Edit</button>
                <button className="danger" onClick={() => deleteDevice(device.id)}>Delete</button>
            </div>
        </article>
    )
}