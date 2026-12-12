import {useState, useEffect} from 'react'
import './App.css'
import DeviceList from "./components/DeviceList";
import {loadDevices, saveDevices} from "./utils/deviceStorage";
import DeviceForm from "./components/DeviceForm";
import {validateDevice, validateDeviceName} from "./utils/deviceValidation";
import type {Device, DeviceErrors, DeviceFormData} from "./types/device";
import type {FilterType, FilterValue} from "./types/filter";
import {isPlatform, PLATFORMS} from "./constants/platforms";
import type {ChangeEvent} from "react";

function countActiveDevices(devices: Device[]): number {
    return devices.filter(device => device.isActive).length;
}

function filterDevices(devices: Device[], filterType: FilterType, filterValue: FilterValue): Device[] {
    if (filterValue === 'all') return devices;
    if (filterType === 'status') {
        if (filterValue === 'active') {
            return devices.filter((device) => device.isActive);
        } else return devices.filter((device) => !device.isActive);
    } else {
        return devices.filter((device) => device.platform === filterValue);
    }
}

function App() {
    const [loaded] = useState(loadDevices);
    const [devices, setDevices] = useState<Device[]>(loaded.devices);
    const [canPersist, setCanPersist] = useState<boolean>(loaded.canPersist);
    const [isConfirmOpen, setIsConfirmOpen] = useState<boolean>(false);
    const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
    const [filterType, setFilterType] = useState<FilterType>('status');
    const [filterValue, setFilterValue] = useState<FilterValue>('all');

    const activeDeviceCount = countActiveDevices(devices);
    const filteredDevices = filterDevices(devices, filterType, filterValue);
    const hasNoDevices = devices.length === 0;
    const emptyMessage = hasNoDevices ?
         'No devices yet. Add your first device...' : 'No devices match the selected filter';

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
        if (devices.length === 1) {setFilterValue('all');}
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

    function handleConfirmReplace() {
        setCanPersist(true);
        setIsConfirmOpen(false);
    }

    function handleFilterTypeChange(newType: FilterType): void {
        setFilterType(newType);
        setFilterValue('all');
    }

    function handleFilterValueChange(event: ChangeEvent<HTMLSelectElement>): void {
        const selectedValue = event.currentTarget.value;
        if (selectedValue === 'all' || selectedValue === 'active' || selectedValue === 'inactive' || isPlatform(selectedValue)) {
            setFilterValue(selectedValue);
        }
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
                    <div role="alert" className="storage-warning">
                        <p>⚠️ <b>Failed to load saved data</b> ⚠️</p>
                        <p>Showing the initial list with saving disabled</p>
                        {!isConfirmOpen && (
                            <button className="warning-button"
                                    onClick={() => setIsConfirmOpen(true)}>
                                Continue saving
                            </button>
                        )}
                        {isConfirmOpen && (
                            <>
                                <p>Replace saved data with the current list?</p>
                                <p className="replace-text"><b>The old saved data will be lost</b></p>
                                <button className="warning-button replace"
                                        onClick={handleConfirmReplace}>
                                    Replace
                                </button>
                                <button className="warning-button cancel"
                                        onClick={() => setIsConfirmOpen(false)}>
                                    Cancel
                                </button>
                            </>
                        )}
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

            <p className="summary">
                Number of devices: {devices.length}
            </p>
            <p className="summary">
                Active devices: {activeDeviceCount}
            </p>
            <div className="filters">
                <label>
                    <input disabled={hasNoDevices}
                           type="radio" name='filterType'
                           checked={filterType === 'status'}
                           onChange={() => handleFilterTypeChange('status')}/>
                    By status
                </label>
                <label>
                    <input disabled={hasNoDevices}
                           type="radio" name='filterType'
                           checked={filterType === 'platform'}
                           onChange={() => handleFilterTypeChange('platform')}/>
                    By platform
                </label>
                <select disabled={hasNoDevices}
                        aria-label='filter value' value={filterValue}
                        onChange={handleFilterValueChange}>
                    <option value="all">All</option>
                    {
                        filterType === 'status' ? (
                            <>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </>
                        ) : (
                            PLATFORMS.map((platform) => (
                                <option key={platform} value={platform}>{platform}</option>
                            ))
                        )
                    }
                </select>
            </div>
            <DeviceList
                devices={filteredDevices}
                deleteDevice={deleteDevice}
                editDevice={editDevice}
                toggleDeviceStatus={toggleDeviceStatus}
                emptyMessage={emptyMessage}
            />
        </main>
    )
}

export default App
