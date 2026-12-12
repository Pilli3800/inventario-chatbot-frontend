import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { comprobanteDevolucionService } from '@/services/comprobante-devolucion.service'
import { expectGet, expectPost } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn(), post: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/comprobantes-devolucion'

describe('comprobanteDevolucionService', () => {
  it('consulta, descarga y genera comprobantes', async () => {
    await expectGet({ call: () => comprobanteDevolucionService.getById(1), axios, url: `${API}/1` })
    await expectGet({ call: () => comprobanteDevolucionService.getBySolicitudId(2), axios, url: `${API}/solicitud/2` })
    await expectGet({ call: () => comprobanteDevolucionService.descargarPdf(1), axios, url: `${API}/1/pdf`, extra: { responseType: 'blob' } })
    await expectPost({ call: () => comprobanteDevolucionService.generarPorSolicitud(2), axios, url: `${API}/solicitud/2/generar`, payload: null })
  })
})
