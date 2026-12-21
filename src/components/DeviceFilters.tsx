import type {ActivityFilter} from "../types/device";

interface DeviceFiltersProps {
    searchQuery: string;
    activityFilter: ActivityFilter;
    visibleCount: number;
    total: number;
    onSearchChange: (query: string) => void;
    onActivityChange: (filter: ActivityFilter) => void;
}

export default function DeviceFilters({
                                          searchQuery,
                                          activityFilter,
                                          visibleCount,
                                          total,
                                          onSearchChange,
                                          onActivityChange
                                      }: DeviceFiltersProps) {

    function resetFilters() {
        onSearchChange("");
        onActivityChange("all");
    }

    return (
        <>
            <label>
                Search by name{" "}
                <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) =>
                        onSearchChange(event.currentTarget.value)
                    }
                />
            </label>

            <span className="summary">
                Showing {visibleCount} of {total} devices
            </span>

            <div className="actions">
                <button
                    onClick={() => onActivityChange("all")}
                    disabled={activityFilter === "all"}
                >
                    All
                </button>

                <button
                    onClick={() => onActivityChange("active")}
                    disabled={activityFilter === "active"}
                >
                    Active
                </button>

                <button
                    onClick={() => onActivityChange("inactive")}
                    disabled={activityFilter === "inactive"}
                >
                    Inactive
                </button>

                <button
                    className="danger"
                    onClick={resetFilters}
                    disabled={searchQuery === "" && activityFilter === "all"}
                >
                    Reset filters
                </button>
            </div>
        </>
    );
}