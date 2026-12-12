import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { facturaCompraService } from '@/services/factura-compra.service'
import { expectGet, expectPost } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn(), post: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/facturas-compra'

describe('facturaCompraService', () => {
  it('busca, obtiene con encode y crea facturas', async () => {
    await expectGet({ call: () => facturaCompraService.search({ proveedor: 'P1' }), axios, url: API, params: { proveedor: 'P1' } })
    await expectGet({ call: () => facturaCompraService.get('P 1', 'F/001'), axios, url: `${API}/P%201/F%2F001` })
    await expectPost({ call: () => facturaCompraService.create({ numero: 'F1' }), axios, url: API, payload: { numero: 'F1' } })
  })
})
