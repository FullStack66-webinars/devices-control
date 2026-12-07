import {STORAGE_KEY} from "../constants/storage";
import {PLATFORMS} from "../constants/platforms";
import {Device} from "../types/device";
import {initialDevices} from "../data/devices";
import {isDevice} from "./deviceValidation";

const storageKey = STORAGE_KEY;
const platforms = PLATFORMS;

type LoadResult = {
    devices: Device[];
    canPersist: boolean;
}

export function loadDevices():LoadResult {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw === null) {
            return {devices: initialDevices, canPersist: true};
        }

        const parsed: unknown = JSON.parse(raw);
        if (!Array.isArray(parsed) || !parsed.every(isDevice)) {
            console.warn('Saved devices have an unexpected format');
            return {devices: initialDevices, canPersist: false};
        }
        return {devices: parsed, canPersist: true};

    } catch (error) {
        console.warn('Could not load devices from storage key. Saving is disabled ', error);
        return {devices: initialDevices, canPersist: false};
    }
}

export function saveDevices(devices: Device[]): boolean {
    try{
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(devices));
        return true;
    } catch (error) {
        console.warn('Could not save devices', error);
        return false;
    }

}