import { API_BASE_URL } from '../constants/apiConstants'
import type { AuthUser, CsrfResponse, LoginCredentials, SessionResponse } from '../types/auth'

export const getSessionUser = async (): Promise<AuthUser | null> => {
  const res = await fetch(`${API_BASE_URL}/auth/session`, { credentials: 'include' })

  if (!res.ok) {throw new Error('Failed to fetch session')}

  const data: SessionResponse = await res.json()
  return data.user ?? null
}

export const getCsrfToken = async (): Promise<string> => {
  const res = await fetch(`${API_BASE_URL}/auth/csrf`, {
    credentials: 'include',
  })

  if (!res.ok) { throw new Error('Failed to fetch CSRF token') }

  const data: CsrfResponse = await res.json()

  if (!data.csrfToken) {throw new Error('Missing CSRF token') }
  return data.csrfToken
}

export const loginWithCredentials = async ({
  email,
  password,
}: LoginCredentials): Promise<void> => {
  const csrfToken = await getCsrfToken()

  const body = new URLSearchParams()
  body.append('csrfToken', csrfToken)
  body.append('email', email)
  body.append('password', password)
  body.append('callbackUrl', 'http://localhost:5173/')
  body.append('json', 'true')

  const res = await fetch(`${API_BASE_URL}/auth/callback/credentials`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'X-Auth-Return-Redirect': '1',
    },
    body,
    credentials: 'include',
  })

  const data = await res.json()

  if (!res.ok || data?.error) {
    throw new Error(data?.error || 'Invalid email or password')
  }
}

export const logoutCurrentUser = async (): Promise<void> => {
  const csrfToken = await getCsrfToken()

  const body = new URLSearchParams()
  body.append('csrfToken', csrfToken)
  body.append('callbackUrl', 'http://localhost:5173/login')
  body.append('json', 'true')

  const res = await fetch(`${API_BASE_URL}/auth/signout`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'X-Auth-Return-Redirect': '1',
    },
    body,
    credentials: 'include',
  })

  if (!res.ok) { throw new Error('Logout request failed') }
}