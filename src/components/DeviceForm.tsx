import { PLATFORMS } from "../constants/platforms";
import { useState } from "react";
import type { DeviceFormData, Platform } from "../types/device";
import type { ChangeEvent, SubmitEvent } from "react";

type DeviceErrors = {
    name?: string;
    platform?: string;
    isActive?: string;
};

type DeviceFormProps = {
    onAdd: (data: DeviceFormData) => DeviceErrors;
    onCancel: () => void;
};

export default function DeviceForm({ onAdd, onCancel }: DeviceFormProps) {
    const [formData, setFormData] = useState<DeviceFormData>({
        name: "",
        platform: "Android",
        isActive: true,
    });

    const [errors, setErrors] = useState<DeviceErrors>({});

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setErrors(onAdd(formData));
    }

    function handleChange(
        event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        const control = event.currentTarget;

        if (
            control instanceof HTMLInputElement &&
            control.type === "checkbox"
        ) {
            setFormData((previousData) => ({
                ...previousData,
                isActive: control.checked,
            }));

            return;
        }

        if (control instanceof HTMLSelectElement) {
            const selectedPlatform: Platform | undefined = PLATFORMS.find(
                (platform) => platform === control.value
            );

            if (!selectedPlatform) {
                return;
            }

            setFormData((previousData) => ({
                ...previousData,
                platform: selectedPlatform,
            }));

            return;
        }

        setFormData((previousData) => ({
            ...previousData,
            name: control.value,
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
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                            errors.name ? "name-error" : undefined
                        }
                        id="device-name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </label>

                {errors.name && (
                    <span
                        className="field-error"
                        id="name-error"
                        role="alert"
                    >
                        {errors.name}
                    </span>
                )}
            </p>

            <p>
                <label>
                    Operating system{" "}
                    <select
                        name="platform"
                        aria-invalid={Boolean(errors.platform)}
                        aria-describedby={
                            errors.platform ? "platform-error" : undefined
                        }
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
                    <span
                        className="field-error"
                        id="platform-error"
                        role="alert"
                    >
                        {errors.platform}
                    </span>
                )}
            </p>

            <p>
                <label>
                    <input
                        type="checkbox"
                        name="isActive"
                        aria-invalid={Boolean(errors.isActive)}
                        aria-describedby={
                            errors.isActive ? "isActive-error" : undefined
                        }
                        checked={formData.isActive}
                        onChange={handleChange}
                    />{" "}
                    Active
                </label>

                {errors.isActive && (
                    <span
                        className="field-error"
                        id="isActive-error"
                        role="alert"
                    >
                        {errors.isActive}
                    </span>
                )}
            </p>

            <div className="actions">
                <button type="submit">Add device</button>
                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            </div>
        </form>
    );
}