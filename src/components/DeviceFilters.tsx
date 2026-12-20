import {ActivityFilter} from "../types/device";

type DeviceFiltersProps = {
    devicesLength: number;
    visibleDevicesLength: number;
    activityFilter: ActivityFilter;
    setActivityFilter: (activityFilter: ActivityFilter) => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;


}

function DeviceFilters({ devicesLength,
                           visibleDevicesLength,
                           activityFilter,
                           setActivityFilter,
                           searchQuery,
                           setSearchQuery} :DeviceFiltersProps) {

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
                        Showing {visibleDevicesLength} of {devicesLength} devices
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