import {Device, type DeviceErrors, type DeviceFormData} from "../types/device";
import DeviceForm from "./DeviceForm";
import DeviceList from "./DeviceList";
import {ActivityFilter} from "../types/device";
import {validateDevice} from "../utils/deviceValidation";

type DevicesPageProps = {
    devices: Device[];
    deleteDevice: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    toggleDeviceStatus: (id: string) => void;
    canPersist: boolean;
    isFormOpen: boolean;
    setIsFormOpen: (isFormOpen: boolean) => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    activityFilter: ActivityFilter;
    setActivityFilter: (activityFilter: ActivityFilter) => void;
    setDevices: React.Dispatch<React.SetStateAction<Device[]>>;
    setCanPersist: (canPersist: boolean) => void;


}

function DevicesPage({devices,
                         deleteDevice,
                         editDevice,
                         canPersist,
                         isFormOpen,
                         setIsFormOpen,
                         searchQuery,
                         setSearchQuery,
                         activityFilter,
                         setActivityFilter,
                         toggleDeviceStatus,
                         setDevices,
                         setCanPersist} :DevicesPageProps) {

    const emptyMessage = devices.length === 0
        ? "No devices yet. Add your first device."
        : "No devices match your search and filters.";

    function addDevice(deviceData: DeviceFormData): DeviceErrors {
        const errors = validateDevice(deviceData, devices);
        if (Object.keys(errors).length > 0) {
            return errors;
        }

        const newDevice: Device = {
            id: crypto.randomUUID(),
            name: deviceData.name.trim(),
            platform: deviceData.platform,
            isActive: deviceData.isActive,
        };

        setDevices(prev => [...prev, newDevice]);
        setIsFormOpen(false);
        return errors;
    }


    function enableSaving() {
        const confirmed = window.confirm("The old saved data will be replaced with the current list. Continue?");
        if (!confirmed) {
            return;
        }
        setCanPersist(true);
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

    return (
        <main className="page">
            <header>
                <p className="kicker">My devices lab</p>
                <h1>My devices</h1>

                <p className="muted">Control devices</p>
            </header>

            {
                !canPersist && (
                    <div className="warning">
                        <p> Saved devices could not be loaded. Your changes are not being saved right now.</p>
                        <button onClick={enableSaving}>Continue saving</button>
                    </div>
                )
            }

            {
                !isFormOpen && (
                    <div className="actions">
                        <button
                            onClick={() => setIsFormOpen(true)}>
                            Add Device
                        </button>
                    </div>
                )
            }

            {
                isFormOpen && (
                    <DeviceForm
                        onAdd={addDevice}
                        onCancel={() => setIsFormOpen(false)}
                    />
                )
            }


            <label>
                Search by name{" "}
                <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.currentTarget.value)}
                />
            </label>
            <span className="summary">
                Showing {visibleDevices.length} of {devices.length} devices
            </span>
            <div className="actions">
                <button onClick={() => setActivityFilter("all")}
                        disabled={activityFilter === "all"}>
                    All
                </button>
                <button onClick={() => setActivityFilter("active")}
                        disabled={activityFilter === "active"}>
                    Active
                </button>
                <button onClick={() => setActivityFilter("inactive")}
                        disabled={activityFilter === "inactive"}>
                    Inactive
                </button>
                <button className="danger"
                        onClick={() => {
                            setSearchQuery("")
                            setActivityFilter("all")
                        }}
                        disabled={searchQuery === "" && activityFilter === "all"}
                >
                    Reset filters
                </button>
            </div>

            <DeviceList
                devices={visibleDevices}
                emptyMessage={emptyMessage}
                deleteDevice={deleteDevice}
                editDevice={editDevice}
                toggleDeviceStatus={toggleDeviceStatus}
            />
        </main>
    )
}

export default DevicesPage;