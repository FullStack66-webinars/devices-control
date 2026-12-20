import {useState, useEffect} from 'react'
import './App.css'
import DeviceList from "./components/DeviceList";
import {loadDevices, saveDevices} from "./utils/deviceStorage";
import DeviceForm from "./components/DeviceForm";
import {validateDevice, validateDeviceName} from "./utils/deviceValidation";
import type {Device, DeviceErrors, DeviceFormData} from "./types/device";
import {Route, Routes, Link} from "react-router";
import NotFoundPage from "./components/NotFoundPage";
import DevicesDetailPage from "./components/DevicesDetailPage";

function countActiveDevices(devices: Device[]): number {
    return devices.filter(device => device.isActive).length;
}

type ActivityFilter = "all" | "active" | "inactive";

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

    function enableSaving() {
        const confirmed = window.confirm("The old saved data will be replaced with the current list. Continue?");
        if (!confirmed) {
            return;
        }
        setCanPersist(true);
    }

    const query = searchQuery.trim().toLowerCase();
    const visibleDevices = devices.filter(device => {

        const matchesName = device.name.toLowerCase().includes(query);
        if (!matchesName) return false;

        if (activityFilter === "active") {
            return device.isActive;
        }
        if (activityFilter === "inactive") {
            return !device.isActive;
        }
        return true;
    });


    const emptyMessage = devices.length === 0
        ? "No devices yet. Add your first device."
        : "No devices match your search and filters.";


    const devicePage = (
        <main className="page">
            <header>
                <p className="kicker">My devices lab</p>
                <h1>My devices</h1>

                <p className="muted">Control devices</p>
            </header>

            {
                !canPersist && (
                    <div className="warning">
                        <p> Saved devices could not be loaded. Your changes are not being saved right now.</p>
                        <button onClick={enableSaving}>Continue saving</button>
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


            <label>
                Search by name{" "}
                <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.currentTarget.value)}
                />
            </label>
            <span className="summary">
                Showing {visibleDevices.length} of {devices.length} devices
            </span>
            <div className="actions">
                <button onClick={() => setActivityFilter("all")}
                        disabled={activityFilter === "all"}>
                    All
                </button>
                <button onClick={() => setActivityFilter("active")}
                        disabled={activityFilter === "active"}>
                    Active
                </button>
                <button onClick={() => setActivityFilter("inactive")}
                        disabled={activityFilter === "inactive"}>
                    Inactive
                </button>
                <button className="danger"
                        onClick={() => {
                            setSearchQuery("")
                            setActivityFilter("all")
                        }}
                        disabled={searchQuery === "" && activityFilter === "all"}
                >
                    Reset filters
                </button>
            </div>

            <DeviceList
                devices={visibleDevices}
                emptyMessage={emptyMessage}
                deleteDevice={deleteDevice}
                editDevice={editDevice}
                toggleDeviceStatus={toggleDeviceStatus}
            />
        </main>
    );
    const summaryPage = (
        <main className="page">
            <h1>Device summary</h1>
            <p className="summary">
                Number of devices: {devices.length}
            </p>
            <p className="summary">
                Active devices: {activeDeviceCount}
            </p>
            <p className="summary">
                Inactive devices: {devices.length - activeDeviceCount}
            </p>
        </main>
    );

    return (
        <>
            <nav className="actions">
                <Link to="/">Devices</Link>
                <Link to="/summary">Summary</Link>
            </nav>
            <Routes>
                <Route path="/" element={devicePage}/>
                <Route path="/summary" element={summaryPage}/>
                <Route
                path='/devices/:id'
                element={<DevicesDetailPage devices={devices}
                                            deleteDevice={deleteDevice}
                                            editDevice={editDevice}
                                            toggleDeviceStatus={toggleDeviceStatus}/>}
                />
                <Route path="*" element={<NotFoundPage/>}/>
            </Routes>
        </>
    );
}
export default App
