export type Platform =
    "Android" | "iOS"| "Linux"| "Windows"| "macOS";

export type Device = {
    id: string;
    name: string;
    platform: Platform;
    isActive:boolean
}

export type DeviceFormData = {
    name: string;
    platform: Platform;
    isActive:boolean
}

export const exampleDevice: Device  = {
    id: "101",
    name: "Phone",
    platform: "Android",
    isActive:true,
}