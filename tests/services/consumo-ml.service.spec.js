import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { consumoMlService } from '@/services/consumo-ml.service'
import { expectGet } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/consumo/ml'

describe('consumoMlService', () => {
  it('consulta todas las vistas de consumo', async () => {
    await expectGet({ call: () => consumoMlService.getAnomalias({ a: 1 }), axios, url: `${API}/anomalias`, params: { a: 1 } })
    await expectGet({ call: () => consumoMlService.getEvolucion({ a: 1 }), axios, url: `${API}/evolucion`, params: { a: 1 } })
    await expectGet({ call: () => consumoMlService.getProyeccion({ a: 1 }), axios, url: `${API}/proyeccion`, params: { a: 1 } })
    await expectGet({ call: () => consumoMlService.getAlertas({ a: 1 }), axios, url: `${API}/alertas`, params: { a: 1 } })
  })
})
