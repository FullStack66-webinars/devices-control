export type Platform = "Android" | "iOS" | "Linux" | "Windows" | "macOS";

export type Device = {
    id: string;
    name: string;
    platform: Platform;
    isActive: boolean;
};

export type DeviceFormData = {
    name: string;
    platform: Platform;
    isActive: boolean;
};

export type DeviceErrors = {
    name?: string;
    platform?: string;
    isActive?: string;
}

export type DeviceFormProps = {
    onAdd:(data:DeviceFormData) => DeviceErrors;
    onCancel: () => void;
}