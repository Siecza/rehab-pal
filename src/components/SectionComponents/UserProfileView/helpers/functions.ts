import type { PhysiotherapistOption } from '../../../../shared/types/user'
import type {
  UserPreferencesViewValues,
  UserProfilePermissions,
} from '../../../../shared/types/profile'
import type { RehabFormValues } from '../../../../shared/types/rehab'
import type { AccountFormValues } from '../../../../shared/types/user'

export const formatDate = (value: string | Date | null | undefined) => {
  if (!value) return 'Not set'

  const date = value instanceof Date ? value : new Date(value)

  if (Number.isNaN(date.getTime())) {
    return typeof value === 'string' ? value : 'Not set'
  }

  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

export const getDisplayedAccountRole = (
  role: 'Patient' | 'Physiotherapist' | 'Admin',
  isAdmin: boolean
) => {
  if (role === 'Admin') {
    return 'Admin'
  }

  if (role === 'Physiotherapist' && isAdmin) {
    return 'Physiotherapist - Admin'
  }

  if (role === 'Physiotherapist') {
    return 'Physiotherapist'
  }

  if (role === 'Patient') {
    return 'Patient'
  }

  return 'Not set'
}

export const getRecoveryWeekLabel = (
  injuryDate: string | Date | null | undefined,
  operationDate: string | Date | null | undefined,
  noOperation: boolean
) => {
  const baseDate = !noOperation && operationDate ? operationDate : injuryDate

  if (!baseDate) {
    return 'Not enough information'
  }

  const start = baseDate instanceof Date ? baseDate : new Date(baseDate)
  const today = new Date()

  if (Number.isNaN(start.getTime())) {
    return 'Not enough information'
  }

  const diffMs = today.getTime() - start.getTime()
  const diffDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)))
  const week = Math.floor(diffDays / 7) + 1

  if (!noOperation && operationDate) {
    return `Week ${week} - after operation`
  }

  return `Week ${week} - from injury`
}

export const getPreferencesItems = (
  permissions: UserProfilePermissions,
  preferencesValues: UserPreferencesViewValues
) => {
  if (permissions.canEditOnlyappointmentNotifications) {
    return [
      {
        label: 'Appointment Notifications',
        value: preferencesValues.appointmentNotifications
          ? 'Enabled'
          : 'Disabled',
      },
    ]
  }

  return [
    {
      label: 'Wellbeing Reminders',
      value: preferencesValues.wellbeingRemindersEnabled ? 'Enabled' : 'Disabled',
    },
    {
      label: 'Reminder Window',
      value: preferencesValues.wellbeingRemindersEnabled
        ? `${preferencesValues.reminderWindowFrom} - ${preferencesValues.reminderWindowTo}`
        : 'Not active',
    },
    {
      label: 'Appointment Notifications',
      value: preferencesValues.appointmentNotifications ? 'Enabled' : 'Disabled',
    },
  ]
}

export const getSelectedPhysioLabel = (
  physiotherapistOptions: PhysiotherapistOption[],
  physiotherapistId: string
) => {
  return (
    physiotherapistOptions.find(
      (option) => option.value === physiotherapistId
    )?.label ?? 'Not set'
  )
}

export const getRehabItems = (
  rehabInfo: RehabFormValues,
  selectedPhysioLabel: string
) => [
  {
    label: 'Injury',
    value: rehabInfo.injury || 'Not set',
  },
  {
    label: 'Injury Date',
    value: formatDate(rehabInfo.injuryDate),
  },
  {
    label: 'Operation Date',
    value: rehabInfo.noOperation
      ? 'Not applicable'
      : formatDate(rehabInfo.operationDate),
  },
  {
    label: 'Recovery Week',
    value: getRecoveryWeekLabel(
      rehabInfo.injuryDate,
      rehabInfo.operationDate,
      rehabInfo.noOperation
    ),
  },
  {
    label: 'Physiotherapist',
    value: selectedPhysioLabel,
  },
  {
    label: 'Phase',
    value: rehabInfo.phase || 'Not set',
  },
  {
    label: 'Affected Side',
    value: rehabInfo.noAffectedSide
      ? 'Not applicable'
      : rehabInfo.affectedSide || 'Not set',
  },
]

export const getAccountItems = (accountInfo: AccountFormValues) => [
  {
    label: 'Role',
    value: getDisplayedAccountRole(accountInfo.role, accountInfo.isAdmin),
  },
  {
    label: 'Account Status',
    value: accountInfo.accountStatus || 'Not set',
  },
  {
    label: 'Member Since',
    value: formatDate(accountInfo.memberSince),
  },
  {
    label: 'Emergency Contact Name',
    value: accountInfo.emergencyContactName || 'Not set',
  },
  {
    label: 'Emergency Contact Phone',
    value: accountInfo.emergencyContactPhone || 'Not set',
  },
]