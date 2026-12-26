import { createContext } from 'react';

type DeviceActions = {
    toggleDeviceStatus: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    deleteDevice: (id: string) => void;
}

export const DeviceActionsContext = createContext<DeviceActions | null>(null);