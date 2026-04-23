import { createContext } from "react";
import type { UserSettingsFormValues } from "../../types/userPreferences";

export type ThemeProviderContextValue = {
  settings: UserSettingsFormValues | null;
  isLoading: boolean;
  refreshSettings: () => Promise<UserSettingsFormValues | null>;
};

export const ThemeProviderContext =
  createContext<ThemeProviderContextValue | null>(null);
