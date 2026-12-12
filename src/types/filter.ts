import type {Platform} from "./device";

export type FilterType = "status" | "platform";

export type FilterValue = "all" | "active" | "inactive" | Platform;