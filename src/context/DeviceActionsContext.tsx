import {createContext} from "react";

type DeviceActionsContextType = {
    editDevice: (id: string, newName: string) => string;
    deleteDevice: (id: string) => void;
    toggleDeviceStatus: (id: string) => void;
};

const DeviceActionsContext = createContext<DeviceActionsContextType | null>(null);

export default DeviceActionsContext;