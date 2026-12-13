import {isPlatform, PLATFORMS} from "../constants/platforms";
import type {Platform} from "../types/device";
import type {ChangeEvent} from "react";

type DeviceFilterProps = {
    filterPlatform: Platform | "all";
    onChange: (value: Platform | "all") => void;
}

function DeviceFilter({filterPlatform, onChange}: DeviceFilterProps) {

    function handleFilterChange(event: ChangeEvent<HTMLSelectElement>) {
        const platform = event.currentTarget.value
        if (isPlatform(platform) || platform === "all") {
            onChange(platform);
        }
    }

    return (
        <div className="summary">
            <label>
                Filter devices by platform:
                <select
                    name="platform"
                    value={filterPlatform}
                    onChange={handleFilterChange}
                >
                    <option value="all">All</option>
                    {PLATFORMS.map((platform) => (
                        <option key={platform} value={platform}>{platform}</option>
                    ))}
                </select>
            </label>

        </div>
    )
}

export default DeviceFilter;