export type Platform = "Android" | "iOS" | "Linux" | "Windows" | "macOS";

export type Device = {
    id: string;
    name: string;
    platform: Platform;
    isActive: boolean;
};

export type DeviceFormData = Omit<Device, 'id'>;

export type DeviceUpdate = Pick<Device, "id"> & Partial<Pick<Device, "name" | "isActive">>;

export type DeviceErrors = {
    name?: string;
    platform?: string;
    isActive?: string;
    form?: string;
};

export type ActivityFilter = "all" | "active" | "inactive";