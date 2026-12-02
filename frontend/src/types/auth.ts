<<<<<<< HEAD
/** Perfiles definidos en la especificación. Deben coincidir con los roles del backend (paso 9). */
=======
/** Perfiles definidos en la especificación. Coinciden con los grupos creados por el backend. */
>>>>>>> feature/modulo-comercial-frontend
export const ROLES = ['administrador', 'despachador', 'cajero', 'conductor', 'cliente'] as const

export type Role = (typeof ROLES)[number]

<<<<<<< HEAD
export interface AuthUser {
  id: string
=======
/** Roles que usan el panel interno. El cliente solo ve «Mi cuenta». */
export const STAFF_ROLES: readonly Role[] = ['administrador', 'despachador', 'cajero', 'conductor']

export interface AuthUser {
  id: number
  username: string
  email: string
  first_name: string
  last_name: string
  telefono: string
>>>>>>> feature/modulo-comercial-frontend
  roles: Role[]
}

export type AuthStatus = 'loading' | 'authenticated' | 'anonymous'
