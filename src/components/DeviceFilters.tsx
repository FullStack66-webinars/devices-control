import {JSX} from "react";
import type {ActivityFilter} from "../types/device";

interface DeviceFiltersProps {
    searchQuery: string;
    activityFilter: ActivityFilter;
    setSearchQuery: (query: string) => void;
    setActivityFilter: (filter: ActivityFilter) => void;
    onReset: () => void;
}

export default function DeviceFilters({
                                          searchQuery,
                                          activityFilter,
                                          setSearchQuery,
                                          setActivityFilter,
                                          onReset
                                      }: DeviceFiltersProps): JSX.Element {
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
                        onClick={onReset}
                        disabled={searchQuery === "" && activityFilter === "all"}
                >
                    Reset filters
                </button>
            </div>
        </>
    );
}