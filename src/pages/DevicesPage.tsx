import type {ActivityFilter, Device, DeviceErrors, DeviceFormData} from "../types/device";
import DeviceForm from "../components/DeviceForm";
import DeviceFilters from "../components/DeviceFilters";
import {getVisibleDevices} from "../utils/deviceHelpers";
import DeviceList from "../components/DeviceList";

interface DevicesPageProps {
    canPersist: boolean;
    setCanPersist: (canPersist: boolean) => void;
    isFormOpen: boolean;
    setIsFormOpen: (isOpen: boolean) => void;
    addDevice: (deviceData: DeviceFormData) => DeviceErrors;
    deleteDevice: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    devices: Device[];
    toggleDeviceStatus: (id: string) => void;
    searchQuery: string;
    setSearchQuery: (searchQuery: string) => void;
    activityFilter: ActivityFilter;
    setActivityFilter: (activityFilter: ActivityFilter) => void;
}

function DevicesPage({
                         canPersist, setCanPersist, isFormOpen, setIsFormOpen, addDevice,
                         deleteDevice, editDevice, devices,
                         toggleDeviceStatus, activityFilter, setActivityFilter,
                         searchQuery, setSearchQuery
                     }: DevicesPageProps) {

    const visibleDevices = getVisibleDevices(devices, searchQuery, activityFilter);

    const emptyMessage = devices.length === 0
        ? "No devices yet. Add your first device."
        : "No devices match your search and filters.";

    function enableSaving() {
        const confirmed = window.confirm("The old saved data will be replaced with the current list. Continue?");
        if (!confirmed) {
            return;
        }
        setCanPersist(true);
    }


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


            <DeviceFilters searchQuery={searchQuery}
                           setSearchQuery={setSearchQuery}
                           devices={devices}
                           visibleDevices={visibleDevices}
                           activityFilter={activityFilter}
                           setActivityFilter={setActivityFilter}/>

            <DeviceList
                devices={visibleDevices}
                emptyMessage={emptyMessage}
                deleteDevice={deleteDevice}
                editDevice={editDevice}
                toggleDeviceStatus={toggleDeviceStatus}/>
        </main>

    )
}

export default DevicesPage;