export type Platform = "Android" | "iOS" | "Linux" | "Windows" | "macOS";

export type Device ={
    id: string;
    name: string,
    platform: Platform,
    isActive: boolean,
};

export type DeviceFormDate ={
    name: string,
    platform: Platform,
    isActive: boolean,
};

export const exampleDevice: Device ={
    id: "101",
    name: "Phone",
    platform: "Android",
    isActive: true,
}


// export const initialDevices = [
//     {
//         id: "101",
//         name: "Phone",
//         platform: "Android",
//         isActive: true,
//     },
//     {
//         id: "102",
//         name: "iPhone",
//         platform: "iOS",
//         isActive: true,
//     },
//     {
//         id: "103",
//         name: "Work laptop",
//         platform: "Linux",
//         isActive: true,
//     },
//     {
//         id: "104",
//         name: "iPad",
//         platform: "iOS",
//         isActive: true,
//     },
//     {
//         id: "105",
//         name: "Comp",
//         platform: "Windows",
//         isActive: true,
//     }
// ]
