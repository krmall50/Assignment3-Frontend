import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAppSelector } from '../../app/hooks'
import { hasPermission, type AppPermission } from './permissions'
export default function ProtectedRoute({ permission }: { permission: AppPermission }) {
  const user = useAppSelector(s => s.auth.user)
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
  if (!hasPermission(user.role, permission)) return <Navigate to="/forbidden" replace />
  return <Outlet />
}
