import { useCallback, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { UserContext, type PhysiotherapistOption } from '../../hooks/User/UserContext'
import type { ApiCurrentUser, ChangePasswordFormValues, PersonalInfoFormValues } from '../../types/user'
import type { RehabFormValues } from '../../types/rehab'
import { useAuth } from '../../hooks/Auth/useAuth'
import type { UserPreferencesViewValues } from '../../types'
import type { UserSettingsFormValues } from '../../types/userPreferences'
import {
  changeCurrentUserPassword,
  getCurrentUser,
  getPhysiotherapistOptions,
  updateCurrentUserPersonalInfo,
  updateCurrentUserPreferences,
  updateCurrentUserRehabInfo,
  updateCurrentUserSettings,
} from '../../api/users'

type Props = {
  children: ReactNode
}

export const UserProvider = ({ children }: Props) => {
  const { isAuthenticated, status } = useAuth()

  const [user, setUser] = useState<ApiCurrentUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [physiotherapistOptions, setPhysiotherapistOptions] = useState<
    PhysiotherapistOption[]
  >([])

  const refreshUser = useCallback(async (): Promise<ApiCurrentUser | null> => {
    try {
      const currentUser = await getCurrentUser()
      setUser(currentUser)
      return currentUser
    } catch (error) {
      console.error('Failed to load current user:', error)
      setUser(null)
      return null
    }
  }, [])

  const refreshPhysiotherapists = useCallback(async (): Promise<
    PhysiotherapistOption[]
  > => {
    try {
      const options = await getPhysiotherapistOptions()
      setPhysiotherapistOptions(options)
      return options
    } catch (error) {
      console.error('Failed to load physiotherapists:', error)
      setPhysiotherapistOptions([])
      return []
    }
  }, [])

  const updatePersonalInfo = async (
    values: PersonalInfoFormValues
  ): Promise<ApiCurrentUser> => {
    const updatedUser = await updateCurrentUserPersonalInfo(values)
    setUser(updatedUser)
    return updatedUser
  }

  const updateRehabInfo = async (
    values: RehabFormValues
  ): Promise<ApiCurrentUser> => {
    const updatedUser = await updateCurrentUserRehabInfo(values)
    setUser(updatedUser)
    return updatedUser
  }

  const updatePreferences = async (
    values: UserPreferencesViewValues
  ): Promise<ApiCurrentUser> => {
    const updatedUser = await updateCurrentUserPreferences(values)
    setUser(updatedUser)
    return updatedUser
  }

  const changePassword = async (
    values: ChangePasswordFormValues
  ): Promise<ApiCurrentUser> => {
    const updatedUser = await changeCurrentUserPassword(values)
    setUser(updatedUser)
    return updatedUser
  }

  const updateSettings = async (
    values: UserSettingsFormValues
  ): Promise<ApiCurrentUser> => {
    const updatedUser = await updateCurrentUserSettings(values)
    setUser(updatedUser)
    return updatedUser
  }

  useEffect(() => {
    const loadUserData = async () => {
      if (status === 'loading') {
        return
      }

      if (!isAuthenticated) {
        setUser(null)
        setPhysiotherapistOptions([])
        setIsLoading(false)
        return
      }

      setIsLoading(true)
      await refreshUser()
      setIsLoading(false)
    }

    void loadUserData()
  }, [isAuthenticated, status, refreshUser])

  return (
    <UserContext.Provider
      value={{
        user,
        isLoading,
        physiotherapistOptions,
        refreshUser,
        refreshPhysiotherapists,
        updatePersonalInfo,
        updateRehabInfo,
        updatePreferences,
        changePassword,
        updateSettings,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}