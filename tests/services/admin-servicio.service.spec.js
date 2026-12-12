import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { adminServicioService } from '@/services/admin-servicio.service'
import { expectPatch, expectPost, expectPut } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { post: vi.fn(), put: vi.fn(), patch: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/admin/servicios'

describe('adminServicioService', () => {
  it('crea, actualiza y cambia estado', async () => {
    await expectPost({ call: () => adminServicioService.create({ nombre: 'Soporte' }), axios, url: API, payload: { nombre: 'Soporte' } })
    await expectPut({ call: () => adminServicioService.update('SV1', { nombre: 'Campo' }), axios, url: `${API}/SV1`, payload: { nombre: 'Campo' } })
    await expectPatch({ call: () => adminServicioService.activar('SV1'), axios, url: `${API}/SV1/activar` })
    await expectPatch({ call: () => adminServicioService.desactivar('SV1'), axios, url: `${API}/SV1/desactivar` })
  })
})
