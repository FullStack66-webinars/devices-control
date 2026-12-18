import type {ActivityFilter} from "../types/device";
import type {JSX} from "react";

interface DeviceFiltersProps {
    searchQuery: string;
    activityFilter: ActivityFilter;
    visibleCount: number;
    totalCount: number;
    onSearchChange: (query: string) => void
    onActivityFilterChange: (filter: ActivityFilter) => void
}

export default function DeviceFilters(
    {
        searchQuery,
        activityFilter,
        totalCount,
        visibleCount,
        onSearchChange,
        onActivityFilterChange,
    }: DeviceFiltersProps): JSX.Element {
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
                        onClick={() => {
                            onSearchChange("")
                            onActivityFilterChange("all")
                        }}
                        disabled={searchQuery === "" && activityFilter === "all"}
                >
                    Reset filters
                </button>
                </div>
            </>)
            }