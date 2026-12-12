import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { conteoFisicoService } from '@/services/conteo-fisico.service'
import { expectGet, expectPost } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn(), post: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/conteos-fisicos'

describe('conteoFisicoService', () => {
  it('consulta, crea y descarga conteos', async () => {
    await expectGet({ call: () => conteoFisicoService.search({ page: 0 }), axios, url: API, params: { page: 0 } })
    await expectGet({ call: () => conteoFisicoService.getDashboard({ mes: 1 }), axios, url: `${API}/dashboard`, params: { mes: 1 } })
    await expectGet({ call: () => conteoFisicoService.getById(7), axios, url: `${API}/7` })
    await expectPost({ call: () => conteoFisicoService.create({ items: [] }), axios, url: API, payload: { items: [] } })
    await expectGet({ call: () => conteoFisicoService.descargarPdf(7), axios, url: `${API}/7/pdf`, extra: { responseType: 'blob' } })
    await expectGet({ call: () => conteoFisicoService.descargarExcel(7), axios, url: `${API}/7/excel`, extra: { responseType: 'blob' } })
  })
})
