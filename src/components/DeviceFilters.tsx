import type {ActivityFilter} from "../types/device";

interface DeviceFiltersProps{
    searchQuery: string;
    activityFilter: ActivityFilter;
    totalDevices: number;
    visibleCount: number;
    onSearchChange: (query:string) => void;
    onActivityFilterChange: (filter:ActivityFilter) => void;
    onReset:() => void;
}

export default function DeviceFilters({searchQuery, activityFilter,
                                          totalDevices, visibleCount,
                                          onSearchChange, onActivityFilterChange,
                                          onReset}:DeviceFiltersProps){
    return(
        <>
            <label>
                Search by name{" "}
                <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => onSearchChange(event.currentTarget.value)}
                />
            </label>
            <span className="summary">
                Showing {visibleCount} of {totalDevices} devices
            </span>
            <div className="actions">
                <button type="button" onClick={() => onActivityFilterChange("all")}
                        disabled={activityFilter === "all"}>
                    All
                </button>
                <button type="button" onClick={() => onActivityFilterChange("active")}
                        disabled={activityFilter === "active"}>
                    Active
                </button>
                <button type="button" onClick={() => onActivityFilterChange("inactive")}
                        disabled={activityFilter === "inactive"}>
                    Inactive
                </button>
                <button type="button" className="danger"
                        onClick={onReset}
                        disabled={searchQuery === "" && activityFilter === "all"}
                >
                    Reset filters
                </button>
            </div>
        </>
    )
}