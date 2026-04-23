import type { ApiCurrentUser } from '../../../shared/types/user'
import type { UserSettingsFormValues } from '../../../shared/types/userPreferences'

export function buildSettingsFromUser(
  user: ApiCurrentUser
): UserSettingsFormValues {
  return {
    themeMode: user.themeMode ?? 'system',
    reduceMotion: user.reduceMotion ?? false,
    largerText: user.largerText ?? false,
    highContrastMode: user.highContrastMode ?? false,
    largerTapTargets: user.largerTapTargets ?? false,
    doNotDisturb: user.doNotDisturb ?? false,
  }
}

export function applySettingsToDocument(settings: UserSettingsFormValues) {
  const root = document.documentElement

  root.setAttribute('data-theme-mode', settings.themeMode)
  root.toggleAttribute('data-reduce-motion', settings.reduceMotion)
  root.toggleAttribute('data-larger-text', settings.largerText)
  root.toggleAttribute('data-high-contrast', settings.highContrastMode)
  root.toggleAttribute('data-larger-tap-targets', settings.largerTapTargets)
}

export function getIsDirtySettings(
  settings: UserSettingsFormValues,
  savedSettings: UserSettingsFormValues
) {
  return JSON.stringify(settings) !== JSON.stringify(savedSettings)
}