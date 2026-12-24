import {Device} from "../types/device";
import {isDevice} from "../utils/deviceValidation";
import {fetchJson} from "./fetchJson";

const url = "http://localhost:3000/devices/"

export async function getDevices(signal?: AbortSignal) : Promise<Device[]> {

    return  fetchJson<Device[]>(url,parseDevices, {signal});
}

export function parseDevices(data: unknown): Device[] {
    if(!Array.isArray(data) || !data.every(isDevice)) {
        throw new Error(`Invalid device list: ${data}`);
    };

    return data;
}