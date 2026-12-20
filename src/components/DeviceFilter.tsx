import type {ActivityFilter} from "../types/activityFilter";

interface DeviceFilterProps {
    searchQuery: string;
    activityFilter: ActivityFilter;
    visibleCount: number;
    totalCount: number;
    onSearchChange: (searchQuery: string) => void;
    onActivityChange: (activityFilter: ActivityFilter) => void;
    onReset: () => void;
}

export default function DeviceFilter({
                                          searchQuery,
                                          activityFilter,
                                          visibleCount,
                                          totalCount,
                                          onSearchChange,
                                          onActivityChange,
                                          onReset
                                      }: DeviceFilterProps) {
    return (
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
                Showing {visibleCount} of {totalCount} devices
            </span>
            <div className="actions">
                <button onClick={() => onActivityChange("all")}
                        disabled={activityFilter === "all"}>
                    All
                </button>
                <button onClick={() => onActivityChange("active")}
                        disabled={activityFilter === "active"}>
                    Active
                </button>
                <button onClick={() => onActivityChange("inactive")}
                        disabled={activityFilter === "inactive"}>
                    Inactive
                </button>
                <button
                    className="danger"
                    onClick={onReset}
                    disabled={searchQuery === "" && activityFilter === "all"}
                >
                    Reset filters
                </button>
            </div>
        </>
    )
}