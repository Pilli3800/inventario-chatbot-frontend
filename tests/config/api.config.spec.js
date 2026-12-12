import { describe, expect, it } from 'vitest'
import { API_BASE_URL, apiUrl } from '@/config/api.config'

describe('api.config', () => {
  it('expone base url y normaliza rutas', () => {
    expect(API_BASE_URL).toBe('http://localhost:8080')
    expect(apiUrl()).toBe(API_BASE_URL)
    expect(apiUrl('api/items')).toBe(`${API_BASE_URL}/api/items`)
    expect(apiUrl('/api/items')).toBe(`${API_BASE_URL}/api/items`)
  })

  it('prioriza configuracion runtime', async () => {
    window.__APP_CONFIG__ = { VITE_API_BASE_URL: 'http://runtime.local/' }

    const runtimeConfig = await import('@/config/api.config.js?runtime-test')

    expect(runtimeConfig.API_BASE_URL).toBe('http://runtime.local')
    expect(runtimeConfig.apiUrl('/api/test')).toBe('http://runtime.local/api/test')
    delete window.__APP_CONFIG__
  })
})
