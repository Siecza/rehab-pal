import { Outlet } from 'react-router-dom'
import { UserProvider } from '../../../shared/providers/UserProvider/UserProvider'

export default function UserManagementLayout() {
  return (
    <UserProvider>
      <Outlet />
    </UserProvider>
  )
}