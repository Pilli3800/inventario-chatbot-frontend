import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { cuadrillaService } from '@/services/cuadrilla.service'
import { expectGet } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/cuadrillas'

describe('cuadrillaService', () => {
  it('busca y obtiene cuadrillas', async () => {
    await expectGet({ call: () => cuadrillaService.search({ nombre: 'A' }), axios, url: API, params: { nombre: 'A' } })
    await expectGet({ call: () => cuadrillaService.get('C1'), axios, url: `${API}/C1` })
  })
})
