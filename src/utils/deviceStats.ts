import type {Device} from "../types/device";

export function countActiveDevices(devices: Device[]): number {
    return devices.filter(device => device.isActive).length;
}