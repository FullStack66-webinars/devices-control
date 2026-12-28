import {useState, useEffect} from "react";
import "./App.css";

import DeviceFilters from "./components/DeviceFilters";
import DeviceList from "./components/DeviceList";
import DeviceForm from "./components/DeviceForm";
import Navbar from "./components/Navbar";

import {loadDevices, saveDevices} from "./utils/deviceStorage";
import {validateDevice, validateDeviceName} from "./utils/deviceValidation";
import {countActiveDevices, getVisibleDevices} from "./utils/deviceUtils";

import {DeviceActionsContext} from "./context/DeviceActionsContext";

import type {
    ActivityFilter,
    Device,
    DeviceErrors,
    DeviceFormData
} from "./types/device";

import {Route, Routes} from "react-router";

import NotFoundPage from "./pages/NotFoundPage";
import DevicesDetailPage from "./pages/DevicesDetailPage";
import SummaryPage from "./pages/SummaryPage";
import ServerDevicesPage from "./pages/ServerDevicesPage";

function App() {
    const [loaded] = useState(loadDevices);
    const [devices, setDevices] = useState<Device[]>(loaded.devices);
    const [canPersist, setCanPersist] = useState(loaded.canPersist);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const [activityFilter, setActivityFilter] =
        useState<ActivityFilter>("all");

    const [searchQuery, setSearchQuery] = useState("");

    const activeDeviceCount = countActiveDevices(devices);

    useEffect(() => {
        document.title = `Active devices: ${activeDeviceCount}`;
        console.log(document.title);
    }, [activeDeviceCount]);

    useEffect(() => {
        if (canPersist) {
            saveDevices(devices);
        }
    }, [devices, canPersist]);

    function editDevice(id: string, newName: string): string {
        const error = validateDeviceName(newName, devices, id);

        if (error) {
            return error;
        }

        const name = newName.trim();

        setDevices(prev => prev.map(device =>
            device.id === id ? {...device, name} : device
        ));

        return "";
    }

    function deleteDevice(id: string): void {
        setDevices(prev => prev.filter(device => device.id !== id));
    }

    function toggleDeviceStatus(id: string): void {
        setDevices(prev => prev.map(device =>
            device.id === id
                ? {...device, isActive: !device.isActive}
                : device
        ));
    }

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
        const confirmed = window.confirm(
            "The old saved data will be replaced with the current list. Continue?"
        );

        if (!confirmed) {
            return;
        }

        setCanPersist(true);
    }

    const visibleDevices = getVisibleDevices(
        devices,
        searchQuery,
        activityFilter
    );

    const emptyMessage = devices.length === 0
        ? "No devices yet. Add your first device."
        : "No devices match your search and filters.";

    const devicePage = (
        <main className="page">
            <header>
                <p className="kicker">My devices lab</p>
                <h1>My devices</h1>
                <p className="muted">Control devices</p>
            </header>

            {
                !canPersist && (
                    <div className="warning">
                        <p>
                            Saved devices could not be loaded.
                            Your changes are not being saved right now.
                        </p>

                        <button onClick={enableSaving}>
                            Continue saving
                        </button>
                    </div>
                )
            }

            {
                !isFormOpen && (
                    <div className="actions">
                        <button onClick={() => setIsFormOpen(true)}>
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

            <DeviceFilters
                searchQuery={searchQuery}
                activityFilter={activityFilter}
                visibleCount={visibleDevices.length}
                total={devices.length}
                onSearchChange={setSearchQuery}
                onActivityChange={setActivityFilter}
            />

            <DeviceActionsContext.Provider
                value={{
                    deleteDevice,
                    editDevice,
                    toggleDeviceStatus,
                }}
            >
                <DeviceList
                    devices={visibleDevices}
                    emptyMessage={emptyMessage}
                />
            </DeviceActionsContext.Provider>
        </main>
    );

    return (
        <>
            <Navbar/>

            <Routes>
                <Route
                    path="/"
                    element={devicePage}
                />

                <Route
                    path="/summary"
                    element={
                        <SummaryPage
                            total={devices.length}
                            active={activeDeviceCount}
                        />
                    }
                />

                <Route
                    path="/devices/:id"
                    element={
                        <DevicesDetailPage
                            devices={devices}
                            toggleDeviceStatus={toggleDeviceStatus}
                            editDevice={editDevice}
                            deleteDevice={deleteDevice}
                        />
                    }
                />
                <Route
                    path="/server-devices"
                    element={<ServerDevicesPage/>}
                    />
                <Route
                    path="*"
                    element={<NotFoundPage/>}
                />
            </Routes>
        </>
    );
}

export default App;