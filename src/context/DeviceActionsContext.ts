import {createContext} from "react";

export interface DeviceActions {
    deleteDevice: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    toggleDeviceStatus: (id: string) => void;
}

export const DeviceActionsContext = createContext<DeviceActions | null>(null);