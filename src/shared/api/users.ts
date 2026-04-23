import { API_BASE_URL } from '../constants/apiConstants'
import type {
  AccountFormValues,
  AddNewUserFormValues,
  ApiCurrentUser,
  ApiUser,
  ChangePasswordFormValues,
  CreateUserResponse,
  CurrentClientsResponse,
  CurrentUserApiResponse,
  PersonalInfoFormValues,
  PhysiotherapistOption,
  PhysiotherapistsResponse,
  UserByIdResponse,
  UsersResponse,
} from '../types/user'
import type { RehabFormValues } from '../types/rehab'
import type { UserPreferencesViewValues } from '../types'
import type { UserSettingsFormValues } from '../types/userPreferences'

export const getCurrentUser = async (): Promise<ApiCurrentUser> => {
  const res = await fetch(`${API_BASE_URL}/api/users/current`, {
    credentials: 'include',
  })

  const data: CurrentUserApiResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to load current user')
  }

  return data.data
}

export const getPhysiotherapistOptions = async (): Promise<
  PhysiotherapistOption[]
> => {
  const res = await fetch(`${API_BASE_URL}/api/users/physiotherapists`, {
    credentials: 'include',
  })

  const data: PhysiotherapistsResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to load physiotherapists')
  }

  return data.data.map((physio) => ({
    value: physio.id,
    label: physio.fullName,
  }))
}

export const getCurrentPhysioClients = async (): Promise<ApiUser[]> => {
  const res = await fetch(`${API_BASE_URL}/api/users/current/clients`, {
    credentials: 'include',
  })

  const data: CurrentClientsResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to fetch clients')
  }

  return data.data
}

export const updateCurrentUserPersonalInfo = async (
  values: PersonalInfoFormValues
): Promise<ApiCurrentUser> => {
  const res = await fetch(`${API_BASE_URL}/api/users/current/personal-info`, {
    method: 'PUT',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      phone: values.phone,
      dateOfBirth: values.dateOfBirth
        ? values.dateOfBirth.toISOString()
        : null,
    }),
  })

  const data: CurrentUserApiResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to update personal info')
  }

  return data.data
}

export const updateCurrentUserRehabInfo = async (
  values: RehabFormValues
): Promise<ApiCurrentUser> => {
  const res = await fetch(`${API_BASE_URL}/api/users/current/rehab-info`, {
    method: 'PUT',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      injury: values.injury,
      injuryDate: values.injuryDate ? values.injuryDate.toISOString() : null,
      operationDate: values.noOperation
        ? null
        : values.operationDate
          ? values.operationDate.toISOString()
          : null,
      physiotherapistId: values.physiotherapist || null,
      phase: values.phase || null,
      affectedSide: values.noAffectedSide ? null : values.affectedSide || null,
    }),
  })

  const data: CurrentUserApiResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to update rehab info')
  }

  return data.data
}

export const updateCurrentUserPreferences = async (
  values: UserPreferencesViewValues
): Promise<ApiCurrentUser> => {
  const res = await fetch(`${API_BASE_URL}/api/users/current/preferences`, {
    method: 'PUT',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      wellbeingRemindersEnabled: values.wellbeingRemindersEnabled,
      reminderWindowFrom: values.reminderWindowFrom,
      reminderWindowTo: values.reminderWindowTo,
      appointmentNotifications: values.appointmentNotifications,
    }),
  })

  const data: CurrentUserApiResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to update preferences')
  }

  return data.data
}

export const changeCurrentUserPassword = async (
  values: ChangePasswordFormValues
): Promise<ApiCurrentUser> => {
  const res = await fetch(`${API_BASE_URL}/api/users/current/change-password`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      currentPassword: values.currentPassword,
      newPassword: values.newPassword,
      confirmPassword: values.confirmPassword,
    }),
  })

  const data: CurrentUserApiResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to change password')
  }

  return data.data
}

export const updateCurrentUserSettings = async (
  values: UserSettingsFormValues
): Promise<ApiCurrentUser> => {
  const res = await fetch(`${API_BASE_URL}/api/users/current/settings`, {
    method: 'PUT',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(values),
  })

  const data: CurrentUserApiResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to update settings')
  }

  return data.data
}

export const updateUserRehabInfoById = async (
  userId: string,
  values: RehabFormValues
): Promise<ApiCurrentUser> => {
  const res = await fetch(`${API_BASE_URL}/api/users/${userId}/rehab-info`, {
    method: 'PUT',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      injury: values.injury,
      injuryDate: values.injuryDate ? values.injuryDate.toISOString() : null,
      operationDate: values.noOperation
        ? null
        : values.operationDate
          ? values.operationDate.toISOString()
          : null,
      physiotherapistId: values.physiotherapist || null,
      phase: values.phase || null,
      affectedSide: values.noAffectedSide ? null : values.affectedSide || null,
    }),
  })

  const data: UserByIdResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to update rehab info')
  }

  return data.data
}

export const getUsers = async (): Promise<ApiUser[]> => {
  const res = await fetch(`${API_BASE_URL}/api/users`, {
    credentials: 'include',
  })

  const data: UsersResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to fetch users')
  }

  return data.data
}

export const getUserById = async (id: string): Promise<ApiCurrentUser> => {
  const res = await fetch(`${API_BASE_URL}/api/users/${id}`, {
    credentials: 'include',
  })

  const data: UserByIdResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to load user by id')
  }

  return data.data
}

export const updateUserPersonalInfoById = async (
  id: string,
  values: PersonalInfoFormValues
): Promise<ApiCurrentUser> => {
  const res = await fetch(`${API_BASE_URL}/api/users/${id}/personal-info`, {
    method: 'PUT',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      phone: values.phone,
      dateOfBirth: values.dateOfBirth
        ? values.dateOfBirth.toISOString()
        : null,
    }),
  })

  const data: UserByIdResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to update user personal info')
  }

  return data.data
}

export const updateUserPreferencesById = async (
  id: string,
  values: UserPreferencesViewValues
): Promise<ApiCurrentUser> => {
  const res = await fetch(`${API_BASE_URL}/api/users/${id}/preferences`, {
    method: 'PUT',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      wellbeingRemindersEnabled: values.wellbeingRemindersEnabled,
      reminderWindowFrom: values.reminderWindowFrom,
      reminderWindowTo: values.reminderWindowTo,
      appointmentNotifications: values.appointmentNotifications,
    }),
  })

  const data: UserByIdResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to update user preferences')
  }

  return data.data
}

export const updateUserAccountById = async (
  id: string,
  values: AccountFormValues
): Promise<ApiCurrentUser> => {
  const res = await fetch(`${API_BASE_URL}/api/users/${id}/account`, {
    method: 'PUT',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      role: values.role,
      isAdmin: values.isAdmin,
      accountStatus: values.accountStatus,
      emergencyContactName: values.emergencyContactName,
      emergencyContactPhone: values.emergencyContactPhone,
    }),
  })

  const data: UserByIdResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to update user account')
  }

  return data.data
}

export const changeUserPasswordById = async (
  id: string,
  values: ChangePasswordFormValues
): Promise<ApiCurrentUser> => {
  const res = await fetch(`${API_BASE_URL}/api/users/${id}/change-password`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      newPassword: values.newPassword,
      confirmPassword: values.confirmPassword,
    }),
  })

  const data: UserByIdResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to change user password')
  }

  return data.data
}

export const createUserByAdmin = async (
  values: AddNewUserFormValues
): Promise<ApiCurrentUser> => {
  const res = await fetch(`${API_BASE_URL}/api/users`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      password: values.temporaryPassword,
      role: values.role,
      isAdmin: values.isAdmin,
    }),
  })

  const data: CreateUserResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to create user')
  }

  return data.data
}