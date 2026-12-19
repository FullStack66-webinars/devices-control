import type {ActivityFilter} from "../types/filters";
import {ACTIVITY_FILTERS} from "../constants/filters";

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
                {ACTIVITY_FILTERS.map((filter) =>
                    (<button onClick={() => onActivityFilterChange(filter.value)}
                             key={filter.value}
                             disabled={activityFilter === filter.value}>
                        {filter.buttonLabel}
                    </button>))}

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
