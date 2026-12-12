import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { adminItemService } from '@/services/admin-item.service'
import { expectGet } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

describe('adminItemService', () => {
  it('exporta auditoria', async () => {
    await expectGet({
      call: () => adminItemService.exportExcelAuditoria({ tipo: 'H' }),
      axios,
      url: 'http://localhost:8080/api/admin/items/export/excel/auditoria',
      params: { tipo: 'H' },
      extra: { responseType: 'blob' }
    })
  })
})
