import { createContext } from 'react';

type DeviceActions = {
    deleteDevice?: (id: string) => void;
    editDevice?: (id: string, newName: string) => Promise<string>;
    toggleDeviceStatus: (id: string, nextIsActive: boolean) => void;
    isPending?: boolean;
};

export const DeviceActionsContext = createContext<DeviceActions | null>(null);
