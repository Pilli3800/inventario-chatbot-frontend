import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useAuthStore } from '@/stores/auth.store'
import { buildScreenContext } from '@/utils/screen-context.util'
import { screenContexts } from '@/config/screen-context.config'

describe('buildScreenContext', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('construye contexto por nombre de ruta y filtra permisos', () => {
    const authStore = useAuthStore()
    authStore.roles = ['ROLE_LOGISTICA']

    const context = buildScreenContext({ path: '/logistica/proveedores', name: 'gestion-proveedores', matched: [] })

    expect(context.ruta).toBe(window.location.pathname)
    expect(context.titulo).toBe('Gestión de Proveedores')
    expect(context.accionesDisponibles).toContain('Crear proveedor')
    expect(context.accionesDisponibles).not.toContain('Exportar con auditorÃ­a')
  })

  it('usa matched y valores por defecto cuando corresponde', () => {
    const authStore = useAuthStore()
    authStore.roles = []

    const fromMatched = buildScreenContext({ path: '/x', matched: [{ name: 'home' }] })
    expect(fromMatched.titulo).toBe('Inicio')

    const fallback = buildScreenContext({ path: '/sin-contexto', name: 'x', matched: [] })
    expect(fallback.titulo).toBe('Pantalla del sistema')
    expect(fallback.modulo).toBe('General')
  })

  it('soporta ruta sin window y permisos/roles en arreglo', () => {
    const originalWindow = globalThis.window
    const authStore = useAuthStore()
    authStore.roles = ['ROLE_ADMINISTRACION']
    screenContexts['contexto-test'] = {
      titulo: 'Test',
      modulo: 'QA',
      elementosVisibles: [
        { label: 'Visible por roles', roles: ['ROLE_ADMINISTRACION'] },
        { label: 'Oculto por rol', roles: ['ROLE_LOGISTICA'] }
      ],
      accionesDisponibles: [
        { label: 'Visible por permisos', permissions: ['audit'] },
        { label: 'Oculto por permisos', permissions: ['delete'] },
        { label: '', permission: 'audit' }
      ]
    }

    try {
      Object.defineProperty(globalThis, 'window', { value: undefined, configurable: true })
      const context = buildScreenContext({ path: '/fallback', name: 'contexto-test' })
      const emptyRouteContext = buildScreenContext()

      expect(context.ruta).toBe('/fallback')
      expect(context.elementosVisibles).toEqual(['Visible por roles'])
      expect(context.accionesDisponibles).toEqual(['Visible por permisos'])
      expect(emptyRouteContext.ruta).toBe('')
    } finally {
      Object.defineProperty(globalThis, 'window', { value: originalWindow, configurable: true })
      delete screenContexts['contexto-test']
    }
  })
})
