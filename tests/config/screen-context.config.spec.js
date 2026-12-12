import { describe, expect, it } from 'vitest'
import { screenContexts } from '@/config/screen-context.config'

describe('screenContexts', () => {
  it('contiene contextos de pantallas principales', () => {
    expect(screenContexts.home).toMatchObject({ titulo: 'Inicio', modulo: 'General' })
    expect(screenContexts['gestion-items'].accionesDisponibles.some(action => action.permission === 'create')).toBe(true)
    expect(screenContexts['chat-ia'].accionesDisponibles).toContain('Enviar mensaje')
  })
})
