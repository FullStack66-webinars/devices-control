  import {createContext, useContext, useState, type ReactNode} from 'react';
  import {Device} from "../types/device";
  import {validateDeviceName} from "../utils/deviceValidation";
  import {loadDevices} from "../utils/deviceStorage"

  type LoadResult = {
      devices: Device[];
      canPersist: boolean;
  }

   type BtnContextProps = {
       devices: Device[];
       deleteDevice: (id: string) => void;
       editDevice: (id: string, newName: string) => string;
       toggleDeviceStatus: (id: string) => void;
       loaded:LoadResult
       setDevices: React.Dispatch<React.SetStateAction<Device[]>>;
   }

   const BtnContext=createContext<BtnContextProps | null>(null)

export const OperationBtnContext=({children}:{children:ReactNode})=>{
    const [loaded] = useState(loadDevices);
    const [devices, setDevices] = useState<Device[]>(loaded.devices);
    function editDevice(id: string, newName: string): string {
        const error = validateDeviceName(newName, devices, id);

        if (error) {
            return error;
        }

        const name = newName.trim();

        setDevices(prev => prev.map(device =>
            device.id === id ? {...device, name} : device
        ));

        return "";
    }

    function deleteDevice(id: string): void {
        setDevices(prev => prev.filter(device => device.id !== id));
    }

    function toggleDeviceStatus(id: string): void {
        setDevices(prev => prev.map(device =>
            device.id === id
                ? {...device, isActive: !device.isActive}
                : device
        ));
    }


       return<BtnContext.Provider value={{deleteDevice, editDevice,toggleDeviceStatus,loaded,devices,setDevices}}> {children}
       </BtnContext.Provider>
}

  export const useBtnOperation = () => {
      const context = useContext(BtnContext);

      if (context === null) {
          throw new Error("useBtnOperation must be used within OperationBtnContext");
      }
      return context;
  };
