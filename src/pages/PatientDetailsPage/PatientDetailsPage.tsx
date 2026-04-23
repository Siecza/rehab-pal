import { Text } from '@mantine/core'
import { useEffect, useState } from 'react'
import { Navigate, useLocation, useParams } from 'react-router-dom'
import { useAuth } from '../../shared/hooks/Auth/useAuth'
import { useUserManagement } from '../../shared/hooks/UserManagement/useUserManagement'
import { getUserProfilePermissions } from '../../shared/utils/profilePermissions'
import { PATHS } from '../../shared/constants/routes'
import { buildProfileViewData } from '../../shared/functions/UserFunctions/functions'
import type { RehabFormValues } from '../../shared/types/rehab'
import type { AccountFormValues, ApiCurrentUser, ChangePasswordFormValues, PersonalInfoFormValues } from '../../shared/types/user'
import type { UserPreferencesViewValues } from '../../shared/types/profile'
import UserProfileView from '../../components/SectionComponents/UserProfileView/UserProfileView'

export default function PatientDetailsPage() {
  const { id } = useParams()
  const location = useLocation()
  const { user: authUser } = useAuth()

  const {
    getUserById,
    clients,
    refreshClients,
    physiotherapistOptions,
    refreshPhysiotherapists,
    updateUserPersonalInfoById,
    updateUserRehabInfoById,
    updateUserPreferencesById,
    updateUserAccountById,
    changeUserPasswordById,
  } = useUserManagement()

  const isAdminRoute = location.pathname.startsWith('/user-management/')
  const isPhysioRoute = location.pathname.startsWith('/client-management/')

  const [managedUser, setManagedUser] = useState<ApiCurrentUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadManagedUser = async () => {
      if (!id) {
        setManagedUser(null)
        setLoading(false)
        return
      }

      setLoading(true)

      if (isPhysioRoute) {
        await refreshClients()
      }

      const loadedUser = await getUserById(id)
      setManagedUser(loadedUser)
      setLoading(false)
    }

    void loadManagedUser()
  }, [id, getUserById, isPhysioRoute, refreshClients])

  const canAccessAdminRoute = isAdminRoute && authUser?.roles.includes('admin')
  const canAccessPhysioRoute = isPhysioRoute && authUser?.roles.includes('physio')

  if (!canAccessAdminRoute && !canAccessPhysioRoute) {
    return <Navigate to={PATHS.ACCESS_DENIED} replace />
  }

  if (loading) {
    return <Text>Loading user...</Text>
  }

  if (!managedUser || !authUser) {
    return <Text>Patient not found.</Text>
  }

  if (
    isPhysioRoute &&
    !clients.some((client) => client._id === managedUser._id)
  ) {
    return <Navigate to={PATHS.ACCESS_DENIED} replace />
  }

  const permissions = getUserProfilePermissions({
    viewer: authUser,
    subject: {
      roles: managedUser.roles,
    },
    context: isAdminRoute ? 'admin_managing_user' : 'physio_managing_client',
  })

  return (
    <UserProfileView
      profile={buildProfileViewData(managedUser)}
      permissions={permissions}
      physiotherapistOptions={physiotherapistOptions}
      onOpenRehabModal={refreshPhysiotherapists}
      onSavePersonalInfo={async (values: PersonalInfoFormValues) => {
        if (!id) { throw new Error('Missing user id') }
      const updatedUser = await updateUserPersonalInfoById(id, values)
        setManagedUser(updatedUser)
      }}
      onSavePreferences={async (values: UserPreferencesViewValues) => {
        if (!id) { throw new Error('Missing user id') }
      const updatedUser = await updateUserPreferencesById(id, values)
        setManagedUser(updatedUser)
      }}
      onSaveRehabInfo={async (values: RehabFormValues) => {
        if (!id) { throw new Error('Missing user id') }
      const updatedUser = await updateUserRehabInfoById(id, values)
        setManagedUser(updatedUser)
        }}
      onSaveAccountInfo={async (values: AccountFormValues) => {
        if (!id) { throw new Error('Missing user id') }
      const updatedUser = await updateUserAccountById(id, values)
        setManagedUser(updatedUser)
          }}
      onChangePassword={async (values: ChangePasswordFormValues) => {
        if (!id) {throw new Error('Missing user id') }
      const updatedUser = await changeUserPasswordById(id, values)
        setManagedUser(updatedUser)
      }}
    />
  )
}