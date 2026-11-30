import {PLATFORMS} from "../constants/platforms.js";
import {useState} from "react";

export default function DeviceForm({
                                       onAdd,
                                       onCancel,
                                   }) {
    const [formData, setFormData] = useState({
        name: "",
        platform: PLATFORMS[0] ?? "Android",
        isActive: true,
    });
    const [errors, setErrors] = useState({});

    function handleSubmit(event) {
        event.preventDefault();
        const validationErrors = onAdd(formData) ?? {};
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
    }

    function handleChange(event) {
        const {name, type, value, checked} = event.target;
        setFormData((previousData) => ({
            ...previousData,
            [name]: type === "checkbox" ? checked : value,
        }));

        if (errors[name]) {
            setErrors((previousErrors) => {
                const updatedErrors = {...previousErrors};
                delete updatedErrors[name];
                return updatedErrors;
            });
        }
    }

    return (
        <form onSubmit={handleSubmit} className="panel" aria-label="Register device">
            <p>
                <label htmlFor="device-name">
                    Device name{" "}
                    <input
                        type="text"
                        name="name"
                        id="device-name"
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                    />
                </label>
                {errors.name && <span className="error-message" role="alert">{errors.name}</span>}
            </p>
            <p>
                <label htmlFor="device-platform">
                    Operating system{" "}
                    <select
                        id="device-platform"
                        name="platform"
                        value={formData.platform}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.platform)}
                    >
                        {PLATFORMS.map((platform) => (
                            <option key={platform} value={platform}>{platform}</option>
                        ))}
                    </select>
                </label>
                {errors.platform && <span className="error-message" role="alert">{errors.platform}</span>}
            </p>
            <p>
                <label>
                    <input
                        type="checkbox"
                        name="isActive"
                        checked={formData.isActive}
                        onChange={handleChange}
                    /> Active
                </label>
                {errors.isActive && <span className="error-message" role="alert">{errors.isActive}</span>}
            </p>
            <div className="actions">
                <button type="submit">Add device</button>
                <button type="button" onClick={onCancel}>Cancel</button>
            </div>
        </form>
    );
}