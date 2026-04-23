import type { DataTableColumn } from '../../components/SectionComponents/DataTable/DataTable'
import type { ApiUser, UserTableRow } from '../types/user'

export const userTableHeaders: DataTableColumn<UserTableRow>[] = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'injury', label: 'Injury' },
  { key: 'recoveryStatus', label: 'Recovery Status' },
  { key: 'accountStatus', label: 'Status' },
  { key: 'roles', label: 'Roles' },
]

export const mapUsersToRows = (users: ApiUser[]): UserTableRow[] => {
  return users.map((user) => ({
    id: user._id,
    name: `${user.firstName} ${user.lastName}`,
    email: user.email,
    injury: user.injury?.trim() ? user.injury : '—',
    recoveryStatus: user.recoveryStatus ?? '—',
    accountStatus: user.accountStatus,
    roles: user.roles.join(', '),
  }))
}