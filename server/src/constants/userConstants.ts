export const ACCOUNT_TYPES = ["patient", "staff"] as const;
export const ROLES = ["patient", "physio", "admin"] as const;
export const ACCOUNT_STATUSES = ["active", "inactive", "suspended"] as const;
export const AFFECTED_SIDES = ["left", "right", "na"] as const;
export const RECOVERY_STATUSES = ["active", "completed", "paused"] as const;
export const THEME_MODES = ["light", "dark", "system"] as const;

export type AccountType = (typeof ACCOUNT_TYPES)[number];
export type Role = (typeof ROLES)[number];
export type AccountStatus = (typeof ACCOUNT_STATUSES)[number];
export type AffectedSide = (typeof AFFECTED_SIDES)[number];
export type RecoveryStatus = (typeof RECOVERY_STATUSES)[number];
export type ThemeMode = (typeof THEME_MODES)[number];