import {useState, useEffect} from 'react'
import './App.css'
import DeviceList from "./components/DeviceList";
import {loadDevices, saveDevices} from "./utils/deviceStorage";
import DeviceForm from "./components/DeviceForm";
import {validateDevice, validateDeviceName} from "./utils/deviceValidation";
import type {Device, DeviceErrors, DeviceFormData} from "./types/device";

function countActiveDevices(devices: Device[]): number {
    return devices.filter(device => device.isActive).length;
}

type DeviceFilter = "all" | "active" | "inactive";

function App() {
    const [loaded] = useState(loadDevices);
    const [devices, setDevices] = useState<Device[]>(loaded.devices);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const activeDeviceCount = countActiveDevices(devices);
    const [persist, setPersist] = useState<boolean>(loaded.canPersist);
    const [filter, setFilter] = useState<DeviceFilter>("all");

    useEffect(() => {
        document.title = `Active devices: ${activeDeviceCount}`;
        console.log(document.title);
    }, [activeDeviceCount]);

    useEffect(() => {
        if (persist) {
            saveDevices(devices);
        }
    }, [devices, persist]);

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

    function restoreSaving() {
        const confirmed = window.confirm("The old saved data " +
            "will be replaced with the current device list. Continue?")
        if (confirmed) {
            setPersist(true)
        }
    }

    const filteredDevices = devices.filter(device => {
        if (filter === "active") {
            return device.isActive;
        }

        if (filter === "inactive") {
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

            {!persist && (
                <div className="panel">
                    <h3>Storage recovery required</h3>

                    <p className="muted">
                        Saved devices could not be loaded.
                        Your changes are not being saved.
                    </p>

                    <div className="actions">
                        <button onClick={restoreSaving}>
                            Restore Saving
                        </button>
                    </div>
                </div>
            )}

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
                    className={filter === "all" ? "selected" : ""}
                    onClick={() => setFilter("all")}
                >
                    All
                </button>

                <button
                    className={filter === "active" ? "selected" : ""}
                    onClick={() => setFilter("active")}
                >
                    Active
                </button>

                <button
                    className={filter === "inactive" ? "selected" : ""}
                    onClick={() => setFilter("inactive")}
                >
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
