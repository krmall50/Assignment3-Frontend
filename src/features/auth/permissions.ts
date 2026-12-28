import type { Role } from './authSlice'
export type AppPermission = 'dashboard:view' | 'fields:view' | 'fields:manage' | 'weather:view' | 'weather:manage' | 'agro:view' | 'agro:manage' | 'forecast:view' | 'users:manage'
const permissions: Record<Role, AppPermission[]> = {
  Administrator: ['dashboard:view','fields:view','fields:manage','weather:view','weather:manage','agro:view','agro:manage','forecast:view','users:manage'],
  Manager: ['dashboard:view','fields:view','fields:manage','weather:view','weather:manage','agro:view','agro:manage','forecast:view'],
  'Regular User': ['dashboard:view','fields:view','weather:view','forecast:view']
}
export function hasPermission(role: Role | undefined, permission: AppPermission) {
  return !!role && permissions[role].includes(permission)
}
export function rolePermissions(role: Role) { return permissions[role] }
