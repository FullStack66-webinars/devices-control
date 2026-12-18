import DeviceForm from "../components/DeviceForm";
import DeviceFilters from "../components/DeviceFilters";
import DeviceList from "../components/DeviceList";
import type {ActivityFilter, Device, DeviceErrors, DeviceFormData} from "../types/device";
import type {JSX} from "react";

interface DevicesPageProps {
    visibleDevices: Device[];
    totalCount: number;
    canPersist: boolean;
    searchQuery: string;
    onSearchChange: (query: string) => void
    activityFilter: ActivityFilter
    onActivityFilterChange: (filter: ActivityFilter) => void
    onEnableSaving: () => void
    isFormOpen: boolean;
    onFormOpenChange: (isOpen: boolean) => void
    onAddDevice: (data: DeviceFormData) => DeviceErrors
    onToggleDeviceStatus: (id: string) => void
    onEditDevice: (id: string, newName: string) => string
    onDeleteDevice: (id: string) => void
    emptyMessage: string
}

export default function DevicesPage(
    {
        visibleDevices,
        totalCount,
        canPersist,
        searchQuery,
        onSearchChange,
        activityFilter,
        onActivityFilterChange,
        onEnableSaving,
        isFormOpen,
        onFormOpenChange,
        onAddDevice,
        onToggleDeviceStatus,
        onEditDevice,
        onDeleteDevice,
        emptyMessage,
    }: DevicesPageProps): JSX.Element {
    return (
        <main className="page">
            <header>
                <p className="kicker">My devices lab</p>
                <h1>My devices</h1>

                <p className="muted">Control devices</p>
            </header>

            {
                !canPersist && (
                    <div className="warning">
                        <p> Saved devices could not be loaded. Your changes are not being saved right
                            now.</p>
                        <button onClick={onEnableSaving}>Continue saving</button>
                    </div>
                )
            }

            {
                !isFormOpen && (
                    <div className="actions">
                        <button
                            onClick={() => onFormOpenChange(true)}>
                            Add Device
                        </button>
                    </div>
                )
            }

            {
                isFormOpen && (
                    <DeviceForm
                        onAdd={onAddDevice}
                        onCancel={() => onFormOpenChange(false)}
                    />
                )
            }
            <div>
                <DeviceFilters
                    searchQuery={searchQuery}
                    activityFilter={activityFilter}
                    visibleCount={visibleDevices.length}
                    totalCount={totalCount}
                    onSearchChange={onSearchChange}
                    onActivityFilterChange={onActivityFilterChange}/>
            </div>

            <DeviceList
                devices={visibleDevices}
                emptyMessage={emptyMessage}
                deleteDevice={onDeleteDevice}
                editDevice={onEditDevice}
                toggleDeviceStatus={onToggleDeviceStatus}
            />
        </main>
    )
}