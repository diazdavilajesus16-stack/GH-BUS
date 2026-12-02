<<<<<<< HEAD
import { useAuth } from '@/hooks/useAuth'

// Indicadores definidos en la especificación. Los valores se conectarán a la API
// cuando existan los módulos que los generan; por ahora NO se muestran cifras inventadas.
const INDICADORES = [
  'Viajes programados',
  'Viajes en curso',
  'Vehículos disponibles',
  'Conductores activos',
  'Boletos vendidos hoy',
  'Ingresos del día',
  'Reservas pendientes',
  'Ocupación',
=======
import { Link } from 'react-router-dom'
import { DashboardIcon, type DashboardIconName } from '@/components/DashboardIcon'
import { useAuth } from '@/hooks/useAuth'
import { visibleModules } from '@/config/navigation'

const INDICADORES: {
  nombre: string
  detalle: string
  ruta: string
  icono: DashboardIconName
  color: 'blue' | 'purple' | 'cyan' | 'gold'
}[] = [
  {
    nombre: 'Viajes programados',
    detalle: 'Pendientes de procesar',
    ruta: '/panel/operacion/programacion',
    icono: 'calendar',
    color: 'blue',
  },
  {
    nombre: 'Viajes en curso',
    detalle: 'Seguimiento de viajes',
    ruta: '/panel/operacion/seguimiento',
    icono: 'pin',
    color: 'purple',
  },
  {
    nombre: 'Vehículos disponibles',
    detalle: 'Estado de la flota',
    ruta: '/panel/operacion/vehiculos',
    icono: 'bus',
    color: 'cyan',
  },
  {
    nombre: 'Conductores activos',
    detalle: 'Personal de conducción',
    ruta: '/panel/operacion/conductores',
    icono: 'steering',
    color: 'purple',
  },
  {
    nombre: 'Boletos vendidos hoy',
    detalle: 'Ventas y operaciones',
    ruta: '/panel/comercial/venta',
    icono: 'ticket',
    color: 'gold',
  },
  {
    nombre: 'Ingresos del día',
    detalle: 'Movimientos de caja',
    ruta: '/panel/financiero/caja',
    icono: 'cash',
    color: 'cyan',
  },
  {
    nombre: 'Reservas pendientes',
    detalle: 'Por confirmar',
    ruta: '/panel/comercial/reservas',
    icono: 'calendar',
    color: 'purple',
  },
  {
    nombre: 'Ocupación',
    detalle: 'Asientos y capacidad',
    ruta: '/panel/seguridad/reportes',
    icono: 'seat',
    color: 'gold',
  },
>>>>>>> feature/modulo-comercial-frontend
]

export function DashboardPage() {
  const { user } = useAuth()
<<<<<<< HEAD
  const sinRol = !!user && user.roles.length === 0

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Panel principal</h1>
        <p className="text-sm text-slate-500">Resumen operativo de GH BUS.</p>
      </div>

      {sinRol && (
        <p role="status" className="rounded-xl border border-gold/60 bg-gold/15 px-4 py-3 text-sm text-navy">
          Tu cuenta todavía no tiene un rol asignado, por eso el menú está vacío. La gestión de roles y permisos se
          habilita en el paso 9 del desarrollo.
        </p>
      )}

      <section aria-label="Indicadores" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {INDICADORES.map((nombre) => (
          <article key={nombre} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-medium text-slate-500">{nombre}</p>
            <p className="mt-2 text-3xl font-bold text-navy">—</p>
            <p className="mt-1 text-xs text-slate-400">Pendiente de conectar</p>
          </article>
        ))}
=======
  const accessiblePaths = new Set(visibleModules(user).flatMap((module) => module.items.map((item) => item.path)))
  const nombre = user?.first_name || user?.username || 'usuario'

  return (
    <div className="dashboard-overview">
      <header className="dashboard-overview__header">
        <DashboardIcon name="chart" />
        <div>
          <h1>Panel principal</h1>
          <p>Bienvenido, <strong>{nombre}</strong> de GH BUS.</p>
        </div>
      </header>

      <section aria-label="Indicadores" className="dashboard-stat-grid">
        {INDICADORES.map((indicador) => {
          const content = (
            <>
              <span className={`dashboard-stat-card__icon dashboard-stat-card__icon--${indicador.color}`}>
                <DashboardIcon name={indicador.icono} />
              </span>
              <span className="dashboard-stat-card__content">
                <span className="dashboard-stat-card__name">{indicador.nombre}</span>
                <strong className="dashboard-stat-card__value">—</strong>
                <span className="dashboard-stat-card__detail">{indicador.detalle}</span>
              </span>
              {accessiblePaths.has(indicador.ruta) && (
                <span className="dashboard-stat-card__arrow" aria-hidden="true">
                  <DashboardIcon name="arrow" />
                </span>
              )}
            </>
          )
          const className = `dashboard-stat-card dashboard-stat-card--${indicador.color}`

          return accessiblePaths.has(indicador.ruta) ? (
            <Link key={indicador.nombre} to={indicador.ruta} className={className}>
              {content}
            </Link>
          ) : (
            <article key={indicador.nombre} className={className}>
              {content}
            </article>
          )
        })}
>>>>>>> feature/modulo-comercial-frontend
      </section>
    </div>
  )
}
