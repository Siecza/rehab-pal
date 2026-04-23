import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useAuth } from "../../hooks/Auth/useAuth";
import { getCurrentUser } from "../../api/users";
import type { UserSettingsFormValues } from "../../types/userPreferences";
import { ThemeProviderContext } from "../../hooks/Theme/ThemeContext";
import { applyUserSettingsToDocument } from "../../functions/ThemeFunctions/functions";

type Props = {
  children: ReactNode;
};

const buildSettingsFromUser = (
  user: Awaited<ReturnType<typeof getCurrentUser>>
): UserSettingsFormValues => {
  return {
    themeMode: user.themeMode ?? "system",
    reduceMotion: user.reduceMotion ?? false,
    largerText: user.largerText ?? false,
    highContrastMode: user.highContrastMode ?? false,
    largerTapTargets: user.largerTapTargets ?? false,
    doNotDisturb: user.doNotDisturb ?? false,
  };
};

export const ThemeProvider = ({ children }: Props) => {
  const { isAuthenticated, status } = useAuth();

  const [settings, setSettings] = useState<UserSettingsFormValues | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshSettings =
    useCallback(async (): Promise<UserSettingsFormValues | null> => {
      try {
        const currentUser = await getCurrentUser();
        const nextSettings = buildSettingsFromUser(currentUser);
        setSettings(nextSettings);
        return nextSettings;
      } catch (error) {
        console.error("Failed to load theme settings:", error);
        setSettings(null);
        return null;
      }
    }, []);

  useEffect(() => {
    const loadSettings = async () => {
      if (status === "loading") {
        return;
      }

      if (!isAuthenticated) {
        setSettings(null);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      await refreshSettings();
      setIsLoading(false);
    };

    void loadSettings();
  }, [isAuthenticated, status, refreshSettings]);

  useEffect(() => {
    if (!settings) {
      return;
    }

    applyUserSettingsToDocument(settings);
  }, [settings]);

  return (
    <ThemeProviderContext.Provider
      value={{
        settings,
        isLoading,
        refreshSettings,
      }}
    >
      {children}
    </ThemeProviderContext.Provider>
  );
};
