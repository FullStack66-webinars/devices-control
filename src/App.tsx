import { useState, useEffect } from 'react'
import './App.css'
import DeviceList from "./components/DeviceList";
import {loadDevices, saveDevices} from "./utils/deviceStorage";
import DeviceForm  from "./components/DeviceForm";
import {validateDevice, validateDeviceName} from "./utils/deviceValidation";
import type {Device, DeviceErrors, DeviceFormData, Platform} from "./types/device";
import {isPlatform, PLATFORMS} from "./constants/platforms";

function countActiveDevices(devices: Device[]):number {
    return devices.filter(device => device.isActive).length;
}

function App() {
    const [loaded] = useState(loadDevices);
    const [devices, setDevices] = useState<Device[]>(loaded.devices);
    const [canPersist, setCanPersist] = useState(loaded.canPersist);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [platformFilter, setPlatformFilter] = useState<Platform | "All">("All");
    const visibleDevices = devices.filter(device => (
        platformFilter === "All" || device.platform === platformFilter
    ));
    const activeDeviceCount = countActiveDevices(devices);
    useEffect(() =>{
        document.title = `Active devices: ${activeDeviceCount}`;
        console.log(document.title);
    },[activeDeviceCount]);

    useEffect(() =>{
        if(canPersist){
            saveDevices(devices);
        }

    },[devices, canPersist]);

    function resumeSaving(): void {
        const confirmed = window.confirm(
            "Replace the old saved data with the full current device list? This cannot be undone."
        );
        if (confirmed) {
            setCanPersist(true);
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
                <section className="panel" aria-label="Saving disabled">
                    <p role="alert">
                        Saved devices could not be loaded. Changes to your device list are not being saved.
                    </p>
                    <div className="actions">
                        <button onClick={resumeSaving}>Resume saving</button>
                    </div>
                </section>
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
                <label htmlFor="platform-filter">Platform</label>
                <select
                    id="platform-filter"
                    value={platformFilter}
                    onChange={event => {
                        const value = event.target.value;
                        if (value === "All" || isPlatform(value)) {
                            setPlatformFilter(value);
                        }
                    }}
                >
                    <option value="All">All</option>
                    {PLATFORMS.map(platform => (
                        <option key={platform} value={platform}>{platform}</option>
                    ))}
                </select>
            </div>
            {platformFilter !== "All" && visibleDevices.length === 0 ? (
                <p className="muted">No devices match the selected platform.</p>
            ) : (
                <DeviceList
                    devices={visibleDevices}
                    deleteDevice={deleteDevice}
                    editDevice={editDevice}
                    toggleDeviceStatus={toggleDeviceStatus}
                />
            )}
        </main>
    )
}

export default App
