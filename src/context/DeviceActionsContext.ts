import { createContext } from "react";

export type DeviceActions = {
    editDevice: (id: string, newName: string) => string;
    deleteDevice: (id: string) => void;
    toggleDeviceStatus: (id: string) => void;
};

export const DeviceActionsContext = createContext<DeviceActions | null>(null);