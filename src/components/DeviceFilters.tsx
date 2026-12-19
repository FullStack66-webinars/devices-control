import type {ActivityFilter, Device} from "../types/device";

interface DeviceFiltersProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    visibleDevices: Device[];
    devices: Device[];
    activityFilter: ActivityFilter;
    setActivityFilter: (filter: ActivityFilter) => void;
}

function DeviceFilters({searchQuery, setSearchQuery,
                           visibleDevices, devices,
                           activityFilter, setActivityFilter}: DeviceFiltersProps) {
    return (
        <>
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
        </>
    )
}

export default DeviceFilters;