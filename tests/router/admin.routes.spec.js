import { describe, expect, it } from 'vitest'
import { adminRoutes } from '@/router/admin.routes'

describe('adminRoutes', () => {
  it('define rutas de administracion con roles', () => {
    expect(adminRoutes.map(route => route.name)).toEqual(['gestion-usuarios', 'gestion-sedes', 'gestion-cuadrillas', 'gestion-servicios'])
    expect(adminRoutes[0].meta.roles).toContain('ROLE_ADMINISTRACION')
    expect(adminRoutes[0].children.map(route => route.name)).toEqual(['ver-usuario', 'editar-usuario'])
  })
})
