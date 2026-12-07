import type { Platform } from "../types/device";

export const PLATFORMS: Platform[] = [
    "Android",
    "iOS",
    "Linux",
    "Windows",
    "macOS"
];

export function isPlatform(value: unknown): value is Platform {
    return PLATFORMS.some((platform) => platform === value);
}