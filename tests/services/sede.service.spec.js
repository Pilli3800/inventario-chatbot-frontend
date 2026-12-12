import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { sedeService } from '@/services/sede.service'
import { expectGet } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/sedes'

describe('sedeService', () => {
  it('consulta sedes', async () => {
    await expectGet({ call: () => sedeService.getSedes(), axios, url: API })
    await expectGet({ call: () => sedeService.getActivas(), axios, url: `${API}/activas` })
  })
})
