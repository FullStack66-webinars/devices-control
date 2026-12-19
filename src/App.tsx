import { useState, useEffect } from "react";
import "./App.css";
import { loadDevices, saveDevices } from "./utils/deviceStorage";
import { validateDevice, validateDeviceName } from "./utils/deviceValidation";
import type { Device, DeviceErrors, DeviceFormData } from "./types/device";
import { Route, Routes, Link } from "react-router";
import NotFoundPage from "./pages/NotFoundPage";
import DevicesDetailPage from "./pages/DevicesDetailPage";
import SummaryPage from "./pages/SummaryPage";
import DevicePage from "./pages/DevicePage";

function countActiveDevices(devices: Device[]): number {
  return devices.filter((device) => device.isActive).length;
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
    setDevices((prev) => prev.map((device) => (device.id === id ? { ...device, name } : device)));
    return "";
  }

  function deleteDevice(id: string): void {
    setDevices((prev) => prev.filter((device) => device.id !== id));
  }

  function toggleDeviceStatus(id: string): void {
    setDevices((prev) =>
      prev.map((device) => (device.id === id ? { ...device, isActive: !device.isActive } : device))
    );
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

    setDevices((prev) => [...prev, newDevice]);
    setIsFormOpen(false);
    return errors;
  }

  function enableSaving() {
    const confirmed = window.confirm(
      "The old saved data will be replaced with the current list. Continue?"
    );
    if (!confirmed) {
      return;
    }
    setCanPersist(true);
  }

  const query = searchQuery.trim().toLowerCase();
  const visibleDevices = devices.filter((device) => {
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

  const emptyMessage =
    devices.length === 0
      ? "No devices yet. Add your first device."
      : "No devices match your search and filters.";

  return (
    <>
      <nav className="actions">
        <Link to="/">Devices</Link>
        <Link to="/summary">Summary</Link>
      </nav>
      <Routes>
        <Route
          path="/"
          element={
            <DevicePage
              devices={devices}
              visibleDevices={visibleDevices}
              emptyMessage={emptyMessage}
              canPersist={canPersist}
              isFormOpen={isFormOpen}
              activityFilter={activityFilter}
              searchQuery={searchQuery}
              addDevice={addDevice}
              deleteDevice={deleteDevice}
              editDevice={editDevice}
              toggleDeviceStatus={toggleDeviceStatus}
              setIsFormOpen={setIsFormOpen}
              setActivityFilter={setActivityFilter}
              setSearchQuery={setSearchQuery}
              enableSaving={enableSaving}
            />
          }
        />
        <Route
          path="/summary"
          element={
            <SummaryPage totalDevices={devices.length} activeDeviceCount={activeDeviceCount} />
          }
        />
        <Route
          path="/devices/:id"
          element={
            <DevicesDetailPage
              devices={devices}
              toggleDeviceStatus={toggleDeviceStatus}
              deleteDevice={deleteDevice}
              editDevice={editDevice}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
export default App;
