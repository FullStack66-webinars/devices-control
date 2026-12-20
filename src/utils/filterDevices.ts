import type {Device} from "../types/device";
import type {ActivityFilter} from "../types/activityFilter";

export default function filterDevices(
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