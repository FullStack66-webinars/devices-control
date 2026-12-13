import {useState, useEffect} from 'react'
import './App.css'
import DeviceList from "./components/DeviceList";
import {loadDevices, saveDevices} from "./utils/deviceStorage";
import DeviceForm from "./components/DeviceForm";
import {validateDevice, validateDeviceName} from "./utils/deviceValidation";
import type {Device, DeviceErrors, DeviceFormData, Platform} from "./types/device";
import DeviceFilter from "./components/DeviceFilter";

function countActiveDevices(devices: Device[]): number {
    return devices.filter(device => device.isActive).length;
}

function App() {
    const [loaded] = useState(loadDevices);
    const [canPersist, setCanPersist] = useState(loaded.canPersist);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [devices, setDevices] = useState<Device[]>(loaded.devices);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [filterPlatform, setFilterPlatform] = useState<Platform | "all">("all");
    const activeDeviceCount = countActiveDevices(devices);
    const visibleDevices =
        filterPlatform === "all" ? devices : devices.filter(device => device.platform === filterPlatform);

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

            {!canPersist &&
                <div className="actions">
                    <p className="field-error">Saved devices could not be loaded. Your changes are not being saved.</p>
                    <button
                        onClick={() => setIsConfirmOpen(true)}>Resume saving
                    </button>
                </div>}

            {isConfirmOpen && !canPersist &&
                <div className="actions">
                    <p className="field-error">
                        Saving will replace the old data. This cannot be undone.</p>

                    <button onClick={() => {
                        setIsConfirmOpen(false)
                        setCanPersist(true)
                    }}>Replace and save
                    </button>
                    <button className="danger" onClick={() => setIsConfirmOpen(false)}>Cancel</button>
                </div>}

            <DeviceFilter filterPlatform={filterPlatform} onChange={setFilterPlatform}/>

            <DeviceList
                devices={devices}
                deleteDevice={deleteDevice}
                editDevice={editDevice}
                toggleDeviceStatus={toggleDeviceStatus}
                visibleDevices={visibleDevices}
                filterPlatform={filterPlatform}
            />
        </main>
    )
}

export default App
