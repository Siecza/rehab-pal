export type AccountType = 'patient' | 'staff'
export type AppRole = 'patient' | 'physio' | 'admin'
export type AuthStatus = 'authenticated' | 'unauthenticated' | 'loading'
export type AccountStatus = 'active' | 'inactive' | 'suspended'

export type AuthUser = {
  id: string
  firstName: string
  lastName: string
  fullName: string
  email: string
  accountType: AccountType
  roles: AppRole[]
  isAdmin: boolean
  isActive: boolean
}

export type LoginCredentials = {
  email: string
  password: string
}

export type SessionResponse = {
  user?: AuthUser
}

export type CsrfResponse = {
  csrfToken: string
}