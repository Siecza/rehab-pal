import { createContext } from 'react'
import type {
  AccountFormValues,
  AddNewUserFormValues,
  ApiCurrentUser,
  ApiUser, 
  ChangePasswordFormValues,
  PersonalInfoFormValues,
  PhysiotherapistOption
} from '../../types/user'
import type { RehabFormValues, UserPreferencesViewValues } from '../../types'

export type UserManagementContextValue = {
  users: ApiUser[]
  isLoadingUsers: boolean
  usersError: string
  physiotherapistOptions: PhysiotherapistOption[]
  refreshUsers: () => Promise<ApiUser[]>
  refreshPhysiotherapists: () => Promise<PhysiotherapistOption[]>
  getUserById: (id: string) => Promise<ApiCurrentUser | null>
  createUser: (values: AddNewUserFormValues) => Promise<ApiCurrentUser>
  clients: ApiUser[]
  isLoadingClients: boolean
  clientsError: string
  refreshClients: () => Promise<ApiUser[]>
  updateUserPersonalInfoById: (
    id: string,
    values: PersonalInfoFormValues
  ) => Promise<ApiCurrentUser>
  updateUserRehabInfoById: (
    id: string,
    values: RehabFormValues
  ) => Promise<ApiCurrentUser>
  updateUserPreferencesById: (
    id: string,
    values: UserPreferencesViewValues
  ) => Promise<ApiCurrentUser>
  updateUserAccountById: (
    id: string,
    values: AccountFormValues
  ) => Promise<ApiCurrentUser>
  changeUserPasswordById: (
    id: string,
    values: ChangePasswordFormValues
  ) => Promise<ApiCurrentUser>
}

export const UserManagementContext =
  createContext<UserManagementContextValue | null>(null)