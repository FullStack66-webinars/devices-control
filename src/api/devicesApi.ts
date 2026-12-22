import {Device} from "../types/device";
import {isDevice} from "../utils/deviceValidation";
import {fetchJson} from "./fetchJson";

export const deviceEndpoints = ["/devices/", "/broken", "/empty", "/missing"] as const;
export type DeviceEndpoint = typeof deviceEndpoints[number];

export async function getDevices(endpoint: DeviceEndpoint = "/devices/"): Promise<Device[]> {
    return fetchJson<Device[]>(`http://localhost:3000${endpoint}`, parseDevices);
}

export function parseDevices(data: unknown): Device[] {
    if(!Array.isArray(data) || !data.every(isDevice)) {
        throw new Error(`Invalid device list: ${data}`);
    };

    return data;
}
