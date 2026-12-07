import {PLATFORMS} from "../constants/platforms";
import type {Device, DeviceErrors, DeviceFormData} from "../types/device";

export function validateDeviceName(
    name: string,
    devices: Device[],
    excludedId: string | null = null
): string {
    const trimmedName = typeof name === "string" ? name.trim() : "";
    const nameLength = [...trimmedName].length;

    if (nameLength < 2 || nameLength > 50) {
        return "Device name must be between 2 and 50 characters.";
    }

    const normalizedName = trimmedName.toLowerCase();
    const hasDuplicate = devices.some(({id, name: deviceName}) => (
        (excludedId === null || id !== excludedId) &&
        deviceName.trim().toLowerCase() === normalizedName
    ));

    return hasDuplicate ? "A device with this name already exists." : "";
}

export function validateDevice(formData: DeviceFormData, devices: Device[]): DeviceErrors {
    const {name, platform, isActive} = formData ?? {};
    const errors: DeviceErrors = {};
    const nameError = validateDeviceName(name, devices);

    if (nameError) {
        errors.name = nameError;
    }

    if (!PLATFORMS.includes(platform)) {
        errors.platform = "Select a valid operating system.";
    }

    if (typeof isActive !== "boolean") {
        errors.isActive = "Active status must be true or false.";
    }

    return errors;
}

export function isDevice(value: unknown): value is Device{
    if (typeof value !== 'object' || value === null ) {
        return false;
    }
    const item = value as Record<string, unknown>;
    return (
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        PLATFORMS.some(platform => platform === item.platform) &&
        typeof item.isActive === "boolean"
    )
}