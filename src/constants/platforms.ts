//  Сохраняем все существующие платформы:
export const PLATFORMS = ["Android", "iOS","Linux","Windows", "macOS"] as const;

// При необходимости из этого же массива можно автоматически вывести тип одной платформы:
export type Platform = (typeof PLATFORMS)[number];