import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { movimientosService } from '@/services/movimientos.service'
import { expectGet, expectPost } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn(), post: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/movimientos'
const HIST = `${API}/historico`

describe('movimientosService', () => {
  it('consulta y registra movimientos', async () => {
    await expectGet({ call: () => movimientosService.search({ page: 0 }), axios, url: HIST, params: { page: 0 } })
    await expectPost({ call: () => movimientosService.create({ tipo: 'ENTRADA' }), axios, url: API, payload: { tipo: 'ENTRADA' } })
    await expectGet({ call: () => movimientosService.getById(5), axios, url: `${HIST}/5` })
    await expectGet({ call: () => movimientosService.getDashboard({ mes: 1 }), axios, url: `${HIST}/dashboard`, params: { mes: 1 } })
    await expectGet({ call: () => movimientosService.getItemsMasMovidos({ top: 5 }), axios, url: `${HIST}/items-mas-movidos`, params: { top: 5 } })
    await expectGet({ call: () => movimientosService.getStockMovido({ top: 5 }), axios, url: `${HIST}/stock-movido`, params: { top: 5 } })
    await expectGet({ call: () => movimientosService.exportExcel({ mes: 1 }), axios, url: `${HIST}/export/excel`, params: { mes: 1 }, extra: { responseType: 'blob' } })
  })
})
