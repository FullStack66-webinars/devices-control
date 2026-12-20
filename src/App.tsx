import {useState, useEffect} from 'react'
import './App.css'
import {loadDevices, saveDevices} from "./utils/deviceStorage";
import {validateDeviceName} from "./utils/deviceValidation";
import type {Device} from "./types/device";
import {Route, Routes, Link} from "react-router";
import NotFoundPage from "./components/NotFoundPage";
import DevicesDetailPage from "./components/DevicesDetailPage";
import SummaryPage from "./components/SummaryPage";
import DevicesPage from "./components/DevicesPage";
import {ActivityFilter} from "./types/device";

function countActiveDevices(devices: Device[]): number {
    return devices.filter(device => device.isActive).length;
}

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

    const devicePage = <DevicesPage devices={devices}
                                    deleteDevice={deleteDevice}
                                    editDevice={editDevice}
                                    canPersist={canPersist}
                                    isFormOpen={isFormOpen}
                                    setIsFormOpen={setIsFormOpen}
                                    searchQuery={searchQuery}
                                    setSearchQuery={setSearchQuery}
                                    activityFilter={activityFilter}
                                    setActivityFilter={setActivityFilter}
                                    toggleDeviceStatus={toggleDeviceStatus}
                                    setDevices={setDevices}
                                    setCanPersist={setCanPersist}/>;
    const summaryPage = <SummaryPage
        deviceLength={devices.length}
        activeDeviceCount={activeDeviceCount}/>;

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
