import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
<<<<<<< HEAD
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '@/hooks/useAuth'

const loginSchema = z.object({
  username: z.string().trim().min(1, 'Ingresa tu usuario'),
=======
import type { ReactNode } from 'react'
import { useState } from 'react'
import { useForm, type FieldError, type UseFormRegisterReturn } from 'react-hook-form'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { Logo } from '@/components/Logo'
import { ErrorBox } from '@/components/Field'
import { useAuth } from '@/hooks/useAuth'
import { homePathFor } from '@/utils/roles'

const loginSchema = z.object({
  username: z.string().trim().min(1, 'Ingresa tu usuario o correo'),
>>>>>>> feature/modulo-comercial-frontend
  password: z.string().min(1, 'Ingresa tu contraseña'),
})
type LoginForm = z.infer<typeof loginSchema>

<<<<<<< HEAD
=======
type LoginIconName = 'user' | 'lock' | 'eye' | 'eyeOff' | 'enter'

function LoginIcon({ name, className = '' }: { name: LoginIconName; className?: string }) {
  const icons: Record<LoginIconName, ReactNode> = {
    user: <><circle cx="12" cy="8" r="4" /><path d="M5 21a7 7 0 0 1 14 0" /></>,
    lock: <><rect x="4" y="10" width="16" height="12" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" /></>,
    eye: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></>,
    eyeOff: <><path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" /><path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a14.8 14.8 0 0 1-3.1 3.8M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7a10.7 10.7 0 0 0 4.1-.8" /></>,
    enter: <><path d="M10 17l5-5-5-5m5 5H3" /><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" /></>,
  }

  return (
    <svg aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
      {icons[name]}
    </svg>
  )
}

function LoginField({
  id,
  label,
  icon,
  registration,
  error,
  type = 'text',
  autoComplete,
  trailing,
}: {
  id: string
  label: string
  icon: LoginIconName
  registration: UseFormRegisterReturn
  error?: FieldError
  type?: string
  autoComplete?: string
  trailing?: ReactNode
}) {
  return (
    <div className={`register-field${error ? ' register-field--invalid' : ''}${trailing ? ' register-field--password' : ''}`}>
      <label htmlFor={id} className="sr-only">{label}</label>
      <LoginIcon name={icon} className="register-field__icon" />
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        placeholder={label}
        aria-invalid={error ? 'true' : 'false'}
        className="register-field__input"
        {...registration}
      />
      {trailing}
      {error && <p className="register-field__error">{error.message}</p>}
    </div>
  )
}

>>>>>>> feature/modulo-comercial-frontend
function describeLoginError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) return 'No se pudo conectar con el servidor. Inténtalo nuevamente.'
    if (error.response.status === 401) return 'Usuario o contraseña incorrectos.'
<<<<<<< HEAD
=======
    if (error.response.status === 429)
      return 'Demasiados intentos fallidos. Espera unos minutos e inténtalo de nuevo.'
>>>>>>> feature/modulo-comercial-frontend
  }
  return 'Ocurrió un error inesperado. Inténtalo nuevamente.'
}

export function LoginPage() {
  const { login, user, status } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [serverError, setServerError] = useState<string | null>(null)
<<<<<<< HEAD
=======
  const [showPassword, setShowPassword] = useState(false)
>>>>>>> feature/modulo-comercial-frontend
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) })

<<<<<<< HEAD
  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? '/panel'

  if (status === 'authenticated' && user) return <Navigate to="/panel" replace />
=======
  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname

  if (status === 'authenticated' && user) return <Navigate to={homePathFor(user)} replace />
>>>>>>> feature/modulo-comercial-frontend

  const onSubmit = async (values: LoginForm) => {
    setServerError(null)
    try {
<<<<<<< HEAD
      await login(values.username, values.password)
      navigate(from, { replace: true })
=======
      const logged = await login(values.username, values.password)
      navigate(from ?? homePathFor(logged), { replace: true })
>>>>>>> feature/modulo-comercial-frontend
    } catch (error) {
      setServerError(describeLoginError(error))
    }
  }

<<<<<<< HEAD
  const inputClass =
    'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand-light focus:ring-2 focus:ring-brand-light/30'

  return (
    <>
      <h1 className="text-2xl font-bold text-navy">Iniciar sesión</h1>
      <p className="mt-1 text-sm text-slate-500">Accede al panel de GH BUS.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor="username" className="text-sm font-medium text-slate-700">
            Usuario
          </label>
          <input
            id="username"
            type="text"
            autoComplete="username"
            className={inputClass}
            aria-invalid={errors.username ? 'true' : 'false'}
            {...register('username')}
          />
          {errors.username && <p className="mt-1 text-xs text-danger">{errors.username.message}</p>}
        </div>

        <div>
          <label htmlFor="password" className="text-sm font-medium text-slate-700">
            Contraseña
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            className={inputClass}
            aria-invalid={errors.password ? 'true' : 'false'}
            {...register('password')}
          />
          {errors.password && <p className="mt-1 text-xs text-danger">{errors.password.message}</p>}
        </div>

        {serverError && (
          <p role="alert" className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
            {serverError}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-light disabled:opacity-60"
        >
          {isSubmitting ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>
    </>
=======
  return (
    <section className="login-page">
      <img src="/images/ghbus-hero.png" alt="" aria-hidden="true" className="register-page__image" />
      <div aria-hidden="true" className="login-page__shade" />

      <div className="login-page__content">
        <section className="register-card login-card" aria-labelledby="login-title">
          <div className="login-card__avatar"><LoginIcon name="lock" /></div>
          <div className="login-card__brand"><Logo /></div>
          <header className="register-card__heading login-card__heading">
            <h1 id="login-title">Iniciar sesión</h1>
            <p>Accede a tu cuenta de GH BUS.</p>
            <span className="login-card__accent" />
          </header>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="register-form login-form">
            <LoginField id="username" label="Usuario o correo" icon="user" autoComplete="username" registration={register('username')} error={errors.username} />
            <LoginField
              id="password"
              label="Contraseña"
              icon="lock"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              registration={register('password')}
              error={errors.password}
              trailing={
                <button
                  type="button"
                  className="register-field__password-toggle"
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  <LoginIcon name={showPassword ? 'eyeOff' : 'eye'} />
                </button>
              }
            />
            <ErrorBox message={serverError} />
            <button type="submit" disabled={isSubmitting} className="register-form__submit login-form__submit">
              <LoginIcon name="enter" />
              {isSubmitting ? 'Ingresando...' : 'Ingresar'}
            </button>
          </form>

          <div className="login-card__divider"><span>o</span></div>
          <div className="login-card__links">
            <p><LoginIcon name="lock" /><Link to="/recuperar-contrasena">¿Olvidaste tu contraseña?</Link></p>
            <p><LoginIcon name="user" /><span>¿Eres cliente nuevo?</span><Link to="/registro">Crea tu cuenta</Link></p>
          </div>
        </section>
      </div>
    </section>
>>>>>>> feature/modulo-comercial-frontend
  )
}
