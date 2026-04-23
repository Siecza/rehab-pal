import type { AuthUser } from '../types/auth'
import type { AppRole } from '../types/auth'
import type {
  ProfileViewContext,
  UserProfilePermissions,
} from '../types/profile'

type PermissionInput = {
  viewer: AuthUser
  subject: {
    roles: AppRole[]
  }
  context: ProfileViewContext
}

export function getUserProfilePermissions({
  viewer,
  subject,
  context,
}: PermissionInput): UserProfilePermissions {
  const viewerIsPatient = viewer.roles.includes('patient')
  const viewerIsPhysio = viewer.roles.includes('physio')

  const subjectIsPatient = subject.roles.includes('patient')

  if (context === 'self') {
    return {
      canViewPersonalInfo: true,
      canEditPersonalInfo: true,

      canViewRehabInfo: subjectIsPatient,
      canEditRehabInfo: false,
      canViewInjuryHistory: subjectIsPatient,

      canViewPreferences: viewerIsPatient || viewerIsPhysio,
      canEditPreferences: viewerIsPatient || viewerIsPhysio,
      canEditOnlyappointmentNotifications: viewerIsPhysio && !viewerIsPatient,

      canViewAccount: true,
      canEditAccount: false,

      canChangePassword: true,
      requireCurrentPasswordForPasswordChange: true,
    }
  }

  if (context === 'admin_managing_user') {
    return {
      canViewPersonalInfo: true,
      canEditPersonalInfo: true,

      canViewRehabInfo: true,
      canEditRehabInfo: true,
      canViewInjuryHistory: true,

      canViewPreferences: true,
      canEditPreferences: true,
      canEditOnlyappointmentNotifications: false,

      canViewAccount: true,
      canEditAccount: true,

      canChangePassword: true,
      requireCurrentPasswordForPasswordChange: false,
    }
  }

  if (context === 'physio_managing_client') {
    return {
      canViewPersonalInfo: true,
      canEditPersonalInfo: false,

      canViewRehabInfo: true,
      canEditRehabInfo: true,
      canViewInjuryHistory: true,

      canViewPreferences: false,
      canEditPreferences: false,
      canEditOnlyappointmentNotifications: false,

      canViewAccount: true,
      canEditAccount: false,

      canChangePassword: false,
      requireCurrentPasswordForPasswordChange: false,
    }
  }

  return {
    canViewPersonalInfo: false,
    canEditPersonalInfo: false,

    canViewRehabInfo: false,
    canEditRehabInfo: false,
    canViewInjuryHistory: false,

    canViewPreferences: false,
    canEditPreferences: false,
    canEditOnlyappointmentNotifications: false,

    canViewAccount: false,
    canEditAccount: false,

    canChangePassword: false,
    requireCurrentPasswordForPasswordChange: false,
  }
}