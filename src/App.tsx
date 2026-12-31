import {useState, useEffect} from "react";
import "./App.css";

import DeviceFilters from "./components/DeviceFilters";
import DeviceList from "./components/DeviceList";
import {DeviceActionsContext} from "./context/DeviceActionsContext";
import DeviceForm from "./components/DeviceForm";
import Navbar from "./components/Navbar";

import {validateDevice, validateDeviceName} from "./utils/deviceValidation";
import {countActiveDevices, getVisibleDevices} from "./utils/deviceUtils";
import {devicesKey, useServerDevices} from "./hooks/useServerDevices";

import type {
    ActivityFilter,
    DeviceErrors,
    DeviceFormData
} from "./types/device";

import {Route, Routes} from "react-router";

import NotFoundPage from "./pages/NotFoundPage";
import DevicesDetailPage from "./pages/DevicesDetailPage";
import SummaryPage from "./pages/SummaryPage";
import ServerDevicesPage from "./pages/ServerDevicesPage";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {deleteDevice as deleteDeviceRequest, updateDevice, createDevice} from "./api/devicesApi";


function App() {
    const query = useServerDevices();
    const devices = query.data ?? [];
    const queryClient = useQueryClient();
    const updateMutation = useMutation({
        mutationFn: updateDevice,
        onSuccess: () => queryClient.invalidateQueries({queryKey: devicesKey}),
    });
    const deleteMutation = useMutation({
        mutationFn: deleteDeviceRequest,
        onSuccess: () => queryClient.invalidateQueries({queryKey: devicesKey}),
    });

    const createMutation = useMutation({
        mutationFn: createDevice,
        onSuccess: () => queryClient.invalidateQueries({queryKey: devicesKey}),
    })

    const [isFormOpen, setIsFormOpen] = useState(false);

    const [activityFilter, setActivityFilter] =
        useState<ActivityFilter>("all");

    const [searchQuery, setSearchQuery] = useState("");

    const activeDeviceCount = countActiveDevices(devices);

    useEffect(() => {
        document.title = `Active devices: ${activeDeviceCount}`;
        console.log(document.title);
    }, [activeDeviceCount]);

    async function editDevice(id: string, newName: string): Promise<string> {
        const error = validateDeviceName(newName, devices, id);

        if (error) {
            return error;
        }

        try {
            await updateMutation.mutateAsync({id, name: newName.trim()});
            return "";
        } catch {
            return "Could not save the name. Please try again.";
        }
    }

    async function deleteDevice(id: string): Promise<boolean> {
        try {
            await deleteMutation.mutateAsync(id);
            return true;
        } catch {
            return false;
        }
    }

    function toggleDeviceStatus(id: string, nextIsActive: boolean) {
       updateMutation.mutate({id, isActive: nextIsActive});
    }

    async function addDevice(deviceData: DeviceFormData): Promise<DeviceErrors> {
        const errors = validateDevice(deviceData, devices);

        if (Object.keys(errors).length > 0) {
            return errors;
        }

        const newDevice: DeviceFormData = {
            name: deviceData.name.trim(),
            platform: deviceData.platform,
            isActive: deviceData.isActive,
        };

        try {
            await createMutation.mutateAsync(newDevice);
            setIsFormOpen(false);
            return {}
        } catch {
            return {form: "Could not add the device. Please try again."};
        }
    }

    if(query.isPending){
        return <p>Loading device...</p>;
    }

    if (query.data === undefined) {
        return (
            <main className="page">
                <p className="warning">Could not load devices.</p>
                <button onClick={() => query.refetch()}>Retry</button>
            </main>

        );
    }

    const visibleDevices = getVisibleDevices(
        devices,
        searchQuery,
        activityFilter
    );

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
                !isFormOpen && (
                    <div className="actions">
                        <button onClick={() => setIsFormOpen(true)}>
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

            <DeviceFilters
                searchQuery={searchQuery}
                activityFilter={activityFilter}
                visibleCount={visibleDevices.length}
                total={devices.length}
                onSearchChange={setSearchQuery}
                onActivityChange={setActivityFilter}
            />

            <DeviceActionsContext.Provider value={{editDevice, deleteDevice, toggleDeviceStatus}}>
                <DeviceList
                    devices={visibleDevices}
                    emptyMessage={emptyMessage}
                />
            </DeviceActionsContext.Provider>
        </main>
    );

    return (
        <>
            <Navbar/>

            <Routes>
                <Route
                    path="/"
                    element={devicePage}
                />

                <Route
                    path="/summary"
                    element={
                        <SummaryPage
                            total={devices.length}
                            active={activeDeviceCount}
                        />
                    }
                />

                <Route
                    path="/devices/:id"
                    element={
                        <DevicesDetailPage
                            devices={devices}
                            toggleDeviceStatus={toggleDeviceStatus}
                            editDevice={editDevice}
                            deleteDevice={deleteDevice}
                        />
                    }
                />
                <Route
                    path="/server-devices"
                    element={<ServerDevicesPage/>}
                    />
                <Route
                    path="*"
                    element={<NotFoundPage/>}
                />
            </Routes>
        </>
    );
}

export default App;