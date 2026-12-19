import DeviceList from "../components/DeviceList";
import DeviceForm from "../components/DeviceForm";
import type { Device, DeviceErrors, DeviceFormData } from "../types/device";

interface DevicePageProps {
  devices: Device[];
  visibleDevices: Device[];
  emptyMessage: string;
  canPersist: boolean;
  isFormOpen: boolean;
  activityFilter: "all" | "active" | "inactive";
  searchQuery: string;
  addDevice: (deviceData: DeviceFormData) => DeviceErrors;
  deleteDevice: (id: string) => void;
  editDevice: (id: string, newName: string) => string;
  toggleDeviceStatus: (id: string) => void;
  setIsFormOpen: (isOpen: boolean) => void;
  setActivityFilter: (filter: "all" | "active" | "inactive") => void;
  setSearchQuery: (query: string) => void;
  enableSaving: () => void;
}

export default function DevicePage({
  devices,
  visibleDevices,
  emptyMessage,
  canPersist,
  isFormOpen,
  activityFilter,
  searchQuery,
  addDevice,
  deleteDevice,
  editDevice,
  toggleDeviceStatus,
  setIsFormOpen,
  setActivityFilter,
  setSearchQuery,
  enableSaving,
}: DevicePageProps) {
  return (
    <main className="page">
      <header>
        <p className="kicker">My devices lab</p>
        <h1>My devices</h1>

        <p className="muted">Control devices</p>
      </header>

      {!canPersist && (
        <div className="warning">
          <p> Saved devices could not be loaded. Your changes are not being saved right now.</p>
          <button onClick={enableSaving}>Continue saving</button>
        </div>
      )}

      {!isFormOpen && (
        <div className="actions">
          <button onClick={() => setIsFormOpen(true)}>Add Device</button>
        </div>
      )}

      {isFormOpen && <DeviceForm onAdd={addDevice} onCancel={() => setIsFormOpen(false)} />}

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
        <button onClick={() => setActivityFilter("all")} disabled={activityFilter === "all"}>
          All
        </button>
        <button onClick={() => setActivityFilter("active")} disabled={activityFilter === "active"}>
          Active
        </button>
        <button
          onClick={() => setActivityFilter("inactive")}
          disabled={activityFilter === "inactive"}
        >
          Inactive
        </button>
        <button
          className="danger"
          onClick={() => {
            setSearchQuery("");
            setActivityFilter("all");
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
}

// На этой странице перенос был очень легким так как после того как мы научились interface (похож на описания типов) мы можем точно описывать пропсы компонента и быть уверенными, что все необходимые данные передаются корректно.Теперь очень легко было это просто передать и получить готовый продукт без ошибок.
