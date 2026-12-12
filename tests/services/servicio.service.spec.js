import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { servicioService } from '@/services/servicio.service'
import { expectGet } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/servicios'

describe('servicioService', () => {
  it('busca y obtiene servicios', async () => {
    await expectGet({ call: () => servicioService.search({ nombre: 'A' }), axios, url: API, params: { nombre: 'A' } })
    await expectGet({ call: () => servicioService.get('SV1'), axios, url: `${API}/SV1` })
  })
})
