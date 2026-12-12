import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { adminCuadrillaService } from '@/services/admin-cuadrilla.service'
import { expectGet, expectPatch, expectPost, expectPut } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), patch: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/admin/cuadrillas'

describe('adminCuadrillaService', () => {
  it('crea y actualiza cuadrillas', async () => {
    await expectPost({ call: () => adminCuadrillaService.create({ nombre: 'A' }), axios, url: API, payload: { nombre: 'A' } })
    await expectPut({ call: () => adminCuadrillaService.update('C1', { nombre: 'B' }), axios, url: `${API}/C1`, payload: { nombre: 'B' } })
  })

  it('activa, desactiva y exporta', async () => {
    await expectPatch({ call: () => adminCuadrillaService.activar('C1'), axios, url: `${API}/C1/activar` })
    await expectPatch({ call: () => adminCuadrillaService.desactivar('C1'), axios, url: `${API}/C1/desactivar` })
    await expectGet({ call: () => adminCuadrillaService.exportExcel({ q: 'x' }), axios, url: `${API}/export/excel`, params: { q: 'x' }, extra: { responseType: 'blob' } })
    await expectGet({ call: () => adminCuadrillaService.exportExcelAuditoria({ q: 'x' }), axios, url: `${API}/export/excel/auditoria`, params: { q: 'x' }, extra: { responseType: 'blob' } })
  })
})
