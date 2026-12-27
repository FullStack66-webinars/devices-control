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
    }

    return data;
}
export function parseDevice(data: unknown ) : Device {
    if (!isDevice(data)) {
        throw new Error(`Invalid device data: ${data}`);//Проверяем соответствуют ли данные девайсу
    }
    return data
}
export async function updateDeviceStatus(
    id: string,
    isActive: boolean
): Promise<Device> {
    const deviceUrl = `${url}${id}`;

    return fetchJson<Device>(deviceUrl, parseDevice, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ isActive })
    });
}

