import {useQuery} from "@tanstack/react-query";
import {getDevices} from "../api/devicesApi";

export const devicesKey = ["server-devices"];

export function useServerDevices() {
    return useQuery({
        queryKey: devicesKey,
        queryFn: ({signal}) => getDevices(signal),
        staleTime: 10_000,
        retry: false,
        refetchOnWindowFocus: false
    })
}