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

export function updateDevice({id, isActive}: Pick<Device, "id" | "isActive">): Promise<Device> {
    return fetchJson(url + encodeURIComponent(id), data => {
        if (!isDevice(data)) {
            throw new Error("Invalid device response");
        }
        return data;
    }, {
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({isActive})
    });
}
