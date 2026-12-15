export type ActivityFilter = "all" | "active" | "inactive";

type DeviceFiltersProps = {
    searchQuery: string;
    activityFilter: ActivityFilter;
    visibleCount: number;
    total: number;
    onSearchChange: (search: string) => void;
    onActivityChange: (filter: ActivityFilter) => void;
    onReset: () => void;
};

export default function DeviceFilters({
    searchQuery, activityFilter, visibleCount, total,
    onSearchChange, onActivityChange, onReset
}: DeviceFiltersProps) {
    return (
        <>
            <label>
                Search by name{" "}
                <input
                    type="search"
                    value={searchQuery}
                    onChange={event => onSearchChange(event.currentTarget.value)}
                />
            </label>
            <p className="muted" role="status">
                Showing {visibleCount} of {total} devices
            </p>
            <div className="actions">
                <button onClick={() => onActivityChange("all")} disabled={activityFilter === "all"}>
                    All
                </button>
                <button onClick={() => onActivityChange("active")} disabled={activityFilter === "active"}>
                    Active
                </button>
                <button onClick={() => onActivityChange("inactive")} disabled={activityFilter === "inactive"}>
                    Inactive
                </button>
                <button onClick={onReset} disabled={searchQuery === "" && activityFilter === "all"}>
                    Reset filters
                </button>
            </div>
        </>
    );
}
