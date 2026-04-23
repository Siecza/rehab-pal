import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { UserManagementContext } from '../../hooks/UserManagement/UserManagementContext'
import {
  changeUserPasswordById,
  createUserByAdmin,
  getCurrentPhysioClients,
  getPhysiotherapistOptions,
  getUserById,
  getUsers,
  updateUserAccountById,
  updateUserPersonalInfoById,
  updateUserPreferencesById,
  updateUserRehabInfoById,
} from '../../api/users'
import type {
  AccountFormValues,
  AddNewUserFormValues,
  ApiCurrentUser,
  ApiUser,
  ChangePasswordFormValues,
  PersonalInfoFormValues,
  PhysiotherapistOption,
} from '../../types/user'
import type { RehabFormValues, UserPreferencesViewValues } from '../../types'

type Props = {
  children: ReactNode
}

export const UserManagementProvider = ({ children }: Props) => {
  const [users, setUsers] = useState<ApiUser[]>([])
  const [isLoadingUsers, setIsLoadingUsers] = useState(true)
  const [usersError, setUsersError] = useState('')

  const [clients, setClients] = useState<ApiUser[]>([])
  const [isLoadingClients, setIsLoadingClients] = useState(false)
  const [clientsError, setClientsError] = useState('')

  const [physiotherapistOptions, setPhysiotherapistOptions] = useState<
    PhysiotherapistOption[]
  >([])

  const refreshUsers = useCallback(async (): Promise<ApiUser[]> => {
    try {
      setIsLoadingUsers(true)
      setUsersError('')

      const data = await getUsers()
      setUsers(data)
      return data
    } catch (error) {
      console.error('Failed to load users:', error)
      setUsers([])
      setUsersError('Failed to load users.')
      return []
    } finally {
      setIsLoadingUsers(false)
    }
  }, [])

  const refreshPhysiotherapists = useCallback(async (): Promise<
    PhysiotherapistOption[]
  > => {
    try {
      const data = await getPhysiotherapistOptions()
      setPhysiotherapistOptions(data)
      return data
    } catch (error) {
      console.error('Failed to load physiotherapists:', error)
      setPhysiotherapistOptions([])
      return []
    }
  }, [])

  const getManagedUserById = useCallback(
    async (id: string): Promise<ApiCurrentUser | null> => {
      try {
        return await getUserById(id)
      } catch (error) {
        console.error('Failed to load user by id:', error)
        return null
      }
    },
    []
  )

  const handleUpdateUserPersonalInfoById = async (
    id: string,
    values: PersonalInfoFormValues
  ): Promise<ApiCurrentUser> => {
    return updateUserPersonalInfoById(id, values)
  }

  const handleUpdateUserRehabInfoById = async (
    id: string,
    values: RehabFormValues
  ): Promise<ApiCurrentUser> => {
    return updateUserRehabInfoById(id, values)
  }

  const handleUpdateUserPreferencesById = async (
    id: string,
    values: UserPreferencesViewValues
  ): Promise<ApiCurrentUser> => {
    return updateUserPreferencesById(id, values)
  }

  const handleUpdateUserAccountById = async (
    id: string,
    values: AccountFormValues
  ): Promise<ApiCurrentUser> => {
    return updateUserAccountById(id, values)
  }

  const handleChangeUserPasswordById = async (
    id: string,
    values: ChangePasswordFormValues
  ): Promise<ApiCurrentUser> => {
    return changeUserPasswordById(id, values)
  }

  const handleCreateUser = useCallback(
    async (values: AddNewUserFormValues): Promise<ApiCurrentUser> => {
      const createdUser = await createUserByAdmin(values)
      await refreshUsers()
      return createdUser
    },
    [refreshUsers]
  )

  const refreshClients = useCallback(async (): Promise<ApiUser[]> => {
    try {
      setIsLoadingClients(true)
      setClientsError('')

      const data = await getCurrentPhysioClients()
      setClients(data)
      return data
    } catch (error) {
      console.error('Failed to load clients:', error)
      setClients([])
      setClientsError('Failed to load clients.')
      return []
    } finally {
      setIsLoadingClients(false)
    }
  }, [])

  useEffect(() => {
    void refreshUsers()
  }, [refreshUsers])

  return (
    <UserManagementContext.Provider
      value={{
        users,
        isLoadingUsers,
        usersError,
        physiotherapistOptions,
        refreshUsers,
        refreshPhysiotherapists,
        getUserById: getManagedUserById,
        updateUserPersonalInfoById: handleUpdateUserPersonalInfoById,
        updateUserRehabInfoById: handleUpdateUserRehabInfoById,
        updateUserPreferencesById: handleUpdateUserPreferencesById,
        updateUserAccountById: handleUpdateUserAccountById,
        changeUserPasswordById: handleChangeUserPasswordById,
        createUser: handleCreateUser,
        refreshClients,
        clients,
        isLoadingClients,
        clientsError,
      }}
    >
      {children}
    </UserManagementContext.Provider>
  )
}