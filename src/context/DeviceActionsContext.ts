import {createContext} from "react";
// createContext — функция React, которая создаёт объект контекста.

type DeviceActions = {
    deleteDevice: (id: string) => void;
    editDevice: (id: string, newName: string) => string;
    toggleDeviceStatus: (id: string) => void;
}

export const DeviceActionsContext =
    createContext<DeviceActions | null>(null);
// \| null	Контекст может не содержать обработчиков
// (null)	Значение по умолчанию при отсутствии провайдера