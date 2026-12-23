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
};

export type ActivityFilter = "all" | "active" | "inactive";

export type DeviceControls =
    | {
    readOnly?: false;
    deleteDevice: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    toggleDeviceStatus: (id: string) => void;
}
    | {
    readOnly: true;
    deleteDevice?: never;
    editDevice?: never;
    toggleDeviceStatus?: never;
};