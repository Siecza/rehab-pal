import { Navigate } from 'react-router-dom'
import { PATHS } from '../shared/constants/routes'
import { useAuth } from '../shared/hooks/Auth/useAuth'

export default function RoleLandingPage() {
  const { user, status } = useAuth()

  if (status === 'loading') {
    return null
  }

  const isAdmin = user?.roles.includes('admin') ?? false
  const isPhysio = user?.roles.includes('physio') ?? false
  const isPatient = user?.roles.includes('patient') ?? false

  if (isAdmin && !isPhysio) {
    return <Navigate to={PATHS.PRACTICE_CALENDAR} replace />
  }

  if (isPhysio && !isPatient) {
    return <Navigate to={PATHS.PHYSIO_DASHBOARD} replace />
  }

  if (isPatient) {
    return <Navigate to={PATHS.DASHBOARD} replace />
  }

  return <Navigate to={PATHS.ACCESS_DENIED} replace />
}