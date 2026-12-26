import {createContext} from "react";

export interface DeviceActions {
    deleteDevice?: (id: string) => void;
    editDevice?: (id: string, newName: string) => string;
    toggleDeviceStatus: (id: string, nextIsActive: boolean) => void;
    isPending?: boolean;
}

export const DeviceActionsContext = createContext<DeviceActions | null>(null);