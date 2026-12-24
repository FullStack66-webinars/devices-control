import {Device} from "../types/device";
import {isDevice} from "../utils/deviceValidation";
import {fetchJson} from "./fetchJson";

const url = "http://localhost:3000/devices/"
// const url = "http://localhost:3000/empty"
// const url = "http://localhost:3000/broken"
// const url = "http://localhost:3000/missing"

export async function getDevices() : Promise<Device[]> {

    return  fetchJson<Device[]>(url,parseDevices);
}

export function parseDevices(data: unknown): Device[] {
    if(!Array.isArray(data) || !data.every(isDevice)) {
        throw new Error(`Invalid device list`);
    };

    return data;
}