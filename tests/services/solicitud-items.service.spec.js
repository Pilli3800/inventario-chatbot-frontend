import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { solicitudItemsService } from '@/services/solicitud-items.service'
import { expectGet, expectPatch, expectPost } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn(), post: vi.fn(), patch: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/solicitud-items'

describe('solicitudItemsService', () => {
  it('gestiona solicitudes de items', async () => {
    await expectGet({ call: () => solicitudItemsService.search({ estado: 'P' }), axios, url: API, params: { estado: 'P' } })
    await expectGet({ call: () => solicitudItemsService.getById(1), axios, url: `${API}/1` })
    await expectGet({ call: () => solicitudItemsService.getDashboard({ mes: 1 }), axios, url: `${API}/dashboard`, params: { mes: 1 } })
    await expectPost({ call: () => solicitudItemsService.create({ items: [] }), axios, url: API, payload: { items: [] } })
    await expectPatch({ call: () => solicitudItemsService.aprobar(1, { ok: true }), axios, url: `${API}/1/aprobar`, payload: { ok: true } })
    await expectPatch({ call: () => solicitudItemsService.rechazar(1, { motivo: 'x' }), axios, url: `${API}/1/rechazar`, payload: { motivo: 'x' } })
    await expectPatch({ call: () => solicitudItemsService.entregar(1, { items: [] }), axios, url: `${API}/1/entregar`, payload: { items: [] } })
    await expectPatch({ call: () => solicitudItemsService.devolver(1, { items: [] }), axios, url: `${API}/1/devolver`, payload: { items: [] } })
    await expectPatch({ call: () => solicitudItemsService.cerrarSinDevolucion(1, { motivo: 'x' }), axios, url: `${API}/1/cerrar-sin-devolucion`, payload: { motivo: 'x' } })
  })
})
