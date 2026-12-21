import type { Device } from "../types/device";

export type ActivityFilter = "all" | "active" | "inactive";

export function filterDevices(
    devices: Device[],
    searchQuery: string,
    activityFilter: ActivityFilter
): Device[] {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return devices.filter((device) => {
        const matchesSearch =
            normalizedQuery === "" ||
            device.name.toLowerCase().includes(normalizedQuery);

        const matchesActivity =
            activityFilter === "all" ||
            (activityFilter === "active" && device.isActive) ||
            (activityFilter === "inactive" && !device.isActive);

        return matchesSearch && matchesActivity;
    });
}