import type {ActivityFilter} from "../types/filters";

interface DeviceFiltersProps {
    searchQuery: string;
    onSearchQueryChange: (searchQuery: string) => void;
    totalDeviceCount: number;
    visibleDeviceCount: number;
    onActivityFilterChange: (filter: ActivityFilter) => void;
    activityFilter: ActivityFilter;
}

export function DeviceFilters({
                                  searchQuery,
                                  onSearchQueryChange,
                                  totalDeviceCount,
                                  visibleDeviceCount,
                                  onActivityFilterChange,
                                  activityFilter,
                              }: DeviceFiltersProps) {

    const handleReset = () => {
        onSearchQueryChange("")
        onActivityFilterChange("all")
    }

    return (
        <>
            <label>
                Search by name{" "}
                <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchQueryChange(e.currentTarget.value)}
                />
            </label>
            <span className="summary">
                Showing {visibleDeviceCount} of {totalDeviceCount} devices
            </span>
            <div className="actions">
                <button onClick={() => onActivityFilterChange("all")}
                        disabled={activityFilter === "all"}>
                    All
                </button>
                <button onClick={() => onActivityFilterChange("active")}
                        disabled={activityFilter === "active"}>
                    Active
                </button>
                <button onClick={() => onActivityFilterChange("inactive")}
                        disabled={activityFilter === "inactive"}>
                    Inactive
                </button>
                <button className="danger"
                        onClick={handleReset}
                        disabled={searchQuery === "" && activityFilter === "all"}
                >
                    Reset filters
                </button>
            </div>
        </>
    );
}