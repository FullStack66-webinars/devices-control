import {useState, useEffect} from 'react'
import './App.css'
import DeviceList from "./components/DeviceList";
import {loadDevices, saveDevices} from "./utils/deviceStorage";
import DeviceForm from "./components/DeviceForm";
import {validateDevice, validateDeviceName} from "./utils/deviceValidation";
import type {Device, DeviceErrors, DeviceFormData} from "./types/device";

type StatusFilter = "All" | "Active" | "Inactive";

function countActiveDevices(devices: Device[]): number {
    return devices.filter(device => device.isActive).length;
}

function App() {
    const [loaded] = useState(loadDevices);
    const [canPersist, setCanPersist] = useState<boolean>(loaded.canPersist);
    const [devices, setDevices] = useState<Device[]>(loaded.devices);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [statusFilter, setStatusFilter] = useState<StatusFilter>("All")
    const activeDeviceCount = countActiveDevices(devices);
    const filteredDevices = getFilteredDevices(devices);
    useEffect(() => {
        document.title = `Active devices: ${activeDeviceCount}`;
        console.log(document.title);
    }, [activeDeviceCount]);

    useEffect(() => {
        if (canPersist) {
            saveDevices(devices);
        }

    }, [devices, canPersist]);

    function getFilteredDevices(devices: Device[]) {
        if (statusFilter === "Active") {
            return devices.filter(device => device.isActive);
        }
        if (statusFilter === "Inactive") {
            return devices.filter(device => !device.isActive);
        }

        return devices;

    }

    function handleResumeSaving() {
        if (window.confirm("The previously saved data will be replaced with the current device list. Are you sure you want to continue?")) {
            setCanPersist(true);
        }
    }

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


    return (
        <main className="page">
            <header>
                <p className="kicker">My devices lab</p>
                <h1>My devices</h1>


                {!canPersist && (
                    <div className="actions">
                        <p>Failed to load saved devices.</p>
                        <p>Your changes are currently not being saved. </p>
                        <button
                            onClick={handleResumeSaving}>
                            Resume saving
                        </button>
                    </div>)}


                <p className="muted">Control devices</p>
            </header>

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

            <p className="summary">
                Number of devices: {devices.length}
            </p>
            <p className="summary">
                Active devices: {countActiveDevices(devices)}
            </p>

            <div className="actions">
                <button
                    disabled={statusFilter === "All"}
                    onClick={() => setStatusFilter("All")}>
                    All
                </button>
                <button
                    disabled={statusFilter === "Active"}
                    onClick={() => setStatusFilter("Active")}>
                    Active
                </button>
                <button
                    disabled={statusFilter === "Inactive"}
                    onClick={() => setStatusFilter("Inactive")}>
                    Inactive
                </button>
            </div>

            <DeviceList
                devices={filteredDevices}
                deleteDevice={deleteDevice}
                editDevice={editDevice}
                toggleDeviceStatus={toggleDeviceStatus}
            />
        </main>
    )
}

export default App
