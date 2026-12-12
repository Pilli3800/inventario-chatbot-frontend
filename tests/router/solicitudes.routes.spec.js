import { describe, expect, it } from 'vitest'
import { solicitudesRoutes } from '@/router/solicitudes.routes'

describe('solicitudesRoutes', () => {
  it('define solicitudes de retiro', () => {
    expect(solicitudesRoutes[0]).toMatchObject({ path: 'solicitudes/retiro', name: 'gestion-solicitudes-retiro' })
    expect(solicitudesRoutes[0].children[0]).toMatchObject({ path: 'ver/:idSolicitud', name: 'ver-solicitud' })
  })
})
