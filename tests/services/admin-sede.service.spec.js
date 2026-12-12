import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { adminSedeService } from '@/services/admin-sede.service'
import { expectGet, expectPatch, expectPut } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn(), put: vi.fn(), patch: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/admin/sedes'

describe('adminSedeService', () => {
  it('consulta y cambia estado de una sede', async () => {
    await expectGet({ call: () => adminSedeService.getSede('S1'), axios, url: `${API}/S1` })
    await expectPatch({ call: () => adminSedeService.activarSede('S1'), axios, url: `${API}/S1/activar` })
    await expectPatch({ call: () => adminSedeService.desactivarSede('S1'), axios, url: `${API}/S1/desactivar` })
  })

  it('actualiza una sede', async () => {
    await expectPut({ call: () => adminSedeService.actualizarSede('S1', { nombre: 'Central' }), axios, url: `${API}/S1`, payload: { nombre: 'Central' } })
  })
})
