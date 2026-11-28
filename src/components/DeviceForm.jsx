import {PLATFORMS} from "../constants/platforms.js";
import {useState} from "react";

export default function DeviceForm({
                                       onAdd,
    onCancel, errors,
}) {
    const [formData, setFormData] = useState({
        name: "",
        platform: "Android",
        isActive: true,
    });

    function handleSubmit(event) {
        event.preventDefault();
        onAdd(formData);
    }

    function handleChange(event) {
        const {name, type, value, checked} = event.target;
        setFormData((previousData) => ({
            ...previousData,
            [name]: type === "checkbox" ? checked : value,
        }));
    }

    return (
        <form onSubmit={handleSubmit} className="panel" aria-label="Register device">
            <div>
                <label htmlFor="device-name">
                    Device name{" "}
                    <input
                        type="text"
                        name="name"
                        id="device-name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </label>
                {errors.name && <p className="error">{errors.name}</p>}
            </div>
            <div>
                <label htmlFor="device-platform">
                    Operating system{" "}
                    <select
                        name="platform"
                        id="device-platform"
                        value={formData.platform}
                        onChange={handleChange}
                    >
                        {PLATFORMS.map((platform) => (
                            <option key={platform} value={platform}>{platform}</option>
                        ))}
                    </select>
                </label>
                {errors.platform && <p className="error">{errors.platform}</p>}
            </div>
            <div>
                <label htmlFor="device-active">
                    <input
                        type="checkbox"
                        name="isActive"
                        id="device-active"
                        checked={formData.isActive}
                        onChange={handleChange}
                    /> Active
                </label>
                {errors.isActive && <p className="error">{errors.isActive}</p>}
            </div>
            <div className="actions">
                <button type="submit">Add device</button>
                <button type="button"
                onClick={onCancel}
                >Cancel</button>
            </div>
        </form>
    );
}
