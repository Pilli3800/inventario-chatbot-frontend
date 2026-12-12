import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { valeSalidaService } from '@/services/vale-salida.service'
import { expectGet } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/vales-salida'

describe('valeSalidaService', () => {
  it('consulta y descarga vales de salida', async () => {
    await expectGet({ call: () => valeSalidaService.getById(1), axios, url: `${API}/1` })
    await expectGet({ call: () => valeSalidaService.getBySolicitudId(2), axios, url: `${API}/solicitud/2` })
    await expectGet({ call: () => valeSalidaService.descargarPdf(1), axios, url: `${API}/1/pdf`, extra: { responseType: 'blob' } })
  })
})
