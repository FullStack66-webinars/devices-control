import { useState, useEffect } from 'react'
import './App.css'
import DeviceList from "./components/DeviceList";
import {loadDevices, saveDevices} from "./utils/deviceStorage";
import DeviceForm  from "./components/DeviceForm";
import {validateDevice, validateDeviceName} from "./utils/deviceValidation";
import type {Device, DeviceErrors, DeviceFormData} from "./types/device";

function countActiveDevices(devices: Device[]):number {
    return devices.filter(device => device.isActive).length;
}

type ActivityFilter = 'all' | 'active' | 'inactive';

function App() {
    const [activityFilter, setActivityFilter] = useState<ActivityFilter>('all');
    const [loaded] = useState(loadDevices);
    const [canPersist, setCanPersist] = useState(loaded.canPersist);
    const [devices, setDevices] = useState<Device[]>(loaded.devices);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const activeDeviceCount = countActiveDevices(devices);

    const visibleDevices = devices.filter(device => {
        if (activityFilter === 'all') {
            return true;
        }

        if (activityFilter === 'active') {
            return device.isActive;
        }

        return !device.isActive;
    });

    useEffect(() =>{
        document.title = `Active devices: ${activeDeviceCount}`;
        console.log(document.title);
    },[activeDeviceCount]);

    useEffect(() =>{
        if(canPersist){
            saveDevices(devices);
        }
    },[devices, canPersist]);

    function resumeSaving() {
        const confirmed = window.confirm(
            'The old saved data will be replaced with your current device list. Continue?'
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
                <div>
                    <p role="alert">
                        Saved devices could not be loaded. Your changes are not being saved.
                    </p>
                    <button type="button" onClick={resumeSaving}>
                        Resume saving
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
            <label>
                Filter by activity{' '}
                <select
                    value={activityFilter}
                    onChange={event => setActivityFilter(event.target.value as ActivityFilter)}
                >
                    <option value="all">All</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
            </label>
            {activityFilter !== 'all' && visibleDevices.length === 0 ? (
                <p className="muted" role="status">No devices match this filter.</p>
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
