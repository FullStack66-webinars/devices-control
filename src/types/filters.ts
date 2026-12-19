export type ActivityFilter = "all" | "active" | "inactive";

export interface ActivityFilterButton {
    value: ActivityFilter,
    buttonLabel: string
}