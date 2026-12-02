/**
<<<<<<< HEAD
 * Almacén de tokens.
 * - Token de acceso: solo en memoria (no queda en el disco del navegador).
 * - Token de refresco: sessionStorage (se borra al cerrar la pestaña).
 *
 * Esto es provisional: en el paso 9 el refresco pasará a una cookie httpOnly,
 * que JavaScript no puede leer (más seguro frente a XSS).
 */
const REFRESH_KEY = 'ghbus.refresh'
=======
 * Estado de la sesión en el navegador.
 * - Token de acceso: solo en memoria (no queda en el disco del navegador).
 * - Token de refresco: NO lo ve JavaScript; viaja en una cookie httpOnly que gestiona el servidor.
 * - Marca `ghbus.session`: solo indica «hubo una sesión» para no pedir renovación a los visitantes
 *   anónimos. No contiene ningún secreto.
 */
const SESSION_FLAG = 'ghbus.session'
>>>>>>> feature/modulo-comercial-frontend

let accessToken: string | null = null

export const getAccessToken = (): string | null => accessToken
export const setAccessToken = (token: string | null): void => {
  accessToken = token
}

<<<<<<< HEAD
export function getRefreshToken(): string | null {
  try {
    return sessionStorage.getItem(REFRESH_KEY)
  } catch {
    return null
  }
}

export function setRefreshToken(token: string | null): void {
  try {
    if (token) sessionStorage.setItem(REFRESH_KEY, token)
    else sessionStorage.removeItem(REFRESH_KEY)
=======
export function hasSessionFlag(): boolean {
  try {
    return localStorage.getItem(SESSION_FLAG) === '1'
  } catch {
    return false
  }
}

export function setSessionFlag(active: boolean): void {
  try {
    if (active) localStorage.setItem(SESSION_FLAG, '1')
    else localStorage.removeItem(SESSION_FLAG)
>>>>>>> feature/modulo-comercial-frontend
  } catch {
    /* almacenamiento no disponible */
  }
}

export function clearTokens(): void {
  accessToken = null
<<<<<<< HEAD
  setRefreshToken(null)
=======
  setSessionFlag(false)
>>>>>>> feature/modulo-comercial-frontend
}
