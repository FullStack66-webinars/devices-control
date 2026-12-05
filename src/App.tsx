import {useState} from 'react'
import './App.css'
import DeviceList from "./components/DeviceList";
import {initialDevices} from "./data/devices";
import DeviceForm from "./components/DeviceForm";
import {validateDevice, validateDeviceName} from "./utils/deviceValidation.js";
import {Device, DeviceFormData} from "./types/device";

function countActiveDevices(devices: Device[]): number {
    return devices.filter(device => device.isActive).length;
}

function App() {
    const [devices, setDevices] = useState<Device[]>(initialDevices);
    const [isFormOpen, setIsFormOpen] = useState(false);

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

    function addDevice(deviceData: DeviceFormData) {
        const errors = validateDevice(deviceData, devices);
        if (Object.keys(errors).length > 0) {
            return errors;
        }

        const newDevice = {
            id: crypto.randomUUID(),
            name: deviceData.name.trim(),
            platform: deviceData.platform,
            isActive: deviceData.isActive,
        };

        setDevices(prev => [...prev, newDevice]);
        setIsFormOpen(false);
        return errors;
    }

    function toggleDeviceStatus(id: string) {
        setDevices(previousDevices =>
            previousDevices.map(device => {
                if (device.id === id) {
                    return {
                        ...device,
                        isActive: !device.isActive/* переключение статуса */
                    };
                }

                return device;
            })
        );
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
            <DeviceList
                devices={devices}
                deleteDevice={deleteDevice}
                editDevice={editDevice}
                toggleDeviceStatus={toggleDeviceStatus}
            />
        </main>
    )
}

export default App