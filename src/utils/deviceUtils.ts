import type {ActivityFilter, Device} from "../types/device";

export function countActiveDevices(devices: Device[]): number {
    return devices.filter(device => device.isActive).length;
}

export function getVisibleDevices(
    devices: Device[],
    searchQuery: string,
    activityFilter: ActivityFilter
): Device[] {
    const query = searchQuery.trim().toLowerCase();

    return devices.filter(device => {
        const matchesName = device.name.toLowerCase().includes(query);
        if (!matchesName) return false;

        if (activityFilter === "active") {
            return device.isActive;
        }

        if (activityFilter === "inactive") {
            return !device.isActive;
        }

        return true;
    });
}