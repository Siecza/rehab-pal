import { Text } from '@mantine/core'
import type { RehabFormValues } from '../../shared/types/rehab'
import type { ChangePasswordFormValues, PersonalInfoFormValues } from '../../shared/types/user'
import type { UserPreferencesViewValues } from '../../shared/types/profile'
import { useUser } from '../../shared/hooks/User/useUser'
import { useAuth } from '../../shared/hooks/Auth/useAuth'
import { getUserProfilePermissions } from '../../shared/utils/profilePermissions'
import { buildProfileViewData } from '../../shared/functions/UserFunctions/functions'
import UserProfileView from '../../components/SectionComponents/UserProfileView/UserProfileView'

export default function ProfilePage() {
  const {
    user,
    isLoading,
    physiotherapistOptions,
    refreshPhysiotherapists,
    updatePersonalInfo,
    updateRehabInfo,
    updatePreferences,
    changePassword,
  } = useUser()

  const { user: authUser } = useAuth()

  if (isLoading) {
    return <Text>Loading profile...</Text>
  }

  if (!user || !authUser) {
    return <Text>User not found.</Text>
  }

  const permissions = getUserProfilePermissions({
    viewer: authUser,
    subject: {
      roles: user.roles,
    },
    context: 'self',
  })

  return (
    <UserProfileView
      profile={buildProfileViewData(user)}
      permissions={permissions}
      physiotherapistOptions={physiotherapistOptions}
      onOpenRehabModal={refreshPhysiotherapists}
      onSavePersonalInfo={async (values: PersonalInfoFormValues) => {
        await updatePersonalInfo(values)
      }}
      onSavePreferences={async (values: UserPreferencesViewValues) => {
        await updatePreferences(values)
    }}
      onSaveRehabInfo={async (values: RehabFormValues) => {
        await updateRehabInfo(values)
      }}
      onChangePassword={async (values: ChangePasswordFormValues) => {
        await changePassword(values)
      }}
    />
  )
}