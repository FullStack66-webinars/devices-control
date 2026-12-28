import {Device, DeviceFormData, DeviceUpdate} from "../types/device";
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

export function deleteDevice(id: string) : Promise<void> {
    //TODO
}

export function createDevice(device: DeviceFormData) :  {
    //TODO
}

function parseDevice(data: unknown): Device {
    //TODO
    return data;
}

export function updateDevice({id, name, isActive}: DeviceUpdate): Promise<Device> {
    if(name === undefined && isActive === undefined) {
        throw new Error(`Nothing to update device with id ${id}`);
    }
    if(name !== undefined && typeof name !== "string") {
        throw new Error(`Invalid name ${name}`);
    }
    if(isActive !== undefined && typeof isActive !== "boolean") {
        throw new Error(`Invalid isActive ${isActive}`);
    }

    return fetchJson(url + encodeURIComponent(id), parseDevice, {
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name, isActive})
    });
}
