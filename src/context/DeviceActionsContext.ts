import { createContext } from 'react';

type DeviceActions = {
    deleteDevice?: (id: string) => void;
    editDevice?: (id: string, newName: string) => string;
    toggleDeviceStatus: (id: string) => void;
    statusIsPending?: boolean;// ? так как на локальной странице у нас такого статуса нет
}

export const DeviceActionsContext = createContext<DeviceActions | null>(null);