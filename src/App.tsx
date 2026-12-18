import {useEffect, useState} from 'react'
import './App.css'
import {loadDevices, saveDevices} from "./utils/deviceStorage";
import {validateDevice, validateDeviceName} from "./utils/deviceValidation";
import type {ActivityFilter, Device, DeviceErrors, DeviceFormData} from "./types/device";
import {Route, Routes} from "react-router";
import NotFoundPage from "./pages/NotFoundPage";
import DevicesDetailPage from "./pages/DevicesDetailPage";
import {countActiveDevices, getVisibleDevices} from "./utils/deviceFilters";
import Navbar from "./components/Navbar";
import SummaryPage from "./pages/SummaryPage";
import DevicesPage from "./pages/DevicesPage";

function App() {
    const [loaded] = useState(loadDevices);
    const [devices, setDevices] = useState<Device[]>(loaded.devices);
    const [canPersist, setCanPersist] = useState(loaded.canPersist);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [activityFilter, setActivityFilter] = useState<ActivityFilter>("all");
    const [searchQuery, setSearchQuery] = useState("");
    const activeDeviceCount = countActiveDevices(devices);
    useEffect(() => {
        document.title = `Active devices: ${activeDeviceCount}`;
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
        setDevices(prev => prev.map(device => (device.id === id ? {...device, name} : device)));
        return "";
    }

    function deleteDevice(id: string): void {
        setDevices(prev => prev.filter(device => device.id !== id));
    }

    function toggleDeviceStatus(id: string): void {
        setDevices(prev => prev.map(device => (
            device.id === id ? {...device, isActive: !device.isActive} : device
        )));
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
        const confirmed = window.confirm("The old saved data will be replaced with the current list. Continue?");
        if (!confirmed) {
            return;
        }
        setCanPersist(true);
    }

    const visibleDevices = getVisibleDevices(devices, searchQuery, activityFilter);
    const emptyMessage = devices.length === 0
        ? "No devices yet. Add your first device."
        : "No devices match your search and filters.";

    return (
        <>
            <Navbar/>
            <Routes>
                <Route
                    path="/"
                    element={<DevicesPage
                        visibleDevices={visibleDevices}
                        totalCount={devices.length}
                        canPersist={canPersist}
                        searchQuery={searchQuery}
                        activityFilter={activityFilter}
                        onSearchChange={setSearchQuery}
                        onActivityFilterChange={setActivityFilter}
                        onEnableSaving={enableSaving}
                        isFormOpen={isFormOpen}
                        onFormOpenChange={setIsFormOpen}
                        onAddDevice={addDevice}
                        onToggleDeviceStatus={toggleDeviceStatus}
                        onEditDevice={editDevice}
                        onDeleteDevice={deleteDevice}
                        emptyMessage={emptyMessage}/>}/>
                <Route
                    path="/summary"
                    element={<SummaryPage
                        totalCount={devices.length}
                        activeDeviceCount={activeDeviceCount}/>}
                />
                <Route
                    path='/devices/:id'
                    element={<DevicesDetailPage
                        devices={devices}
                        toggleDeviceStatus={toggleDeviceStatus}
                        onEditDevice={editDevice}
                    onDeleteDevice={deleteDevice}/>}
                />
                <Route path="*" element={<NotFoundPage/>}/>
            </Routes>
        </>
    );
}

export default App
