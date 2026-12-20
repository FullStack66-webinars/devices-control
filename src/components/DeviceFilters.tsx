import type {ActivityFilter} from "../types/device";


interface DeviceFiltersProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    activityFilter:ActivityFilter;
    setActivityFilter:(activityFilter:ActivityFilter) => void;
    visibleDeviceCount: number;
    totalDeviceCount: number;
}

export const DeviceFilters= ({searchQuery,setSearchQuery,activityFilter,setActivityFilter,visibleDeviceCount,totalDeviceCount}: DeviceFiltersProps) => {
    return <>
   <label>
    Search by name{" "}
        <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.currentTarget.value)}
        />
</label>
    <span className="summary">
                Showing {visibleDeviceCount} of {totalDeviceCount} devices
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
}
