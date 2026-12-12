import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { jwtDecode } from 'jwt-decode'
import { useAuthStore } from '@/stores/auth.store'
import { authService } from '@/services/auth.service'
import { chatbotService } from '@/services/chatbot.service'

vi.mock('jwt-decode', () => ({
  jwtDecode: vi.fn(() => ({
    ident: 'u1',
    roles: ['ROLE_LOGISTICA'],
    exp: Math.floor(Date.now() / 1000) + 60
  }))
}))

vi.mock('@/services/auth.service', () => ({
  authService: {
    login: vi.fn()
  }
}))

vi.mock('@/services/chatbot.service', () => ({
  chatbotService: {
    clearSession: vi.fn()
  }
}))

describe('auth.store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('setea token, getters y permisos', () => {
    const store = useAuthStore()
    store.setToken('jwt')

    expect(store.isAuthenticated).toBe(true)
    expect(store.ident).toBe('u1')
    expect(store.hasRole('ROLE_LOGISTICA')).toBe(true)
    expect(store.isExpired).toBe(false)
    expect(store.hasPermission('createMovimiento')).toBe(true)
    expect(localStorage.getItem('token')).toBe('jwt')
  })

  it('carga token desde localStorage', () => {
    localStorage.setItem('token', 'stored-jwt')
    const store = useAuthStore()

    store.loadFromStorage()

    expect(store.token).toBe('stored-jwt')
  })

  it('no cambia estado si no hay token almacenado', () => {
    const store = useAuthStore()

    store.loadFromStorage()

    expect(store.token).toBeNull()
  })

  it('limpia sesion al cerrar', () => {
    const store = useAuthStore()
    store.setToken('jwt')
    store.logout()

    expect(store.token).toBeNull()
    expect(store.roles).toEqual([])
    expect(localStorage.getItem('token')).toBeNull()
    expect(chatbotService.clearSession).toHaveBeenCalled()
  })

  it('login delega en servicio y guarda token', async () => {
    authService.login.mockResolvedValue('jwt')
    const store = useAuthStore()

    await store.login({ identUsuario: 'u1', password: 'pw' })

    expect(authService.login).toHaveBeenCalledWith({ identUsuario: 'u1', password: 'pw' })
    expect(store.token).toBe('jwt')
  })

  it('considera expirada una sesion sin exp', () => {
    const store = useAuthStore()
    expect(store.isExpired).toBe(true)
  })

  it('usa valores por defecto si el token no trae claims', () => {
    jwtDecode.mockReturnValueOnce({})
    const store = useAuthStore()

    store.setToken('jwt-sin-claims')

    expect(store.ident).toBeNull()
    expect(store.roles).toEqual([])
    expect(store.exp).toBeNull()
  })

  it('detecta token expirado', () => {
    jwtDecode.mockReturnValueOnce({ exp: Math.floor(Date.now() / 1000) - 60 })
    const store = useAuthStore()

    store.setToken('jwt-expirado')

    expect(store.isExpired).toBe(true)
  })
})
