import { describe, expect, it } from 'vitest'
import { PERMISSIONS } from '@/config/permissions'

describe('PERMISSIONS', () => {
  it('define permisos por rol principal', () => {
    expect(PERMISSIONS.ROLE_ADMINISTRACION.audit).toBe(true)
    expect(PERMISSIONS.ROLE_LOGISTICA.createMovimiento).toBe(true)
    expect(PERMISSIONS.ROLE_GERENCIA.create).toBe(false)
    expect(PERMISSIONS.ROLE_JEFE_CUADRILLA.createSolicitud).toBe(true)
  })
})
