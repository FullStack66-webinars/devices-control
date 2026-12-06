import { PLATFORMS } from "../constants/platforms";
import type { Device, DeviceFormData } from "../types/device";

export type DeviceErrors = {
    name?: string;
    platform?: string;
    isActive?: string;
};

export function validateDeviceName(
    name: unknown,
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

export function validateDevice(
    formData: DeviceFormData | null | undefined,
    devices: Device[]
): DeviceErrors {
    const {name, platform, isActive} = formData ?? {};
    const errors: DeviceErrors = {};
    const nameError = validateDeviceName(name, devices);

    if (nameError) {
        errors.name = nameError;
    }

    if (!(typeof platform === "string" && PLATFORMS.some((p) => p === platform))) {
        errors.platform = "Select a valid operating system.";
    }

    if (typeof isActive !== "boolean") {
        errors.isActive = "Active status must be true or false.";
    }

    return errors;
}