import type { UserSettingsFormValues } from "../../types/userPreferences";

export function applyUserSettingsToDocument(
  settings: Pick<
    UserSettingsFormValues,
    | "themeMode"
    | "reduceMotion"
    | "largerText"
    | "highContrastMode"
    | "largerTapTargets"
    | "doNotDisturb"
  >
) {
  const root = document.documentElement;

  root.setAttribute("data-theme-mode", settings.themeMode ?? "system");
  root.toggleAttribute("data-reduce-motion", !!settings.reduceMotion);
  root.toggleAttribute("data-larger-text", !!settings.largerText);
  root.toggleAttribute("data-high-contrast", !!settings.highContrastMode);
  root.toggleAttribute("data-larger-tap-targets", !!settings.largerTapTargets);
  root.toggleAttribute("data-do-not-disturb", settings.doNotDisturb === true );
}