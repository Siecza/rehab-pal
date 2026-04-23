import { Outlet } from 'react-router-dom'
import { UserManagementProvider } from '../../../shared/providers/UserManagementProvider/UserManagementProvider'

export default function UserManagementLayout() {
  return (
    <UserManagementProvider>
      <Outlet />
    </UserManagementProvider>
  )
}