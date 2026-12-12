import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { proveedorService } from '@/services/proveedor.service'
import { expectGet, expectPatch, expectPost, expectPut } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), patch: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/logistica/proveedores'

describe('proveedorService', () => {
  it('gestiona proveedores', async () => {
    await expectGet({ call: () => proveedorService.search({ ruc: '1' }), axios, url: API, params: { ruc: '1' } })
    await expectGet({ call: () => proveedorService.get('P1'), axios, url: `${API}/P1` })
    await expectPost({ call: () => proveedorService.create({ razonSocial: 'A' }), axios, url: API, payload: { razonSocial: 'A' } })
    await expectPut({ call: () => proveedorService.update('P1', { razonSocial: 'B' }), axios, url: `${API}/P1`, payload: { razonSocial: 'B' } })
    await expectPatch({ call: () => proveedorService.activar('P1'), axios, url: `${API}/P1/activar` })
    await expectPatch({ call: () => proveedorService.desactivar('P1'), axios, url: `${API}/P1/desactivar` })
    await expectGet({ call: () => proveedorService.exportExcel({ estado: true }), axios, url: `${API}/export/excel`, params: { estado: true }, extra: { responseType: 'blob' } })
    await expectGet({ call: () => proveedorService.exportExcelAuditoria({ estado: true }), axios, url: `${API}/export/excel/auditoria`, params: { estado: true }, extra: { responseType: 'blob' } })
  })
})
