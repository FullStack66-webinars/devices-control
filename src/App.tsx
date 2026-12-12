import { useState, useEffect } from 'react'
import './App.css'
import DeviceList from "./components/DeviceList";
import {loadDevices, saveDevices} from "./utils/deviceStorage";
import DeviceForm  from "./components/DeviceForm";
import {validateDevice, validateDeviceName} from "./utils/deviceValidation";
import type {Device, DeviceErrors, DeviceFormData} from "./types/device";
type ActivityFilter = "all" | "active" | "inactive";

function countActiveDevices(devices: Device[]):number {
    return devices.filter(device => device.isActive).length;
}

function App() {
    const [loaded] = useState(loadDevices);
    const [devices, setDevices] = useState<Device[]>(loaded.devices);
    const [activityFilter, setActivityFilter] = useState<ActivityFilter>("all");
    const [canPersist, setCanPersist] = useState(loaded.canPersist);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const activeDeviceCount = countActiveDevices(devices);
    const filteredDevices = devices.filter((device) => {
        if (activityFilter === "active") {
            return device.isActive;
        }

        if (activityFilter === "inactive") {
            return !device.isActive;
        }

        return true;
    });
    useEffect(() =>{
        document.title = `Active devices: ${activeDeviceCount}`;
        console.log(document.title);
    },[activeDeviceCount]);

    useEffect(() => {
        if (canPersist) {
            saveDevices(devices);
        }
    }, [devices, canPersist]);

    function handleRestoreSaving(): void {
        const confirmed = window.confirm(
            "Saved devices could not be loaded. Replace the old record with the current device list?"
        );

        if (!confirmed) {
            return;
        }

        const saved = saveDevices(devices);

        if (saved) {
            setCanPersist(true);
        } else {
            window.alert("Could not save devices. Saving is still disabled.");
        }
    }

    function editDevice(id:string, newName:string):string {
        const error = validateDeviceName(newName, devices, id);
        if (error) {
            return error;
        }

        const name = newName.trim();
        setDevices(prev => prev.map(device => (device.id === id ? {...device, name} : device)));
        return "";
    }

    function deleteDevice(id: string):void {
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

                <p className="muted">Control devices</p>
            </header>

            {!canPersist && (
                <div className="warning">
                    <p>
                        Warning: devices could not be loaded from storage.
                        Changes are not being saved.
                    </p>
                    <button onClick={handleRestoreSaving}>
                        Restore saving
                    </button>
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
            <label htmlFor="activity-filter">Filter by activity:</label>
            <select
                id="activity-filter"
                value={activityFilter}
                onChange={(event) =>
                    setActivityFilter(event.target.value as ActivityFilter)
                }
            >
                <option value="all">All</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
            </select>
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
