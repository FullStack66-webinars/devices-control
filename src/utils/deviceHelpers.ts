import type {ActivityFilter, Device} from "../types/device";

export function getVisibleDevices(devices: Device[], query: string, activityFilter: ActivityFilter, ){
    const normalizedQuery = query.trim().toLowerCase();

    return devices.filter(device => {

        const matchesName = device.name.toLowerCase().includes(normalizedQuery);
        if (!matchesName) return false;

        if (activityFilter === "active") {
            return device.isActive;
        }
        if (activityFilter === "inactive") {
            return !device.isActive;
        }
        return true;
    })

};

export function countActiveDevices(devices: Device[]): number {
    return devices.filter(device => device.isActive).length;
}



