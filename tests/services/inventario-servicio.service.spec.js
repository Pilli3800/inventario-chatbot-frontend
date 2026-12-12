import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { inventarioServicioService } from '@/services/inventario-servicio.service'
import { expectDelete, expectGet, expectPost } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn(), post: vi.fn(), delete: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/logistica/inventarios-servicio'

describe('inventarioServicioService', () => {
  it('busca, asigna y elimina inventario de servicio', async () => {
    await expectGet({ call: () => inventarioServicioService.search({ servicio: 'SV1' }), axios, url: API, params: { servicio: 'SV1' } })
    await expectPost({ call: () => inventarioServicioService.asignar({ item: 'I1' }), axios, url: API, payload: { item: 'I1' } })
    await expectDelete({ call: () => inventarioServicioService.eliminar(3), axios, url: `${API}/3` })
  })
})
