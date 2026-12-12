import { describe, expect, it } from 'vitest'
import { logisticaRoutes } from '@/router/logistica.routes'

describe('logisticaRoutes', () => {
  it('define rutas logisticas principales', () => {
    expect(logisticaRoutes.map(route => route.name)).toContain('gestion-items')
    expect(logisticaRoutes.map(route => route.name)).toContain('gestion-movimientos')
    expect(logisticaRoutes.find(route => route.name === 'gestion-items').children.map(route => route.name)).toEqual(['ver-item', 'editar-item', 'historial-item'])
  })
})
