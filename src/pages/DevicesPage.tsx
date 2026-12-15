import {useSearchParams} from "react-router";
import DeviceFilters, {type ActivityFilter} from "../components/DeviceFilters";
import DeviceForm from "../components/DeviceForm";
import DeviceList from "../components/DeviceList";
import type {Device, DeviceErrors, DeviceFormData} from "../types/device";

type DevicesPageProps = {
    devices: Device[];
    canPersist: boolean;
    enableSaving: () => void;
    isFormOpen: boolean;
    setIsFormOpen: (open: boolean) => void;
    addDevice: (data: DeviceFormData) => DeviceErrors;
    editDevice: (id: string, newName: string) => string;
    deleteDevice: (id: string) => void;
    toggleDeviceStatus: (id: string) => void;
};

export default function DevicesPage({
    devices, canPersist, enableSaving, isFormOpen, setIsFormOpen,
    addDevice, editDevice, deleteDevice, toggleDeviceStatus
}: DevicesPageProps) {
    const [searchParams, setSearchParams] = useSearchParams();
    const searchQuery = searchParams.get("search") ?? "";
    const activity = searchParams.get("activity");
    const activityFilter: ActivityFilter =
        activity === "active" || activity === "inactive" ? activity : "all";

    function updateFilters(search: string, filter: ActivityFilter, replace = false) {
        const params = new URLSearchParams(searchParams);
        if (search === "") {
            params.delete("search");
        } else {
            params.set("search", search);
        }
        if (filter === "all") {
            params.delete("activity");
        } else {
            params.set("activity", filter);
        }
        setSearchParams(params, {replace});
    }

    const query = searchQuery.trim().toLowerCase();
    const visibleDevices = devices.filter(device => {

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

    const emptyMessage = devices.length === 0
        ? "No devices yet. Add your first device."
        : "No devices match your search and filters.";

    return (
        <main className="page">
            <header>
                <h1>My devices</h1>

                <p className="muted">Control devices</p>
            </header>

            {!canPersist && (
                <div className="warning">
                    <p>Saved devices could not be loaded. Your changes are not being saved right now.</p>
                    <button onClick={enableSaving}>Continue saving</button>
                </div>
            )}

            {isFormOpen ? (
                <DeviceForm onAdd={addDevice} onCancel={() => setIsFormOpen(false)}/>
            ) : (
                <div className="actions">
                    <button onClick={() => setIsFormOpen(true)}>Add Device</button>
                </div>
            )}

            <DeviceFilters
                searchQuery={searchQuery}
                activityFilter={activityFilter}
                visibleCount={visibleDevices.length}
                total={devices.length}
                onSearchChange={search => updateFilters(search, activityFilter, true)}
                onActivityChange={filter => updateFilters(searchQuery, filter)}
                onReset={() => updateFilters("", "all")}
            />

            <DeviceList
                devices={visibleDevices}
                emptyMessage={emptyMessage}
                deleteDevice={deleteDevice}
                editDevice={editDevice}
                toggleDeviceStatus={toggleDeviceStatus}
            />
        </main>
    );
}
