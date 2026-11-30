import { PLATFORMS } from "../constants/platforms.js";
import { useState } from "react";

export default function DeviceForm({
                                       onAdd,
                                       onCancel,
                                   }) {
    const [formData, setFormData] = useState({
        name: "",
        platform: "Android",
        isActive: true,
    });

    const [errors, setErrors] = useState({});

    function handleSubmit(event) {
        event.preventDefault();

        const validationErrors = onAdd(formData);

        if (validationErrors) {
            setErrors(validationErrors);
        }
    }

    function handleChange(event) {
        const { name, type, value, checked } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: type === "checkbox" ? checked : value,
        }));
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="panel"
            aria-label="Register device"
        >
            <p>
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

                {errors.name && (
                    <span className="error-message">
                        {errors.name}
                    </span>
                )}
            </p>

            <p>
                <label>
                    Operating system{" "}
                    <select
                        name="platform"
                        value={formData.platform}
                        onChange={handleChange}
                    >
                        {PLATFORMS.map((platform) => (
                            <option key={platform} value={platform}>
                                {platform}
                            </option>
                        ))}
                    </select>
                </label>

                {errors.platform && (
                    <span className="error-message">
                        {errors.platform}
                    </span>
                )}
            </p>

            <p>
                <label>
                    <input
                        type="checkbox"
                        name="isActive"
                        checked={formData.isActive}
                        onChange={handleChange}
                    />
                    {" "}Active
                </label>

                {errors.isActive && (
                    <span className="error-message">
                        {errors.isActive}
                    </span>
                )}
            </p>

            <div className="actions">
                <button type="submit">
                    Add device
                </button>

                <button
                    type="button"
                    onClick={onCancel}
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}