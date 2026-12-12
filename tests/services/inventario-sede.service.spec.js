import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { inventarioSedeService } from '@/services/inventario-sede.service'
import { expectDelete, expectGet, expectPost } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn(), post: vi.fn(), delete: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/logistica/inventarios'

describe('inventarioSedeService', () => {
  it('busca, asigna, elimina y exporta', async () => {
    await expectGet({ call: () => inventarioSedeService.search({ sede: 'S1' }), axios, url: API, params: { sede: 'S1' } })
    await expectPost({ call: () => inventarioSedeService.asignar({ item: 'I1' }), axios, url: API, payload: { item: 'I1' } })
    await expectDelete({ call: () => inventarioSedeService.eliminar(9), axios, url: `${API}/9` })
    await expectGet({ call: () => inventarioSedeService.exportExcel({ sede: 'S1' }), axios, url: `${API}/export/excel`, params: { sede: 'S1' }, extra: { responseType: 'blob' } })
  })
})
