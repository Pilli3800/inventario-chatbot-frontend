import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { adminUserService } from '@/services/admin-user.service'
import { expectGet, expectPatch, expectPost, expectPut } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), patch: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/admin/users'

describe('adminUserService', () => {
  it('gestiona usuarios y roles', async () => {
    await expectPatch({ call: () => adminUserService.activar('u1'), axios, url: `${API}/u1/activar` })
    await expectPatch({ call: () => adminUserService.desactivar('u1'), axios, url: `${API}/u1/desactivar` })
    await expectPatch({ call: () => adminUserService.resetPassword('u1', '123'), axios, url: `${API}/u1/password`, payload: { password: '123' } })
    await expectPut({ call: () => adminUserService.update('u1', { email: 'a@b.com' }), axios, url: `${API}/u1`, payload: { email: 'a@b.com' } })
    await expectGet({ call: () => adminUserService.getRoles(), axios, url: 'http://localhost:8080/api/admin/roles' })
    await expectPost({ call: () => adminUserService.create({ identUsuario: 'u1' }), axios, url: API, payload: { identUsuario: 'u1' } })
    await expectGet({ call: () => adminUserService.exportExcel({ estado: true }), axios, url: `${API}/export/excel`, params: { estado: true }, extra: { responseType: 'blob' } })
  })
})
