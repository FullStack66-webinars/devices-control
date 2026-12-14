import { useState, useEffect } from 'react'
import './App.css'
import DeviceList from "./components/DeviceList";
import {loadDevices, saveDevices} from "./utils/deviceStorage";
import DeviceForm  from "./components/DeviceForm";
import {validateDevice, validateDeviceName} from "./utils/deviceValidation";
import type {Device, DeviceErrors, DeviceFormData} from "./types/device";

type StatusFilter = 'all' | 'active' | 'inactive';

function countActiveDevices(devices: Device[]):number {
    return devices.filter(device => device.isActive).length;
}

function App() {
    const [loaded] = useState(loadDevices);
    const [devices, setDevices] = useState<Device[]>(loaded.devices);
    const [canPersist, setCanPersist] = useState<boolean>(loaded.canPersist);
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
    const [isFormOpen, setIsFormOpen] = useState(false);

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

    function handleRestoreStorage(): void {
        const isConfirmed = window.confirm(
            "Saved data in localStorage will be overwritten with the current list of devices. Continue?"
        );

        if (isConfirmed) {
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

    const visibleDevices = devices.filter(device => {
        if (statusFilter === 'active') return device.isActive;
        if (statusFilter === 'inactive') return !device.isActive;
        return true;
    });

    return (
        <main className="page">
            <header>
                <p className="kicker">My devices lab</p>
                <h1>My devices</h1>

                <p className="muted">Control devices</p>
            </header>

            {!canPersist && (
                <div className="storage-warning" role="alert">
                    <p>
                        <strong>Warning:</strong> Failed to load saved devices from localStorage.
                        Changes to the list are currently <strong>not saved</strong> so that the previous record is not overwritten.
                    </p>
                    <button type="button" onClick={handleRestoreStorage}>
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
                Active devices: {activeDeviceCount}
            </p>

            <div className="filter-bar">
                <label htmlFor="status-filter">Filter by status: </label>
                <select
                    id="status-filter"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                >
                    <option value="all">All</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
            </div>

            {devices.length > 0 && visibleDevices.length === 0 ? (
                <p className="muted">No devices match the selected filter.</p>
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