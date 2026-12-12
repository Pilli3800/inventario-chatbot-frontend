import { beforeEach, describe, expect, it, vi } from 'vitest'

const authStore = {
  isExpired: false,
  isAuthenticated: false,
  roles: [],
  logout: vi.fn()
}

let capturedGuard
let capturedRoutes = []

vi.mock('@/stores/auth.store', () => ({
  useAuthStore: () => authStore
}))

vi.mock('vue-router', () => ({
  createWebHistory: vi.fn(() => ({})),
  createRouter: vi.fn(({ routes }) => {
    capturedRoutes = routes
    return {
      beforeEach: vi.fn((guard) => {
        capturedGuard = guard
      }),
      getRoutes: vi.fn(() => {
        const flatten = (items) => items.flatMap(route => [
          route,
          ...flatten(route.children || [])
        ])
        return flatten(routes)
      })
    }
  })
}))

describe('router', () => {
  beforeEach(() => {
    vi.resetModules()
    authStore.isExpired = false
    authStore.isAuthenticated = false
    authStore.roles = []
    authStore.logout.mockClear()
    capturedGuard = undefined
    capturedRoutes = []
  })

  it('registra rutas principales', async () => {
    const { default: router } = await import('@/router')
    expect(router.getRoutes().map(route => route.name)).toContain('home')
    expect(router.getRoutes().map(route => route.name)).toContain('chat-ia')
    expect(capturedRoutes).toHaveLength(2)
  })

  it('redirige al login cuando la sesion expiro', async () => {
    authStore.isExpired = true
    const { default: router } = await import('@/router')
    const next = vi.fn()

    await capturedGuard({ path: '/home', meta: {}, matched: [] }, {}, next)

    expect(authStore.logout).toHaveBeenCalled()
    expect(next).toHaveBeenCalledWith('/login')
  })

  it('redirige protegidas sin autenticacion', async () => {
    const { default: router } = await import('@/router')
    const next = vi.fn()

    await capturedGuard({ path: '/home', meta: { requiresAuth: true }, matched: [] }, {}, next)

    expect(next).toHaveBeenCalledWith('/login')
  })

  it('redirige si no tiene rol requerido', async () => {
    authStore.isAuthenticated = true
    const { default: router } = await import('@/router')
    const next = vi.fn()

    await capturedGuard({
      path: '/admin/usuarios',
      meta: {},
      matched: [{ meta: { roles: ['ROLE_ADMINISTRACION'] } }]
    }, {}, next)

    expect(next).toHaveBeenCalledWith('/home')
  })

  it('redirige login autenticado y permite rutas validas', async () => {
    authStore.isAuthenticated = true
    authStore.roles = ['ROLE_ADMINISTRACION']
    const { default: router } = await import('@/router')
    const nextLogin = vi.fn()
    const nextOk = vi.fn()

    await capturedGuard({ path: '/login', meta: {}, matched: [] }, {}, nextLogin)
    await capturedGuard({
      path: '/admin/usuarios',
      meta: {},
      matched: [{ meta: { roles: ['ROLE_ADMINISTRACION'] } }]
    }, {}, nextOk)

    expect(nextLogin).toHaveBeenCalledWith('/home')
    expect(nextOk).toHaveBeenCalledWith()
  })

  it('permite ruta autenticada sin roles requeridos', async () => {
    authStore.isAuthenticated = true
    const { default: router } = await import('@/router')
    const next = vi.fn()

    await capturedGuard({ path: '/home', meta: {}, matched: [{ meta: {} }] }, {}, next)

    expect(router.getRoutes()).toEqual(expect.any(Array))
    expect(next).toHaveBeenCalledWith()
  })
})
