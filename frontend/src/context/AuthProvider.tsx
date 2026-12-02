import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
<<<<<<< HEAD
import { login as apiLogin, logout as apiLogout, refreshAccessToken } from '@/services/authService'
import { SESSION_EXPIRED_EVENT } from '@/services/http'
import { resetSocket } from '@/services/socket'
import { clearTokens, getRefreshToken } from '@/services/tokenStore'
import type { AuthStatus, AuthUser } from '@/types/auth'
import { decodeJwt } from '@/utils/jwt'
import { toRoles } from '@/utils/roles'
import { AuthContext, type AuthContextValue } from './authContextValue'

function userFromToken(token: string): AuthUser {
  const claims = decodeJwt(token)
  if (!claims) throw new Error('Token inválido')
  return { id: String(claims.user_id), roles: toRoles(claims.roles) }
}

=======
import {
  login as apiLogin,
  logout as apiLogout,
  refreshSession,
  registrar as apiRegistrar,
  type RegistroDatos,
} from '@/services/authService'
import { SESSION_EXPIRED_EVENT } from '@/services/http'
import { resetSocket } from '@/services/socket'
import { clearTokens, hasSessionFlag } from '@/services/tokenStore'
import type { AuthStatus, AuthUser } from '@/types/auth'
import { AuthContext, type AuthContextValue } from './authContextValue'

>>>>>>> feature/modulo-comercial-frontend
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [status, setStatus] = useState<AuthStatus>('loading')

<<<<<<< HEAD
  // Al abrir la aplicación: si hay token de refresco, intenta restaurar la sesión.
  useEffect(() => {
    let cancelled = false
    async function restore() {
      if (!getRefreshToken()) {
=======
  // Al abrir la aplicación: si hubo una sesión, intenta restaurarla con la cookie de refresco.
  useEffect(() => {
    let cancelled = false
    async function restore() {
      if (!hasSessionFlag()) {
>>>>>>> feature/modulo-comercial-frontend
        setStatus('anonymous')
        return
      }
      try {
<<<<<<< HEAD
        const token = await refreshAccessToken()
        if (cancelled) return
        setUser(userFromToken(token))
=======
        const { user: restored } = await refreshSession()
        if (cancelled) return
        setUser(restored)
>>>>>>> feature/modulo-comercial-frontend
        setStatus('authenticated')
      } catch {
        clearTokens()
        if (!cancelled) setStatus('anonymous')
      }
    }
    void restore()
    return () => {
      cancelled = true
    }
  }, [])

  // Sesión vencida detectada por la capa HTTP o por el socket.
  useEffect(() => {
    const onExpired = () => {
      setUser(null)
      setStatus('anonymous')
    }
    window.addEventListener(SESSION_EXPIRED_EVENT, onExpired)
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired)
  }, [])

<<<<<<< HEAD
  const login = useCallback(async (username: string, password: string) => {
    const token = await apiLogin(username, password)
    setUser(userFromToken(token))
    setStatus('authenticated')
    resetSocket()
  }, [])

  const logout = useCallback(() => {
    apiLogout()
=======
  const start = useCallback((u: AuthUser) => {
    setUser(u)
    setStatus('authenticated')
    resetSocket()
    return u
  }, [])

  const login = useCallback(async (username: string, password: string) => start((await apiLogin(username, password)).user), [start])
  const register = useCallback(async (datos: RegistroDatos) => start((await apiRegistrar(datos)).user), [start])

  const endSession = useCallback(() => {
    clearTokens()
>>>>>>> feature/modulo-comercial-frontend
    setUser(null)
    setStatus('anonymous')
    resetSocket()
  }, [])

<<<<<<< HEAD
  const value = useMemo<AuthContextValue>(() => ({ user, status, login, logout }), [user, status, login, logout])
=======
  const logout = useCallback(async () => {
    await apiLogout()
    endSession()
  }, [endSession])

  const value = useMemo<AuthContextValue>(
    () => ({ user, status, login, register, logout, setUser, endSession }),
    [user, status, login, register, logout, endSession],
  )
>>>>>>> feature/modulo-comercial-frontend

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
