import { Box } from '@mantine/core'
import { Navigate, Outlet } from 'react-router-dom'
import { PATHS } from '../../shared/constants/routes'
import { useAuth } from '../../shared/hooks/Auth/useAuth'

export default function AnonymousUserTemplate() {
  const { isAuthenticated, status } = useAuth()

  if (status === 'loading') {
    return <Box>Loading...</Box>
  }

  if (isAuthenticated) {
    return <Navigate to={PATHS.HOME} replace />
  }

  return <Outlet />
}