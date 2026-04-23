import { createContext } from 'react'
import type {
  ApiCurrentUser,
  ChangePasswordFormValues,
  PersonalInfoFormValues,
} from '../../types/user'
import type { UserPreferencesViewValues } from '../../types/profile'
import type { RehabFormValues } from '../../types/rehab'

export type PhysiotherapistOption = {
  value: string
  label: string
}

export type UserContextValue = {
  user: ApiCurrentUser | null
  isLoading: boolean
  physiotherapistOptions: PhysiotherapistOption[]
  refreshUser: () => Promise<ApiCurrentUser | null>
  refreshPhysiotherapists: () => Promise<PhysiotherapistOption[]>
  updatePersonalInfo: (values: PersonalInfoFormValues) => Promise<ApiCurrentUser>
  updateRehabInfo: (values: RehabFormValues) => Promise<ApiCurrentUser>
  updatePreferences: (
    values: UserPreferencesViewValues
  ) => Promise<ApiCurrentUser>
  changePassword: (
    values: ChangePasswordFormValues
  ) => Promise<ApiCurrentUser>
  updateSettings: (values: {
    themeMode: 'light' | 'dark' | 'system'
    reduceMotion: boolean
    largerText: boolean
    highContrastMode: boolean
    largerTapTargets: boolean
    doNotDisturb: boolean
  }) => Promise<ApiCurrentUser>
}

export const UserContext = createContext<UserContextValue | null>(null)