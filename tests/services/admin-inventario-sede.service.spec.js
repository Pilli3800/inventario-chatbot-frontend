import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { adminInventarioSedeService } from '@/services/admin-inventario-sede.service'
import { expectGet } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

describe('adminInventarioSedeService', () => {
  it('exporta auditoria', async () => {
    await expectGet({
      call: () => adminInventarioSedeService.exportExcelAuditoria({ sede: 'S1' }),
      axios,
      url: 'http://localhost:8080/api/admin/inventarios/export/excel/auditoria',
      params: { sede: 'S1' },
      extra: { responseType: 'blob' }
    })
  })
})
